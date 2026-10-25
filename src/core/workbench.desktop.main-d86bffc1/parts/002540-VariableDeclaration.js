var PWe = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.editorGroupsService = e, this.instantiationService = t, this.layoutService = n, this.storageService = i, this._partDisposables = this._register(new on()), this._partRegistration = this._register(new on()), this._onDidCreate = this._register(new be()), this.onDidCreate = this._onDidCreate.event, this._onDidDispose = this._register(new be()), this.onDidDispose = this._onDidDispose.event;
  }
  loadState() {
    return this.storageService.getObject(PWe.STORAGE_KEY, 1);
  }
  saveState(e) {
    this.storageService.store(PWe.STORAGE_KEY, e, 1, 1);
  }
  loadLastActivePart() {
    return this.storageService.get(PWe.LAST_ACTIVE_PART_STORAGE_KEY, 1, "main") === "embedded" ? "embedded" : "main";
  }
  saveLastActivePart(e) {
    this.storageService.store(PWe.LAST_ACTIVE_PART_STORAGE_KEY, e, 1, 1);
  }
  findOrCreateHostContainer() {
    if (this._embeddedPartHostContainer && this._embeddedPartHostContainer.isConnected) return this._embeddedPartHostContainer;
    const e = rn.document.querySelector(".part.auxiliarybar");
    if (!e) return;
    const t = e.querySelector(".content");
    if (!t) return;
    let n = t.querySelector(".embedded-aux-bar-editor-container");
    return n || (n = ze(".embedded-aux-bar-editor-container"), n.style.position = "absolute", n.style.top = "0", n.style.left = "0", n.style.right = "0", n.style.bottom = "0", t.appendChild(n)), this._embeddedPartHostContainer = n, n;
  }
  ensurePart() {
    if (this._part) return !0;
    const e = this.findOrCreateHostContainer();
    return e ? (this.getOrCreatePart(e), !!this._part) : !1;
  }
  getOrCreatePart(e) {
    if (this._part) {
      const o = this._part.getEmbeddedContainer();
      return o && !o.isConnected && e.appendChild(o), this._part;
    }
    this._embeddedPartHostContainer = e;
    const t = new We();
    this._partDisposables.value = t;
    const n = this.loadState(),
      i = !!n && this.loadLastActivePart() === "embedded",
      r = ze(".part.editor.embedded-aux-bar-editor", {
        role: "main"
      });
    r.style.position = "relative", r.style.width = "100%", r.style.height = "100%", e.appendChild(r);
    const s = this.editorGroupsService;
    if (this._part = t.add(this.instantiationService.createInstance(gen, s, n, o => this.saveState(o))), t.add(this._part.onDidFocus(() => {
      this.saveLastActivePart("embedded");
    })), this._partRegistration.value = s.registerPart(this._part), this._part.create(r), i) {
      const o = this._part;
      o.whenRestored.then(() => {
        this._part !== o || o.activeGroup.isEmpty || o.activeGroup.focus();
      });
    }
    return this._onDidCreate.fire(this._part), this._part;
  }
  getPart() {
    return this._part;
  }
  hasGroups() {
    return !!this._part && this._part.count > 0;
  }
  getFirstGroup() {
    if (!(!this._part || this._part.count === 0)) return this._part.groups[0];
  }
  disposePart() {
    this._part && this._part.close();
    try {
      this._partDisposables.clear();
    } finally {
      this._partRegistration.clear();
    }
    this._part = void 0, this._embeddedPartHostContainer && (this._embeddedPartHostContainer.remove(), this._embeddedPartHostContainer = void 0), this._onDidDispose.fire();
  }
  forceLayout() {
    if (!this._part || !this._embeddedPartHostContainer) return;
    const e = this._embeddedPartHostContainer.getBoundingClientRect();
    e.width <= 0 || e.height <= 0 || this._part.layout(e.width, e.height, e.top, e.left);
  }
  dispose() {
    this.disposePart(), super.dispose();
  }
};
PWe.STORAGE_KEY = "workbench.parts.embeddedAuxBarEditor.state", PWe.LAST_ACTIVE_PART_STORAGE_KEY = "workbench.parts.embeddedAuxBarEditor.lastActivePart", PWe = re([C(0, ys), C(1, wt), C(2, Vc), C(3, _n)], PWe), Ks(), xo();
var AOe = class extends jia {
  constructor(e, t, n, i, r, s) {
    super("workbench.editorParts", n, t), this.instantiationService = e, this.storageService = t, this.auxiliaryWindowService = i, this.contextKeyService = r, this.experimentService = s, this.mapPartToInstantiationService = new Map(), this._onDidCreateAuxiliaryEditorPart = this._register(new be()), this.onDidCreateAuxiliaryEditorPart = this._onDidCreateAuxiliaryEditorPart.event, this.workspaceMemento = this.getMemento(1, 0), this._isReady = !1, this.whenReadyPromise = new $p(), this.whenReady = this.whenReadyPromise.p, this.whenRestoredPromise = new $p(), this.whenRestored = this.whenRestoredPromise.p, this.editorWorkingSets = (() => {
      const o = this.storageService.get(AOe.EDITOR_WORKING_SETS_STORAGE_KEY, 1);
      return o ? JSON.parse(o) : [];
    })(), this._onDidActiveGroupChange = this._register(new be()), this.onDidChangeActiveGroup = this._onDidActiveGroupChange.event, this._onDidAddGroup = this._register(new be()), this.onDidAddGroup = this._onDidAddGroup.event, this._onDidRemoveGroup = this._register(new be()), this.onDidRemoveGroup = this._onDidRemoveGroup.event, this._onDidMoveGroup = this._register(new be()), this.onDidMoveGroup = this._onDidMoveGroup.event, this._onDidActivateGroup = this._register(new be()), this.onDidActivateGroup = this._onDidActivateGroup.event, this._onDidChangeGroupIndex = this._register(new be()), this.onDidChangeGroupIndex = this._onDidChangeGroupIndex.event, this._onDidChangeGroupLocked = this._register(new be()), this.onDidChangeGroupLocked = this._onDidChangeGroupLocked.event, this._onDidChangeGroupMaximized = this._register(new be()), this.onDidChangeGroupMaximized = this._onDidChangeGroupMaximized.event, this.globalContextKeys = new Map(), this.scopedContextKeys = new Map(), this.contextKeyProviders = new Map(), this.registeredContextKeys = new Map(), this.contextKeyProviderDisposables = this._register(new fo()), this.mainPart = this._register(this.createMainEditorPart()), this._register(this.registerPart(this.mainPart)), this.mostRecentActiveParts = [this.mainPart], this.restoreParts(), this.registerListeners();
  }
  registerListeners() {
    this._register(this.onDidChangeMementoValue(1, this._store)(e => this.onDidChangeMementoState(e))), this.whenReady.then(() => this.registerGroupsContextKeyListeners());
  }
  createMainEditorPart() {
    return this.instantiationService.createInstance(pra, this);
  }
  getScopedInstantiationService(e) {
    return e === this.mainPart && (this.mapPartToInstantiationService.has(e.windowId) || this.instantiationService.invokeFunction(t => {
      const n = t.get(hn);
      this.mapPartToInstantiationService.set(e.windowId, this._register(this.instantiationService.createChild(new wy([hn, n.createScoped("main", this._store)]))));
    })), this.mapPartToInstantiationService.get(e.windowId) ?? this.instantiationService;
  }
  async createAuxiliaryEditorPart(e) {
    const {
      part: t,
      instantiationService: n,
      disposables: i
    } = await this.instantiationService.createInstance(tAt, this).create(this.getGroupsLabel(this._parts.size), e);
    return this.mapPartToInstantiationService.set(t.windowId, n), i.add(en(() => this.mapPartToInstantiationService.delete(t.windowId))), this._onDidAddGroup.fire(t.activeGroup), this._onDidCreateAuxiliaryEditorPart.fire(t), t;
  }
  registerPart(e) {
    const t = this._register(new We());
    return t.add(super.registerPart(e)), this.registerEditorPartListeners(e, t), t;
  }
  unregisterPart(e) {
    super.unregisterPart(e), this.parts.forEach((t, n) => {
      t !== this.mainPart && t.notifyGroupsLabelChange(this.getGroupsLabel(n));
    });
  }
  registerEditorPartListeners(e, t) {
    t.add(e.onDidFocus(() => {
      this.doUpdateMostRecentActive(e, !0), this._parts.size > 1 && this._onDidActiveGroupChange.fire(this.activeGroup);
    })), t.add(en(() => this.doUpdateMostRecentActive(e))), t.add(e.onDidChangeActiveGroup(n => this._onDidActiveGroupChange.fire(n))), t.add(e.onDidAddGroup(n => this._onDidAddGroup.fire(n))), t.add(e.onDidRemoveGroup(n => this._onDidRemoveGroup.fire(n))), t.add(e.onDidMoveGroup(n => this._onDidMoveGroup.fire(n))), t.add(e.onDidActivateGroup(n => this._onDidActivateGroup.fire(n))), t.add(e.onDidChangeGroupMaximized(n => this._onDidChangeGroupMaximized.fire(n))), t.add(e.onDidChangeGroupIndex(n => this._onDidChangeGroupIndex.fire(n))), t.add(e.onDidChangeGroupLocked(n => this._onDidChangeGroupLocked.fire(n)));
  }
  doUpdateMostRecentActive(e, t) {
    const n = this.mostRecentActiveParts.indexOf(e);
    n !== -1 && this.mostRecentActiveParts.splice(n, 1), t && this.mostRecentActiveParts.unshift(e);
  }
  getGroupsLabel(e) {
    return k(3697, null, e + 1);
  }
  getPart(e) {
    if (this._parts.size > 1) if (cu(e)) {
      const t = e;
      return this.getPartByDocument(t.ownerDocument);
    } else {
      const t = e;
      let n;
      typeof t == "number" ? n = t : n = t.id;
      for (const i of this._parts) if (i.hasGroup(n)) return i;
    }
    return this.mainPart;
  }
  get isReady() {
    return this._isReady;
  }
  async restoreParts() {
    if (await this.mainPart.whenReady, this.mainPart.willRestoreState) {
      const t = this.loadState();
      t && (await this.restoreState(t));
    }
    this.mostRecentActiveParts.at(0)?.activeGroup.focus(), this._isReady = !0, this.whenReadyPromise.complete(), await Promise.allSettled(this.parts.map(t => t.whenRestored)), this.whenRestoredPromise.complete();
  }
  loadState() {
    return this.workspaceMemento[AOe.EDITOR_PARTS_UI_STATE_STORAGE_KEY];
  }
  saveState() {
    const e = this.createState();
    e.auxiliary.length === 0 ? delete this.workspaceMemento[AOe.EDITOR_PARTS_UI_STATE_STORAGE_KEY] : this.workspaceMemento[AOe.EDITOR_PARTS_UI_STATE_STORAGE_KEY] = e;
  }
  createState() {
    const e = this.mostRecentActiveParts.map(t => this.parts.indexOf(t));
    return {
      auxiliary: this.parts.filter(t => t !== this.mainPart && !(t instanceof gen)).filter(t => t.groups.some(n => n.count > 0)).map(t => {
        const n = this.auxiliaryWindowService.getWindow(t.windowId);
        return {
          state: t.createState(),
          ...n?.createState()
        };
      }),
      mru: e
    };
  }
  async restoreState(e) {
    const t = aI(this.storageService, this.experimentService),
      n = e.auxiliary.filter(i => this.extractGroupsFromSerializedGrid(i.state?.serializedGrid?.root).some(s => s.editors?.length ? (t ? s.editors : s.editors.filter(a => a.id !== sN)).length > 0 : !1));
    if (n.length) {
      const i = [];
      for (const r of n) i.push(this.createAuxiliaryEditorPart(r));
      await Promise.allSettled(i), e.mru.length === this.parts.length ? this.mostRecentActiveParts = e.mru.map(r => this.parts[r]) : this.mostRecentActiveParts = [...this.parts], await Promise.allSettled(this.parts.map(r => r.whenReady));
    }
  }
  extractGroupsFromSerializedGrid(e) {
    if (!e) return [];
    if (e.type === "leaf") return Mvr(e.data) ? [e.data] : [];
    const t = [];
    for (const n of e.data) t.push(...this.extractGroupsFromSerializedGrid(n));
    return t;
  }
  get hasRestorableState() {
    return this.parts.some(e => e.hasRestorableState);
  }
  onDidChangeMementoState(e) {
    if (e.external && e.scope === 1) {
      this.reloadMemento(e.scope);
      const t = this.loadState();
      t && this.applyState(t);
    }
  }
  async applyState(e) {
    for (const t of this.parts) {
      if (t === this.mainPart) continue;
      for (const i of t.getGroups(1)) await i.closeAllEditors({
        excludeConfirming: !0
      });
      if (!t.close()) return !1;
    }
    return e !== "empty" && (await this.restoreState(e)), !0;
  }
  saveWorkingSet(e) {
    const t = {
      id: zn(),
      name: e,
      main: this.mainPart.createState(),
      auxiliary: this.createState()
    };
    return this.editorWorkingSets.push(t), this.saveWorkingSets(), {
      id: t.id,
      name: t.name
    };
  }
  getWorkingSets() {
    return this.editorWorkingSets.map(e => ({
      id: e.id,
      name: e.name
    }));
  }
  deleteWorkingSet(e) {
    const t = this.indexOfWorkingSet(e);
    typeof t == "number" && (this.editorWorkingSets.splice(t, 1), this.saveWorkingSets());
  }
  async applyWorkingSet(e, t) {
    let n;
    if (e === "empty" ? n = "empty" : n = this.editorWorkingSets[this.indexOfWorkingSet(e) ?? -1], !n || !(await this.applyState(n === "empty" ? n : n.auxiliary))) return !1;
    if (await this.mainPart.applyState(n === "empty" ? n : n.main, t), !t?.preserveFocus) {
      const r = this.mostRecentActiveParts.at(0);
      r && (await r.whenReady, r.activeGroup.focus());
    }
    return !0;
  }
  indexOfWorkingSet(e) {
    for (let t = 0; t < this.editorWorkingSets.length; t++) if (this.editorWorkingSets[t].id === e.id) return t;
  }
  saveWorkingSets() {
    this.storageService.store(AOe.EDITOR_WORKING_SETS_STORAGE_KEY, JSON.stringify(this.editorWorkingSets), 1, 1);
  }
  get activePart() {
    const e = _C(),
      t = this.parts.filter(n => n.element?.ownerDocument === e);
    return t.length > 1 ? this.mostRecentActiveParts.find(n => n.element?.ownerDocument === e) ?? t[0] : super.activePart;
  }
  get activeGroup() {
    return this.activePart.activeGroup;
  }
  get sideGroup() {
    return this.activePart.sideGroup;
  }
  get groups() {
    return this.getGroups();
  }
  get count() {
    return this.groups.length;
  }
  getGroups(e = 0) {
    if (this._parts.size > 1) {
      let t;
      switch (e) {
        case 2:
        case 0:
          t = this.parts;
          break;
        case 1:
          t = eg([...this.mostRecentActiveParts, ...this.parts]);
          break;
      }
      return t.map(n => n.getGroups(e)).flat();
    }
    return this.mainPart.getGroups(e);
  }
  getGroupsForCrossPartLocationNavigation(e, t, n) {
    if (!t.isChatOnlyEditorPart || n.isEmpty) return e;
    const i = e.filter(r => !r.isEmpty);
    return i.length < 2 ? e : i.every(r => this.getPart(r).isChatOnlyEditorPart) ? i : e;
  }
  getGroup(e) {
    if (this._parts.size > 1) for (const t of this._parts) {
      const n = t.getGroup(e);
      if (n) return n;
    }
    return this.mainPart.getGroup(e);
  }
  assertGroupView(e) {
    let t;
    if (typeof e == "number" ? t = this.getGroup(e) : t = e, !t) throw new Error("Invalid editor group provided!");
    return t;
  }
  activateGroup(e) {
    return this.getPart(e).activateGroup(e);
  }
  getSize(e) {
    return this.getPart(e).getSize(e);
  }
  setSize(e, t) {
    this.getPart(e).setSize(e, t);
  }
  arrangeGroups(e, t = this.activePart.activeGroup) {
    this.getPart(t).arrangeGroups(e, t);
  }
  toggleMaximizeGroup(e = this.activePart.activeGroup) {
    this.getPart(e).toggleMaximizeGroup(e);
  }
  toggleExpandGroup(e = this.activePart.activeGroup) {
    this.getPart(e).toggleExpandGroup(e);
  }
  restoreGroup(e) {
    return this.getPart(e).restoreGroup(e);
  }
  applyLayout(e) {
    this.activePart.applyLayout(e);
  }
  getLayout() {
    return this.activePart.getLayout();
  }
  get orientation() {
    return this.activePart.orientation;
  }
  setGroupOrientation(e) {
    this.activePart.setGroupOrientation(e);
  }
  findGroup(e, t = this.activeGroup, n) {
    const i = this.getPart(t);
    if (this._parts.size > 1) {
      const r = this.getGroups(2);
      if (e.location === 0 || e.location === 1) return e.location === 0 ? r[0] : r[r.length - 1];
      const s = i.findGroup(e, t, !1);
      if (s) return s;
      if (e.location === 2 || e.location === 3) {
        const o = this.assertGroupView(t),
          a = this.getGroupsForCrossPartLocationNavigation(r, i, o),
          c = a.indexOf(o);
        if (e.location === 2) {
          let l = a[c + 1];
          return !l && n && (l = a[0]), l;
        } else {
          let l = a[c - 1];
          return !l && n && (l = a[a.length - 1]), l;
        }
      }
    }
    return i.findGroup(e, t, n);
  }
  addGroup(e, t) {
    return this.getPart(e).addGroup(e, t);
  }
  removeGroup(e) {
    this.getPart(e).removeGroup(e);
  }
  moveGroup(e, t, n) {
    return this.getPart(e).moveGroup(e, t, n);
  }
  mergeGroup(e, t, n) {
    return this.getPart(e).mergeGroup(e, t, n);
  }
  mergeAllGroups(e, t) {
    return this.activePart.mergeAllGroups(e, t);
  }
  copyGroup(e, t, n) {
    return this.getPart(e).copyGroup(e, t, n);
  }
  createEditorDropTarget(e, t) {
    return this.getPart(e).createEditorDropTarget(e, t);
  }
  registerGroupsContextKeyListeners() {
    this._register(this.onDidChangeActiveGroup(() => this.updateGlobalContextKeys())), this.groups.forEach(e => this.registerGroupContextKeyProvidersListeners(e)), this._register(this.onDidAddGroup(e => this.registerGroupContextKeyProvidersListeners(e))), this._register(this.onDidRemoveGroup(e => {
      this.scopedContextKeys.delete(e.id), this.registeredContextKeys.delete(e.id), this.contextKeyProviderDisposables.deleteAndDispose(e.id);
    }));
  }
  updateGlobalContextKeys() {
    const e = this.scopedContextKeys.get(this.activeGroup.id);
    if (e) for (const [t, n] of this.globalContextKeys) {
      const i = e.get(t);
      i ? n.set(i.get()) : n.reset();
    }
  }
  bind(e, t) {
    let n = this.globalContextKeys.get(e.key);
    n || (n = e.bindTo(this.contextKeyService), this.globalContextKeys.set(e.key, n));
    let i = this.scopedContextKeys.get(t.id);
    i || (i = new Map(), this.scopedContextKeys.set(t.id, i));
    let r = i.get(e.key);
    r || (r = e.bindTo(t.scopedContextKeyService), i.set(e.key, r));
    const s = this;
    return {
      get() {
        return r.get();
      },
      set(o) {
        s.activeGroup === t && n.set(o), r.set(o);
      },
      reset() {
        s.activeGroup === t && n.reset(), r.reset();
      }
    };
  }
  registerContextKeyProvider(e) {
    if (this.contextKeyProviders.has(e.contextKey.key) || this.globalContextKeys.has(e.contextKey.key)) throw new Error(`A context key provider for key ${e.contextKey.key} already exists.`);
    this.contextKeyProviders.set(e.contextKey.key, e);
    const t = () => {
      for (const i of this.groups) this.updateRegisteredContextKey(i, e);
    };
    t();
    const n = e.onDidChange?.(() => t());
    return en(() => {
      n?.dispose(), this.globalContextKeys.delete(e.contextKey.key), this.scopedContextKeys.forEach(i => i.delete(e.contextKey.key)), this.contextKeyProviders.delete(e.contextKey.key), this.registeredContextKeys.forEach(i => i.delete(e.contextKey.key));
    });
  }
  registerGroupContextKeyProvidersListeners(e) {
    const t = e.onDidActiveEditorChange(() => {
      for (const n of this.contextKeyProviders.values()) this.updateRegisteredContextKey(e, n);
    });
    this.contextKeyProviderDisposables.set(e.id, t);
  }
  updateRegisteredContextKey(e, t) {
    let n = this.registeredContextKeys.get(e.id);
    n || (n = new Map(), this.registeredContextKeys.set(e.id, n));
    let i = n.get(t.contextKey.key);
    i || (i = this.bind(t.contextKey, e), n.set(t.contextKey.key, i)), i.set(t.getGroupContextKeyValue(e));
  }
  get partOptions() {
    return this.mainPart.partOptions;
  }
  get onDidChangeEditorPartOptions() {
    return this.mainPart.onDidChangeEditorPartOptions;
  }
};
AOe.EDITOR_PARTS_UI_STATE_STORAGE_KEY = "editorparts.state", AOe.EDITOR_WORKING_SETS_STORAGE_KEY = "editor.workingSets", AOe = re([C(0, wt), C(1, _n), C(2, Gr), C(3, den), C(4, Tn), C(5, zr)], AOe), un(ys, AOe, 0), I(), Ct(), Ir(), Mn(), nt(), XC(), I(), e_(), Jt(), Jt(), tg(), OE(), mm(), Rb(), I$(), ro(), zo(), gn(), Si(), we(), Ar(), Ir(), ut(), ID(), ni(), wi(), Sn(), dn(), ka(), yu(), nt(), ao(), xu(), tr(), sd(), Vn(), oc(), us(), di(), Id(), My(), bd(), rNe(), JG(), DN(), Ty(), rl(), I(), Jt(), OE(), we(), Ty(), rl();
var lSr = class extends TM {
  constructor(e, t, n, i, r, s) {
    super(e, t, n), this.getComposerId = i, this.composerService = r, this.composerDataService = s, this.mouseDownListener = this._register(new on()), this.historyWasOpenOnMouseDown = !1;
  }
  render(e) {
    super.render(e), this.mouseDownListener.value = Yt(e, On.MOUSE_DOWN, () => {
      this.historyWasOpenOnMouseDown = this.isHistoryOpen();
    });
  }
  onClick(e, t = !1) {
    const n = this.historyWasOpenOnMouseDown;
    if (this.historyWasOpenOnMouseDown = !1, !n) {
      super.onClick(e, t);
      return;
    }
    Xc.stop(e, !0);
    const i = this.getComposerId(),
      r = i ? this.composerDataService.getHandleIfLoaded(i) : void 0;
    r && this.composerService.hideComposerHistory(r);
  }
  isHistoryOpen() {
    const e = this.getComposerId(),
      t = e ? this.composerDataService.getComposerDataIfLoaded(e) : void 0;
    return !!(t?.shouldShowHistory || t?.shouldShowHistoryEditor);
  }
};
lSr = re([C(4, Hh), C(5, Qs)], lSr), Tg(), ea(), Ks(), O0(), Gc(), $i(), mc(), ep(), I(), Jt(), ow(), xI(), tg(), zo(), Ct(), we(), ut(), mm(), ID(), ni(), Sn(), dn(), ka(), yu(), nt(), ao(), tr(), pr(), Vn(), us(), My(), bd(), ea(), Ks(), mc(), ep(), I(), ut(), I5t(), we(), Ct(), ii(), tg(), XC(), bp(), Jt(), Ir(), mm(), ID(), rf(), Ff();
var N2y = class extends eat {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b) {
    super(v, b, a, t, i), this.notificationService = e, this.storageService = t, this.contextMenuService = n, this.keybindingService = r, this.hoverService = s, this.instantiationService = o, this.registry = c, this.activeCompositeSettingsKey = l, this.defaultCompositeId = u, this.nameForTelemetry = h, this.compositeCSSClass = p, this.titleForegroundColor = g, this.titleBorderColor = f, this.onDidCompositeOpen = this._register(new be()), this.onDidCompositeClose = this._register(new be()), this.mapCompositeToCompositeContainer = new Map(), this.mapActionsBindingToComposite = new Map(), this.instantiatedCompositeItems = new Map(), this.actionsListener = this._register(new on()), this.lastActiveCompositeId = this.shouldPersistState() ? t.get(l, 1, this.defaultCompositeId) : this.defaultCompositeId, this.toolbarHoverDelegate = this._register(PV());
  }
  openComposite(e, t) {
    if (this.activeComposite?.getId() === e) return t && this.activeComposite.focus(), this.activeComposite;
    if (this.element) return this.doOpenComposite(e, t);
  }
  doOpenComposite(e, t = !1) {
    const n = E5t.nextId();
    this.currentCompositeOpenToken = n, this.activeComposite && this.hideActiveComposite(), this.updateTitle(e);
    const i = this.createComposite(e, !0);
    if (!(this.currentCompositeOpenToken !== n || this.activeComposite && this.activeComposite.getId() !== i.getId())) return this.activeComposite?.getId() === i.getId() ? (t && i.focus(), this.onDidCompositeOpen.fire({
      composite: i,
      focus: t
    }), i) : (this.showComposite(i), t && i.focus(), i && this.onDidCompositeOpen.fire({
      composite: i,
      focus: t
    }), i);
  }
  createComposite(e, t) {
    const n = this.instantiatedCompositeItems.get(e);
    if (n) return n.composite;
    const i = this.registry.getComposite(e);
    if (i) {
      const r = new We(),
        s = this,
        o = r.add(new rYo(al(this.progressBar), r.add(new class extends sYo {
          constructor() {
            super(i.id, !!t), this._register(s.onDidCompositeOpen.event(l => this.onScopeOpened(l.composite.getId()))), this._register(s.onDidCompositeClose.event(l => this.onScopeClosed(l.getId())));
          }
        }()))),
        a = r.add(this.instantiationService.createChild(new wy([_2, o]))),
        c = i.instantiate(a);
      return this.instantiatedCompositeItems.set(e, {
        composite: c,
        disposable: r,
        progress: o
      }), r.add(c.onTitleAreaUpdate(() => this.onTitleAreaUpdate(c.getId()), this)), c;
    }
    throw new Error(`Unable to find composite with id ${e}`);
  }
  showComposite(e) {
    if (this.activeComposite = e, this.shouldPersistState()) {
      const o = this.activeComposite.getId();
      o !== this.defaultCompositeId ? this.storageService.store(this.activeCompositeSettingsKey, o, 1, 1) : this.storageService.remove(this.activeCompositeSettingsKey, 1);
    }
    this.lastActiveCompositeId = this.activeComposite.getId();
    let t = this.mapCompositeToCompositeContainer.get(e.getId());
    if (t || (t = ze(".composite"), t.classList.add(...this.compositeCSSClass.split(" ")), t.id = e.getId(), e.create(t), e.updateStyles(), this.mapCompositeToCompositeContainer.set(e.getId(), t)), !this.activeComposite || e.getId() !== this.activeComposite.getId()) return;
    this.getContentArea()?.appendChild(t), Jg(t);
    const i = al(this.toolBar);
    i.actionRunner = e.getActionRunner();
    const r = this.registry.getComposite(e.getId());
    r && r.name !== e.getTitle() && this.updateTitle(e.getId(), e.getTitle());
    let s = this.mapActionsBindingToComposite.get(e.getId());
    s || (s = this.collectCompositeActions(e), this.mapActionsBindingToComposite.set(e.getId(), s)), s(), this.actionsListener.value = i.actionRunner.onDidRun(o => {
      o.error && !Ia(o.error) && this.notificationService.error(o.error);
    }), e.setVisible(!0), !(!this.activeComposite || e.getId() !== this.activeComposite.getId()) && (this.contentAreaSize && e.layout(this.contentAreaSize), this.boundarySashes && e.setBoundarySashes(this.boundarySashes));
  }
  onTitleAreaUpdate(e) {
    const t = this.instantiatedCompositeItems.get(e);
    if (t && this.updateTitle(e, t.composite.getTitle()), this.activeComposite?.getId() === e) {
      const n = this.collectCompositeActions(this.activeComposite);
      this.mapActionsBindingToComposite.set(this.activeComposite.getId(), n), n();
    } else this.mapActionsBindingToComposite.delete(e);
  }
  shouldPersistState() {
    return !0;
  }
  updateTitle(e, t) {
    const n = this.registry.getComposite(e);
    if (!n || !this.titleLabel) return;
    t || (t = n.name);
    const i = this.keybindingService.lookupKeybinding(e);
    this.titleLabel.updateTitle(e, t, i?.getLabel() ?? void 0), al(this.toolBar).setAriaLabel(k(3281, null, t));
  }
  collectCompositeActions(e) {
    const t = e?.getMenuIds(),
      n = e?.getActions().slice(0) || [],
      i = e?.getSecondaryActions().slice(0) || [],
      r = al(this.toolBar);
    return r.context = this.actionsContextProvider(), () => r.setActions(OV(n), OV(i), t);
  }
  getActiveComposite() {
    return this.activeComposite;
  }
  getLastActiveCompositeId() {
    return this.lastActiveCompositeId;
  }
  hideActiveComposite() {
    if (!this.activeComposite) return;
    const e = this.activeComposite;
    this.activeComposite = void 0;
    const t = this.mapCompositeToCompositeContainer.get(e.getId());
    return e.setVisible(!1), t && (t.remove(), xp(t)), this.progressBar?.stop().hide(), this.toolBar && this.collectCompositeActions()(), this.onDidCompositeClose.fire(e), e;
  }
  createTitleArea(e) {
    const t = Ze(e, ze(".composite"));
    t.classList.add("title"), this.titleLabel = this.createTitleLabel(t);
    const n = Ze(t, ze(".title-actions"));
    return this.toolBar = this._register(this.instantiationService.createInstance(MI, n, {
      actionViewItemProvider: (i, r) => this.actionViewItemProvider(i, r),
      orientation: p1.HORIZONTAL,
      getKeyBinding: i => this.keybindingService.lookupKeybinding(i.id),
      anchorAlignmentProvider: () => this.getTitleAreaDropDownAnchorAlignment(),
      toggleMenuTitle: k(3282, null),
      telemetrySource: this.nameForTelemetry,
      hoverDelegate: this.toolbarHoverDelegate
    })), this.collectCompositeActions()(), t;
  }
  createTitleLabel(e) {
    const t = Ze(e, ze(".title-label")),
      n = Ze(t, ze("h2"));
    this.titleLabelElement = n;
    const i = this._register(this.hoverService.setupManagedHover(dh("mouse"), n, "")),
      r = this;
    return {
      updateTitle: (s, o, a) => {
        (!this.activeComposite || this.activeComposite.getId() === s) && (n.textContent !== o && (n.innerText = o), i.update(a ? k(3283, null, o, a) : o));
      },
      updateStyles: () => {
        n.style.color = r.titleForegroundColor && r.getColor(r.titleForegroundColor) || "";
        const s = r.titleBorderColor ? r.getColor(r.titleBorderColor) : void 0;
        e.style.borderBottom = s ? `1px solid ${s}` : "";
      }
    };
  }
  createHeaderArea() {
    return ze(".composite");
  }
  createFooterArea() {
    return ze(".composite");
  }
  updateStyles() {
    super.updateStyles(), al(this.titleLabel).updateStyles();
  }
  actionViewItemProvider(e, t) {
    return this.activeComposite ? this.activeComposite.getActionViewItem(e, t) : ED(this.instantiationService, e, t);
  }
  actionsContextProvider() {
    return this.activeComposite ? this.activeComposite.getActionsContext() : null;
  }
  createContentArea(e) {
    const t = Ze(e, ze(".content"));
    return this.progressBar = this._register(new vIe(t, p0e)), this.progressBar.hide(), t;
  }
  getProgressIndicator(e) {
    const t = this.instantiatedCompositeItems.get(e);
    return t ? t.progress : void 0;
  }
  getTitleAreaDropDownAnchorAlignment() {
    return i7.RIGHT;
  }
  layout(e, t, n, i) {
    super.layout(e, t, n, i), this.contentAreaSize = Pc.lift(super.layoutContents(e, t).contentSize), this.activeComposite?.layout(this.contentAreaSize);
  }
  setBoundarySashes(e) {
    this.boundarySashes = e, this.activeComposite?.setBoundarySashes(e);
  }
  removeComposite(e) {
    if (this.activeComposite?.getId() === e) return !1;
    this.mapCompositeToCompositeContainer.delete(e), this.mapActionsBindingToComposite.delete(e);
    const t = this.instantiatedCompositeItems.get(e);
    return t && (t.composite.dispose(), Oo(t.disposable), this.instantiatedCompositeItems.delete(e)), !0;
  }
  dispose() {
    this.mapCompositeToCompositeContainer.clear(), this.mapActionsBindingToComposite.clear(), this.instantiatedCompositeItems.forEach(e => {
      e.composite.dispose(), Oo(e.disposable);
    }), this.instantiatedCompositeItems.clear(), super.dispose();
  }
};
I(), ut(), tg(), ep(), nt(), we(), I(), ut(), zo(), nt(), tg(), I(), BY(), Jt(), OE(), zo(), gn(), Si(), xo(), Ct(), we(), Ar(), ut(), nhs(), wi(), Sn(), ka(), yu(), nt(), ao(), Na(), pr(), oc(), us(), bd(), I(), Nu(), qm(), $u(), uu(), Jt(), ow(), ro(), zo(), Fo(), Lr(), Si(), xo(), Hr(), hi(), ga(), qn(), Ir(), Qt(), eo(), Cc(), kd(), rr(), wd(), El(), VD(), Gl(), Uu(), ni(), Lp(), wi(), dn(), sf(), ka(), jc(), tf(), Wi(), nt(), ao(), Em(), I(), nt();
var mra = vn("localAgentStorageService");
Xn(), c0(), W_(), tr(), lo(), Xa(), tc(), Na(), aZ(), sd(), Vn(), fv(), di(), x4(), Id(), Nc(), j8(), pEe(), ea(), r7e(), B0(), I(), Su(), Lr(), ya(), Ih(), jl(), Qkt(), $Xe(), Mn(), nt(), di(), rr(), we();
var iKp = vn("symbolContextService");
async function rKp(e) {
  const t = await e(),
    n = new GY(t, ""),
    i = n.references.map(r => r.link);
  return n.dispose(), i;
}
var gra = class {
  constructor(e, t, n) {
    this._textModelService = e, this._workspaceContextService = t, this._languageFeaturesService = n, this.DEFAULT_TIMEOUT = 1e4;
  }
  async getSymbolContextForSymbolAtThisPositionProto({
    symbol: e,
    model: t,
    ctxtInfo: n,
    cancellationOptions: i
  }) {
    const r = new So(),
      s = i?.token ?? r.token,
      o = i?.timeout ?? this.DEFAULT_TIMEOUT;
    let a;
    try {
      t || (a = await this._textModelService.createModelReference(e.uri));
      const c = t ?? a.object.textEditorModel,
        l = new Yn(e.position.lineNumber, e.position.column),
        [u, h, p] = await Promise.all([this.getDefinitions(c, l, s), this.getImplementations(c, l, s), this.getHover(c, l, s)]);
      if (u.length === 0) return;
      const g = this.findOriginalSymbolRange(u),
        f = g ? c.getValueInRange(g) : "",
        v = this.filterImplementations(u, h),
        [b, y] = await Promise.all([this.processSymbols(u, p, f, s), this.processSymbols(v, null, f, s)]);
      return {
        originalSymbolNameAndSymbolRange: {
          name: f,
          range: g ?? new _t(0, 0, 0, 0)
        },
        definitions: b,
        hoverDetails: p ? this.parseHoverDetails(p) : void 0,
        implementations: y
      };
    } finally {
      Mk(r, a);
    }
  }
  async getDefinitions(e, t, n) {
    return rKp(() => s8e(this._languageFeaturesService.definitionProvider, e, t, !1, n));
  }
  async getImplementations(e, t, n) {
    return rKp(() => gLn(this._languageFeaturesService.implementationProvider, e, t, !1, n));
  }
  async getHover(e, t, n) {
    const i = this._languageFeaturesService.hoverProvider.ordered(e);
    for (let r = 0; r < i.length; r += 3) {
      const s = i.slice(r, r + 3),
        a = (await Promise.all(s.map(c => c.provideHover(e, t, n)))).find(c => c !== void 0);
      if (a) return a;
    }
  }
  findOriginalSymbolRange(e) {
    return e.find(t => t.originSelectionRange)?.originSelectionRange;
  }
  filterImplementations(e, t) {
    return t.filter(n => !e.some(i => _t.areIntersecting(i.range, n.range))).slice(0, 10);
  }
  async processSymbols(e, t, n, i) {
    return Promise.all(e.map(async r => {
      let s;
      try {
        s = await this._textModelService.createModelReference(r.uri);
        const o = this.getExpandedRange(r.range, t),
          a = s.object.textEditorModel.getValueInRange(o),
          l = `\`\`\`${s.object.textEditorModel.getLanguageId()}
${a}
\`\`\``;
        return new Nwn({
          relativeWorkspacePath: this._workspaceContextService.asRelativePath(r.uri),
          textInSymbolRange: l,
          symbol: new Lwn({
            name: n,
            range: r.range
          }),
          uriComponents: r.uri
        });
      } finally {
        s?.dispose();
      }
    }));
  }
  getExpandedRange(e, t) {
    return t ? new _t(e.startLineNumber, 1, e.endLineNumber + 4, 1) : new _t(e.startLineNumber - 8, 1, e.endLineNumber + 2, 8);
  }
  parseHoverDetails(e) {
    const t = e.contents[0].value ?? "",
      n = e.contents.slice(1).map(i => i.value);
    return new kms({
      codeDetails: t,
      markdownBlocks: n
    });
  }
};
gra = re([C(0, wc), C(1, ei), C(2, sl)], gra), un(iKp, gra, 1), wo(), dye(), qE(), I(), gn();
var O2y = 5e3;
function F2y(e) {
  return e === "enabled";
}
function B2y(e, t) {
  const n = e.endsWith(`

`) ? "" : e.endsWith(`
`) ? `
` : `

`;
  return `${e}${n}---

${t.markdown}`;
}
function U2y(e) {
  const t = e.path.replace(/\.(md|json)$/i, "");
  return e.with({
    path: `${t}.prompt-quality.json`
  });
}
async function $2y({
  agentHostProviderService: e,
  conversationId: t,
  logService: n,
  logPrefix: i
}) {
  try {
    return await op(e.fetchPromptQualityReport({
      conversationId: t
    }), O2y, () => n.warn(`${i}: agent host did not answer for the prompt-quality report; exporting without it`));
  } catch (r) {
    n.warn(`${i}: prompt-quality report unavailable`, r);
    return;
  }
}
nne(), H2(), NC(), Gc(), $i(), jr(), Ul(), ep(), Vw(), Tu(), vR(), UR(), E1(), rae(), em(), H1h(), NQi(), Z4n(), N_(), I(), E1(), Np(), Md(), Fo(), eo(), dH(), y8();
async function sKp(e, t, n) {
  if (e.version !== 1) throw new Error(`Unsupported export version: ${e.version}`);
  const {
      storageService: i,
      composerService: r,
      composerDataService: s,
      instantiationService: o,
      selectedContextService: a,
      structuredLogService: c
    } = n,
    l = zn(),
    u = e.name || "Chat",
    h = u.match(/^\((\d+)\)\s+(.+)$/),
    p = h ? `(${parseInt(h[1], 10) + 1}) ${h[2]}` : `(1) ${u}`,
    g = ig.fromBinary(iN(e.conversationState).buffer);
  g.goalState = void 0;
  const f = new Map();
  for (const [A, M] of Object.entries(e.blobs)) f.set(A, new Uint8Array(iN(M).buffer));
  const v = {
      getBlob: async (A, M) => {
        const D = f.get(av(M));
        if (!D) throw new Error(`Missing blob in import payload: ${av(M)}`);
        return D;
      },
      hasBlobCached: A => f.has(av(A))
    },
    b = new AN(i, l),
    y = Vh(),
    w = await V7e(g, v);
  await Promise.all(w.map(async A => {
    const M = await v.getBlob(y, A);
    await b.setBlob(y, A, M);
  }));
  const E = await r.createComposer({
    skipSelect: !0,
    partialState: {
      composerId: l,
      workspaceIdentifier: t
    }
  });
  if (!E) throw new Error("Failed to create composer for imported chat");
  const x = await eEe({
    conversationState: g,
    blobStore: v,
    instantiationService: o,
    selectedContextService: a,
    structuredLogService: c,
    enableLazyStepLoading: !0,
    onlyLastStepForCompletedTurns: !1,
    lastTurnPending: !0
  });
  return E.weakHandle.setData("conversationState", g), E.weakHandle.setData("conversationMap", x.conversationMap), E.weakHandle.setData("fullConversationHeadersOnly", x.conversationHeaders), E.weakHandle.setData("todos", x.todos), E.weakHandle.setData("status", "completed"), E.weakHandle.setData("name", p), await s.saveComposers(), await i.flush(), {
    composerId: l,
    importName: p
  };
}
I(), l2o();