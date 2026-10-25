var YoI = class {
  constructor(t, e) {
    this._items = [], this.options = e, this.setItems(t);
  }
  get items() {
    return this._items;
  }
  setItems(t) {
    this._items = [], this._items = t.map(e => this.createCompositeBarItem(e.id, e.name, e.order, e.pinned, e.visible));
  }
  get visibleItems() {
    return this.items.filter(t => t.visible);
  }
  get pinnedItems() {
    return this.items.filter(t => t.visible && t.pinned);
  }
  createCompositeBarItem(t, e, n, i, r) {
    const s = this.options;
    return {
      id: t,
      name: e,
      pinned: i,
      order: n,
      visible: r,
      activity: [],
      get activityAction() {
        return s.getActivityAction(t);
      },
      get pinnedAction() {
        return s.getCompositePinnedAction(t);
      },
      get toggleBadgeAction() {
        return s.getCompositeBadgeAction(t);
      }
    };
  }
  add(t, e, n, i) {
    const r = this.findItem(t);
    if (r) {
      let s = !1;
      if (r.name = e, new RegExp(`^${Uke}`).test(r.id)) {
        if (!G0(n) && r.order !== n) {
          r.order = n, s = !0;
          const l = this.findIndex(t);
          if (l !== -1) if (this.items.splice(l, 1), G0(i)) {
            if (G0(n)) this.items.push(r);else {
              let c = 0;
              for (; c < this.items.length && typeof this.items[c].order == "number" && this.items[c].order < n;) c++;
              this.items.splice(c, 0, r);
            }
          } else {
            let c = 0,
              u = i;
            for (; u > 0 && c < this.items.length;) this.items[c++].visible && u--;
            this.items.splice(c, 0, r);
          }
        } else G0(n) || (r.order = n);
      } else G0(n) || (s = r.order !== n, r.order = n);
      return r.visible || (r.visible = !0, s = !0), s;
    } else {
      const s = this.createCompositeBarItem(t, e, n, !0, !0);
      if (G0(i)) {
        if (G0(n)) this.items.push(s);else {
          let o = 0;
          for (; o < this.items.length && typeof this.items[o].order == "number" && this.items[o].order < n;) o++;
          this.items.splice(o, 0, s);
        }
      } else {
        let o = 0,
          a = i;
        for (; a > 0 && o < this.items.length;) this.items[o++].visible && a--;
        this.items.splice(o, 0, s);
      }
      return !0;
    }
  }
  remove(t) {
    for (let e = 0; e < this.items.length; e++) if (this.items[e].id === t) return this.items.splice(e, 1), !0;
    return !1;
  }
  hide(t) {
    for (const e of this.items) if (e.id === t) return e.visible ? (e.visible = !1, !0) : !1;
    return !1;
  }
  move(t, e) {
    const n = this.findIndex(t),
      i = this.findIndex(e);
    if (n === -1 || i === -1) return !1;
    const r = this.items.splice(n, 1)[0];
    return this.items.splice(i, 0, r), r.pinned = !0, !0;
  }
  setPinned(t, e) {
    for (const n of this.items) if (n.id === t) return n.pinned !== e ? (n.pinned = e, !0) : !1;
    return !1;
  }
  activate(t) {
    if (!this.activeItem || this.activeItem.id !== t) {
      this.activeItem && this.deactivate();
      for (const e of this.items) if (e.id === t) return this.activeItem = e, this.activeItem.activityAction.activate(), !0;
    }
    return !1;
  }
  deactivate() {
    return this.activeItem ? (this.activeItem.activityAction.deactivate(), this.activeItem = void 0, !0) : !1;
  }
  findItem(t) {
    return this.items.filter(e => e.id === t)[0];
  }
  findIndex(t) {
    for (let e = 0; e < this.items.length; e++) if (this.items[e].id === t) return e;
    return -1;
  }
};
qn(), B3(), EZ(), er(), id(), Sn(), dk(), Vi(), Eo(), ao(), Ri(), na(), gu(), yy(), ur(), YT(), iS();
var fXs = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
    super(), this.options = t, this.part = e, this.paneCompositePart = n, this.instantiationService = i, this.storageService = r, this.extensionService = s, this.viewDescriptorService = o, this.viewService = a, this.contextKeyService = l, this.environmentService = c, this.layoutService = u, this.composerEventService = d, this.viewContainerDisposables = this._register(new ua()), this.compositeActions = new Map(), this.hasExtensionsRegistered = !1, this._cachedViewContainers = void 0, this.location = n.partId === "workbench.parts.panel" ? 1 : n.partId === "workbench.parts.auxiliarybar" ? 2 : 0, this.dndHandler = new VoI(this.viewDescriptorService, this.location, this.options.orientation, async (f, g) => (await this.paneCompositePart.openPaneComposite(f, g)) ?? null, (f, g, _) => this.compositeBar.move(f, g, this.options.orientation === hM.VERTICAL ? _?.verticallyBefore : _?.horizontallyBefore), () => this.compositeBar.getCompositeBarItems());
    const h = this.cachedViewContainers.map(f => ({
        id: f.id,
        name: f.name,
        visible: !this.shouldBeHidden(f.id, f),
        order: f.order,
        pinned: f.pinned
      })),
      p = h.filter(f => f.visible).map(f => f.id);
    this.options.initialViewContainersKey && this.storageService.store(this.options.initialViewContainersKey, p, 1, 1), this.compositeBar = this.createCompositeBar(h), this.onDidRegisterViewContainers(this.getViewContainers()), this.registerListeners();
  }
  createCompositeBar(t) {
    return this._register(this.instantiationService.createInstance(sqc, t, {
      icon: this.options.icon,
      compact: this.options.compact,
      orientation: this.options.orientation,
      activityHoverOptions: this.options.activityHoverOptions,
      preventLoopNavigation: this.options.preventLoopNavigation,
      openComposite: async (e, n) => (await this.paneCompositePart.openPaneComposite(e, !n)) ?? null,
      getActivityAction: e => this.getCompositeActions(e).activityAction,
      getCompositePinnedAction: e => this.getCompositeActions(e).pinnedAction,
      getCompositeBadgeAction: e => this.getCompositeActions(e).badgeAction,
      getOnCompositeClickAction: e => this.getCompositeActions(e).activityAction,
      fillExtraContextMenuActions: (e, n) => this.options.fillExtraContextMenuActions(e, n),
      getContextMenuActionsForComposite: e => this.getContextMenuActionsForComposite(e),
      getDefaultCompositeId: () => this.viewDescriptorService.getDefaultViewContainer(this.location)?.id,
      dndHandler: this.dndHandler,
      compositeSize: this.options.compositeSize,
      overflowActionSize: this.options.overflowActionSize,
      colors: e => this.options.colors(e),
      location: this.location,
      scrollable: this.options.scrollable
    }));
  }
  getContextMenuActionsForComposite(t) {
    const e = [new Qh()],
      n = this.viewDescriptorService.getViewContainerById(t),
      i = this.viewDescriptorService.getDefaultViewContainerLocation(n),
      r = this.viewDescriptorService.getViewContainerLocation(n),
      s = [];
    for (const o of [0, 2, 1]) r !== o && s.push(this.createMoveAction(n, o, i));
    if (e.push(new yz("moveToMenu", D(3870, null), s)), i !== r) e.push(Cf({
      id: "resetLocationAction",
      label: D(3871, null),
      run: () => {
        this.viewDescriptorService.moveViewContainerToLocation(n, i, void 0, "resetLocationAction"), this.viewService.openViewContainer(n.id, !0);
      }
    }));else {
      const o = this.viewDescriptorService.getViewContainerModel(n);
      if (o.allViewDescriptors.length === 1) {
        const a = o.allViewDescriptors[0],
          l = this.viewDescriptorService.getDefaultContainerById(a.id);
        l !== n && e.push(Cf({
          id: "resetLocationAction",
          label: D(3872, null),
          run: () => {
            this.viewDescriptorService.moveViewsToContainer([a], l, void 0, "resetLocationAction"), this.viewService.openViewContainer(n.id, !0);
          }
        }));
      }
    }
    return e;
  }
  createMoveAction(t, e, n) {
    return Cf({
      id: `moveViewContainerTo${e}`,
      label: D(e === 1 ? 3873 : e === 0 ? 3874 : 3875, null),
      run: () => {
        let i;
        e !== n ? i = this.viewDescriptorService.getViewContainersByLocation(e).length : i = void 0, this.viewDescriptorService.moveViewContainerToLocation(t, e, i), this.viewService.openViewContainer(t.id, !0);
      }
    });
  }
  registerListeners() {
    this._register(this.viewDescriptorService.onDidChangeViewContainers(({
      added: t,
      removed: e
    }) => this.onDidChangeViewContainers(t, e))), this._register(this.viewDescriptorService.onDidChangeContainerLocation(({
      viewContainer: t,
      from: e,
      to: n
    }) => this.onDidChangeViewContainerLocation(t, e, n))), this._register(this.paneCompositePart.onDidPaneCompositeOpen(t => this.onDidChangeViewContainerVisibility(t.getId(), !0))), this._register(this.paneCompositePart.onDidPaneCompositeClose(t => this.onDidChangeViewContainerVisibility(t.getId(), !1))), this.extensionService.whenInstalledExtensionsRegistered().then(() => {
      this._store.isDisposed || (this.onDidRegisterExtensions(), this._register(this.compositeBar.onDidChange(() => {
        this.updateCompositeBarItemsFromStorage(!0), this.saveCachedViewContainers();
      })), this._register(this.storageService.onDidChangeValue(0, this.options.pinnedViewContainersKey, this._store)(() => this.updateCompositeBarItemsFromStorage(!1))));
    });
  }
  onDidChangeViewContainers(t, e) {
    e.filter(({
      location: n
    }) => n === this.location).forEach(({
      container: n
    }) => this.onDidDeregisterViewContainer(n)), this.onDidRegisterViewContainers(t.filter(({
      location: n
    }) => n === this.location).map(({
      container: n
    }) => n));
  }
  onDidChangeViewContainerLocation(t, e, n) {
    e === this.location && this.onDidDeregisterViewContainer(t), n === this.location && this.onDidRegisterViewContainers([t]);
  }
  onDidChangeViewContainerVisibility(t, e) {
    e ? this.onDidViewContainerVisible(t) : this.compositeBar.deactivateComposite(t);
  }
  onDidRegisterExtensions() {
    const t = () => {
      for (const {
        id: e
      } of this.cachedViewContainers) {
        const n = this.getViewContainer(e);
        n ? this.showOrHideViewContainer(n) : this.viewDescriptorService.isViewContainerRemovedPermanently(e) ? this.removeComposite(e) : this.hideComposite(e);
      }
      this.saveCachedViewContainers();
    };
    if (this.hasExtensionsRegistered = !0, this.paneCompositePart.partId === "workbench.parts.auxiliarybar" && !this.composerEventService.isComposerViewsServiceInitialized()) {
      const e = this.composerEventService.onDidComposerViewsServiceFinishInitializing(() => {
        t(), e.dispose();
      });
    } else t();
  }
  onDidViewContainerVisible(t) {
    const e = this.getViewContainer(t);
    e && (this.addComposite(e), this.compositeBar.activateComposite(e.id), this.shouldBeHidden(e) && this.viewDescriptorService.getViewContainerModel(e).activeViewDescriptors.length === 0 && this.hideComposite(e.id));
  }
  create(t) {
    return this.compositeBar.create(t);
  }
  getCompositeActions(t) {
    let e = this.compositeActions.get(t);
    if (!e) {
      const n = this.getViewContainer(t),
        i = this._register(new Pt());
      if (n) {
        const r = this.viewDescriptorService.getViewContainerModel(n);
        e = {
          activityAction: i.add(this.instantiationService.createInstance(fjn, this.toCompositeBarActionItemFrom(r), this.part, this.paneCompositePart)),
          pinnedAction: i.add(new zRb(this.toCompositeBarActionItemFrom(r), this.compositeBar)),
          badgeAction: i.add(new VRb(this.toCompositeBarActionItemFrom(r), this.compositeBar)),
          store: i
        };
      } else {
        const r = this.cachedViewContainers.filter(s => s.id === t)[0];
        e = {
          activityAction: i.add(this.instantiationService.createInstance(XoI, this.toCompositeBarActionItem(t, r?.name ?? t, r?.icon, void 0), this.part, this.paneCompositePart)),
          pinnedAction: i.add(new KRb(t, this.compositeBar)),
          badgeAction: i.add(new QoI(t, this.compositeBar)),
          store: i
        };
      }
      this.compositeActions.set(t, e);
    }
    return e;
  }
  onDidRegisterViewContainers(t) {
    for (const e of t) {
      this.addComposite(e), this.cachedViewContainers.filter(({
        id: o
      }) => o === e.id)[0] || this.compositeBar.pin(e.id), this.paneCompositePart.getActivePaneComposite()?.getId() === e.id && this.compositeBar.activateComposite(e.id);
      const r = this.viewDescriptorService.getViewContainerModel(e);
      this.updateCompositeBarActionItem(e, r), this.showOrHideViewContainer(e);
      const s = new Pt();
      s.add(r.onDidChangeContainerInfo(() => this.updateCompositeBarActionItem(e, r))), s.add(r.onDidChangeActiveViewDescriptors(() => this.showOrHideViewContainer(e))), this.viewContainerDisposables.set(e.id, s);
    }
  }
  onDidDeregisterViewContainer(t) {
    this.viewContainerDisposables.deleteAndDispose(t.id), this.removeComposite(t.id);
  }
  updateCompositeBarActionItem(t, e) {
    const n = this.toCompositeBarActionItemFrom(e),
      {
        activityAction: i,
        pinnedAction: r
      } = this.getCompositeActions(t.id);
    i.updateCompositeBarActionItem(n), r instanceof KRb && r.setActivity(n), this.options.recomputeSizes && this.compositeBar.recomputeSizes(), this.saveCachedViewContainers();
  }
  toCompositeBarActionItemFrom(t) {
    return this.toCompositeBarActionItem(t.viewContainer.id, t.title, t.icon, t.keybindingId);
  }
  toCompositeBarActionItem(t, e, n, i) {
    let r, s;
    if (this.options.icon) if (st.isUri(n)) {
      s = n;
      const o = Iz(n),
        a = new Bse();
      a.update(o);
      const l = `activity-${t.replace(/\./g, "-")}-${a.digest()}`,
        c = `.monaco-workbench .${this.options.partContainerClass} .monaco-action-bar .action-label.${l}`;
      r = [l, "uri-icon"], soe(c, `
				mask: ${o} no-repeat 50% 50%;
				mask-size: ${this.options.iconSize}px;
				-webkit-mask: ${o} no-repeat 50% 50%;
				-webkit-mask-size: ${this.options.iconSize}px;
				mask-origin: padding;
				-webkit-mask-origin: padding;
			`);
    } else ni.isThemeIcon(n) && (r = ni.asClassNameArray(n));
    return {
      id: t,
      name: e,
      classNames: r,
      iconUrl: s,
      keybindingId: i
    };
  }
  showOrHideViewContainer(t) {
    this.shouldBeHidden(t) ? this.hideComposite(t.id) : (this.addComposite(t), this.paneCompositePart.getActivePaneComposite()?.getId() === t.id && this.compositeBar.activateComposite(t.id));
  }
  shouldBeHidden(t, e) {
    const n = Zo(t) ? this.getViewContainer(t) : t,
      i = Zo(t) ? t : t.id;
    if (n) if (n.hideIfEmpty) {
      if (this.viewService.isViewContainerActive(i)) return !1;
    } else return !1;
    if (!this.hasExtensionsRegistered && !(this.part === "workbench.parts.sidebar" && this.environmentService.remoteAuthority && vw)) {
      if (e = e || this.cachedViewContainers.find(({
        id: r
      }) => r === i), !n && e?.isBuiltin && e?.visible) return !1;
      if (e?.views?.length) return e.views.every(({
        when: r
      }) => !!r && !this.contextKeyService.contextMatchesRules(ft.deserialize(r)));
    }
    return !0;
  }
  addComposite(t) {
    this.compositeBar.addComposite({
      id: t.id,
      name: typeof t.title == "string" ? t.title : t.title.value,
      order: t.order,
      requestedIndex: t.requestedIndex
    });
  }
  hideComposite(t) {
    this.compositeBar.hideComposite(t);
    const e = this.compositeActions.get(t);
    e && (e.store.dispose(), this.compositeActions.delete(t));
  }
  removeComposite(t) {
    this.compositeBar.removeComposite(t);
    const e = this.compositeActions.get(t);
    e && (e.store.dispose(), this.compositeActions.delete(t));
  }
  getPinnedPaneCompositeIds() {
    const t = this.compositeBar.getPinnedComposites().map(e => e.id);
    return this.getViewContainers().filter(e => this.compositeBar.isPinned(e.id)).sort((e, n) => t.indexOf(e.id) - t.indexOf(n.id)).map(e => e.id);
  }
  getVisiblePaneCompositeIds() {
    return this.compositeBar.getVisibleComposites().filter(t => this.paneCompositePart.getActivePaneComposite()?.getId() === t.id || this.compositeBar.isPinned(t.id)).map(t => t.id);
  }
  getPaneCompositeIds() {
    return this.compositeBar.getVisibleComposites().map(t => t.id);
  }
  getContextMenuActions() {
    return this.compositeBar.getContextMenuActions();
  }
  focus(t) {
    this.compositeBar.focus(t);
  }
  layout(t, e) {
    this.compositeBar.layout(new ed(t, e));
  }
  getViewContainer(t) {
    const e = this.viewDescriptorService.getViewContainerById(t);
    return e && this.viewDescriptorService.getViewContainerLocation(e) === this.location ? e : void 0;
  }
  getViewContainers() {
    return this.viewDescriptorService.getViewContainersByLocation(this.location);
  }
  updateCompositeBarItemsFromStorage(t) {
    if (this.pinnedViewContainersValue === this.getStoredPinnedViewContainersValue()) return;
    this._placeholderViewContainersValue = void 0, this._pinnedViewContainersValue = void 0, this._cachedViewContainers = void 0;
    const e = [],
      n = this.compositeBar.getCompositeBarItems();
    for (const i of this.cachedViewContainers) e.push({
      id: i.id,
      name: i.name,
      order: i.order,
      pinned: i.pinned,
      visible: i.visible && !!this.getViewContainer(i.id)
    });
    for (const i of this.getViewContainers()) if (!e.some(({
      id: r
    }) => r === i.id)) {
      const r = n.findIndex(({
        id: s
      }) => s === i.id);
      if (r !== -1) {
        const s = n[r];
        e.splice(r, 0, {
          id: i.id,
          name: typeof i.title == "string" ? i.title : i.title.value,
          order: s.order,
          pinned: s.pinned,
          visible: s.visible
        });
      } else e.push({
        id: i.id,
        name: typeof i.title == "string" ? i.title : i.title.value,
        order: i.order,
        pinned: !0,
        visible: !this.shouldBeHidden(i)
      });
    }
    if (t) for (const i of n) e.find(({
      id: s
    }) => s === i.id) || e.push(i);
    this.compositeBar.setCompositeBarItems(e);
  }
  saveCachedViewContainers() {
    const t = [],
      e = this.compositeBar.getCompositeBarItems();
    for (const n of e) {
      const i = this.getViewContainer(n.id);
      if (i) {
        const r = this.viewDescriptorService.getViewContainerModel(i),
          s = [];
        for (const {
          when: o
        } of r.allViewDescriptors) s.push({
          when: o ? o.serialize() : void 0
        });
        t.push({
          id: n.id,
          name: r.title,
          icon: st.isUri(r.icon) && this.environmentService.remoteAuthority ? void 0 : r.icon,
          views: s,
          pinned: n.pinned,
          order: n.order,
          visible: n.visible,
          isBuiltin: !i.extensionId
        });
      } else t.push({
        id: n.id,
        name: n.name,
        pinned: n.pinned,
        order: n.order,
        visible: !1,
        isBuiltin: !1
      });
    }
    this.storeCachedViewContainersState(t);
  }
  get cachedViewContainers() {
    if (this._cachedViewContainers === void 0) {
      this._cachedViewContainers = this.getPinnedViewContainers();
      for (const t of this.getPlaceholderViewContainers()) {
        const e = this._cachedViewContainers.find(n => n.id === t.id);
        e && (e.visible = t.visible ?? e.visible, e.name = t.name, e.icon = t.themeIcon ? t.themeIcon : t.iconUrl ? st.revive(t.iconUrl) : void 0, st.isUri(e.icon) && this.environmentService.remoteAuthority && (e.icon = void 0), e.views = t.views, e.isBuiltin = t.isBuiltin);
      }
      for (const t of this.getViewContainersWorkspaceState()) {
        const e = this._cachedViewContainers.find(n => n.id === t.id);
        e && (e.visible = t.visible ?? e.visible);
      }
    }
    return this._cachedViewContainers;
  }
  storeCachedViewContainersState(t) {
    const e = this.getPinnedViewContainers();
    this.setPinnedViewContainers(t.map(({
      id: n,
      pinned: i,
      order: r
    }) => ({
      id: n,
      pinned: i,
      visible: !!e.find(({
        id: s
      }) => s === n)?.visible,
      order: r
    }))), this.setPlaceholderViewContainers(t.map(({
      id: n,
      icon: i,
      name: r,
      views: s,
      isBuiltin: o
    }) => ({
      id: n,
      iconUrl: st.isUri(i) ? i : void 0,
      themeIcon: ni.isThemeIcon(i) ? i : void 0,
      name: r,
      isBuiltin: o,
      views: s
    }))), this.setViewContainersWorkspaceState(t.map(({
      id: n,
      visible: i
    }) => ({
      id: n,
      visible: i
    })));
  }
  getPinnedViewContainers() {
    return JSON.parse(this.pinnedViewContainersValue);
  }
  setPinnedViewContainers(t) {
    this.pinnedViewContainersValue = JSON.stringify(t);
  }
  get pinnedViewContainersValue() {
    return this._pinnedViewContainersValue || (this._pinnedViewContainersValue = this.getStoredPinnedViewContainersValue()), this._pinnedViewContainersValue;
  }
  set pinnedViewContainersValue(t) {
    this.pinnedViewContainersValue !== t && (this._pinnedViewContainersValue = t, this.setStoredPinnedViewContainersValue(t));
  }
  getStoredPinnedViewContainersValue() {
    return this.storageService.get(this.options.pinnedViewContainersKey, 0, "[]");
  }
  setStoredPinnedViewContainersValue(t) {
    this.storageService.store(this.options.pinnedViewContainersKey, t, 0, 0);
  }
  getPlaceholderViewContainers() {
    return JSON.parse(this.placeholderViewContainersValue);
  }
  setPlaceholderViewContainers(t) {
    this.placeholderViewContainersValue = JSON.stringify(t);
  }
  get placeholderViewContainersValue() {
    return this._placeholderViewContainersValue || (this._placeholderViewContainersValue = this.getStoredPlaceholderViewContainersValue()), this._placeholderViewContainersValue;
  }
  set placeholderViewContainersValue(t) {
    this.placeholderViewContainersValue !== t && (this._placeholderViewContainersValue = t, this.setStoredPlaceholderViewContainersValue(t));
  }
  getStoredPlaceholderViewContainersValue() {
    return this.storageService.get(this.options.placeholderViewContainersKey, 0, "[]");
  }
  setStoredPlaceholderViewContainersValue(t) {
    this.storageService.store(this.options.placeholderViewContainersKey, t, 0, 1);
  }
  getViewContainersWorkspaceState() {
    return JSON.parse(this.viewContainersWorkspaceStateValue);
  }
  setViewContainersWorkspaceState(t) {
    this.viewContainersWorkspaceStateValue = JSON.stringify(t);
  }
  get viewContainersWorkspaceStateValue() {
    return this._viewContainersWorkspaceStateValue || (this._viewContainersWorkspaceStateValue = this.getStoredViewContainersWorkspaceStateValue()), this._viewContainersWorkspaceStateValue;
  }
  set viewContainersWorkspaceStateValue(t) {
    this.viewContainersWorkspaceStateValue !== t && (this._viewContainersWorkspaceStateValue = t, this.setStoredViewContainersWorkspaceStateValue(t));
  }
  getStoredViewContainersWorkspaceStateValue() {
    return this.storageService.get(this.options.viewContainersWorkspaceStateKey, 1, "[]");
  }
  setStoredViewContainersWorkspaceStateValue(t) {
    this.storageService.store(this.options.viewContainersWorkspaceStateKey, t, 1, 1);
  }
};
fXs = Ae([F(3, _n), F(4, yi), F(5, nd), F(6, KS), F(7, bb), F(8, Dr), F(9, cs), F(10, Td), F(11, Xb)], fXs);
var fjn = class extends mjn {
  constructor(t, e, n, i, r, s) {
    super(t), this.part = e, this.paneCompositePart = n, this.layoutService = i, this.configurationService = r, this.activityService = s, this.lastRun = 0, this.updateActivity(), this._register(this.activityService.onDidChangeActivity(o => {
      !Zo(o) && o.id === this.compositeBarActionItem.id && this.updateActivity();
    }));
  }
  updateCompositeBarActionItem(t) {
    this.compositeBarActionItem = t;
  }
  updateActivity() {
    this.activities = this.activityService.getViewContainerActivities(this.compositeBarActionItem.id);
  }
  async run(t) {
    if (Wte(t) && t.button === 2) return;
    const e = Date.now();
    if (e > this.lastRun && e - this.lastRun < fjn.preventDoubleClickDelay) return;
    this.lastRun = e;
    const n = t && "preserveFocus" in t ? !t.preserveFocus : !0;
    if (this.part === "workbench.parts.activitybar") {
      const i = this.layoutService.isVisible("workbench.parts.sidebar"),
        r = this.paneCompositePart.getActivePaneComposite(),
        s = this.configurationService.getValue("workbench.activityBar.iconClickBehavior");
      if (i && r?.getId() === this.compositeBarActionItem.id) {
        switch (s) {
          case "focus":
            this.paneCompositePart.openPaneComposite(this.compositeBarActionItem.id, n);
            break;
          case "toggle":
          default:
            this.layoutService.setPartHidden(!0, "workbench.parts.sidebar");
            break;
        }
        return;
      }
    }
    return await this.paneCompositePart.openPaneComposite(this.compositeBarActionItem.id, n), this.activate();
  }
};
fjn.preventDoubleClickDelay = 300, fjn = Ae([F(3, Td), F(4, fi), F(5, Ere)], fjn);