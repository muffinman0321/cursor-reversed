var WSe = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this.instantiationService = e, this.contextKeyService = t, this.storageService = n, this.extensionService = i, this._onDidChangeContainer = this._register(new be()), this.onDidChangeContainer = this._onDidChangeContainer.event, this._onDidChangeLocation = this._register(new be()), this.onDidChangeLocation = this._onDidChangeLocation.event, this._onDidChangeContainerLocation = this._register(new be()), this.onDidChangeContainerLocation = this._onDidChangeContainerLocation.event, this.viewContainerModels = this._register(new fo()), this.viewsVisibilityActionDisposables = this._register(new fo()), this.canRegisterViewsVisibilityActions = !1, this._onDidChangeViewContainers = this._register(new be()), this.onDidChangeViewContainers = this._onDidChangeViewContainers.event, this.workbenchCommandRegistry = s, this.logger = new zf(() => r.createLogger(cQi, {
      name: lQi,
      group: $xt
    })), this.activeViewContextKeys = new Map(), this.movableViewContextKeys = new Map(), this.defaultViewLocationContextKeys = new Map(), this.defaultViewContainerLocationContextKeys = new Map(), this.viewContainersRegistry = yn.as(Am.ViewContainersRegistry), this.viewsRegistry = yn.as(Am.ViewsRegistry), this.migrateToViewsCustomizationsStorage(), this.viewContainersCustomLocations = new Map(Object.entries(this.viewCustomizations.viewContainerLocations)), this.viewDescriptorsCustomLocations = new Map(Object.entries(this.viewCustomizations.viewLocations)), this.viewContainerBadgeEnablementStates = new Map(Object.entries(this.viewCustomizations.viewContainerBadgeEnablementStates)), this.viewContainers.forEach(o => this.onDidRegisterViewContainer(o)), this._register(this.viewsRegistry.onViewsRegistered(o => this.onDidRegisterViews(o))), this._register(this.viewsRegistry.onViewsDeregistered(({
      views: o,
      viewContainer: a
    }) => this.onDidDeregisterViews(o, a))), this._register(this.viewsRegistry.onDidChangeContainer(({
      views: o,
      from: a,
      to: c
    }) => this.onDidChangeDefaultContainer(o, a, c))), this._register(this.viewContainersRegistry.onDidRegister(({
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
    })), this._register(this.storageService.onDidChangeValue(0, WSe.VIEWS_CUSTOMIZATIONS, this._store)(() => this.onDidStorageChange())), this.extensionService.whenInstalledExtensionsRegistered().then(() => this.whenExtensionsRegistered());
  }
  get viewContainers() {
    return this.viewContainersRegistry.all;
  }
  migrateToViewsCustomizationsStorage() {
    if (this.storageService.get(WSe.VIEWS_CUSTOMIZATIONS, 0)) return;
    const e = this.storageService.get("views.cachedViewContainerLocations", 0),
      t = this.storageService.get("views.cachedViewPositions", 0);
    if (!e && !t) return;
    const n = e ? JSON.parse(e) : [],
      i = t ? JSON.parse(t) : [],
      r = {
        viewContainerLocations: n.reduce((s, [o, a]) => (s[o] = a, s), {}),
        viewLocations: i.reduce((s, [o, {
          containerId: a
        }]) => (s[o] = a, s), {}),
        viewContainerBadgeEnablementStates: {}
      };
    this.storageService.store(WSe.VIEWS_CUSTOMIZATIONS, JSON.stringify(r), 0, 0), this.storageService.remove("views.cachedViewContainerLocations", 0), this.storageService.remove("views.cachedViewPositions", 0);
  }
  registerGroupedViews(e) {
    for (const [t, n] of e.entries()) {
      const i = this.viewContainersRegistry.get(t);
      if (!i || !this.viewContainerModels.has(i)) {
        if (this.isGeneratedContainerId(t)) {
          const s = this.viewContainersCustomLocations.get(t);
          s !== void 0 && this.registerGeneratedViewContainer(s, t);
        }
        continue;
      }
      const r = n.filter(s => this.getViewContainerModel(i).allViewDescriptors.filter(o => o.id === s.id).length === 0);
      this.addViews(i, r);
    }
  }
  deregisterGroupedViews(e) {
    for (const [t, n] of e.entries()) {
      const i = this.viewContainersRegistry.get(t);
      !i || !this.viewContainerModels.has(i) || this.removeViews(i, n);
    }
  }
  moveOrphanViewsToDefaultLocation() {
    for (const [e, t] of this.viewDescriptorsCustomLocations.entries()) {
      if (this.viewContainersRegistry.get(t)) continue;
      const n = this.viewsRegistry.getViewContainer(e),
        i = this.getViewDescriptorById(e);
      n && i && this.addViews(n, [i]);
    }
  }
  updateContainerTitle(e, t) {
    const n = this.viewContainersRegistry.get(e) ?? null;
    if (!n) return;
    const i = this.viewContainerModels.get(n)?.viewContainerModel;
    i && (n.title = {
      value: t,
      original: t
    }, i.updateContainerInfo());
  }
  whenExtensionsRegistered() {
    this.moveOrphanViewsToDefaultLocation();
    for (const e of [...this.viewContainersCustomLocations.keys()]) this.cleanUpGeneratedViewContainer(e);
    this.saveViewCustomizations();
    for (const [e, t] of this.viewContainerModels) this.registerViewsVisibilityActions(e, t);
    this.canRegisterViewsVisibilityActions = !0;
  }
  onDidRegisterViews(e) {
    this.contextKeyService.bufferChangeEvents(() => {
      e.forEach(({
        views: t,
        viewContainer: n
      }) => {
        const i = this.regroupViews(n.id, t);
        this.registerGroupedViews(i), t.forEach(r => this.getOrCreateMovableViewContextKey(r).set(!!r.canMoveView));
      });
    });
  }
  isGeneratedContainerId(e) {
    return e.startsWith(WSe.COMMON_CONTAINER_ID_PREFIX);
  }
  onDidDeregisterViews(e, t) {
    const n = this.regroupViews(t.id, e);
    this.deregisterGroupedViews(n), this.contextKeyService.bufferChangeEvents(() => {
      e.forEach(i => this.getOrCreateMovableViewContextKey(i).set(!1));
    });
  }
  regroupViews(e, t) {
    const n = new Map();
    for (const i of t) {
      const r = this.viewDescriptorsCustomLocations.get(i.id) ?? e;
      let s = n.get(r);
      s || n.set(r, s = []), s.push(i);
    }
    return n;
  }
  getViewDescriptorById(e) {
    return this.viewsRegistry.getView(e);
  }
  getViewLocationById(e) {
    const t = this.getViewContainerByViewId(e);
    return t === null ? null : this.getViewContainerLocation(t);
  }
  getViewContainerByViewId(e) {
    const t = this.viewDescriptorsCustomLocations.get(e);
    return t ? this.viewContainersRegistry.get(t) ?? null : this.getDefaultContainerById(e);
  }
  getViewContainerLocation(e) {
    const t = this.viewContainersCustomLocations.get(e.id);
    return t !== void 0 ? t : this.getDefaultViewContainerLocation(e);
  }
  getDefaultViewContainerLocation(e) {
    return this.viewContainersRegistry.getViewContainerLocation(e);
  }
  getDefaultContainerById(e) {
    return this.viewsRegistry.getViewContainer(e) ?? null;
  }
  getViewContainerModel(e) {
    return this.getOrRegisterViewContainerModel(e);
  }
  getViewContainerById(e) {
    return this.viewContainersRegistry.get(e) || null;
  }
  getViewContainersByLocation(e) {
    return this.viewContainers.filter(t => this.getViewContainerLocation(t) === e);
  }
  getDefaultViewContainer(e) {
    return this.viewContainersRegistry.getDefaultViewContainer(e);
  }
  moveViewContainerToLocation(e, t, n, i) {
    this.logger.value.trace(`moveViewContainerToLocation: viewContainer:${e.id} location:${t} reason:${i}`), this.moveViewContainerToLocationWithoutSaving(e, t, n), this.saveViewCustomizations();
  }
  getViewContainerBadgeEnablementState(e) {
    return this.viewContainerBadgeEnablementStates.get(e) ?? !0;
  }
  setViewContainerBadgeEnablementState(e, t) {
    this.viewContainerBadgeEnablementStates.set(e, t), this.saveViewCustomizations();
  }
  moveViewToLocation(e, t, n) {
    this.logger.value.trace(`moveViewToLocation: view:${e.id} location:${t} reason:${n}`);
    const i = this.registerGeneratedViewContainer(t);
    this.moveViewsToContainer([e], i);
  }
  moveViewsToContainer(e, t, n, i) {
    if (!e.length) return;
    this.logger.value.trace(`moveViewsToContainer: views:${e.map(o => o.id).join(",")} viewContainer:${t.id} reason:${i}`);
    const r = this.getViewContainerByViewId(e[0].id),
      s = t;
    r && s && r !== s && (this.moveViewsWithoutSaving(e, r, s, n), this.cleanUpGeneratedViewContainer(r.id), this.saveViewCustomizations());
  }
  reset() {
    for (const e of this.viewContainers) {
      const t = this.getViewContainerModel(e);
      for (const r of t.allViewDescriptors) {
        const s = this.getDefaultContainerById(r.id),
          o = this.getViewContainerByViewId(r.id);
        o && s && o !== s && this.moveViewsWithoutSaving([r], o, s);
      }
      const n = this.getDefaultViewContainerLocation(e),
        i = this.getViewContainerLocation(e);
      n !== null && i !== n && this.moveViewContainerToLocationWithoutSaving(e, n), this.cleanUpGeneratedViewContainer(e.id);
    }
    this.viewContainersCustomLocations.clear(), this.viewDescriptorsCustomLocations.clear(), this.saveViewCustomizations();
  }
  isViewContainerRemovedPermanently(e) {
    return this.isGeneratedContainerId(e) && !this.viewContainersCustomLocations.has(e);
  }
  onDidChangeDefaultContainer(e, t, n) {
    const i = e.filter(r => !this.viewDescriptorsCustomLocations.has(r.id) || !this.viewContainers.includes(t) && this.viewDescriptorsCustomLocations.get(r.id) === t.id);
    i.length && this.moveViewsWithoutSaving(i, t, n);
  }
  moveViewsWithoutSaving(e, t, n, i = $nt.Expand) {
    this.removeViews(t, e), this.addViews(n, e, i);
    const r = this.getViewContainerLocation(t),
      s = this.getViewContainerLocation(n);
    if (r !== null && s !== null && r !== s) {
      const o = r,
        a = s;
      this._onDidChangeLocation.fire({
        views: e,
        from: o,
        to: a
      });
    }
    this._onDidChangeContainer.fire({
      views: e,
      from: t,
      to: n
    });
  }
  moveViewContainerToLocationWithoutSaving(e, t, n) {
    const i = this.getViewContainerLocation(e),
      r = t;
    if (i !== r) {
      const s = this.isGeneratedContainerId(e.id),
        o = r === this.getDefaultViewContainerLocation(e);
      if (s || !o ? this.viewContainersCustomLocations.set(e.id, r) : this.viewContainersCustomLocations.delete(e.id), this.getOrCreateDefaultViewContainerLocationContextKey(e).set(s || o), e.requestedIndex = n, i !== null) {
        const a = i;
        this._onDidChangeContainerLocation.fire({
          viewContainer: e,
          from: a,
          to: r
        });
        const c = this.getViewsByContainer(e);
        this._onDidChangeLocation.fire({
          views: c,
          from: a,
          to: r
        });
      }
    }
  }
  cleanUpGeneratedViewContainer(e) {
    if (!this.isGeneratedContainerId(e)) return;
    const t = this.getViewContainerById(e);
    t && this.getViewContainerModel(t)?.allViewDescriptors.length || [...this.viewDescriptorsCustomLocations.values()].includes(e) || (t && this.viewContainersRegistry.deregisterViewContainer(t), this.viewContainersCustomLocations.delete(e), this.viewContainerBadgeEnablementStates.delete(e), this.storageService.remove(p_m(t?.storageId || m_m(e)), 0));
  }
  registerGeneratedViewContainer(e, t) {
    const n = t || this.generateContainerId(e),
      i = this.viewContainersRegistry.registerViewContainer({
        id: n,
        ctorDescriptor: new uc(s7, [n, {
          mergeViewWithContainerWhenSingleView: !0
        }]),
        title: {
          value: k(13339, null),
          original: "User View Container"
        },
        icon: e === 0 ? uQi : void 0,
        storageId: m_m(n),
        hideIfEmpty: !0
      }, e, {
        doNotRegisterOpenCommand: !0
      });
    return this.viewContainersCustomLocations.get(i.id) !== e && this.viewContainersCustomLocations.set(i.id, e), this.getOrCreateDefaultViewContainerLocationContextKey(i).set(!0), i;
  }
  onDidStorageChange() {
    JSON.stringify(this.viewCustomizations) !== this.getStoredViewCustomizationsValue() && this.onDidViewCustomizationsStorageChange();
  }
  onDidViewCustomizationsStorageChange() {
    this._viewCustomizations = void 0;
    const e = new Map(Object.entries(this.viewCustomizations.viewContainerLocations)),
      t = new Map(Object.entries(this.viewCustomizations.viewLocations)),
      n = [],
      i = [];
    for (const [r, s] of e.entries()) {
      const o = this.getViewContainerById(r);
      o ? s !== this.getViewContainerLocation(o) && n.push([o, s]) : this.isGeneratedContainerId(r) && this.registerGeneratedViewContainer(s, r);
    }
    for (const r of this.viewContainers) if (!e.has(r.id)) {
      const s = this.getViewContainerLocation(r),
        o = this.getDefaultViewContainerLocation(r);
      o !== null && s !== o && n.push([r, o]);
    }
    for (const [r, s] of t.entries()) {
      const o = this.getViewDescriptorById(r);
      if (o) {
        const a = this.getViewContainerByViewId(r),
          c = this.viewContainersRegistry.get(s);
        a && c && c !== a && i.push({
          views: [o],
          from: a,
          to: c
        });
      }
    }
    for (const r of this.viewContainers) {
      const s = this.getViewContainerModel(r);
      for (const o of s.allViewDescriptors) if (!t.has(o.id)) {
        const a = this.getViewContainerByViewId(o.id),
          c = this.getDefaultContainerById(o.id);
        a && c && a !== c && i.push({
          views: [o],
          from: a,
          to: c
        });
      }
    }
    for (const [r, s] of n) this.moveViewContainerToLocationWithoutSaving(r, s);
    for (const {
      views: r,
      from: s,
      to: o
    } of i) this.moveViewsWithoutSaving(r, s, o, $nt.Default);
    this.viewContainersCustomLocations = e, this.viewDescriptorsCustomLocations = t;
  }
  generateContainerId(e) {
    return `${WSe.COMMON_CONTAINER_ID_PREFIX}.${Unt(e)}.${zn()}`;
  }
  saveViewCustomizations() {
    const e = {
      viewContainerLocations: {},
      viewLocations: {},
      viewContainerBadgeEnablementStates: {}
    };
    for (const [t, n] of this.viewContainersCustomLocations) {
      const i = this.getViewContainerById(t);
      i && !this.isGeneratedContainerId(t) && n === this.getDefaultViewContainerLocation(i) || (e.viewContainerLocations[t] = n);
    }
    for (const [t, n] of this.viewDescriptorsCustomLocations) {
      const i = this.getViewContainerById(n);
      i && this.getDefaultContainerById(t)?.id === i.id || (e.viewLocations[t] = n);
    }
    for (const [t, n] of this.viewContainerBadgeEnablementStates) n === !1 && (e.viewContainerBadgeEnablementStates[t] = n);
    this.viewCustomizations = e;
  }
  get viewCustomizations() {
    return this._viewCustomizations || (this._viewCustomizations = JSON.parse(this.getStoredViewCustomizationsValue()), this._viewCustomizations.viewContainerLocations = this._viewCustomizations.viewContainerLocations ?? {}, this._viewCustomizations.viewLocations = this._viewCustomizations.viewLocations ?? {}, this._viewCustomizations.viewContainerBadgeEnablementStates = this._viewCustomizations.viewContainerBadgeEnablementStates ?? {}), this._viewCustomizations;
  }
  set viewCustomizations(e) {
    const t = JSON.stringify(e);
    JSON.stringify(this.viewCustomizations) !== t && (this._viewCustomizations = e, this.setStoredViewCustomizationsValue(t));
  }
  getStoredViewCustomizationsValue() {
    return this.storageService.get(WSe.VIEWS_CUSTOMIZATIONS, 0, "{}");
  }
  setStoredViewCustomizationsValue(e) {
    this.storageService.store(WSe.VIEWS_CUSTOMIZATIONS, e, 0, 0);
  }
  getViewsByContainer(e) {
    const t = this.viewsRegistry.getViews(e).filter(n => (this.viewDescriptorsCustomLocations.get(n.id) ?? e.id) === e.id);
    for (const [n, i] of this.viewDescriptorsCustomLocations.entries()) {
      if (i !== e.id || this.viewsRegistry.getViewContainer(n) === e) continue;
      const r = this.getViewDescriptorById(n);
      r && t.push(r);
    }
    return t;
  }
  onDidRegisterViewContainer(e) {
    const t = this.isGeneratedContainerId(e.id) ? !0 : this.getViewContainerLocation(e) === this.getDefaultViewContainerLocation(e);
    this.getOrCreateDefaultViewContainerLocationContextKey(e).set(t), this.getOrRegisterViewContainerModel(e);
  }
  getOrRegisterViewContainerModel(e) {
    let t = this.viewContainerModels.get(e)?.viewContainerModel;
    if (!t) {
      const n = new We();
      t = n.add(this.instantiationService.createInstance(Cga, e)), this.onDidChangeActiveViews({
        added: t.activeViewDescriptors,
        removed: []
      }), t.onDidChangeActiveViewDescriptors(s => this.onDidChangeActiveViews(s), this, n), this.onDidChangeVisibleViews({
        added: [...t.visibleViewDescriptors],
        removed: []
      }), t.onDidAddVisibleViewDescriptors(s => this.onDidChangeVisibleViews({
        added: s.map(({
          viewDescriptor: o
        }) => o),
        removed: []
      }), this, n), t.onDidRemoveVisibleViewDescriptors(s => this.onDidChangeVisibleViews({
        added: [],
        removed: s.map(({
          viewDescriptor: o
        }) => o)
      }), this, n), n.add(en(() => this.viewsVisibilityActionDisposables.deleteAndDispose(e))), n.add(this.registerResetViewContainerAction(e));
      const i = {
        viewContainerModel: t,
        disposables: n,
        dispose: () => n.dispose()
      };
      this.viewContainerModels.set(e, i), this.onDidRegisterViews([{
        views: this.viewsRegistry.getViews(e),
        viewContainer: e
      }]);
      const r = this.getViewsByContainer(e).filter(s => this.getDefaultContainerById(s.id) !== e);
      r.length && (this.addViews(e, r), this.contextKeyService.bufferChangeEvents(() => {
        r.forEach(s => this.getOrCreateMovableViewContextKey(s).set(!!s.canMoveView));
      })), this.canRegisterViewsVisibilityActions && this.registerViewsVisibilityActions(e, i);
    }
    return t;
  }
  onDidDeregisterViewContainer(e) {
    this.viewContainerModels.deleteAndDispose(e), this.viewsVisibilityActionDisposables.deleteAndDispose(e);
  }
  onDidChangeActiveViews({
    added: e,
    removed: t
  }) {
    this.contextKeyService.bufferChangeEvents(() => {
      e.forEach(n => this.getOrCreateActiveViewContextKey(n).set(!0)), t.forEach(n => this.getOrCreateActiveViewContextKey(n).set(!1));
    });
  }
  onDidChangeVisibleViews({
    added: e,
    removed: t
  }) {
    this.contextKeyService.bufferChangeEvents(() => {
      e.forEach(n => this.getOrCreateVisibleViewContextKey(n).set(!0)), t.forEach(n => this.getOrCreateVisibleViewContextKey(n).set(!1));
    });
  }
  registerViewsVisibilityActions(e, {
    viewContainerModel: t,
    disposables: n
  }) {
    this.viewsVisibilityActionDisposables.deleteAndDispose(e), this.viewsVisibilityActionDisposables.set(e, this.registerViewsVisibilityActionsForContainer(t)), n.add(It.any(t.onDidChangeActiveViewDescriptors, t.onDidAddVisibleViewDescriptors, t.onDidRemoveVisibleViewDescriptors, t.onDidMoveVisibleViewDescriptors)(i => {
      this.viewsVisibilityActionDisposables.deleteAndDispose(e), this.viewsVisibilityActionDisposables.set(e, this.registerViewsVisibilityActionsForContainer(t));
    }));
  }
  registerViewsVisibilityActionsForContainer(e) {
    const t = new We();
    return e.activeViewDescriptors.forEach((n, i) => {
      n.remoteAuthority || (t.add(this.workbenchCommandRegistry.registerAction2(class extends nqp {
        constructor() {
          super({
            id: `${n.id}.toggleVisibility`,
            viewPaneContainerId: e.viewContainer.id,
            precondition: n.canToggleVisibility && (!e.isVisible(n.id) || e.visibleViewDescriptors.length > 1) ? he.true() : he.false(),
            toggled: he.has(`${n.id}.visible`),
            title: n.name,
            metadata: {
              description: De(13341, "Toggles the visibility of the {0} view if the view container it is located in is visible", n.name.value)
            },
            menu: [{
              id: njn,
              when: he.equals("viewContainer", e.viewContainer.id),
              order: i
            }, {
              id: Le.ViewContainerTitleContext,
              when: he.equals("viewContainer", e.viewContainer.id),
              order: i,
              group: "1_toggleVisibility"
            }, {
              id: Le.ViewTitleContext,
              when: he.or(...e.visibleViewDescriptors.map(r => he.equals("view", r.id))),
              order: i,
              group: "2_toggleVisibility"
            }]
          });
        }
        async runInViewPaneContainer(r, s) {
          s.toggleViewVisibility(n.id);
        }
      })), t.add(this.workbenchCommandRegistry.registerAction2(class extends nqp {
        constructor() {
          super({
            id: `${n.id}.removeView`,
            viewPaneContainerId: e.viewContainer.id,
            title: k(13340, null, n.name.value),
            metadata: {
              description: De(13342, "Hides the {0} view if it is visible and the view container it is located in is visible", n.name.value)
            },
            precondition: n.canToggleVisibility && (!e.isVisible(n.id) || e.visibleViewDescriptors.length > 1) ? he.true() : he.false(),
            menu: [{
              id: Le.ViewTitleContext,
              when: he.and(he.equals("view", n.id), he.has(`${n.id}.visible`)),
              group: "1_hide",
              order: 1
            }]
          });
        }
        async runInViewPaneContainer(r, s) {
          s.getView(n.id)?.isVisible() && s.toggleViewVisibility(n.id);
        }
      })));
    }), t;
  }
  registerResetViewContainerAction(e) {
    const t = this;
    return this.workbenchCommandRegistry.registerAction2(class extends vt {
      constructor() {
        super({
          id: `${e.id}.resetViewContainerLocation`,
          title: De(13343, "Reset Location"),
          menu: [{
            id: Le.ViewContainerTitleContext,
            group: "1_viewActions",
            when: he.and(he.equals("viewContainer", e.id), he.equals(`${e.id}.defaultViewContainerLocation`, !1))
          }]
        });
      }
      run(i) {
        const r = t.getDefaultViewContainerLocation(e);
        r !== null && t.moveViewContainerToLocation(e, r, void 0, this.desc.id), i.get(Oc).openViewContainer(e.id, !0);
      }
    });
  }
  addViews(e, t, n = $nt.Default) {
    this.contextKeyService.bufferChangeEvents(() => {
      t.forEach(i => {
        const r = this.getDefaultContainerById(i.id) === e;
        this.getOrCreateDefaultViewLocationContextKey(i).set(r), r ? this.viewDescriptorsCustomLocations.delete(i.id) : this.viewDescriptorsCustomLocations.set(i.id, e.id);
      });
    }), this.getViewContainerModel(e).add(t.map(i => ({
      viewDescriptor: i,
      collapsed: n === $nt.Default ? void 0 : !1,
      visible: n === $nt.Default ? void 0 : !0
    })));
  }
  removeViews(e, t) {
    this.contextKeyService.bufferChangeEvents(() => {
      t.forEach(n => {
        this.viewDescriptorsCustomLocations.get(n.id) === e.id && this.viewDescriptorsCustomLocations.delete(n.id), this.getOrCreateDefaultViewLocationContextKey(n).set(!1);
      });
    }), this.getViewContainerModel(e).remove(t);
  }
  getOrCreateActiveViewContextKey(e) {
    const t = `${e.id}.active`;
    let n = this.activeViewContextKeys.get(t);
    return n || (n = new Mt(t, !1).bindTo(this.contextKeyService), this.activeViewContextKeys.set(t, n)), n;
  }
  getOrCreateVisibleViewContextKey(e) {
    const t = `${e.id}.visible`;
    let n = this.activeViewContextKeys.get(t);
    return n || (n = new Mt(t, !1).bindTo(this.contextKeyService), this.activeViewContextKeys.set(t, n)), n;
  }
  getOrCreateMovableViewContextKey(e) {
    const t = `${e.id}.canMove`;
    let n = this.movableViewContextKeys.get(t);
    return n || (n = new Mt(t, !1).bindTo(this.contextKeyService), this.movableViewContextKeys.set(t, n)), n;
  }
  getOrCreateDefaultViewLocationContextKey(e) {
    const t = `${e.id}.defaultViewLocation`;
    let n = this.defaultViewLocationContextKeys.get(t);
    return n || (n = new Mt(t, !1).bindTo(this.contextKeyService), this.defaultViewLocationContextKeys.set(t, n)), n;
  }
  getOrCreateDefaultViewContainerLocationContextKey(e) {
    const t = `${e.id}.defaultViewContainerLocation`;
    let n = this.defaultViewContainerLocationContextKeys.get(t);
    return n || (n = new Mt(t, !1).bindTo(this.contextKeyService), this.defaultViewContainerLocationContextKeys.set(t, n)), n;
  }
};
WSe.VIEWS_CUSTOMIZATIONS = "views.customizations", WSe.COMMON_CONTAINER_ID_PREFIX = "workbench.views.service", WSe = re([C(0, wt), C(1, Tn), C(2, _n), C(3, Ua), C(4, c1), C(5, f4)], WSe), un(ah, WSe, 1), I(), DI(), nt(), us(), Sn(), dn(), ao(), I(), Lr(), Ct(), dn(), nt(), DI(), lo(), aph(), rf(), oc(), us(), I(), Jt(), cw(), tg(), QMe(), Lr(), Ct(), Hr(), we(), Zp(), Ir(), ut(), tc(), I(), Jt(), z1i(), sG(), we(), Zp();
var XBS = ze,
  ZBS = class extends Ee {
    constructor(e, t, n) {
      super(), this.parent = e, this.onDidChange = r => this.findInput.onDidChange(r), this.container = Ze(this.parent, XBS(".quick-input-box")), this.findInput = this._register(new g9t(this.container, void 0, {
        label: "",
        inputBoxStyles: t,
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
    set value(e) {
      this.findInput.setValue(e);
    }
    select(e = null) {
      this.findInput.inputBox.select(e);
    }
    getSelection() {
      return this.findInput.inputBox.getSelection();
    }
    isSelectionAtEnd() {
      return this.findInput.inputBox.isSelectionAtEnd();
    }
    setPlaceholder(e) {
      this.findInput.inputBox.setPlaceHolder(e);
    }
    get placeholder() {
      return this.findInput.inputBox.inputElement.getAttribute("placeholder") || "";
    }
    set placeholder(e) {
      this.findInput.inputBox.setPlaceHolder(e);
    }
    get password() {
      return this.findInput.inputBox.inputElement.type === "password";
    }
    set password(e) {
      this.findInput.inputBox.inputElement.type = e ? "password" : "text";
    }
    set enabled(e) {
      this.findInput.inputBox.inputElement.toggleAttribute("readonly", !e);
    }
    set toggles(e) {
      this.findInput.setAdditionalToggles(e);
    }
    hasFocus() {
      return this.findInput.inputBox.hasFocus();
    }
    setAttribute(e, t) {
      this.findInput.inputBox.inputElement.setAttribute(e, t);
    }
    removeAttribute(e) {
      this.findInput.inputBox.inputElement.removeAttribute(e);
    }
    showDecoration(e) {
      e === Ws.Ignore ? this.findInput.clearMessage() : this.findInput.showMessage({
        type: e === Ws.Info ? ZP.INFO : e === Ws.Warning ? ZP.WARNING : ZP.ERROR,
        content: ""
      });
    }
    stylesForType(e) {
      return this.findInput.inputBox.stylesForType(e === Ws.Info ? ZP.INFO : e === Ws.Warning ? ZP.WARNING : ZP.ERROR);
    }
    setFocus() {
      this.findInput.focus();
    }
    layout() {
      this.findInput.inputBox.layout();
    }
  };
DI(), ro(), nt(), I(), Jt(), eF(), Ct(), GU(), ut(), nt(), Em(), us(), we(), tc(), jg(), Hr(), qn(), dw(), Cse(), g0e(), tg(), yC(), Qt(), zC(), eG(), Rb(), Fnt(), Ls(), Bue(), gn(), ii(), Hp(), Ya(), br();