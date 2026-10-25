var QCr = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super(), this.options = e, this.part = t, this.paneCompositePart = n, this.instantiationService = i, this.storageService = r, this.extensionService = s, this.viewDescriptorService = o, this.viewService = a, this.contextKeyService = c, this.environmentService = l, this.layoutService = u, this.composerEventService = h, this.viewContainerDisposables = this._register(new fo()), this.compositeActions = new Map(), this.hasExtensionsRegistered = !1, this._cachedViewContainers = void 0, this.location = n.partId === "workbench.parts.panel" ? 1 : n.partId === "workbench.parts.auxiliarybar" ? 2 : 0, this.dndHandler = new S2S(this.viewDescriptorService, this.location, this.options.orientation, async (f, v) => (await this.paneCompositePart.openPaneComposite(f, v)) ?? null, (f, v, b) => this.compositeBar.move(f, v, this.options.orientation === p1.VERTICAL ? b?.verticallyBefore : b?.horizontallyBefore), () => this.compositeBar.getCompositeBarItems());
    const p = this.cachedViewContainers.map(f => ({
        id: f.id,
        name: f.name,
        visible: !this.shouldBeHidden(f.id, f),
        order: f.order,
        pinned: f.pinned
      })),
      g = p.filter(f => f.visible).map(f => f.id);
    this.options.initialViewContainersKey && this.storageService.store(this.options.initialViewContainersKey, g, 1, 1), this.compositeBar = this.createCompositeBar(p), this.onDidRegisterViewContainers(this.getViewContainers()), this.registerListeners();
  }
  createCompositeBar(e) {
    return this._register(this.instantiationService.createInstance(Mpa, e, {
      icon: this.options.icon,
      compact: this.options.compact,
      orientation: this.options.orientation,
      activityHoverOptions: this.options.activityHoverOptions,
      preventLoopNavigation: this.options.preventLoopNavigation,
      openComposite: async (t, n) => (await this.paneCompositePart.openPaneComposite(t, !n)) ?? null,
      getActivityAction: t => this.getCompositeActions(t).activityAction,
      getCompositePinnedAction: t => this.getCompositeActions(t).pinnedAction,
      getCompositeBadgeAction: t => this.getCompositeActions(t).badgeAction,
      getOnCompositeClickAction: t => this.getCompositeActions(t).activityAction,
      fillExtraContextMenuActions: (t, n) => this.options.fillExtraContextMenuActions(t, n),
      getContextMenuActionsForComposite: t => this.getContextMenuActionsForComposite(t),
      getDefaultCompositeId: () => this.viewDescriptorService.getDefaultViewContainer(this.location)?.id,
      dndHandler: this.dndHandler,
      compositeSize: this.options.compositeSize,
      overflowActionSize: this.options.overflowActionSize,
      colors: t => this.options.colors(t),
      location: this.location,
      scrollable: this.options.scrollable
    }));
  }
  getContextMenuActionsForComposite(e) {
    const t = [new Jc()],
      n = this.viewDescriptorService.getViewContainerById(e),
      i = this.viewDescriptorService.getDefaultViewContainerLocation(n),
      r = this.viewDescriptorService.getViewContainerLocation(n),
      s = [];
    for (const o of [0, 2, 1]) r !== o && s.push(this.createMoveAction(n, o, i));
    if (t.push(new oN("moveToMenu", k(3870, null), s)), i !== r) t.push(uh({
      id: "resetLocationAction",
      label: k(3871, null),
      run: () => {
        this.viewDescriptorService.moveViewContainerToLocation(n, i, void 0, "resetLocationAction"), this.viewService.openViewContainer(n.id, !0);
      }
    }));else {
      const o = this.viewDescriptorService.getViewContainerModel(n);
      if (o.allViewDescriptors.length === 1) {
        const a = o.allViewDescriptors[0],
          c = this.viewDescriptorService.getDefaultContainerById(a.id);
        c !== n && t.push(uh({
          id: "resetLocationAction",
          label: k(3872, null),
          run: () => {
            this.viewDescriptorService.moveViewsToContainer([a], c, void 0, "resetLocationAction"), this.viewService.openViewContainer(n.id, !0);
          }
        }));
      }
    }
    return t;
  }
  createMoveAction(e, t, n) {
    return uh({
      id: `moveViewContainerTo${t}`,
      label: k(t === 1 ? 3873 : t === 0 ? 3874 : 3875, null),
      run: () => {
        let i;
        t !== n ? i = this.viewDescriptorService.getViewContainersByLocation(t).length : i = void 0, this.viewDescriptorService.moveViewContainerToLocation(e, t, i), this.viewService.openViewContainer(e.id, !0);
      }
    });
  }
  registerListeners() {
    this._register(this.viewDescriptorService.onDidChangeViewContainers(({
      added: e,
      removed: t
    }) => this.onDidChangeViewContainers(e, t))), this._register(this.viewDescriptorService.onDidChangeContainerLocation(({
      viewContainer: e,
      from: t,
      to: n
    }) => this.onDidChangeViewContainerLocation(e, t, n))), this._register(this.paneCompositePart.onDidPaneCompositeOpen(e => this.onDidChangeViewContainerVisibility(e.getId(), !0))), this._register(this.paneCompositePart.onDidPaneCompositeClose(e => this.onDidChangeViewContainerVisibility(e.getId(), !1))), this.extensionService.whenInstalledExtensionsRegistered().then(() => {
      this._store.isDisposed || (this.onDidRegisterExtensions(), this._register(this.compositeBar.onDidChange(() => {
        this.updateCompositeBarItemsFromStorage(!0), this.saveCachedViewContainers();
      })), this._register(this.storageService.onDidChangeValue(0, this.options.pinnedViewContainersKey, this._store)(() => this.updateCompositeBarItemsFromStorage(!1))));
    });
  }
  onDidChangeViewContainers(e, t) {
    t.filter(({
      location: n
    }) => n === this.location).forEach(({
      container: n
    }) => this.onDidDeregisterViewContainer(n)), this.onDidRegisterViewContainers(e.filter(({
      location: n
    }) => n === this.location).map(({
      container: n
    }) => n));
  }
  onDidChangeViewContainerLocation(e, t, n) {
    t === this.location && this.onDidDeregisterViewContainer(e), n === this.location && this.onDidRegisterViewContainers([e]);
  }
  onDidChangeViewContainerVisibility(e, t) {
    t ? this.onDidViewContainerVisible(e) : this.compositeBar.deactivateComposite(e);
  }
  onDidRegisterExtensions() {
    const e = () => {
      for (const {
        id: t
      } of this.cachedViewContainers) {
        const n = this.getViewContainer(t);
        n ? this.showOrHideViewContainer(n) : this.viewDescriptorService.isViewContainerRemovedPermanently(t) ? this.removeComposite(t) : this.hideComposite(t);
      }
      this.saveCachedViewContainers();
    };
    if (this.hasExtensionsRegistered = !0, this.paneCompositePart.partId === "workbench.parts.auxiliarybar" && !this.composerEventService.isComposerViewsServiceInitialized()) {
      const t = this.composerEventService.onDidComposerViewsServiceFinishInitializing(() => {
        e(), t.dispose();
      });
    } else e();
  }
  onDidViewContainerVisible(e) {
    const t = this.getViewContainer(e);
    t && (this.addComposite(t), this.compositeBar.activateComposite(t.id), this.shouldBeHidden(t) && this.viewDescriptorService.getViewContainerModel(t).activeViewDescriptors.length === 0 && this.hideComposite(t.id));
  }
  create(e) {
    return this.compositeBar.create(e);
  }
  getCompositeActions(e) {
    let t = this.compositeActions.get(e);
    if (!t) {
      const n = this.getViewContainer(e),
        i = this._register(new We());
      if (n) {
        const r = this.viewDescriptorService.getViewContainerModel(n);
        t = {
          activityAction: i.add(this.instantiationService.createInstance(Ptn, this.toCompositeBarActionItemFrom(r), this.part, this.paneCompositePart)),
          pinnedAction: i.add(new efm(this.toCompositeBarActionItemFrom(r), this.compositeBar)),
          badgeAction: i.add(new tfm(this.toCompositeBarActionItemFrom(r), this.compositeBar)),
          store: i
        };
      } else {
        const r = this.cachedViewContainers.filter(s => s.id === e)[0];
        t = {
          activityAction: i.add(this.instantiationService.createInstance(C2S, this.toCompositeBarActionItem(e, r?.name ?? e, r?.icon, void 0), this.part, this.paneCompositePart)),
          pinnedAction: i.add(new nfm(e, this.compositeBar)),
          badgeAction: i.add(new T2S(e, this.compositeBar)),
          store: i
        };
      }
      this.compositeActions.set(e, t);
    }
    return t;
  }
  onDidRegisterViewContainers(e) {
    for (const t of e) {
      this.addComposite(t), this.cachedViewContainers.filter(({
        id: o
      }) => o === t.id)[0] || this.compositeBar.pin(t.id), this.paneCompositePart.getActivePaneComposite()?.getId() === t.id && this.compositeBar.activateComposite(t.id);
      const r = this.viewDescriptorService.getViewContainerModel(t);
      this.updateCompositeBarActionItem(t, r), this.showOrHideViewContainer(t);
      const s = new We();
      s.add(r.onDidChangeContainerInfo(() => this.updateCompositeBarActionItem(t, r))), s.add(r.onDidChangeActiveViewDescriptors(() => this.showOrHideViewContainer(t))), this.viewContainerDisposables.set(t.id, s);
    }
  }
  onDidDeregisterViewContainer(e) {
    this.viewContainerDisposables.deleteAndDispose(e.id), this.removeComposite(e.id);
  }
  updateCompositeBarActionItem(e, t) {
    const n = this.toCompositeBarActionItemFrom(t),
      {
        activityAction: i,
        pinnedAction: r
      } = this.getCompositeActions(e.id);
    i.updateCompositeBarActionItem(n), r instanceof nfm && r.setActivity(n), this.options.recomputeSizes && this.compositeBar.recomputeSizes(), this.saveCachedViewContainers();
  }
  toCompositeBarActionItemFrom(e) {
    return this.toCompositeBarActionItem(e.viewContainer.id, e.title, e.icon, e.keybindingId);
  }
  toCompositeBarActionItem(e, t, n, i) {
    let r, s;
    if (this.options.icon) if (Ae.isUri(n)) {
      s = n;
      const o = PE(n),
        a = new Zre();
      a.update(o);
      const c = `activity-${e.replace(/\./g, "-")}-${a.digest()}`,
        l = `.monaco-workbench .${this.options.partContainerClass} .monaco-action-bar .action-label.${c}`;
      r = [c, "uri-icon"], FW(l, `
				mask: ${o} no-repeat 50% 50%;
				mask-size: ${this.options.iconSize}px;
				-webkit-mask: ${o} no-repeat 50% 50%;
				-webkit-mask-size: ${this.options.iconSize}px;
				mask-origin: padding;
				-webkit-mask-origin: padding;
			`);
    } else Ft.isThemeIcon(n) && (r = Ft.asClassNameArray(n));
    return {
      id: e,
      name: t,
      classNames: r,
      iconUrl: s,
      keybindingId: i
    };
  }
  showOrHideViewContainer(e) {
    this.shouldBeHidden(e) ? this.hideComposite(e.id) : (this.addComposite(e), this.paneCompositePart.getActivePaneComposite()?.getId() === e.id && this.compositeBar.activateComposite(e.id));
  }
  shouldBeHidden(e, t) {
    const n = ns(e) ? this.getViewContainer(e) : e,
      i = ns(e) ? e : e.id;
    if (n) if (n.hideIfEmpty) {
      if (this.viewService.isViewContainerActive(i)) return !1;
    } else return !1;
    if (!this.hasExtensionsRegistered && !(this.part === "workbench.parts.sidebar" && this.environmentService.remoteAuthority && rb)) {
      if (t = t || this.cachedViewContainers.find(({
        id: r
      }) => r === i), !n && t?.isBuiltin && t?.visible) return !1;
      if (t?.views?.length) return t.views.every(({
        when: r
      }) => !!r && !this.contextKeyService.contextMatchesRules(he.deserialize(r)));
    }
    return !0;
  }
  addComposite(e) {
    this.compositeBar.addComposite({
      id: e.id,
      name: typeof e.title == "string" ? e.title : e.title.value,
      order: e.order,
      requestedIndex: e.requestedIndex
    });
  }
  hideComposite(e) {
    this.compositeBar.hideComposite(e);
    const t = this.compositeActions.get(e);
    t && (t.store.dispose(), this.compositeActions.delete(e));
  }
  removeComposite(e) {
    this.compositeBar.removeComposite(e);
    const t = this.compositeActions.get(e);
    t && (t.store.dispose(), this.compositeActions.delete(e));
  }
  getPinnedPaneCompositeIds() {
    const e = this.compositeBar.getPinnedComposites().map(t => t.id);
    return this.getViewContainers().filter(t => this.compositeBar.isPinned(t.id)).sort((t, n) => e.indexOf(t.id) - e.indexOf(n.id)).map(t => t.id);
  }
  getVisiblePaneCompositeIds() {
    return this.compositeBar.getVisibleComposites().filter(e => this.paneCompositePart.getActivePaneComposite()?.getId() === e.id || this.compositeBar.isPinned(e.id)).map(e => e.id);
  }
  getPaneCompositeIds() {
    return this.compositeBar.getVisibleComposites().map(e => e.id);
  }
  getContextMenuActions() {
    return this.compositeBar.getContextMenuActions();
  }
  focus(e) {
    this.compositeBar.focus(e);
  }
  layout(e, t) {
    this.compositeBar.layout(new Pc(e, t));
  }
  getViewContainer(e) {
    const t = this.viewDescriptorService.getViewContainerById(e);
    return t && this.viewDescriptorService.getViewContainerLocation(t) === this.location ? t : void 0;
  }
  getViewContainers() {
    return this.viewDescriptorService.getViewContainersByLocation(this.location);
  }
  updateCompositeBarItemsFromStorage(e) {
    if (this.pinnedViewContainersValue === this.getStoredPinnedViewContainersValue()) return;
    this._placeholderViewContainersValue = void 0, this._pinnedViewContainersValue = void 0, this._cachedViewContainers = void 0;
    const t = [],
      n = this.compositeBar.getCompositeBarItems();
    for (const i of this.cachedViewContainers) t.push({
      id: i.id,
      name: i.name,
      order: i.order,
      pinned: i.pinned,
      visible: i.visible && !!this.getViewContainer(i.id)
    });
    for (const i of this.getViewContainers()) if (!t.some(({
      id: r
    }) => r === i.id)) {
      const r = n.findIndex(({
        id: s
      }) => s === i.id);
      if (r !== -1) {
        const s = n[r];
        t.splice(r, 0, {
          id: i.id,
          name: typeof i.title == "string" ? i.title : i.title.value,
          order: s.order,
          pinned: s.pinned,
          visible: s.visible
        });
      } else t.push({
        id: i.id,
        name: typeof i.title == "string" ? i.title : i.title.value,
        order: i.order,
        pinned: !0,
        visible: !this.shouldBeHidden(i)
      });
    }
    if (e) for (const i of n) t.find(({
      id: s
    }) => s === i.id) || t.push(i);
    this.compositeBar.setCompositeBarItems(t);
  }
  saveCachedViewContainers() {
    const e = [],
      t = this.compositeBar.getCompositeBarItems();
    for (const n of t) {
      const i = this.getViewContainer(n.id);
      if (i) {
        const r = this.viewDescriptorService.getViewContainerModel(i),
          s = [];
        for (const {
          when: o
        } of r.allViewDescriptors) s.push({
          when: o ? o.serialize() : void 0
        });
        e.push({
          id: n.id,
          name: r.title,
          icon: Ae.isUri(r.icon) && this.environmentService.remoteAuthority ? void 0 : r.icon,
          views: s,
          pinned: n.pinned,
          order: n.order,
          visible: n.visible,
          isBuiltin: !i.extensionId
        });
      } else e.push({
        id: n.id,
        name: n.name,
        pinned: n.pinned,
        order: n.order,
        visible: !1,
        isBuiltin: !1
      });
    }
    this.storeCachedViewContainersState(e);
  }
  get cachedViewContainers() {
    if (this._cachedViewContainers === void 0) {
      this._cachedViewContainers = this.getPinnedViewContainers();
      for (const e of this.getPlaceholderViewContainers()) {
        const t = this._cachedViewContainers.find(n => n.id === e.id);
        t && (t.visible = e.visible ?? t.visible, t.name = e.name, t.icon = e.themeIcon ? e.themeIcon : e.iconUrl ? Ae.revive(e.iconUrl) : void 0, Ae.isUri(t.icon) && this.environmentService.remoteAuthority && (t.icon = void 0), t.views = e.views, t.isBuiltin = e.isBuiltin);
      }
      for (const e of this.getViewContainersWorkspaceState()) {
        const t = this._cachedViewContainers.find(n => n.id === e.id);
        t && (t.visible = e.visible ?? t.visible);
      }
    }
    return this._cachedViewContainers;
  }
  storeCachedViewContainersState(e) {
    const t = this.getPinnedViewContainers();
    this.setPinnedViewContainers(e.map(({
      id: n,
      pinned: i,
      order: r
    }) => ({
      id: n,
      pinned: i,
      visible: !!t.find(({
        id: s
      }) => s === n)?.visible,
      order: r
    }))), this.setPlaceholderViewContainers(e.map(({
      id: n,
      icon: i,
      name: r,
      views: s,
      isBuiltin: o
    }) => ({
      id: n,
      iconUrl: Ae.isUri(i) ? i : void 0,
      themeIcon: Ft.isThemeIcon(i) ? i : void 0,
      name: r,
      isBuiltin: o,
      views: s
    }))), this.setViewContainersWorkspaceState(e.map(({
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
  setPinnedViewContainers(e) {
    this.pinnedViewContainersValue = JSON.stringify(e);
  }
  get pinnedViewContainersValue() {
    return this._pinnedViewContainersValue || (this._pinnedViewContainersValue = this.getStoredPinnedViewContainersValue()), this._pinnedViewContainersValue;
  }
  set pinnedViewContainersValue(e) {
    this.pinnedViewContainersValue !== e && (this._pinnedViewContainersValue = e, this.setStoredPinnedViewContainersValue(e));
  }
  getStoredPinnedViewContainersValue() {
    return this.storageService.get(this.options.pinnedViewContainersKey, 0, "[]");
  }
  setStoredPinnedViewContainersValue(e) {
    this.storageService.store(this.options.pinnedViewContainersKey, e, 0, 0);
  }
  getPlaceholderViewContainers() {
    return JSON.parse(this.placeholderViewContainersValue);
  }
  setPlaceholderViewContainers(e) {
    this.placeholderViewContainersValue = JSON.stringify(e);
  }
  get placeholderViewContainersValue() {
    return this._placeholderViewContainersValue || (this._placeholderViewContainersValue = this.getStoredPlaceholderViewContainersValue()), this._placeholderViewContainersValue;
  }
  set placeholderViewContainersValue(e) {
    this.placeholderViewContainersValue !== e && (this._placeholderViewContainersValue = e, this.setStoredPlaceholderViewContainersValue(e));
  }
  getStoredPlaceholderViewContainersValue() {
    return this.storageService.get(this.options.placeholderViewContainersKey, 0, "[]");
  }
  setStoredPlaceholderViewContainersValue(e) {
    this.storageService.store(this.options.placeholderViewContainersKey, e, 0, 1);
  }
  getViewContainersWorkspaceState() {
    return JSON.parse(this.viewContainersWorkspaceStateValue);
  }
  setViewContainersWorkspaceState(e) {
    this.viewContainersWorkspaceStateValue = JSON.stringify(e);
  }
  get viewContainersWorkspaceStateValue() {
    return this._viewContainersWorkspaceStateValue || (this._viewContainersWorkspaceStateValue = this.getStoredViewContainersWorkspaceStateValue()), this._viewContainersWorkspaceStateValue;
  }
  set viewContainersWorkspaceStateValue(e) {
    this.viewContainersWorkspaceStateValue !== e && (this._viewContainersWorkspaceStateValue = e, this.setStoredViewContainersWorkspaceStateValue(e));
  }
  getStoredViewContainersWorkspaceStateValue() {
    return this.storageService.get(this.options.viewContainersWorkspaceStateKey, 1, "[]");
  }
  setStoredViewContainersWorkspaceStateValue(e) {
    this.storageService.store(this.options.viewContainersWorkspaceStateKey, e, 1, 1);
  }
};
QCr = re([C(3, wt), C(4, _n), C(5, Ua), C(6, ah), C(7, Oc), C(8, Tn), C(9, nr), C(10, Vc), C(11, Qy)], QCr);
var Ptn = class extends Dtn {
  constructor(e, t, n, i, r, s) {
    super(e), this.part = t, this.paneCompositePart = n, this.layoutService = i, this.configurationService = r, this.activityService = s, this.lastRun = 0, this.updateActivity(), this._register(this.activityService.onDidChangeActivity(o => {
      !ns(o) && o.id === this.compositeBarActionItem.id && this.updateActivity();
    }));
  }
  updateCompositeBarActionItem(e) {
    this.compositeBarActionItem = e;
  }
  updateActivity() {
    this.activities = this.activityService.getViewContainerActivities(this.compositeBarActionItem.id);
  }
  async run(e) {
    if (k6(e) && e.button === 2) return;
    const t = Date.now();
    if (t > this.lastRun && t - this.lastRun < Ptn.preventDoubleClickDelay) return;
    this.lastRun = t;
    const n = e && "preserveFocus" in e ? !e.preserveFocus : !0;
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
Ptn.preventDoubleClickDelay = 300, Ptn = re([C(3, Vc), C(4, qt), C(5, MB)], Ptn);