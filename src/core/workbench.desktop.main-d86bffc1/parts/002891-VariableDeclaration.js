var Jya = y1m,
  nTr = class extends MH {
    constructor(e, t, n, i, r, s, o) {
      super(e, void 0, void 0, !0, n, i, r, s, o), this.notebookDiffViewModel = t, this._register(s.registerResolver(this));
    }
    static createInput(e, t) {
      const n = Ae.parse(`${$XS}:${new Date().getMilliseconds().toString() + Math.random().toString()}`);
      return t.createInstance(nTr, n, e);
    }
    canHandleUri(e) {
      return e.toString() === this.multiDiffSource.toString();
    }
    async resolveDiffSource(e) {
      return {
        resources: this.notebookDiffViewModel
      };
    }
  };
nTr = re([C(2, wc), C(3, Fv), C(4, wt), C(5, n7n), C(6, tm)], nTr), ii();
var KSe = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(), this._editorResolverService = n, this._configurationService = i, this._accessibilityService = r, this._instantiationService = s, this._fileService = o, this._notebookEditorModelResolverService = a, this.uriIdentService = c, this._handled = !1, this._contributedEditors = new Map(), this._contributedEditorDisposables = this._register(new We()), this._memento = new b9(KSe.CUSTOM_EDITORS_STORAGE_ID, e);
    const l = this._memento.getMemento(0, 1);
    this._editorResolverService.bufferChangeEvents(() => {
      for (const u of l[KSe.CUSTOM_EDITORS_ENTRY_ID] || []) this.add(new tTr(u), !1);
    }), this._register(t.onDidRegisterExtensions(() => {
      this._handled || (this._clear(), l[KSe.CUSTOM_EDITORS_ENTRY_ID] = [], this._memento.saveMemento());
    })), this._register(TXS.setHandler(u => this._setupHandler(u)));
  }
  dispose() {
    this._clear(), super.dispose();
  }
  _setupHandler(e) {
    this._handled = !0;
    const t = [...this._contributedEditors.values()].filter(r => !r.extension);
    this._clear();
    const n = new Map();
    t.forEach(r => {
      n.set(r.id, this.add(r));
    });
    for (const r of e) for (const s of r.value) {
      if (!s.type) {
        r.collector.error("Notebook does not specify type-property");
        continue;
      }
      const o = this.get(s.type);
      if (o) if (!o.extension && r.description.isBuiltin && t.find(a => a.id === s.type)) n.get(s.type)?.dispose();else {
        r.collector.error(`Notebook type '${s.type}' already used`);
        continue;
      }
      this.add(new tTr({
        extension: r.description.identifier,
        id: s.type,
        displayName: s.displayName,
        selectors: s.selector || [],
        priority: this._convertPriority(s.priority),
        providerDisplayName: r.description.displayName ?? r.description.identifier.value
      }));
    }
    const i = this._memento.getMemento(0, 1);
    i[KSe.CUSTOM_EDITORS_ENTRY_ID] = Array.from(this._contributedEditors.values()), this._memento.saveMemento();
  }
  clearEditorCache() {
    const e = this._memento.getMemento(0, 1);
    e[KSe.CUSTOM_EDITORS_ENTRY_ID] = [], this._memento.saveMemento();
  }
  _convertPriority(e) {
    return !e || e === sBn.default ? _b.default : _b.option;
  }
  _registerContributionPoint(e) {
    const t = new We();
    for (const n of e.selectors) {
      const i = n.include || n,
        r = {
          id: e.id,
          label: e.displayName,
          detail: e.providerDisplayName,
          priority: e.priority
        },
        s = {
          canHandleDiff: () => !!this._configurationService.getValue(Kr.textDiffEditorPreview) && !this._accessibilityService.isScreenReaderOptimized(),
          canSupportResource: p => p.scheme === ft.vscodeNotebookCellOutput ? new URLSearchParams(p.query).get("openIn") === "notebook" : p.scheme === ft.untitled || p.scheme === ft.vscodeNotebookCell || this._fileService.hasProvider(p)
        },
        o = async ({
          resource: p,
          options: g
        }) => {
          let f;
          if (p.scheme === ft.vscodeNotebookCellOutput) {
            const x = vm.parseCellOutputUri(p);
            if (!x || !x.notebook || x.cellHandle === void 0) throw new Error("Invalid cell output uri");
            f = {
              notebook: x.notebook,
              handle: x.cellHandle
            };
          } else f = vm.parse(p);
          let v, b;
          f ? (v = this.uriIdentService.asCanonicalUri(f.notebook), b = {
            resource: p,
            options: g
          }) : v = this.uriIdentService.asCanonicalUri(p), b || (b = g?.cellOptions);
          let y;
          if (p.scheme === ft.vscodeNotebookCellOutput) {
            if (f?.handle === void 0 || !f?.notebook) throw new Error("Invalid cell handle");
            b = {
              resource: vm.generate(f.notebook, f.handle),
              options: g
            };
            const A = await this._notebookEditorModelResolverService.resolve(v).then(D => D.object.notebook.cells.findIndex(L => L.handle === f?.handle)).then(D => D >= 0 ? D : 0),
              M = [{
                start: A,
                end: A + 1
              }];
            y = {
              ...g,
              cellOptions: b,
              viewState: void 0,
              cellSelections: M
            };
          } else y = {
            ...g,
            cellOptions: b,
            viewState: void 0
          };
          const w = b?.resource;
          return {
            editor: BC.getOrCreate(this._instantiationService, v, w, e.id),
            options: y
          };
        },
        a = async ({
          resource: p,
          options: g
        }) => {
          const f = await this._notebookEditorModelResolverService.resolve({
            untitledResource: p
          }, e.id);
          return It.once(f.object.notebook.onWillDispose)(() => {
            f.dispose();
          }), {
            editor: BC.getOrCreate(this._instantiationService, f.object.resource, void 0, e.id),
            options: g
          };
        },
        c = (p, g) => {
          const {
            modified: f,
            original: v,
            label: b,
            description: y
          } = p;
          return this._configurationService.getValue("notebook.experimental.enableNewDiffEditor") ? {
            editor: Jya.create(this._instantiationService, f.resource, b, y, v.resource, e.id)
          } : {
            editor: wme.create(this._instantiationService, f.resource, b, y, v.resource, e.id)
          };
        },
        u = {
          createEditorInput: o,
          createDiffEditorInput: c,
          createUntitledEditorInput: a,
          createMergeEditorInput: p => ({
            editor: this._instantiationService.createInstance(Rne, p.base.resource, {
              uri: p.input1.resource,
              title: p.input1.label ?? _o(p.input1.resource),
              description: p.input1.description ?? "",
              detail: p.input1.detail
            }, {
              uri: p.input2.resource,
              title: p.input2.label ?? _o(p.input2.resource),
              description: p.input2.description ?? "",
              detail: p.input2.detail
            }, p.result.resource)
          })
        },
        h = {
          createEditorInput: o,
          createDiffEditorInput: c
        };
      t.add(this._configurationService.onDidChangeConfiguration(p => {
        p.affectsConfiguration(Kr.textDiffEditorPreview) && (!!this._configurationService.getValue(Kr.textDiffEditorPreview) && !this._accessibilityService.isScreenReaderOptimized() ? (u.createDiffEditorInput = c, h.createDiffEditorInput = c) : (u.createDiffEditorInput = void 0, h.createDiffEditorInput = void 0));
      })), t.add(this._accessibilityService.onDidChangeScreenReaderOptimized(() => {
        !!this._configurationService.getValue(Kr.textDiffEditorPreview) && !this._accessibilityService.isScreenReaderOptimized() ? (u.createDiffEditorInput = c, h.createDiffEditorInput = c) : (u.createDiffEditorInput = void 0, h.createDiffEditorInput = void 0);
      })), t.add(this._editorResolverService.registerEditor(i, r, s, u)), t.add(this._editorResolverService.registerEditor(`${ft.vscodeNotebookCell}:/**/${i}`, {
        ...r,
        priority: _b.exclusive
      }, s, h));
    }
    return t;
  }
  _clear() {
    this._contributedEditors.clear(), this._contributedEditorDisposables.clear();
  }
  get(e) {
    return this._contributedEditors.get(e);
  }
  add(e, t = !0) {
    if (this._contributedEditors.has(e.id)) throw new Error(`notebook type '${e.id}' ALREADY EXISTS`);
    this._contributedEditors.set(e.id, e);
    let n;
    if (e.extension && (n = this._registerContributionPoint(e), this._contributedEditorDisposables.add(n)), t) {
      const i = this._memento.getMemento(0, 1);
      i[KSe.CUSTOM_EDITORS_ENTRY_ID] = Array.from(this._contributedEditors.values()), this._memento.saveMemento();
    }
    return this._register(en(() => {
      const i = this._memento.getMemento(0, 1);
      i[KSe.CUSTOM_EDITORS_ENTRY_ID] = Array.from(this._contributedEditors.values()), this._memento.saveMemento(), n?.dispose(), this._contributedEditors.delete(e.id);
    }));
  }
  getContributedNotebook(e) {
    const t = [];
    for (const n of this._contributedEditors.values()) n.matches(e) && t.push(n);
    return t.length === 0 && e.scheme === ft.untitled ? Array.from(this._contributedEditors.values()) : t;
  }
  [Symbol.iterator]() {
    return this._contributedEditors.values();
  }
};
KSe.CUSTOM_EDITORS_STORAGE_ID = "notebookEditors", KSe.CUSTOM_EDITORS_ENTRY_ID = "editors", KSe = re([C(0, _n), C(1, Ua), C(2, Vx), C(3, qt), C(4, Cm), C(5, wt), C(6, Mi), C(7, XG), C(8, xa)], KSe);
var eSa = class {
  constructor(e) {
    this.contributedRenderers = new Map(), this.preferredMimetype = new zf(() => this.preferredMimetypeMemento.getMemento(1, 1)), this.preferredMimetypeMemento = new b9("workbench.editor.notebook.preferredRenderer2", e);
  }
  clear() {
    this.contributedRenderers.clear();
  }
  get(e) {
    return this.contributedRenderers.get(e);
  }
  getAll() {
    return Array.from(this.contributedRenderers.values());
  }
  add(e) {
    this.contributedRenderers.has(e.id) || this.contributedRenderers.set(e.id, e);
  }
  setPreferred(e, t, n) {
    const i = this.preferredMimetype.value,
      r = i[e.id];
    r ? r[t] = n : i[e.id] = {
      [t]: n
    }, this.preferredMimetypeMemento.saveMemento();
  }
  findBestRenderers(e, t, n) {
    let i;
    (c => {
      c[c.PreviouslySelected = 256] = "PreviouslySelected", c[c.SameExtensionAsNotebook = 512] = "SameExtensionAsNotebook", c[c.OtherRenderer = 768] = "OtherRenderer", c[c.BuiltIn = 1024] = "BuiltIn";
    })(i || (i = {}));
    const r = e && this.preferredMimetype.value[e.id]?.[t],
      s = e?.extension?.value,
      o = e?.id,
      a = Array.from(this.contributedRenderers.values()).map(c => {
        const l = n === void 0 ? c.matchesWithoutKernel(t) : c.matches(t, n);
        if (l === 3) return;
        const u = c.extensionId.value,
          h = r === c.id ? 256 : u === s || Uhh.get(u)?.has(o) ? 512 : c.isBuiltin ? 1024 : 768;
        return {
          ordered: {
            mimeType: t,
            rendererId: c.id,
            isTrusted: !0
          },
          score: h | l
        };
      }).filter(Pl);
    return a.length === 0 ? [{
      mimeType: t,
      rendererId: R0t,
      isTrusted: !0
    }] : a.sort((c, l) => c.score - l.score).map(c => c.ordered);
  }
};
eSa = re([C(0, _n)], eSa);
var HXS = class {
    constructor(e, t) {
      this.model = e, this._modelEventListeners = new We(), this._modelEventListeners.add(e.onWillDispose(() => t(e)));
    }
    get uri() {
      return this.model.uri;
    }
    getCellIndex(e) {
      return this.model.cells.findIndex(t => xc(t.uri, e));
    }
    dispose() {
      this._modelEventListeners.dispose();
    }
  },
  uYn = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      super(), this._extensionService = e, this._configurationService = t, this._accessibilityService = n, this._instantiationService = i, this._storageService = r, this._notebookDocumentService = s, this._commandService = o, this._notebookProviders = new Map(), this._notebookProviderInfoStore = void 0, this._notebookRenderersInfoStore = this._instantiationService.createInstance(eSa), this._onDidChangeOutputRenderers = this._register(new be()), this.onDidChangeOutputRenderers = this._onDidChangeOutputRenderers.event, this._notebookStaticPreloadInfoStore = new Set(), this._models = new $c(), this._onWillAddNotebookDocument = this._register(new be()), this._onDidAddNotebookDocument = this._register(new be()), this._onWillRemoveNotebookDocument = this._register(new be()), this._onDidRemoveNotebookDocument = this._register(new be()), this.onWillAddNotebookDocument = this._onWillAddNotebookDocument.event, this.onDidAddNotebookDocument = this._onDidAddNotebookDocument.event, this.onDidRemoveNotebookDocument = this._onDidRemoveNotebookDocument.event, this.onWillRemoveNotebookDocument = this._onWillRemoveNotebookDocument.event, this._onAddViewType = this._register(new be()), this.onAddViewType = this._onAddViewType.event, this._onWillRemoveViewType = this._register(new be()), this.onWillRemoveViewType = this._onWillRemoveViewType.event, this._onDidChangeEditorTypes = this._register(new be()), this.onDidChangeEditorTypes = this._onDidChangeEditorTypes.event, this._lastClipboardIsCopy = !0, this._register(EXS.setHandler(c => {
        this._notebookRenderersInfoStore.clear();
        for (const l of c) for (const u of l.value) {
          if (!u.entrypoint) {
            l.collector.error("Notebook renderer does not specify entry point");
            continue;
          }
          const h = u.id;
          if (!h) {
            l.collector.error("Notebook renderer does not specify id-property");
            continue;
          }
          this._notebookRenderersInfoStore.add(new BXS({
            id: h,
            extension: l.description,
            entrypoint: u.entrypoint,
            displayName: u.displayName,
            mimeTypes: u.mimeTypes || [],
            dependencies: u.dependencies,
            optionalDependencies: u.optionalDependencies,
            requiresMessaging: u.requiresMessaging
          }));
        }
        this._onDidChangeOutputRenderers.fire();
      })), this._register(IXS.setHandler(c => {
        this._notebookStaticPreloadInfoStore.clear();
        for (const l of c) if (MNe(l.description, "contribNotebookStaticPreloads")) for (const u of l.value) {
          if (!u.entrypoint) {
            l.collector.error("Notebook preload does not specify entry point");
            continue;
          }
          const h = u.type;
          if (!h) {
            l.collector.error("Notebook preload does not specify type-property");
            continue;
          }
          this._notebookStaticPreloadInfoStore.add(new UXS({
            type: h,
            extension: l.description,
            entrypoint: u.entrypoint,
            localResourceRoots: u.localResourceRoots ?? []
          }));
        }
      }));
      const a = () => {
        this._displayOrder = new $hh(this._configurationService.getValue(Kr.displayOrder) || [], this._accessibilityService.isScreenReaderOptimized() ? Bhh : dSo);
      };
      a(), this._register(this._configurationService.onDidChangeConfiguration(c => {
        c.affectsConfiguration(Kr.displayOrder) && a();
      })), this._register(this._accessibilityService.onDidChangeScreenReaderOptimized(() => {
        a();
      })), this._memento = new b9(uYn._storageNotebookViewTypeProvider, this._storageService), this._viewTypeCache = this._memento.getMemento(1, 1);
    }
    get notebookProviderInfoStore() {
      return this._notebookProviderInfoStore || (this._notebookProviderInfoStore = this._register(this._instantiationService.createInstance(KSe))), this._notebookProviderInfoStore;
    }
    getEditorTypes() {
      return [...this.notebookProviderInfoStore].map(e => ({
        id: e.id,
        displayName: e.displayName,
        providerDisplayName: e.providerDisplayName
      }));
    }
    clearEditorCache() {
      this.notebookProviderInfoStore.clearEditorCache();
    }
    _postDocumentOpenActivation(e) {
      this._extensionService.activateByEvent(`onNotebook:${e}`), this._extensionService.activateByEvent("onNotebook:*");
    }
    async canResolve(e) {
      return this._notebookProviders.has(e) ? !0 : (await this._extensionService.whenInstalledExtensionsRegistered(), await this._extensionService.activateByEvent(`onNotebookSerializer:${e}`), this._notebookProviders.has(e));
    }
    registerContributedNotebookType(e, t) {
      const n = new tTr({
        extension: t.extension,
        id: e,
        displayName: t.displayName,
        providerDisplayName: t.providerDisplayName,
        priority: t.priority || _b.default,
        selectors: []
      });
      n.update({
        selectors: t.filenamePattern
      });
      const i = this.notebookProviderInfoStore.add(n);
      return this._onDidChangeEditorTypes.fire(), en(() => {
        i.dispose(), this._onDidChangeEditorTypes.fire();
      });
    }
    _registerProviderData(e, t) {
      if (this._notebookProviders.has(e)) throw new Error(`notebook provider for viewtype '${e}' already exists`);
      return this._notebookProviders.set(e, t), this._onAddViewType.fire(e), en(() => {
        this._onWillRemoveViewType.fire(e), this._notebookProviders.delete(e);
      });
    }
    registerNotebookSerializer(e, t, n) {
      return this.notebookProviderInfoStore.get(e)?.update({
        options: n.options
      }), this._viewTypeCache[e] = t.id.value, this._persistMementos(), this._registerProviderData(e, new k7e(e, n, t));
    }
    async withNotebookDataProvider(e) {
      const t = this.notebookProviderInfoStore.get(e);
      if (!t) {
        const i = this.getViewTypeProvider(e),
          r = i ? [uh({
            id: "workbench.notebook.action.installMissingViewType",
            label: k(8327, null, e),
            run: async () => {
              await this._commandService.executeCommand(CWn, i);
            }
          })] : [];
        throw I3t(`UNKNOWN notebook type '${e}'`, r);
      }
      await this.canResolve(t.id);
      const n = this._notebookProviders.get(t.id);
      if (!n) throw new Error(`NO provider registered for view type: '${t.id}'`);
      return n;
    }
    tryGetDataProviderSync(e) {
      const t = this.notebookProviderInfoStore.get(e);
      if (t) return this._notebookProviders.get(t.id);
    }
    _persistMementos() {
      this._memento.saveMemento();
    }
    getViewTypeProvider(e) {
      return this._viewTypeCache[e];
    }
    getRendererInfo(e) {
      return this._notebookRenderersInfoStore.get(e);
    }
    updateMimePreferredRenderer(e, t, n, i) {
      const r = this.notebookProviderInfoStore.get(e);
      r && this._notebookRenderersInfoStore.setPreferred(r, t, n), this._displayOrder.prioritize(t, i);
    }
    saveMimeDisplayOrder(e) {
      this._configurationService.updateValue(Kr.displayOrder, this._displayOrder.toArray(), e);
    }
    getRenderers() {
      return this._notebookRenderersInfoStore.getAll();
    }
    *getStaticPreloads(e) {
      for (const t of this._notebookStaticPreloadInfoStore) t.type === e && (yield t);
    }
    async createNotebookTextModel(e, t, n) {
      if (this._models.has(t)) throw new Error(`notebook for ${t} already exists`);
      const i = await this.withNotebookDataProvider(e);
      if (!(i instanceof k7e)) throw new Error("CANNOT open file notebook with this provider");
      const r = n ? await b6(n) : Ai.fromByteArray([]),
        s = await i.serializer.dataToNotebook(r),
        o = this._instantiationService.createInstance(eTr, i.viewType, t, s.cells, s.metadata, i.serializer.options),
        a = new HXS(o, this._onWillDisposeDocument.bind(this));
      return this._models.set(t, a), this._notebookDocumentService.addNotebookDocument(a), this._onWillAddNotebookDocument.fire(o), this._onDidAddNotebookDocument.fire(o), this._postDocumentOpenActivation(i.viewType), o;
    }
    async createNotebookTextDocumentSnapshot(e, t, n) {
      const i = this.getNotebookTextModel(e);
      if (!i) throw new Error(`notebook for ${e} doesn't exist`);
      const r = await this.withNotebookDataProvider(i.viewType);
      if (!(r instanceof k7e)) throw new Error("CANNOT open file notebook with this provider");
      const s = r.serializer,
        o = this._configurationService.getValue(Kr.outputBackupSizeLimit) * 1024,
        a = i.createSnapshot({
          context: t,
          outputSizeLimit: o,
          transientOptions: s.options
        }),
        c = i.metadata.indentAmount;
      typeof c == "string" && c && (a.metadata.indentAmount = c);
      const l = await s.notebookToData(a);
      if (n.isCancellationRequested) throw new Ml();
      return nMe(l);
    }
    async restoreNotebookTextModelFromSnapshot(e, t, n) {
      const i = this.getNotebookTextModel(e);
      if (!i) throw new Error(`notebook for ${e} doesn't exist`);
      const r = await this.withNotebookDataProvider(i.viewType);
      if (!(r instanceof k7e)) throw new Error("CANNOT open file notebook with this provider");
      const s = r.serializer,
        o = await b6(n),
        a = await r.serializer.dataToNotebook(o);
      return i.restoreSnapshot(a, s.options), i;
    }
    getNotebookTextModel(e) {
      return this._models.get(e)?.model;
    }
    getNotebookTextModels() {
      return ba.map(this._models.values(), e => e.model);
    }
    listNotebookDocuments() {
      return [...this._models].map(e => e[1].model);
    }
    _onWillDisposeDocument(e) {
      const t = this._models.get(e.uri);
      t && (this._onWillRemoveNotebookDocument.fire(t.model), this._models.delete(e.uri), this._notebookDocumentService.removeNotebookDocument(t), t.dispose(), this._onDidRemoveNotebookDocument.fire(t.model));
    }
    getOutputMimeTypeInfo(e, t, n) {
      const i = this._displayOrder.sort(new Set(n.outputs.map(s => s.mime))),
        r = this.notebookProviderInfoStore.get(e.viewType);
      return i.flatMap(s => this._notebookRenderersInfoStore.findBestRenderers(r, s, t)).sort((s, o) => (s.rendererId === R0t ? 1 : 0) - (o.rendererId === R0t ? 1 : 0));
    }
    getContributedNotebookTypes(e) {
      return e ? this.notebookProviderInfoStore.getContributedNotebook(e) : [...this.notebookProviderInfoStore];
    }
    hasSupportedNotebooks(e) {
      if (this._models.has(e)) return !0;
      const t = this.notebookProviderInfoStore.getContributedNotebook(e);
      return t.length ? t.some(n => n.matches(e) && (n.priority === _b.default || n.priority === _b.exclusive)) : !1;
    }
    getContributedNotebookType(e) {
      return this.notebookProviderInfoStore.get(e);
    }
    getNotebookProviderResourceRoots() {
      const e = [];
      return this._notebookProviders.forEach(t => {
        t.extensionData.location && e.push(Ae.revive(t.extensionData.location));
      }), e;
    }
    setToCopy(e, t) {
      this._cutItems = e, this._lastClipboardIsCopy = t;
    }
    getToCopy() {
      if (this._cutItems) return {
        items: this._cutItems,
        isCopy: this._lastClipboardIsCopy
      };
    }
  };
uYn._storageNotebookViewTypeProvider = "notebook.viewTypeProvider", uYn = re([C(0, Ua), C(1, qt), C(2, Cm), C(3, wt), C(4, _n), C(5, nBn), C(6, Wn)], uYn), dd(), zP(), aae(), I(), ii(), Ct(), we();
var WXS = class extends Ee {
  constructor() {
    super(...arguments), this._onDidChangeProviders = this._register(new be()), this.onDidChangeProviders = this._onDidChangeProviders.event, this._onDidChangeItems = this._register(new be()), this.onDidChangeItems = this._onDidChangeItems.event, this._providers = [];
  }
  registerCellStatusBarItemProvider(e) {
    this._providers.push(e);
    let t;
    return e.onDidChangeStatusBarItems && (t = e.onDidChangeStatusBarItems(() => this._onDidChangeItems.fire())), this._onDidChangeProviders.fire(), en(() => {
      t?.dispose();
      const n = this._providers.findIndex(i => i === e);
      this._providers.splice(n, 1);
    });
  }
  async getStatusBarItemsForCell(e, t, n, i) {
    const r = this._providers.filter(s => s.viewType === n || s.viewType === "*");
    return await Promise.all(r.map(async s => {
      try {
        return (await s.provideCellStatusBarItems(e, t, i)) ?? {
          items: []
        };
      } catch (o) {
        return s1(o), {
          items: []
        };
      }
    }));
  }
};
F3(), Ct(), I(), nt(), Qt(), dd(), we(), zw(), Ct(), mc(), ul(), lc(), I(), ut(), Ct(), gn(), Lr(), we(), Ui(), Qt(), jc(), Wi(), Nc(), jr(), Tu(), ul(), I(), ut(), we(), Ct(), I(), ut(), Ct(), we(), Lr(), Wi(), gL(), gn(), Xn(), Ir(), Fo(), aE(), rQ(), tr(), t_(), GS(), zo(), qn(), $i(), I(), nt();
var Ann = vn("elevatedFileService");
bp(), ii();
function GXS(e) {
  return !!e.stat;
}