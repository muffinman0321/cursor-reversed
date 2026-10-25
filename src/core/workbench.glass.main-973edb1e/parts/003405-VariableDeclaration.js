var Z3e = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this.instantiationService = t, this.contextKeyService = e, this.storageService = n, this.extensionService = i, this._onDidChangeContainer = this._register(new Ze()), this.onDidChangeContainer = this._onDidChangeContainer.event, this._onDidChangeLocation = this._register(new Ze()), this.onDidChangeLocation = this._onDidChangeLocation.event, this._onDidChangeContainerLocation = this._register(new Ze()), this.onDidChangeContainerLocation = this._onDidChangeContainerLocation.event, this.viewContainerModels = this._register(new ua()), this.viewsVisibilityActionDisposables = this._register(new ua()), this.canRegisterViewsVisibilityActions = !1, this._onDidChangeViewContainers = this._register(new Ze()), this.onDidChangeViewContainers = this._onDidChangeViewContainers.event, this.workbenchCommandRegistry = s, this.logger = new A1(() => r.createLogger(vss, {
      name: _ss,
      group: usn
    })), this.activeViewContextKeys = new Map(), this.movableViewContextKeys = new Map(), this.defaultViewLocationContextKeys = new Map(), this.defaultViewContainerLocationContextKeys = new Map(), this.viewContainersRegistry = Ui.as(uC.ViewContainersRegistry), this.viewsRegistry = Ui.as(uC.ViewsRegistry), this.migrateToViewsCustomizationsStorage(), this.viewContainersCustomLocations = new Map(Object.entries(this.viewCustomizations.viewContainerLocations)), this.viewDescriptorsCustomLocations = new Map(Object.entries(this.viewCustomizations.viewLocations)), this.viewContainerBadgeEnablementStates = new Map(Object.entries(this.viewCustomizations.viewContainerBadgeEnablementStates)), this.viewContainers.forEach(o => this.onDidRegisterViewContainer(o)), this._register(this.viewsRegistry.onViewsRegistered(o => this.onDidRegisterViews(o))), this._register(this.viewsRegistry.onViewsDeregistered(({
      views: o,
      viewContainer: a
    }) => this.onDidDeregisterViews(o, a))), this._register(this.viewsRegistry.onDidChangeContainer(({
      views: o,
      from: a,
      to: l
    }) => this.onDidChangeDefaultContainer(o, a, l))), this._register(this.viewContainersRegistry.onDidRegister(({
      viewContainer: o
    }) => {
      this.onDidRegisterViewContainer(o);
      const a = this.getViewContainerLocation(o);
      a !== null && this._onDidChangeViewContainers.fire({
        added: [{
          container: o,
          location: a
        }],
        removed: []
      });
    })), this._register(this.viewContainersRegistry.onDidDeregister(({
      viewContainer: o,
      viewContainerLocation: a
    }) => {
      this.onDidDeregisterViewContainer(o), this._onDidChangeViewContainers.fire({
        removed: [{
          container: o,
          location: a
        }],
        added: []
      });
    })), this._register(this.storageService.onDidChangeValue(0, Z3e.VIEWS_CUSTOMIZATIONS, this._store)(() => this.onDidStorageChange())), this.extensionService.whenInstalledExtensionsRegistered().then(() => this.whenExtensionsRegistered());
  }
  get viewContainers() {
    return this.viewContainersRegistry.all;
  }
  migrateToViewsCustomizationsStorage() {
    if (this.storageService.get(Z3e.VIEWS_CUSTOMIZATIONS, 0)) return;
    const t = this.storageService.get("views.cachedViewContainerLocations", 0),
      e = this.storageService.get("views.cachedViewPositions", 0);
    if (!t && !e) return;
    const n = t ? JSON.parse(t) : [],
      i = e ? JSON.parse(e) : [],
      r = {
        viewContainerLocations: n.reduce((s, [o, a]) => (s[o] = a, s), {}),
        viewLocations: i.reduce((s, [o, {
          containerId: a
        }]) => (s[o] = a, s), {}),
        viewContainerBadgeEnablementStates: {}
      };
    this.storageService.store(Z3e.VIEWS_CUSTOMIZATIONS, JSON.stringify(r), 0, 0), this.storageService.remove("views.cachedViewContainerLocations", 0), this.storageService.remove("views.cachedViewPositions", 0);
  }
  registerGroupedViews(t) {
    for (const [e, n] of t.entries()) {
      const i = this.viewContainersRegistry.get(e);
      if (!i || !this.viewContainerModels.has(i)) {
        if (this.isGeneratedContainerId(e)) {
          const s = this.viewContainersCustomLocations.get(e);
          s !== void 0 && this.registerGeneratedViewContainer(s, e);
        }
        continue;
      }
      const r = n.filter(s => this.getViewContainerModel(i).allViewDescriptors.filter(o => o.id === s.id).length === 0);
      this.addViews(i, r);
    }
  }
  deregisterGroupedViews(t) {
    for (const [e, n] of t.entries()) {
      const i = this.viewContainersRegistry.get(e);
      !i || !this.viewContainerModels.has(i) || this.removeViews(i, n);
    }
  }
  moveOrphanViewsToDefaultLocation() {
    for (const [t, e] of this.viewDescriptorsCustomLocations.entries()) {
      if (this.viewContainersRegistry.get(e)) continue;
      const n = this.viewsRegistry.getViewContainer(t),
        i = this.getViewDescriptorById(t);
      n && i && this.addViews(n, [i]);
    }
  }
  updateContainerTitle(t, e) {
    const n = this.viewContainersRegistry.get(t) ?? null;
    if (!n) return;
    const i = this.viewContainerModels.get(n)?.viewContainerModel;
    i && (n.title = {
      value: e,
      original: e
    }, i.updateContainerInfo());
  }
  whenExtensionsRegistered() {
    this.moveOrphanViewsToDefaultLocation();
    for (const t of [...this.viewContainersCustomLocations.keys()]) this.cleanUpGeneratedViewContainer(t);
    this.saveViewCustomizations();
    for (const [t, e] of this.viewContainerModels) this.registerViewsVisibilityActions(t, e);
    this.canRegisterViewsVisibilityActions = !0;
  }
  onDidRegisterViews(t) {
    this.contextKeyService.bufferChangeEvents(() => {
      t.forEach(({
        views: e,
        viewContainer: n
      }) => {
        const i = this.regroupViews(n.id, e);
        this.registerGroupedViews(i), e.forEach(r => this.getOrCreateMovableViewContextKey(r).set(!!r.canMoveView));
      });
    });
  }
  isGeneratedContainerId(t) {
    return t.startsWith(Z3e.COMMON_CONTAINER_ID_PREFIX);
  }
  onDidDeregisterViews(t, e) {
    const n = this.regroupViews(e.id, t);
    this.deregisterGroupedViews(n), this.contextKeyService.bufferChangeEvents(() => {
      t.forEach(i => this.getOrCreateMovableViewContextKey(i).set(!1));
    });
  }
  regroupViews(t, e) {
    const n = new Map();
    for (const i of e) {
      const r = this.viewDescriptorsCustomLocations.get(i.id) ?? t;
      let s = n.get(r);
      s || n.set(r, s = []), s.push(i);
    }
    return n;
  }
  getViewDescriptorById(t) {
    return this.viewsRegistry.getView(t);
  }
  getViewLocationById(t) {
    const e = this.getViewContainerByViewId(t);
    return e === null ? null : this.getViewContainerLocation(e);
  }
  getViewContainerByViewId(t) {
    const e = this.viewDescriptorsCustomLocations.get(t);
    return e ? this.viewContainersRegistry.get(e) ?? null : this.getDefaultContainerById(t);
  }
  getViewContainerLocation(t) {
    const e = this.viewContainersCustomLocations.get(t.id);
    return e !== void 0 ? e : this.getDefaultViewContainerLocation(t);
  }
  getDefaultViewContainerLocation(t) {
    return this.viewContainersRegistry.getViewContainerLocation(t);
  }
  getDefaultContainerById(t) {
    return this.viewsRegistry.getViewContainer(t) ?? null;
  }
  getViewContainerModel(t) {
    return this.getOrRegisterViewContainerModel(t);
  }
  getViewContainerById(t) {
    return this.viewContainersRegistry.get(t) || null;
  }
  getViewContainersByLocation(t) {
    return this.viewContainers.filter(e => this.getViewContainerLocation(e) === t);
  }
  getDefaultViewContainer(t) {
    return this.viewContainersRegistry.getDefaultViewContainer(t);
  }
  moveViewContainerToLocation(t, e, n, i) {
    this.logger.value.trace(`moveViewContainerToLocation: viewContainer:${t.id} location:${e} reason:${i}`), this.moveViewContainerToLocationWithoutSaving(t, e, n), this.saveViewCustomizations();
  }
  getViewContainerBadgeEnablementState(t) {
    return this.viewContainerBadgeEnablementStates.get(t) ?? !0;
  }
  setViewContainerBadgeEnablementState(t, e) {
    this.viewContainerBadgeEnablementStates.set(t, e), this.saveViewCustomizations();
  }
  moveViewToLocation(t, e, n) {
    this.logger.value.trace(`moveViewToLocation: view:${t.id} location:${e} reason:${n}`);
    const i = this.registerGeneratedViewContainer(e);
    this.moveViewsToContainer([t], i);
  }
  moveViewsToContainer(t, e, n, i) {
    if (!t.length) return;
    this.logger.value.trace(`moveViewsToContainer: views:${t.map(o => o.id).join(",")} viewContainer:${e.id} reason:${i}`);
    const r = this.getViewContainerByViewId(t[0].id),
      s = e;
    r && s && r !== s && (this.moveViewsWithoutSaving(t, r, s, n), this.cleanUpGeneratedViewContainer(r.id), this.saveViewCustomizations());
  }
  reset() {
    for (const t of this.viewContainers) {
      const e = this.getViewContainerModel(t);
      for (const r of e.allViewDescriptors) {
        const s = this.getDefaultContainerById(r.id),
          o = this.getViewContainerByViewId(r.id);
        o && s && o !== s && this.moveViewsWithoutSaving([r], o, s);
      }
      const n = this.getDefaultViewContainerLocation(t),
        i = this.getViewContainerLocation(t);
      n !== null && i !== n && this.moveViewContainerToLocationWithoutSaving(t, n), this.cleanUpGeneratedViewContainer(t.id);
    }
    this.viewContainersCustomLocations.clear(), this.viewDescriptorsCustomLocations.clear(), this.saveViewCustomizations();
  }
  isViewContainerRemovedPermanently(t) {
    return this.isGeneratedContainerId(t) && !this.viewContainersCustomLocations.has(t);
  }
  onDidChangeDefaultContainer(t, e, n) {
    const i = t.filter(r => !this.viewDescriptorsCustomLocations.has(r.id) || !this.viewContainers.includes(e) && this.viewDescriptorsCustomLocations.get(r.id) === e.id);
    i.length && this.moveViewsWithoutSaving(i, e, n);
  }
  moveViewsWithoutSaving(t, e, n, i = GTt.Expand) {
    this.removeViews(e, t), this.addViews(n, t, i);
    const r = this.getViewContainerLocation(e),
      s = this.getViewContainerLocation(n);
    if (r !== null && s !== null && r !== s) {
      const o = r,
        a = s;
      this._onDidChangeLocation.fire({
        views: t,
        from: o,
        to: a
      });
    }
    this._onDidChangeContainer.fire({
      views: t,
      from: e,
      to: n
    });
  }
  moveViewContainerToLocationWithoutSaving(t, e, n) {
    const i = this.getViewContainerLocation(t),
      r = e;
    if (i !== r) {
      const s = this.isGeneratedContainerId(t.id),
        o = r === this.getDefaultViewContainerLocation(t);
      if (s || !o ? this.viewContainersCustomLocations.set(t.id, r) : this.viewContainersCustomLocations.delete(t.id), this.getOrCreateDefaultViewContainerLocationContextKey(t).set(s || o), t.requestedIndex = n, i !== null) {
        const a = i;
        this._onDidChangeContainerLocation.fire({
          viewContainer: t,
          from: a,
          to: r
        });
        const l = this.getViewsByContainer(t);
        this._onDidChangeLocation.fire({
          views: l,
          from: a,
          to: r
        });
      }
    }
  }
  cleanUpGeneratedViewContainer(t) {
    if (!this.isGeneratedContainerId(t)) return;
    const e = this.getViewContainerById(t);
    e && this.getViewContainerModel(e)?.allViewDescriptors.length || [...this.viewDescriptorsCustomLocations.values()].includes(t) || (e && this.viewContainersRegistry.deregisterViewContainer(e), this.viewContainersCustomLocations.delete(t), this.viewContainerBadgeEnablementStates.delete(t), this.storageService.remove(ETb(e?.storageId || ITb(t)), 0));
  }
  registerGeneratedViewContainer(t, e) {
    const n = e || this.generateContainerId(t),
      i = this.viewContainersRegistry.registerViewContainer({
        id: n,
        ctorDescriptor: new qp(Bpt, [n, {
          mergeViewWithContainerWhenSingleView: !0
        }]),
        title: {
          value: D(13339, null),
          original: "User View Container"
        },
        icon: t === 0 ? bss : void 0,
        storageId: ITb(n),
        hideIfEmpty: !0
      }, t, {
        doNotRegisterOpenCommand: !0
      });
    return this.viewContainersCustomLocations.get(i.id) !== t && this.viewContainersCustomLocations.set(i.id, t), this.getOrCreateDefaultViewContainerLocationContextKey(i).set(!0), i;
  }
  onDidStorageChange() {
    JSON.stringify(this.viewCustomizations) !== this.getStoredViewCustomizationsValue() && this.onDidViewCustomizationsStorageChange();
  }
  onDidViewCustomizationsStorageChange() {
    this._viewCustomizations = void 0;
    const t = new Map(Object.entries(this.viewCustomizations.viewContainerLocations)),
      e = new Map(Object.entries(this.viewCustomizations.viewLocations)),
      n = [],
      i = [];
    for (const [r, s] of t.entries()) {
      const o = this.getViewContainerById(r);
      o ? s !== this.getViewContainerLocation(o) && n.push([o, s]) : this.isGeneratedContainerId(r) && this.registerGeneratedViewContainer(s, r);
    }
    for (const r of this.viewContainers) if (!t.has(r.id)) {
      const s = this.getViewContainerLocation(r),
        o = this.getDefaultViewContainerLocation(r);
      o !== null && s !== o && n.push([r, o]);
    }
    for (const [r, s] of e.entries()) {
      const o = this.getViewDescriptorById(r);
      if (o) {
        const a = this.getViewContainerByViewId(r),
          l = this.viewContainersRegistry.get(s);
        a && l && l !== a && i.push({
          views: [o],
          from: a,
          to: l
        });
      }
    }
    for (const r of this.viewContainers) {
      const s = this.getViewContainerModel(r);
      for (const o of s.allViewDescriptors) if (!e.has(o.id)) {
        const a = this.getViewContainerByViewId(o.id),
          l = this.getDefaultContainerById(o.id);
        a && l && a !== l && i.push({
          views: [o],
          from: a,
          to: l
        });
      }
    }
    for (const [r, s] of n) this.moveViewContainerToLocationWithoutSaving(r, s);
    for (const {
      views: r,
      from: s,
      to: o
    } of i) this.moveViewsWithoutSaving(r, s, o, GTt.Default);
    this.viewContainersCustomLocations = t, this.viewDescriptorsCustomLocations = e;
  }
  generateContainerId(t) {
    return `${Z3e.COMMON_CONTAINER_ID_PREFIX}.${hVt(t)}.${xi()}`;
  }
  saveViewCustomizations() {
    const t = {
      viewContainerLocations: {},
      viewLocations: {},
      viewContainerBadgeEnablementStates: {}
    };
    for (const [e, n] of this.viewContainersCustomLocations) {
      const i = this.getViewContainerById(e);
      i && !this.isGeneratedContainerId(e) && n === this.getDefaultViewContainerLocation(i) || (t.viewContainerLocations[e] = n);
    }
    for (const [e, n] of this.viewDescriptorsCustomLocations) {
      const i = this.getViewContainerById(n);
      i && this.getDefaultContainerById(e)?.id === i.id || (t.viewLocations[e] = n);
    }
    for (const [e, n] of this.viewContainerBadgeEnablementStates) n === !1 && (t.viewContainerBadgeEnablementStates[e] = n);
    this.viewCustomizations = t;
  }
  get viewCustomizations() {
    return this._viewCustomizations || (this._viewCustomizations = JSON.parse(this.getStoredViewCustomizationsValue()), this._viewCustomizations.viewContainerLocations = this._viewCustomizations.viewContainerLocations ?? {}, this._viewCustomizations.viewLocations = this._viewCustomizations.viewLocations ?? {}, this._viewCustomizations.viewContainerBadgeEnablementStates = this._viewCustomizations.viewContainerBadgeEnablementStates ?? {}), this._viewCustomizations;
  }
  set viewCustomizations(t) {
    const e = JSON.stringify(t);
    JSON.stringify(this.viewCustomizations) !== e && (this._viewCustomizations = t, this.setStoredViewCustomizationsValue(e));
  }
  getStoredViewCustomizationsValue() {
    return this.storageService.get(Z3e.VIEWS_CUSTOMIZATIONS, 0, "{}");
  }
  setStoredViewCustomizationsValue(t) {
    this.storageService.store(Z3e.VIEWS_CUSTOMIZATIONS, t, 0, 0);
  }
  getViewsByContainer(t) {
    const e = this.viewsRegistry.getViews(t).filter(n => (this.viewDescriptorsCustomLocations.get(n.id) ?? t.id) === t.id);
    for (const [n, i] of this.viewDescriptorsCustomLocations.entries()) {
      if (i !== t.id || this.viewsRegistry.getViewContainer(n) === t) continue;
      const r = this.getViewDescriptorById(n);
      r && e.push(r);
    }
    return e;
  }
  onDidRegisterViewContainer(t) {
    const e = this.isGeneratedContainerId(t.id) ? !0 : this.getViewContainerLocation(t) === this.getDefaultViewContainerLocation(t);
    this.getOrCreateDefaultViewContainerLocationContextKey(t).set(e), this.getOrRegisterViewContainerModel(t);
  }
  getOrRegisterViewContainerModel(t) {
    let e = this.viewContainerModels.get(t)?.viewContainerModel;
    if (!e) {
      const n = new Pt();
      e = n.add(this.instantiationService.createInstance(GHc, t)), this.onDidChangeActiveViews({
        added: e.activeViewDescriptors,
        removed: []
      }), e.onDidChangeActiveViewDescriptors(s => this.onDidChangeActiveViews(s), this, n), this.onDidChangeVisibleViews({
        added: [...e.visibleViewDescriptors],
        removed: []
      }), e.onDidAddVisibleViewDescriptors(s => this.onDidChangeVisibleViews({
        added: s.map(({
          viewDescriptor: o
        }) => o),
        removed: []
      }), this, n), e.onDidRemoveVisibleViewDescriptors(s => this.onDidChangeVisibleViews({
        added: [],
        removed: s.map(({
          viewDescriptor: o
        }) => o)
      }), this, n), n.add(On(() => this.viewsVisibilityActionDisposables.deleteAndDispose(t))), n.add(this.registerResetViewContainerAction(t));
      const i = {
        viewContainerModel: e,
        disposables: n,
        dispose: () => n.dispose()
      };
      this.viewContainerModels.set(t, i), this.onDidRegisterViews([{
        views: this.viewsRegistry.getViews(t),
        viewContainer: t
      }]);
      const r = this.getViewsByContainer(t).filter(s => this.getDefaultContainerById(s.id) !== t);
      r.length && (this.addViews(t, r), this.contextKeyService.bufferChangeEvents(() => {
        r.forEach(s => this.getOrCreateMovableViewContextKey(s).set(!!s.canMoveView));
      })), this.canRegisterViewsVisibilityActions && this.registerViewsVisibilityActions(t, i);
    }
    return e;
  }
  onDidDeregisterViewContainer(t) {
    this.viewContainerModels.deleteAndDispose(t), this.viewsVisibilityActionDisposables.deleteAndDispose(t);
  }
  onDidChangeActiveViews({
    added: t,
    removed: e
  }) {
    this.contextKeyService.bufferChangeEvents(() => {
      t.forEach(n => this.getOrCreateActiveViewContextKey(n).set(!0)), e.forEach(n => this.getOrCreateActiveViewContextKey(n).set(!1));
    });
  }
  onDidChangeVisibleViews({
    added: t,
    removed: e
  }) {
    this.contextKeyService.bufferChangeEvents(() => {
      t.forEach(n => this.getOrCreateVisibleViewContextKey(n).set(!0)), e.forEach(n => this.getOrCreateVisibleViewContextKey(n).set(!1));
    });
  }
  registerViewsVisibilityActions(t, {
    viewContainerModel: e,
    disposables: n
  }) {
    this.viewsVisibilityActionDisposables.deleteAndDispose(t), this.viewsVisibilityActionDisposables.set(t, this.registerViewsVisibilityActionsForContainer(e)), n.add(sn.any(e.onDidChangeActiveViewDescriptors, e.onDidAddVisibleViewDescriptors, e.onDidRemoveVisibleViewDescriptors, e.onDidMoveVisibleViewDescriptors)(i => {
      this.viewsVisibilityActionDisposables.deleteAndDispose(t), this.viewsVisibilityActionDisposables.set(t, this.registerViewsVisibilityActionsForContainer(e));
    }));
  }
  registerViewsVisibilityActionsForContainer(t) {
    const e = new Pt();
    return t.activeViewDescriptors.forEach((n, i) => {
      n.remoteAuthority || (e.add(this.workbenchCommandRegistry.registerAction2(class extends qkb {
        constructor() {
          super({
            id: `${n.id}.toggleVisibility`,
            viewPaneContainerId: t.viewContainer.id,
            precondition: n.canToggleVisibility && (!t.isVisible(n.id) || t.visibleViewDescriptors.length > 1) ? ft.true() : ft.false(),
            toggled: ft.has(`${n.id}.visible`),
            title: n.name,
            metadata: {
              description: xt(13341, "Toggles the visibility of the {0} view if the view container it is located in is visible", n.name.value)
            },
            menu: [{
              id: WKs,
              when: ft.equals("viewContainer", t.viewContainer.id),
              order: i
            }, {
              id: Nt.ViewContainerTitleContext,
              when: ft.equals("viewContainer", t.viewContainer.id),
              order: i,
              group: "1_toggleVisibility"
            }, {
              id: Nt.ViewTitleContext,
              when: ft.or(...t.visibleViewDescriptors.map(r => ft.equals("view", r.id))),
              order: i,
              group: "2_toggleVisibility"
            }]
          });
        }
        async runInViewPaneContainer(r, s) {
          s.toggleViewVisibility(n.id);
        }
      })), e.add(this.workbenchCommandRegistry.registerAction2(class extends qkb {
        constructor() {
          super({
            id: `${n.id}.removeView`,
            viewPaneContainerId: t.viewContainer.id,
            title: D(13340, null, n.name.value),
            metadata: {
              description: xt(13342, "Hides the {0} view if it is visible and the view container it is located in is visible", n.name.value)
            },
            precondition: n.canToggleVisibility && (!t.isVisible(n.id) || t.visibleViewDescriptors.length > 1) ? ft.true() : ft.false(),
            menu: [{
              id: Nt.ViewTitleContext,
              when: ft.and(ft.equals("view", n.id), ft.has(`${n.id}.visible`)),
              group: "1_hide",
              order: 1
            }]
          });
        }
        async runInViewPaneContainer(r, s) {
          s.getView(n.id)?.isVisible() && s.toggleViewVisibility(n.id);
        }
      })));
    }), e;
  }
  registerResetViewContainerAction(t) {
    const e = this;
    return this.workbenchCommandRegistry.registerAction2(class extends ln {
      constructor() {
        super({
          id: `${t.id}.resetViewContainerLocation`,
          title: xt(13343, "Reset Location"),
          menu: [{
            id: Nt.ViewContainerTitleContext,
            group: "1_viewActions",
            when: ft.and(ft.equals("viewContainer", t.id), ft.equals(`${t.id}.defaultViewContainerLocation`, !1))
          }]
        });
      }
      run(i) {
        const r = e.getDefaultViewContainerLocation(t);
        r !== null && e.moveViewContainerToLocation(t, r, void 0, this.desc.id), i.get(bb).openViewContainer(t.id, !0);
      }
    });
  }
  addViews(t, e, n = GTt.Default) {
    this.contextKeyService.bufferChangeEvents(() => {
      e.forEach(i => {
        const r = this.getDefaultContainerById(i.id) === t;
        this.getOrCreateDefaultViewLocationContextKey(i).set(r), r ? this.viewDescriptorsCustomLocations.delete(i.id) : this.viewDescriptorsCustomLocations.set(i.id, t.id);
      });
    }), this.getViewContainerModel(t).add(e.map(i => ({
      viewDescriptor: i,
      collapsed: n === GTt.Default ? void 0 : !1,
      visible: n === GTt.Default ? void 0 : !0
    })));
  }
  removeViews(t, e) {
    this.contextKeyService.bufferChangeEvents(() => {
      e.forEach(n => {
        this.viewDescriptorsCustomLocations.get(n.id) === t.id && this.viewDescriptorsCustomLocations.delete(n.id), this.getOrCreateDefaultViewLocationContextKey(n).set(!1);
      });
    }), this.getViewContainerModel(t).remove(e);
  }
  getOrCreateActiveViewContextKey(t) {
    const e = `${t.id}.active`;
    let n = this.activeViewContextKeys.get(e);
    return n || (n = new pn(e, !1).bindTo(this.contextKeyService), this.activeViewContextKeys.set(e, n)), n;
  }
  getOrCreateVisibleViewContextKey(t) {
    const e = `${t.id}.visible`;
    let n = this.activeViewContextKeys.get(e);
    return n || (n = new pn(e, !1).bindTo(this.contextKeyService), this.activeViewContextKeys.set(e, n)), n;
  }
  getOrCreateMovableViewContextKey(t) {
    const e = `${t.id}.canMove`;
    let n = this.movableViewContextKeys.get(e);
    return n || (n = new pn(e, !1).bindTo(this.contextKeyService), this.movableViewContextKeys.set(e, n)), n;
  }
  getOrCreateDefaultViewLocationContextKey(t) {
    const e = `${t.id}.defaultViewLocation`;
    let n = this.defaultViewLocationContextKeys.get(e);
    return n || (n = new pn(e, !1).bindTo(this.contextKeyService), this.defaultViewLocationContextKeys.set(e, n)), n;
  }
  getOrCreateDefaultViewContainerLocationContextKey(t) {
    const e = `${t.id}.defaultViewContainerLocation`;
    let n = this.defaultViewContainerLocationContextKeys.get(e);
    return n || (n = new pn(e, !1).bindTo(this.contextKeyService), this.defaultViewContainerLocationContextKeys.set(e, n)), n;
  }
};
Z3e.VIEWS_CUSTOMIZATIONS = "views.customizations", Z3e.COMMON_CONTAINER_ID_PREFIX = "workbench.views.service", Z3e = Ae([F(0, _n), F(1, Dr), F(2, yi), F(3, nd), F(4, gA), F(5, yV)], Z3e), Cn(KS, Z3e, 1), E(), ED(), kt(), jl(), ur(), Vi(), nu(), E(), fo(), qt(), Vi(), kt(), ED(), kc(), Jsf(), pM(), Ip(), jl(), dNi(), E(), qn(), B3(), FT(), Xnt(), Dmh(), SXt(), fo(), qt(), Oa(), Ve(), rb(), Eo(), Lt(), Gu(), E(), qn(), rna(), Jnt(), Ve(), rb(), cNl();
var zXE = wi,
  VXE = class extends at {
    constructor(t, e, n) {
      super(), this.parent = t, this.onDidChange = r => this.findInput.onDidChange(r), this.container = gr(this.parent, zXE(".quick-input-box")), this.findInput = this._register(new pui(this.container, void 0, {
        label: "",
        inputBoxStyles: e,
        toggleStyles: n
      }));
      const i = this.findInput.inputBox.inputElement;
      i.role = "textbox", i.ariaHasPopup = "menu", i.ariaAutoComplete = "list";
    }
    get onKeyDown() {
      return this.findInput.onKeyDown;
    }
    get onMouseDown() {
      return this.findInput.onMouseDown;
    }
    get value() {
      return this.findInput.getValue();
    }
    set value(t) {
      this.findInput.setValue(t);
    }
    select(t = null) {
      this.findInput.inputBox.select(t);
    }
    getSelection() {
      return this.findInput.inputBox.getSelection();
    }
    isSelectionAtEnd() {
      return this.findInput.inputBox.isSelectionAtEnd();
    }
    setPlaceholder(t) {
      this.findInput.inputBox.setPlaceHolder(t);
    }
    get placeholder() {
      return this.findInput.inputBox.inputElement.getAttribute("placeholder") || "";
    }
    set placeholder(t) {
      this.findInput.inputBox.setPlaceHolder(t);
    }
    get password() {
      return this.findInput.inputBox.inputElement.type === "password";
    }
    set password(t) {
      this.findInput.inputBox.inputElement.type = t ? "password" : "text";
    }
    set enabled(t) {
      this.findInput.inputBox.inputElement.toggleAttribute("readonly", !t);
    }
    set toggles(t) {
      this.findInput.setAdditionalToggles(t);
    }
    hasFocus() {
      return this.findInput.inputBox.hasFocus();
    }
    setAttribute(t, e) {
      this.findInput.inputBox.inputElement.setAttribute(t, e);
    }
    removeAttribute(t) {
      this.findInput.inputBox.inputElement.removeAttribute(t);
    }
    showDecoration(t) {
      t === Wa.Ignore ? this.findInput.clearMessage() : this.findInput.showMessage({
        type: t === Wa.Info ? Eoe.INFO : t === Wa.Warning ? Eoe.WARNING : Eoe.ERROR,
        content: ""
      });
    }
    stylesForType(t) {
      return this.findInput.inputBox.stylesForType(t === Wa.Info ? Eoe.INFO : t === Wa.Warning ? Eoe.WARNING : Eoe.ERROR);
    }
    setFocus() {
      this.findInput.focus();
    }
    layout() {
      this.findInput.inputBox.layout();
    }
  };
dNi(), ED(), Ns(), kt(), E(), qn(), EZ(), qt(), DHe(), Lt(), kt(), g2(), jl(), Ve(), Gu(), iT(), Oa(), Ri(), uM(), rit(), P8t(), FT(), SE(), Sn(), SRg(), cP(), pRe(), x0(), eAn(), Da(), tyn(), Xn(), bi(), Cy(), Qc(), ho();