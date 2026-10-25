var F3t = class extends at {
  constructor(t, e, n, i) {
    super(), this.editorGroupsService = t, this.instantiationService = e, this.layoutService = n, this.storageService = i, this._partDisposables = this._register(new ei()), this._partRegistration = this._register(new ei()), this._onDidCreate = this._register(new Ze()), this.onDidCreate = this._onDidCreate.event, this._onDidDispose = this._register(new Ze()), this.onDidDispose = this._onDidDispose.event;
  }
  loadState() {
    return this.storageService.getObject(F3t.STORAGE_KEY, 1);
  }
  saveState(t) {
    this.storageService.store(F3t.STORAGE_KEY, t, 1, 1);
  }
  loadLastActivePart() {
    return this.storageService.get(F3t.LAST_ACTIVE_PART_STORAGE_KEY, 1, "main") === "embedded" ? "embedded" : "main";
  }
  saveLastActivePart(t) {
    this.storageService.store(F3t.LAST_ACTIVE_PART_STORAGE_KEY, t, 1, 1);
  }
  findOrCreateHostContainer() {
    if (this._embeddedPartHostContainer && this._embeddedPartHostContainer.isConnected) return this._embeddedPartHostContainer;
    const t = Ut.document.querySelector(".part.auxiliarybar");
    if (!t) return;
    const e = t.querySelector(".content");
    if (!e) return;
    let n = e.querySelector(".embedded-aux-bar-editor-container");
    return n || (n = wi(".embedded-aux-bar-editor-container"), n.style.position = "absolute", n.style.top = "0", n.style.left = "0", n.style.right = "0", n.style.bottom = "0", e.appendChild(n)), this._embeddedPartHostContainer = n, n;
  }
  ensurePart() {
    if (this._part) return !0;
    const t = this.findOrCreateHostContainer();
    return t ? (this.getOrCreatePart(t), !!this._part) : !1;
  }
  getOrCreatePart(t) {
    if (this._part) {
      const o = this._part.getEmbeddedContainer();
      return o && !o.isConnected && t.appendChild(o), this._part;
    }
    this._embeddedPartHostContainer = t;
    const e = new Pt();
    this._partDisposables.value = e;
    const n = this.loadState(),
      i = !!n && this.loadLastActivePart() === "embedded",
      r = wi(".part.editor.embedded-aux-bar-editor", {
        role: "main"
      });
    r.style.position = "relative", r.style.width = "100%", r.style.height = "100%", t.appendChild(r);
    const s = this.editorGroupsService;
    if (this._part = e.add(this.instantiationService.createInstance(UUn, s, n, o => this.saveState(o))), e.add(this._part.onDidFocus(() => {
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
    const t = this._embeddedPartHostContainer.getBoundingClientRect();
    t.width <= 0 || t.height <= 0 || this._part.layout(t.width, t.height, t.top, t.left);
  }
  dispose() {
    this.disposePart(), super.dispose();
  }
};
F3t.STORAGE_KEY = "workbench.parts.embeddedAuxBarEditor.state", F3t.LAST_ACTIVE_PART_STORAGE_KEY = "workbench.parts.embeddedAuxBarEditor.lastActivePart", F3t = Ae([F(0, wa), F(1, _n), F(2, Td), F(3, yi)], F3t), _L(), bs(), ba();
var mQe = class extends vwb {
  constructor(t, e, n, i, r, s) {
    super("workbench.editorParts", n, e), this.instantiationService = t, this.storageService = e, this.auxiliaryWindowService = i, this.contextKeyService = r, this.experimentService = s, this.mapPartToInstantiationService = new Map(), this._onDidCreateAuxiliaryEditorPart = this._register(new Ze()), this.onDidCreateAuxiliaryEditorPart = this._onDidCreateAuxiliaryEditorPart.event, this.workspaceMemento = this.getMemento(1, 0), this._isReady = !1, this.whenReadyPromise = new df(), this.whenReady = this.whenReadyPromise.p, this.whenRestoredPromise = new df(), this.whenRestored = this.whenRestoredPromise.p, this.editorWorkingSets = (() => {
      const o = this.storageService.get(mQe.EDITOR_WORKING_SETS_STORAGE_KEY, 1);
      return o ? JSON.parse(o) : [];
    })(), this._onDidActiveGroupChange = this._register(new Ze()), this.onDidChangeActiveGroup = this._onDidActiveGroupChange.event, this._onDidAddGroup = this._register(new Ze()), this.onDidAddGroup = this._onDidAddGroup.event, this._onDidRemoveGroup = this._register(new Ze()), this.onDidRemoveGroup = this._onDidRemoveGroup.event, this._onDidMoveGroup = this._register(new Ze()), this.onDidMoveGroup = this._onDidMoveGroup.event, this._onDidActivateGroup = this._register(new Ze()), this.onDidActivateGroup = this._onDidActivateGroup.event, this._onDidChangeGroupIndex = this._register(new Ze()), this.onDidChangeGroupIndex = this._onDidChangeGroupIndex.event, this._onDidChangeGroupLocked = this._register(new Ze()), this.onDidChangeGroupLocked = this._onDidChangeGroupLocked.event, this._onDidChangeGroupMaximized = this._register(new Ze()), this.onDidChangeGroupMaximized = this._onDidChangeGroupMaximized.event, this.globalContextKeys = new Map(), this.scopedContextKeys = new Map(), this.contextKeyProviders = new Map(), this.registeredContextKeys = new Map(), this.contextKeyProviderDisposables = this._register(new ua()), this.mainPart = this._register(this.createMainEditorPart()), this._register(this.registerPart(this.mainPart)), this.mostRecentActiveParts = [this.mainPart], this.restoreParts(), this.registerListeners();
  }
  registerListeners() {
    this._register(this.onDidChangeMementoValue(1, this._store)(t => this.onDidChangeMementoState(t))), this.whenReady.then(() => this.registerGroupsContextKeyListeners());
  }
  createMainEditorPart() {
    return this.instantiationService.createInstance(y$c, this);
  }
  getScopedInstantiationService(t) {
    return t === this.mainPart && (this.mapPartToInstantiationService.has(t.windowId) || this.instantiationService.invokeFunction(e => {
      const n = e.get(mr);
      this.mapPartToInstantiationService.set(t.windowId, this._register(this.instantiationService.createChild(new EW([mr, n.createScoped("main", this._store)]))));
    })), this.mapPartToInstantiationService.get(t.windowId) ?? this.instantiationService;
  }
  async createAuxiliaryEditorPart(t) {
    const {
      part: e,
      instantiationService: n,
      disposables: i
    } = await this.instantiationService.createInstance(Ssn, this).create(this.getGroupsLabel(this._parts.size), t);
    return this.mapPartToInstantiationService.set(e.windowId, n), i.add(On(() => this.mapPartToInstantiationService.delete(e.windowId))), this._onDidAddGroup.fire(e.activeGroup), this._onDidCreateAuxiliaryEditorPart.fire(e), e;
  }
  registerPart(t) {
    const e = this._register(new Pt());
    return e.add(super.registerPart(t)), this.registerEditorPartListeners(t, e), e;
  }
  unregisterPart(t) {
    super.unregisterPart(t), this.parts.forEach((e, n) => {
      e !== this.mainPart && e.notifyGroupsLabelChange(this.getGroupsLabel(n));
    });
  }
  registerEditorPartListeners(t, e) {
    e.add(t.onDidFocus(() => {
      this.doUpdateMostRecentActive(t, !0), this._parts.size > 1 && this._onDidActiveGroupChange.fire(this.activeGroup);
    })), e.add(On(() => this.doUpdateMostRecentActive(t))), e.add(t.onDidChangeActiveGroup(n => this._onDidActiveGroupChange.fire(n))), e.add(t.onDidAddGroup(n => this._onDidAddGroup.fire(n))), e.add(t.onDidRemoveGroup(n => this._onDidRemoveGroup.fire(n))), e.add(t.onDidMoveGroup(n => this._onDidMoveGroup.fire(n))), e.add(t.onDidActivateGroup(n => this._onDidActivateGroup.fire(n))), e.add(t.onDidChangeGroupMaximized(n => this._onDidChangeGroupMaximized.fire(n))), e.add(t.onDidChangeGroupIndex(n => this._onDidChangeGroupIndex.fire(n))), e.add(t.onDidChangeGroupLocked(n => this._onDidChangeGroupLocked.fire(n)));
  }
  doUpdateMostRecentActive(t, e) {
    const n = this.mostRecentActiveParts.indexOf(t);
    n !== -1 && this.mostRecentActiveParts.splice(n, 1), e && this.mostRecentActiveParts.unshift(t);
  }
  getGroupsLabel(t) {
    return D(3697, null, t + 1);
  }
  getPart(t) {
    if (this._parts.size > 1) if (Vc(t)) {
      const e = t;
      return this.getPartByDocument(e.ownerDocument);
    } else {
      const e = t;
      let n;
      typeof e == "number" ? n = e : n = e.id;
      for (const i of this._parts) if (i.hasGroup(n)) return i;
    }
    return this.mainPart;
  }
  get isReady() {
    return this._isReady;
  }
  async restoreParts() {
    if (await this.mainPart.whenReady, this.mainPart.willRestoreState) {
      const e = this.loadState();
      e && (await this.restoreState(e));
    }
    this.mostRecentActiveParts.at(0)?.activeGroup.focus(), this._isReady = !0, this.whenReadyPromise.complete(), await Promise.allSettled(this.parts.map(e => e.whenRestored)), this.whenRestoredPromise.complete();
  }
  loadState() {
    return this.workspaceMemento[mQe.EDITOR_PARTS_UI_STATE_STORAGE_KEY];
  }
  saveState() {
    const t = this.createState();
    t.auxiliary.length === 0 ? delete this.workspaceMemento[mQe.EDITOR_PARTS_UI_STATE_STORAGE_KEY] : this.workspaceMemento[mQe.EDITOR_PARTS_UI_STATE_STORAGE_KEY] = t;
  }
  createState() {
    const t = this.mostRecentActiveParts.map(e => this.parts.indexOf(e));
    return {
      auxiliary: this.parts.filter(e => e !== this.mainPart && !(e instanceof UUn)).filter(e => e.groups.some(n => n.count > 0)).map(e => {
        const n = this.auxiliaryWindowService.getWindow(e.windowId);
        return {
          state: e.createState(),
          ...n?.createState()
        };
      }),
      mru: t
    };
  }
  async restoreState(t) {
    const e = NP(this.storageService, this.experimentService),
      n = t.auxiliary.filter(i => this.extractGroupsFromSerializedGrid(i.state?.serializedGrid?.root).some(s => s.editors?.length ? (e ? s.editors : s.editors.filter(a => a.id !== iF)).length > 0 : !1));
    if (n.length) {
      const i = [];
      for (const r of n) i.push(this.createAuxiliaryEditorPart(r));
      await Promise.allSettled(i), t.mru.length === this.parts.length ? this.mostRecentActiveParts = t.mru.map(r => this.parts[r]) : this.mostRecentActiveParts = [...this.parts], await Promise.allSettled(this.parts.map(r => r.whenReady));
    }
  }
  extractGroupsFromSerializedGrid(t) {
    if (!t) return [];
    if (t.type === "leaf") return Qzs(t.data) ? [t.data] : [];
    const e = [];
    for (const n of t.data) e.push(...this.extractGroupsFromSerializedGrid(n));
    return e;
  }
  get hasRestorableState() {
    return this.parts.some(t => t.hasRestorableState);
  }
  onDidChangeMementoState(t) {
    if (t.external && t.scope === 1) {
      this.reloadMemento(t.scope);
      const e = this.loadState();
      e && this.applyState(e);
    }
  }
  async applyState(t) {
    for (const e of this.parts) {
      if (e === this.mainPart) continue;
      for (const i of e.getGroups(1)) await i.closeAllEditors({
        excludeConfirming: !0
      });
      if (!e.close()) return !1;
    }
    return t !== "empty" && (await this.restoreState(t)), !0;
  }
  saveWorkingSet(t) {
    const e = {
      id: xi(),
      name: t,
      main: this.mainPart.createState(),
      auxiliary: this.createState()
    };
    return this.editorWorkingSets.push(e), this.saveWorkingSets(), {
      id: e.id,
      name: e.name
    };
  }
  getWorkingSets() {
    return this.editorWorkingSets.map(t => ({
      id: t.id,
      name: t.name
    }));
  }
  deleteWorkingSet(t) {
    const e = this.indexOfWorkingSet(t);
    typeof e == "number" && (this.editorWorkingSets.splice(e, 1), this.saveWorkingSets());
  }
  async applyWorkingSet(t, e) {
    let n;
    if (t === "empty" ? n = "empty" : n = this.editorWorkingSets[this.indexOfWorkingSet(t) ?? -1], !n || !(await this.applyState(n === "empty" ? n : n.auxiliary))) return !1;
    if (await this.mainPart.applyState(n === "empty" ? n : n.main, e), !e?.preserveFocus) {
      const r = this.mostRecentActiveParts.at(0);
      r && (await r.whenReady, r.activeGroup.focus());
    }
    return !0;
  }
  indexOfWorkingSet(t) {
    for (let e = 0; e < this.editorWorkingSets.length; e++) if (this.editorWorkingSets[e].id === t.id) return e;
  }
  saveWorkingSets() {
    this.storageService.store(mQe.EDITOR_WORKING_SETS_STORAGE_KEY, JSON.stringify(this.editorWorkingSets), 1, 1);
  }
  get activePart() {
    const t = bE(),
      e = this.parts.filter(n => n.element?.ownerDocument === t);
    return e.length > 1 ? this.mostRecentActiveParts.find(n => n.element?.ownerDocument === t) ?? e[0] : super.activePart;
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
  getGroups(t = 0) {
    if (this._parts.size > 1) {
      let e;
      switch (t) {
        case 2:
        case 0:
          e = this.parts;
          break;
        case 1:
          e = Tk([...this.mostRecentActiveParts, ...this.parts]);
          break;
      }
      return e.map(n => n.getGroups(t)).flat();
    }
    return this.mainPart.getGroups(t);
  }
  getGroupsForCrossPartLocationNavigation(t, e, n) {
    if (!e.isChatOnlyEditorPart || n.isEmpty) return t;
    const i = t.filter(r => !r.isEmpty);
    return i.length < 2 ? t : i.every(r => this.getPart(r).isChatOnlyEditorPart) ? i : t;
  }
  getGroup(t) {
    if (this._parts.size > 1) for (const e of this._parts) {
      const n = e.getGroup(t);
      if (n) return n;
    }
    return this.mainPart.getGroup(t);
  }
  assertGroupView(t) {
    let e;
    if (typeof t == "number" ? e = this.getGroup(t) : e = t, !e) throw new Error("Invalid editor group provided!");
    return e;
  }
  activateGroup(t) {
    return this.getPart(t).activateGroup(t);
  }
  getSize(t) {
    return this.getPart(t).getSize(t);
  }
  setSize(t, e) {
    this.getPart(t).setSize(t, e);
  }
  arrangeGroups(t, e = this.activePart.activeGroup) {
    this.getPart(e).arrangeGroups(t, e);
  }
  toggleMaximizeGroup(t = this.activePart.activeGroup) {
    this.getPart(t).toggleMaximizeGroup(t);
  }
  toggleExpandGroup(t = this.activePart.activeGroup) {
    this.getPart(t).toggleExpandGroup(t);
  }
  restoreGroup(t) {
    return this.getPart(t).restoreGroup(t);
  }
  applyLayout(t) {
    this.activePart.applyLayout(t);
  }
  getLayout() {
    return this.activePart.getLayout();
  }
  get orientation() {
    return this.activePart.orientation;
  }
  setGroupOrientation(t) {
    this.activePart.setGroupOrientation(t);
  }
  findGroup(t, e = this.activeGroup, n) {
    const i = this.getPart(e);
    if (this._parts.size > 1) {
      const r = this.getGroups(2);
      if (t.location === 0 || t.location === 1) return t.location === 0 ? r[0] : r[r.length - 1];
      const s = i.findGroup(t, e, !1);
      if (s) return s;
      if (t.location === 2 || t.location === 3) {
        const o = this.assertGroupView(e),
          a = this.getGroupsForCrossPartLocationNavigation(r, i, o),
          l = a.indexOf(o);
        if (t.location === 2) {
          let c = a[l + 1];
          return !c && n && (c = a[0]), c;
        } else {
          let c = a[l - 1];
          return !c && n && (c = a[a.length - 1]), c;
        }
      }
    }
    return i.findGroup(t, e, n);
  }
  addGroup(t, e) {
    return this.getPart(t).addGroup(t, e);
  }
  removeGroup(t) {
    this.getPart(t).removeGroup(t);
  }
  moveGroup(t, e, n) {
    return this.getPart(t).moveGroup(t, e, n);
  }
  mergeGroup(t, e, n) {
    return this.getPart(t).mergeGroup(t, e, n);
  }
  mergeAllGroups(t, e) {
    return this.activePart.mergeAllGroups(t, e);
  }
  copyGroup(t, e, n) {
    return this.getPart(t).copyGroup(t, e, n);
  }
  createEditorDropTarget(t, e) {
    return this.getPart(t).createEditorDropTarget(t, e);
  }
  registerGroupsContextKeyListeners() {
    this._register(this.onDidChangeActiveGroup(() => this.updateGlobalContextKeys())), this.groups.forEach(t => this.registerGroupContextKeyProvidersListeners(t)), this._register(this.onDidAddGroup(t => this.registerGroupContextKeyProvidersListeners(t))), this._register(this.onDidRemoveGroup(t => {
      this.scopedContextKeys.delete(t.id), this.registeredContextKeys.delete(t.id), this.contextKeyProviderDisposables.deleteAndDispose(t.id);
    }));
  }
  updateGlobalContextKeys() {
    const t = this.scopedContextKeys.get(this.activeGroup.id);
    if (t) for (const [e, n] of this.globalContextKeys) {
      const i = t.get(e);
      i ? n.set(i.get()) : n.reset();
    }
  }
  bind(t, e) {
    let n = this.globalContextKeys.get(t.key);
    n || (n = t.bindTo(this.contextKeyService), this.globalContextKeys.set(t.key, n));
    let i = this.scopedContextKeys.get(e.id);
    i || (i = new Map(), this.scopedContextKeys.set(e.id, i));
    let r = i.get(t.key);
    r || (r = t.bindTo(e.scopedContextKeyService), i.set(t.key, r));
    const s = this;
    return {
      get() {
        return r.get();
      },
      set(o) {
        s.activeGroup === e && n.set(o), r.set(o);
      },
      reset() {
        s.activeGroup === e && n.reset(), r.reset();
      }
    };
  }
  registerContextKeyProvider(t) {
    if (this.contextKeyProviders.has(t.contextKey.key) || this.globalContextKeys.has(t.contextKey.key)) throw new Error(`A context key provider for key ${t.contextKey.key} already exists.`);
    this.contextKeyProviders.set(t.contextKey.key, t);
    const e = () => {
      for (const i of this.groups) this.updateRegisteredContextKey(i, t);
    };
    e();
    const n = t.onDidChange?.(() => e());
    return On(() => {
      n?.dispose(), this.globalContextKeys.delete(t.contextKey.key), this.scopedContextKeys.forEach(i => i.delete(t.contextKey.key)), this.contextKeyProviders.delete(t.contextKey.key), this.registeredContextKeys.forEach(i => i.delete(t.contextKey.key));
    });
  }
  registerGroupContextKeyProvidersListeners(t) {
    const e = t.onDidActiveEditorChange(() => {
      for (const n of this.contextKeyProviders.values()) this.updateRegisteredContextKey(t, n);
    });
    this.contextKeyProviderDisposables.set(t.id, e);
  }
  updateRegisteredContextKey(t, e) {
    let n = this.registeredContextKeys.get(t.id);
    n || (n = new Map(), this.registeredContextKeys.set(t.id, n));
    let i = n.get(e.contextKey.key);
    i || (i = this.bind(e.contextKey, t), n.set(e.contextKey.key, i)), i.set(e.getGroupContextKeyValue(t));
  }
  get partOptions() {
    return this.mainPart.partOptions;
  }
  get onDidChangeEditorPartOptions() {
    return this.mainPart.onDidChangeEditorPartOptions;
  }
};
mQe.EDITOR_PARTS_UI_STATE_STORAGE_KEY = "editorparts.state", mQe.EDITOR_WORKING_SETS_STORAGE_KEY = "editor.workingSets", mQe = Ae([F(0, _n), F(1, yi), F(2, Ul), F(3, N3t), F(4, Dr), F(5, Pr)], mQe), Cn(wa, mQe, 0), E(), ss(), E(), Lt(), Wm(), ss(), Xi();
var OVE = class extends ln {
  constructor() {
    super({
      id: "menu.resetHiddenStates",
      title: xt(1783, "Reset All Menus"),
      category: Zi.View,
      f1: !0
    });
  }
  run(t) {
    t.get(Db).resetHiddenStates(), t.get(Ni).info("did RESET all menu hidden states");
  }
};
Iea(), Un(), Cn(Db, U2r, 1), Ht(OVE), E(), Abn(), E(), bi(), Ve(), Yi(), rb(), Lt(), ds(), _d(), Un(), Gs(), rB();
var jUn = !1;
function uYs(t) {
  return t.scheme === Mt.file ? t.fsPath : t.path;
}
var Ywb = 0,
  dYs = class {
    constructor(t, e, n, i, r, s, o) {
      this.id = ++Ywb, this.type = 0, this.actual = t, this.label = t.label, this.confirmBeforeUndo = t.confirmBeforeUndo || !1, this.resourceLabel = e, this.strResource = n, this.resourceLabels = [this.resourceLabel], this.strResources = [this.strResource], this.groupId = i, this.groupOrder = r, this.sourceId = s, this.sourceOrder = o, this.isValid = !0;
    }
    setValid(t) {
      this.isValid = t;
    }
    toString() {
      return `[id:${this.id}] [group:${this.groupId}] [${this.isValid ? "  VALID" : "INVALID"}] ${this.actual.constructor.name} - ${this.actual}`;
    }
  },
  Xwb = class {
    constructor(t, e) {
      this.resourceLabel = t, this.reason = e;
    }
  },
  Qwb = class {
    constructor() {
      this.elements = new Map();
    }
    createMessage() {
      const t = [],
        e = [];
      for (const [, i] of this.elements) (i.reason === 0 ? t : e).push(i.resourceLabel);
      const n = [];
      return t.length > 0 && n.push(D(2590, null, t.join(", "))), e.length > 0 && n.push(D(2591, null, e.join(", "))), n.join(`
`);
    }
    get size() {
      return this.elements.size;
    }
    has(t) {
      return this.elements.has(t);
    }
    set(t, e) {
      this.elements.set(t, e);
    }
    delete(t) {
      return this.elements.delete(t);
    }
  },
  FVE = class {
    constructor(t, e, n, i, r, s, o) {
      this.id = ++Ywb, this.type = 1, this.actual = t, this.label = t.label, this.confirmBeforeUndo = t.confirmBeforeUndo || !1, this.resourceLabels = e, this.strResources = n, this.groupId = i, this.groupOrder = r, this.sourceId = s, this.sourceOrder = o, this.removedResources = null, this.invalidatedResources = null;
    }
    canSplit() {
      return typeof this.actual.split == "function";
    }
    removeResource(t, e, n) {
      this.removedResources || (this.removedResources = new Qwb()), this.removedResources.has(e) || this.removedResources.set(e, new Xwb(t, n));
    }
    setValid(t, e, n) {
      n ? this.invalidatedResources && (this.invalidatedResources.delete(e), this.invalidatedResources.size === 0 && (this.invalidatedResources = null)) : (this.invalidatedResources || (this.invalidatedResources = new Qwb()), this.invalidatedResources.has(e) || this.invalidatedResources.set(e, new Xwb(t, 0)));
    }
    toString() {
      return `[id:${this.id}] [group:${this.groupId}] [${this.invalidatedResources ? "INVALID" : "  VALID"}] ${this.actual.constructor.name} - ${this.actual}`;
    }
  },
  Zwb = class {
    constructor(t, e) {
      this.resourceLabel = t, this.strResource = e, this._past = [], this._future = [], this.locked = !1, this.isPushElementBlocked = !1, this.versionId = 1;
    }
    dispose() {
      for (const t of this._past) t.type === 1 && t.removeResource(this.resourceLabel, this.strResource, 0);
      for (const t of this._future) t.type === 1 && t.removeResource(this.resourceLabel, this.strResource, 0);
      this.versionId++;
    }
    setPushElementBlocked(t) {
      this.isPushElementBlocked = t;
    }
    toString() {
      const t = [];
      t.push(`* ${this.strResource}:`);
      for (let e = 0; e < this._past.length; e++) t.push(`   * [UNDO] ${this._past[e].toString()}`);
      for (let e = this._future.length - 1; e >= 0; e--) t.push(`   * [REDO] ${this._future[e].toString()}`);
      return t.join(`
`);
    }
    flushAllElements() {
      this._past = [], this._future = [], this.versionId++;
    }
    setElementsIsValid(t) {
      for (const e of this._past) e.type === 1 ? e.setValid(this.resourceLabel, this.strResource, t) : e.setValid(t);
      for (const e of this._future) e.type === 1 ? e.setValid(this.resourceLabel, this.strResource, t) : e.setValid(t);
    }
    _setElementValidFlag(t, e) {
      t.type === 1 ? t.setValid(this.resourceLabel, this.strResource, e) : t.setValid(e);
    }
    setElementsValidFlag(t, e) {
      for (const n of this._past) e(n.actual) && this._setElementValidFlag(n, t);
      for (const n of this._future) e(n.actual) && this._setElementValidFlag(n, t);
    }
    pushElement(t) {
      if (!this.isPushElementBlocked) {
        for (const e of this._future) e.type === 1 && e.removeResource(this.resourceLabel, this.strResource, 1);
        this._future = [], this._past.push(t), this.versionId++;
      }
    }
    createSnapshot(t) {
      const e = [];
      for (let n = 0, i = this._past.length; n < i; n++) e.push(this._past[n].id);
      for (let n = this._future.length - 1; n >= 0; n--) e.push(this._future[n].id);
      return new NXo(t, e);
    }
    restoreSnapshot(t) {
      const e = t.elements.length;
      let n = !0,
        i = 0,
        r = -1;
      for (let o = 0, a = this._past.length; o < a; o++, i++) {
        const l = this._past[o];
        n && (i >= e || l.id !== t.elements[i]) && (n = !1, r = 0), !n && l.type === 1 && l.removeResource(this.resourceLabel, this.strResource, 0);
      }
      let s = -1;
      for (let o = this._future.length - 1; o >= 0; o--, i++) {
        const a = this._future[o];
        n && (i >= e || a.id !== t.elements[i]) && (n = !1, s = o), !n && a.type === 1 && a.removeResource(this.resourceLabel, this.strResource, 0);
      }
      r !== -1 && (this._past = this._past.slice(0, r)), s !== -1 && (this._future = this._future.slice(s + 1)), this.versionId++;
    }
    getElements() {
      const t = [],
        e = [];
      for (const n of this._past) t.push(n.actual);
      for (const n of this._future) e.push(n.actual);
      return {
        past: t,
        future: e
      };
    }
    getClosestPastElement() {
      return this._past.length === 0 ? null : this._past[this._past.length - 1];
    }
    getSecondClosestPastElement() {
      return this._past.length < 2 ? null : this._past[this._past.length - 2];
    }
    getClosestFutureElement() {
      return this._future.length === 0 ? null : this._future[this._future.length - 1];
    }
    hasPastElements() {
      return this._past.length > 0;
    }
    hasFutureElements() {
      return this._future.length > 0;
    }
    splitPastWorkspaceElement(t, e) {
      for (let n = this._past.length - 1; n >= 0; n--) if (this._past[n] === t) {
        e.has(this.strResource) ? this._past[n] = e.get(this.strResource) : this._past.splice(n, 1);
        break;
      }
      this.versionId++;
    }
    splitFutureWorkspaceElement(t, e) {
      for (let n = this._future.length - 1; n >= 0; n--) if (this._future[n] === t) {
        e.has(this.strResource) ? this._future[n] = e.get(this.strResource) : this._future.splice(n, 1);
        break;
      }
      this.versionId++;
    }
    moveBackward(t) {
      this._past.pop(), this._future.push(t), this.versionId++;
    }
    moveForward(t) {
      this._future.pop(), this._past.push(t), this.versionId++;
    }
    rebase(t, e, n, i, r, s, o) {
      for (const a of [...this._past]) a.type === 0 && a.actual.type === 0 && a.actual.rebase(t, e, n, !0, i, r, s, o);
      for (const a of [...this._future]) a.type === 0 && a.actual.type === 0 && a.actual.rebase(t, e, n, !1, i, r, s, o);
    }
  },
  S$c = class {
    constructor(t) {
      this.editStacks = t, this._versionIds = [];
      for (let e = 0, n = this.editStacks.length; e < n; e++) this._versionIds[e] = this.editStacks[e].versionId;
    }
    isValid() {
      for (let t = 0, e = this.editStacks.length; t < e; t++) if (this._versionIds[t] !== this.editStacks[t].versionId) return !1;
      return !0;
    }
  },
  Jwb = new Zwb("", "");
Jwb.locked = !0;