var JpI = bMb,
  zVc = class extends uQ {
    constructor(t, e, n, i, r, s, o) {
      super(t, void 0, void 0, !0, n, i, r, s, o), this.notebookDiffViewModel = e, this._register(s.registerResolver(this));
    }
    static createInput(t, e) {
      const n = st.parse(`${ZpI}:${new Date().getMilliseconds().toString() + Math.random().toString()}`);
      return e.createInstance(zVc, n, t);
    }
    canHandleUri(t) {
      return t.toString() === this.multiDiffSource.toString();
    }
    async resolveDiffSource(t) {
      return {
        resources: this.notebookDiffViewModel
      };
    }
  };
zVc = Ae([F(2, zh), F(3, ew), F(4, _n), F(5, k3i), F(6, lv)], zVc), bi();
var iNe = class extends at {
  constructor(t, e, n, i, r, s, o, a, l) {
    super(), this._editorResolverService = n, this._configurationService = i, this._accessibilityService = r, this._instantiationService = s, this._fileService = o, this._notebookEditorModelResolverService = a, this.uriIdentService = l, this._handled = !1, this._contributedEditors = new Map(), this._contributedEditorDisposables = this._register(new Pt()), this._memento = new lme(iNe.CUSTOM_EDITORS_STORAGE_ID, t);
    const c = this._memento.getMemento(0, 1);
    this._editorResolverService.bufferChangeEvents(() => {
      for (const u of c[iNe.CUSTOM_EDITORS_ENTRY_ID] || []) this.add(new qXs(u), !1);
    }), this._register(e.onDidRegisterExtensions(() => {
      this._handled || (this._clear(), c[iNe.CUSTOM_EDITORS_ENTRY_ID] = [], this._memento.saveMemento());
    })), this._register(BpI.setHandler(u => this._setupHandler(u)));
  }
  dispose() {
    this._clear(), super.dispose();
  }
  _setupHandler(t) {
    this._handled = !0;
    const e = [...this._contributedEditors.values()].filter(r => !r.extension);
    this._clear();
    const n = new Map();
    e.forEach(r => {
      n.set(r.id, this.add(r));
    });
    for (const r of t) for (const s of r.value) {
      if (!s.type) {
        r.collector.error("Notebook does not specify type-property");
        continue;
      }
      const o = this.get(s.type);
      if (o) if (!o.extension && r.description.isBuiltin && e.find(a => a.id === s.type)) n.get(s.type)?.dispose();else {
        r.collector.error(`Notebook type '${s.type}' already used`);
        continue;
      }
      this.add(new qXs({
        extension: r.description.identifier,
        id: s.type,
        displayName: s.displayName,
        selectors: s.selector || [],
        priority: this._convertPriority(s.priority),
        providerDisplayName: r.description.displayName ?? r.description.identifier.value
      }));
    }
    const i = this._memento.getMemento(0, 1);
    i[iNe.CUSTOM_EDITORS_ENTRY_ID] = Array.from(this._contributedEditors.values()), this._memento.saveMemento();
  }
  clearEditorCache() {
    const t = this._memento.getMemento(0, 1);
    t[iNe.CUSTOM_EDITORS_ENTRY_ID] = [], this._memento.saveMemento();
  }
  _convertPriority(t) {
    return !t || t === CEi.default ? nw.default : nw.option;
  }
  _registerContributionPoint(t) {
    const e = new Pt();
    for (const n of t.selectors) {
      const i = n.include || n,
        r = {
          id: t.id,
          label: t.displayName,
          detail: t.providerDisplayName,
          priority: t.priority
        },
        s = {
          canHandleDiff: () => !!this._configurationService.getValue(Qb.textDiffEditorPreview) && !this._accessibilityService.isScreenReaderOptimized(),
          canSupportResource: h => h.scheme === Mt.vscodeNotebookCellOutput ? new URLSearchParams(h.query).get("openIn") === "notebook" : h.scheme === Mt.untitled || h.scheme === Mt.vscodeNotebookCell || this._fileService.hasProvider(h)
        },
        o = async ({
          resource: h,
          options: p
        }) => {
          let f;
          if (h.scheme === Mt.vscodeNotebookCellOutput) {
            const k = RM.parseCellOutputUri(h);
            if (!k || !k.notebook || k.cellHandle === void 0) throw new Error("Invalid cell output uri");
            f = {
              notebook: k.notebook,
              handle: k.cellHandle
            };
          } else f = RM.parse(h);
          let g, _;
          f ? (g = this.uriIdentService.asCanonicalUri(f.notebook), _ = {
            resource: h,
            options: p
          }) : g = this.uriIdentService.asCanonicalUri(h), _ || (_ = p?.cellOptions);
          let b;
          if (h.scheme === Mt.vscodeNotebookCellOutput) {
            if (f?.handle === void 0 || !f?.notebook) throw new Error("Invalid cell handle");
            _ = {
              resource: RM.generate(f.notebook, f.handle),
              options: p
            };
            const w = await this._notebookEditorModelResolverService.resolve(g).then(I => I.object.notebook.cells.findIndex(A => A.handle === f?.handle)).then(I => I >= 0 ? I : 0),
              T = [{
                start: w,
                end: w + 1
              }];
            b = {
              ...p,
              cellOptions: _,
              viewState: void 0,
              cellSelections: T
            };
          } else b = {
            ...p,
            cellOptions: _,
            viewState: void 0
          };
          const y = _?.resource;
          return {
            editor: DG.getOrCreate(this._instantiationService, g, y, t.id),
            options: b
          };
        },
        a = async ({
          resource: h,
          options: p
        }) => {
          const f = await this._notebookEditorModelResolverService.resolve({
            untitledResource: h
          }, t.id);
          return sn.once(f.object.notebook.onWillDispose)(() => {
            f.dispose();
          }), {
            editor: DG.getOrCreate(this._instantiationService, f.object.resource, void 0, t.id),
            options: p
          };
        },
        l = (h, p) => {
          const {
            modified: f,
            original: g,
            label: _,
            description: b
          } = h;
          return this._configurationService.getValue("notebook.experimental.enableNewDiffEditor") ? {
            editor: JpI.create(this._instantiationService, f.resource, _, b, g.resource, t.id)
          } : {
            editor: omt.create(this._instantiationService, f.resource, _, b, g.resource, t.id)
          };
        },
        u = {
          createEditorInput: o,
          createDiffEditorInput: l,
          createUntitledEditorInput: a,
          createMergeEditorInput: h => ({
            editor: this._instantiationService.createInstance(gfe, h.base.resource, {
              uri: h.input1.resource,
              title: h.input1.label ?? Ta(h.input1.resource),
              description: h.input1.description ?? "",
              detail: h.input1.detail
            }, {
              uri: h.input2.resource,
              title: h.input2.label ?? Ta(h.input2.resource),
              description: h.input2.description ?? "",
              detail: h.input2.detail
            }, h.result.resource)
          })
        },
        d = {
          createEditorInput: o,
          createDiffEditorInput: l
        };
      e.add(this._configurationService.onDidChangeConfiguration(h => {
        h.affectsConfiguration(Qb.textDiffEditorPreview) && (!!this._configurationService.getValue(Qb.textDiffEditorPreview) && !this._accessibilityService.isScreenReaderOptimized() ? (u.createDiffEditorInput = l, d.createDiffEditorInput = l) : (u.createDiffEditorInput = void 0, d.createDiffEditorInput = void 0));
      })), e.add(this._accessibilityService.onDidChangeScreenReaderOptimized(() => {
        !!this._configurationService.getValue(Qb.textDiffEditorPreview) && !this._accessibilityService.isScreenReaderOptimized() ? (u.createDiffEditorInput = l, d.createDiffEditorInput = l) : (u.createDiffEditorInput = void 0, d.createDiffEditorInput = void 0);
      })), e.add(this._editorResolverService.registerEditor(i, r, s, u)), e.add(this._editorResolverService.registerEditor(`${Mt.vscodeNotebookCell}:/**/${i}`, {
        ...r,
        priority: nw.exclusive
      }, s, d));
    }
    return e;
  }
  _clear() {
    this._contributedEditors.clear(), this._contributedEditorDisposables.clear();
  }
  get(t) {
    return this._contributedEditors.get(t);
  }
  add(t, e = !0) {
    if (this._contributedEditors.has(t.id)) throw new Error(`notebook type '${t.id}' ALREADY EXISTS`);
    this._contributedEditors.set(t.id, t);
    let n;
    if (t.extension && (n = this._registerContributionPoint(t), this._contributedEditorDisposables.add(n)), e) {
      const i = this._memento.getMemento(0, 1);
      i[iNe.CUSTOM_EDITORS_ENTRY_ID] = Array.from(this._contributedEditors.values()), this._memento.saveMemento();
    }
    return this._register(On(() => {
      const i = this._memento.getMemento(0, 1);
      i[iNe.CUSTOM_EDITORS_ENTRY_ID] = Array.from(this._contributedEditors.values()), this._memento.saveMemento(), n?.dispose(), this._contributedEditors.delete(t.id);
    }));
  }
  getContributedNotebook(t) {
    const e = [];
    for (const n of this._contributedEditors.values()) n.matches(t) && e.push(n);
    return e.length === 0 && t.scheme === Mt.untitled ? Array.from(this._contributedEditors.values()) : e;
  }
  [Symbol.iterator]() {
    return this._contributedEditors.values();
  }
};
iNe.CUSTOM_EDITORS_STORAGE_ID = "notebookEditors", iNe.CUSTOM_EDITORS_ENTRY_ID = "editors", iNe = Ae([F(0, yi), F(1, nd), F(2, NF), F(3, fi), F(4, Q1), F(5, _n), F(6, Vr), F(7, nMe), F(8, rh)], iNe);
var VVc = class {
  constructor(t) {
    this.contributedRenderers = new Map(), this.preferredMimetype = new A1(() => this.preferredMimetypeMemento.getMemento(1, 1)), this.preferredMimetypeMemento = new lme("workbench.editor.notebook.preferredRenderer2", t);
  }
  clear() {
    this.contributedRenderers.clear();
  }
  get(t) {
    return this.contributedRenderers.get(t);
  }
  getAll() {
    return Array.from(this.contributedRenderers.values());
  }
  add(t) {
    this.contributedRenderers.has(t.id) || this.contributedRenderers.set(t.id, t);
  }
  setPreferred(t, e, n) {
    const i = this.preferredMimetype.value,
      r = i[t.id];
    r ? r[e] = n : i[t.id] = {
      [e]: n
    }, this.preferredMimetypeMemento.saveMemento();
  }
  findBestRenderers(t, e, n) {
    let i;
    (l => {
      l[l.PreviouslySelected = 256] = "PreviouslySelected", l[l.SameExtensionAsNotebook = 512] = "SameExtensionAsNotebook", l[l.OtherRenderer = 768] = "OtherRenderer", l[l.BuiltIn = 1024] = "BuiltIn";
    })(i || (i = {}));
    const r = t && this.preferredMimetype.value[t.id]?.[e],
      s = t?.extension?.value,
      o = t?.id,
      a = Array.from(this.contributedRenderers.values()).map(l => {
        const c = n === void 0 ? l.matchesWithoutKernel(e) : l.matches(e, n);
        if (c === 3) return;
        const u = l.extensionId.value,
          d = r === l.id ? 256 : u === s || Dsf.get(u)?.has(o) ? 512 : l.isBuiltin ? 1024 : 768;
        return {
          ordered: {
            mimeType: e,
            rendererId: l.id,
            isTrusted: !0
          },
          score: d | c
        };
      }).filter(Ym);
    return a.length === 0 ? [{
      mimeType: e,
      rendererId: Lrs,
      isTrusted: !0
    }] : a.sort((l, c) => l.score - c.score).map(l => l.ordered);
  }
};
VVc = Ae([F(0, yi)], VVc);
var emI = class {
    constructor(t, e) {
      this.model = t, this._modelEventListeners = new Pt(), this._modelEventListeners.add(t.onWillDispose(() => e(t)));
    }
    get uri() {
      return this.model.uri;
    }
    getCellIndex(t) {
      return this.model.cells.findIndex(e => Xc(e.uri, t));
    }
    dispose() {
      this._modelEventListeners.dispose();
    }
  },
  CYi = class extends at {
    constructor(t, e, n, i, r, s, o) {
      super(), this._extensionService = t, this._configurationService = e, this._accessibilityService = n, this._instantiationService = i, this._storageService = r, this._notebookDocumentService = s, this._commandService = o, this._notebookProviders = new Map(), this._notebookProviderInfoStore = void 0, this._notebookRenderersInfoStore = this._instantiationService.createInstance(VVc), this._onDidChangeOutputRenderers = this._register(new Ze()), this.onDidChangeOutputRenderers = this._onDidChangeOutputRenderers.event, this._notebookStaticPreloadInfoStore = new Set(), this._models = new od(), this._onWillAddNotebookDocument = this._register(new Ze()), this._onDidAddNotebookDocument = this._register(new Ze()), this._onWillRemoveNotebookDocument = this._register(new Ze()), this._onDidRemoveNotebookDocument = this._register(new Ze()), this.onWillAddNotebookDocument = this._onWillAddNotebookDocument.event, this.onDidAddNotebookDocument = this._onDidAddNotebookDocument.event, this.onDidRemoveNotebookDocument = this._onDidRemoveNotebookDocument.event, this.onWillRemoveNotebookDocument = this._onWillRemoveNotebookDocument.event, this._onAddViewType = this._register(new Ze()), this.onAddViewType = this._onAddViewType.event, this._onWillRemoveViewType = this._register(new Ze()), this.onWillRemoveViewType = this._onWillRemoveViewType.event, this._onDidChangeEditorTypes = this._register(new Ze()), this.onDidChangeEditorTypes = this._onDidChangeEditorTypes.event, this._lastClipboardIsCopy = !0, this._register(UpI.setHandler(l => {
        this._notebookRenderersInfoStore.clear();
        for (const c of l) for (const u of c.value) {
          if (!u.entrypoint) {
            c.collector.error("Notebook renderer does not specify entry point");
            continue;
          }
          const d = u.id;
          if (!d) {
            c.collector.error("Notebook renderer does not specify id-property");
            continue;
          }
          this._notebookRenderersInfoStore.add(new XpI({
            id: d,
            extension: c.description,
            entrypoint: u.entrypoint,
            displayName: u.displayName,
            mimeTypes: u.mimeTypes || [],
            dependencies: u.dependencies,
            optionalDependencies: u.optionalDependencies,
            requiresMessaging: u.requiresMessaging
          }));
        }
        this._onDidChangeOutputRenderers.fire();
      })), this._register(jpI.setHandler(l => {
        this._notebookStaticPreloadInfoStore.clear();
        for (const c of l) if (nlt(c.description, "contribNotebookStaticPreloads")) for (const u of c.value) {
          if (!u.entrypoint) {
            c.collector.error("Notebook preload does not specify entry point");
            continue;
          }
          const d = u.type;
          if (!d) {
            c.collector.error("Notebook preload does not specify type-property");
            continue;
          }
          this._notebookStaticPreloadInfoStore.add(new QpI({
            type: d,
            extension: c.description,
            entrypoint: u.entrypoint,
            localResourceRoots: u.localResourceRoots ?? []
          }));
        }
      }));
      const a = () => {
        this._displayOrder = new Nsf(this._configurationService.getValue(Qb.displayOrder) || [], this._accessibilityService.isScreenReaderOptimized() ? Msf : iil);
      };
      a(), this._register(this._configurationService.onDidChangeConfiguration(l => {
        l.affectsConfiguration(Qb.displayOrder) && a();
      })), this._register(this._accessibilityService.onDidChangeScreenReaderOptimized(() => {
        a();
      })), this._memento = new lme(CYi._storageNotebookViewTypeProvider, this._storageService), this._viewTypeCache = this._memento.getMemento(1, 1);
    }
    get notebookProviderInfoStore() {
      return this._notebookProviderInfoStore || (this._notebookProviderInfoStore = this._register(this._instantiationService.createInstance(iNe))), this._notebookProviderInfoStore;
    }
    getEditorTypes() {
      return [...this.notebookProviderInfoStore].map(t => ({
        id: t.id,
        displayName: t.displayName,
        providerDisplayName: t.providerDisplayName
      }));
    }
    clearEditorCache() {
      this.notebookProviderInfoStore.clearEditorCache();
    }
    _postDocumentOpenActivation(t) {
      this._extensionService.activateByEvent(`onNotebook:${t}`), this._extensionService.activateByEvent("onNotebook:*");
    }
    async canResolve(t) {
      return this._notebookProviders.has(t) ? !0 : (await this._extensionService.whenInstalledExtensionsRegistered(), await this._extensionService.activateByEvent(`onNotebookSerializer:${t}`), this._notebookProviders.has(t));
    }
    registerContributedNotebookType(t, e) {
      const n = new qXs({
        extension: e.extension,
        id: t,
        displayName: e.displayName,
        providerDisplayName: e.providerDisplayName,
        priority: e.priority || nw.default,
        selectors: []
      });
      n.update({
        selectors: e.filenamePattern
      });
      const i = this.notebookProviderInfoStore.add(n);
      return this._onDidChangeEditorTypes.fire(), On(() => {
        i.dispose(), this._onDidChangeEditorTypes.fire();
      });
    }
    _registerProviderData(t, e) {
      if (this._notebookProviders.has(t)) throw new Error(`notebook provider for viewtype '${t}' already exists`);
      return this._notebookProviders.set(t, e), this._onAddViewType.fire(t), On(() => {
        this._onWillRemoveViewType.fire(t), this._notebookProviders.delete(t);
      });
    }
    registerNotebookSerializer(t, e, n) {
      return this.notebookProviderInfoStore.get(t)?.update({
        options: n.options
      }), this._viewTypeCache[t] = e.id.value, this._persistMementos(), this._registerProviderData(t, new _at(t, n, e));
    }
    async withNotebookDataProvider(t) {
      const e = this.notebookProviderInfoStore.get(t);
      if (!e) {
        const i = this.getViewTypeProvider(t),
          r = i ? [Cf({
            id: "workbench.notebook.action.installMissingViewType",
            label: D(8327, null, t),
            run: async () => {
              await this._commandService.executeCommand(E3i, i);
            }
          })] : [];
        throw Vfd(`UNKNOWN notebook type '${t}'`, r);
      }
      await this.canResolve(e.id);
      const n = this._notebookProviders.get(e.id);
      if (!n) throw new Error(`NO provider registered for view type: '${e.id}'`);
      return n;
    }
    tryGetDataProviderSync(t) {
      const e = this.notebookProviderInfoStore.get(t);
      if (e) return this._notebookProviders.get(e.id);
    }
    _persistMementos() {
      this._memento.saveMemento();
    }
    getViewTypeProvider(t) {
      return this._viewTypeCache[t];
    }
    getRendererInfo(t) {
      return this._notebookRenderersInfoStore.get(t);
    }
    updateMimePreferredRenderer(t, e, n, i) {
      const r = this.notebookProviderInfoStore.get(t);
      r && this._notebookRenderersInfoStore.setPreferred(r, e, n), this._displayOrder.prioritize(e, i);
    }
    saveMimeDisplayOrder(t) {
      this._configurationService.updateValue(Qb.displayOrder, this._displayOrder.toArray(), t);
    }
    getRenderers() {
      return this._notebookRenderersInfoStore.getAll();
    }
    *getStaticPreloads(t) {
      for (const e of this._notebookStaticPreloadInfoStore) e.type === t && (yield e);
    }
    async createNotebookTextModel(t, e, n) {
      if (this._models.has(e)) throw new Error(`notebook for ${e} already exists`);
      const i = await this.withNotebookDataProvider(t);
      if (!(i instanceof _at)) throw new Error("CANNOT open file notebook with this provider");
      const r = n ? await aW(n) : Ar.fromByteArray([]),
        s = await i.serializer.dataToNotebook(r),
        o = this._instantiationService.createInstance(GXs, i.viewType, e, s.cells, s.metadata, i.serializer.options),
        a = new emI(o, this._onWillDisposeDocument.bind(this));
      return this._models.set(e, a), this._notebookDocumentService.addNotebookDocument(a), this._onWillAddNotebookDocument.fire(o), this._onDidAddNotebookDocument.fire(o), this._postDocumentOpenActivation(i.viewType), o;
    }
    async createNotebookTextDocumentSnapshot(t, e, n) {
      const i = this.getNotebookTextModel(t);
      if (!i) throw new Error(`notebook for ${t} doesn't exist`);
      const r = await this.withNotebookDataProvider(i.viewType);
      if (!(r instanceof _at)) throw new Error("CANNOT open file notebook with this provider");
      const s = r.serializer,
        o = this._configurationService.getValue(Qb.outputBackupSizeLimit) * 1024,
        a = i.createSnapshot({
          context: e,
          outputSizeLimit: o,
          transientOptions: s.options
        }),
        l = i.metadata.indentAmount;
      typeof l == "string" && l && (a.metadata.indentAmount = l);
      const c = await s.notebookToData(a);
      if (n.isCancellationRequested) throw new Mc();
      return nbt(c);
    }
    async restoreNotebookTextModelFromSnapshot(t, e, n) {
      const i = this.getNotebookTextModel(t);
      if (!i) throw new Error(`notebook for ${t} doesn't exist`);
      const r = await this.withNotebookDataProvider(i.viewType);
      if (!(r instanceof _at)) throw new Error("CANNOT open file notebook with this provider");
      const s = r.serializer,
        o = await aW(n),
        a = await r.serializer.dataToNotebook(o);
      return i.restoreSnapshot(a, s.options), i;
    }
    getNotebookTextModel(t) {
      return this._models.get(t)?.model;
    }
    getNotebookTextModels() {
      return ip.map(this._models.values(), t => t.model);
    }
    listNotebookDocuments() {
      return [...this._models].map(t => t[1].model);
    }
    _onWillDisposeDocument(t) {
      const e = this._models.get(t.uri);
      e && (this._onWillRemoveNotebookDocument.fire(e.model), this._models.delete(t.uri), this._notebookDocumentService.removeNotebookDocument(e), e.dispose(), this._onDidRemoveNotebookDocument.fire(e.model));
    }
    getOutputMimeTypeInfo(t, e, n) {
      const i = this._displayOrder.sort(new Set(n.outputs.map(s => s.mime))),
        r = this.notebookProviderInfoStore.get(t.viewType);
      return i.flatMap(s => this._notebookRenderersInfoStore.findBestRenderers(r, s, e)).sort((s, o) => (s.rendererId === Lrs ? 1 : 0) - (o.rendererId === Lrs ? 1 : 0));
    }
    getContributedNotebookTypes(t) {
      return t ? this.notebookProviderInfoStore.getContributedNotebook(t) : [...this.notebookProviderInfoStore];
    }
    hasSupportedNotebooks(t) {
      if (this._models.has(t)) return !0;
      const e = this.notebookProviderInfoStore.getContributedNotebook(t);
      return e.length ? e.some(n => n.matches(t) && (n.priority === nw.default || n.priority === nw.exclusive)) : !1;
    }
    getContributedNotebookType(t) {
      return this.notebookProviderInfoStore.get(t);
    }
    getNotebookProviderResourceRoots() {
      const t = [];
      return this._notebookProviders.forEach(e => {
        e.extensionData.location && t.push(st.revive(e.extensionData.location));
      }), t;
    }
    setToCopy(t, e) {
      this._cutItems = t, this._lastClipboardIsCopy = e;
    }
    getToCopy() {
      if (this._cutItems) return {
        items: this._cutItems,
        isCopy: this._lastClipboardIsCopy
      };
    }
  };
CYi._storageNotebookViewTypeProvider = "notebook.viewTypeProvider", CYi = Ae([F(0, nd), F(1, fi), F(2, Q1), F(3, _n), F(4, yi), F(5, Mrs), F(6, sr)], CYi), oU(), rB(), WEt(), E(), bi(), qt(), Ve();
var tmI = class extends at {
  constructor() {
    super(...arguments), this._onDidChangeProviders = this._register(new Ze()), this.onDidChangeProviders = this._onDidChangeProviders.event, this._onDidChangeItems = this._register(new Ze()), this.onDidChangeItems = this._onDidChangeItems.event, this._providers = [];
  }
  registerCellStatusBarItemProvider(t) {
    this._providers.push(t);
    let e;
    return t.onDidChangeStatusBarItems && (e = t.onDidChangeStatusBarItems(() => this._onDidChangeItems.fire())), this._onDidChangeProviders.fire(), On(() => {
      e?.dispose();
      const n = this._providers.findIndex(i => i === t);
      this._providers.splice(n, 1);
    });
  }
  async getStatusBarItemsForCell(t, e, n, i) {
    const r = this._providers.filter(s => s.viewType === n || s.viewType === "*");
    return await Promise.all(r.map(async s => {
      try {
        return (await s.provideCellStatusBarItems(t, e, i)) ?? {
          items: []
        };
      } catch (o) {
        return aP(o), {
          items: []
        };
      }
    }));
  }
};
hW(), qt(), E(), kt(), Sn(), oU(), E(), za(), bi(), qt(), Ve(), Yi(), Eo(), ur(), mct(), oU(), E(), kt();
var KVc = Qn("INotebookLoggingService");
Gqe(), ZI();
var Z3t = class extends w9e {
  constructor(t, e, n, i, r, s) {
    super(), this.resource = t, this._hasAssociatedFilePath = e, this.viewType = n, this._workingCopyManager = i, this._filesConfigurationService = s, this._onDidChangeDirty = this._register(new Ze()), this._onDidSave = this._register(new Ze()), this._onDidChangeOrphaned = this._register(new Ze()), this._onDidChangeReadonly = this._register(new Ze()), this._onDidRevertUntitled = this._register(new Ze()), this.onDidChangeDirty = this._onDidChangeDirty.event, this.onDidSave = this._onDidSave.event, this.onDidChangeOrphaned = this._onDidChangeOrphaned.event, this.onDidChangeReadonly = this._onDidChangeReadonly.event, this.onDidRevertUntitled = this._onDidRevertUntitled.event, this._workingCopyListeners = this._register(new Pt()), this.scratchPad = r;
  }
  dispose() {
    this._workingCopy?.dispose(), super.dispose();
  }
  get notebook() {
    return this._workingCopy?.model?.notebookModel;
  }
  isResolved() {
    return !!this._workingCopy?.model?.notebookModel;
  }
  async canDispose() {
    return this._workingCopy && Z3t._isStoredFileWorkingCopy(this._workingCopy) ? this._workingCopyManager.stored.canDispose(this._workingCopy) : !0;
  }
  isDirty() {
    return this._workingCopy?.isDirty() ?? !1;
  }
  isModified() {
    return this._workingCopy?.isModified() ?? !1;
  }
  isOrphaned() {
    return Z3t._isStoredFileWorkingCopy(this._workingCopy) && this._workingCopy.hasState(4);
  }
  hasAssociatedFilePath() {
    return !Z3t._isStoredFileWorkingCopy(this._workingCopy) && !!this._workingCopy?.hasAssociatedFilePath;
  }
  isReadonly() {
    return Z3t._isStoredFileWorkingCopy(this._workingCopy) ? this._workingCopy?.isReadonly() : this._filesConfigurationService.isReadonly(this.resource);
  }
  get hasErrorState() {
    return this._workingCopy && "hasState" in this._workingCopy ? this._workingCopy.hasState(5) : !1;
  }
  async revert(t) {
    return Gv(this.isResolved()), this._workingCopy.revert(t);
  }
  async save(t) {
    return Gv(this.isResolved()), this._workingCopy.save(t);
  }
  async load(t) {
    return !this._workingCopy || !this._workingCopy.model ? (this.resource.scheme === Mt.untitled ? (this._hasAssociatedFilePath ? this._workingCopy = await this._workingCopyManager.resolve({
      associatedResource: this.resource
    }) : this._workingCopy = await this._workingCopyManager.resolve({
      untitledResource: this.resource,
      isScratchpad: this.scratchPad
    }), this._register(this._workingCopy.onDidRevert(() => this._onDidRevertUntitled.fire()))) : (this._workingCopy = await this._workingCopyManager.resolve(this.resource, {
      limits: t?.limits,
      reload: t?.forceReadFromFile ? {
        async: !1,
        force: !0
      } : void 0
    }), this._workingCopyListeners.add(this._workingCopy.onDidSave(e => this._onDidSave.fire(e))), this._workingCopyListeners.add(this._workingCopy.onDidChangeOrphaned(() => this._onDidChangeOrphaned.fire())), this._workingCopyListeners.add(this._workingCopy.onDidChangeReadonly(() => this._onDidChangeReadonly.fire()))), this._workingCopyListeners.add(this._workingCopy.onDidChangeDirty(() => this._onDidChangeDirty.fire(), void 0)), this._workingCopyListeners.add(this._workingCopy.onWillDispose(() => {
      this._workingCopyListeners.clear(), this._workingCopy?.model?.dispose();
    }))) : await this._workingCopyManager.resolve(this.resource, {
      reload: {
        async: !t?.forceReadFromFile,
        force: t?.forceReadFromFile
      },
      limits: t?.limits
    }), Gv(this.isResolved()), this;
  }
  async saveAs(t) {
    const e = await this._workingCopyManager.saveAs(this.resource, t);
    if (e) return {
      resource: e.resource
    };
  }
  static _isStoredFileWorkingCopy(t) {
    return !(t && t.capabilities & 2);
  }
};
Z3t = Ae([F(5, gT)], Z3t);
var nmI = class extends at {
    constructor(t, e, n, i) {
      super(), this._notebookModel = t, this._notebookService = e, this._configurationService = n, this._notebookLogService = i, this._onDidChangeContent = this._register(new Ze()), this.onDidChangeContent = this._onDidChangeContent.event, this.configuration = void 0, this.onWillDispose = t.onWillDispose.bind(t), this._register(t.onDidChangeContent(s => {
        for (const o of s.rawEvents) if (o.kind !== IP.Initialize && !o.transient) {
          this._onDidChangeContent.fire({
            isRedoing: !1,
            isUndoing: !1,
            isInitial: !1
          });
          break;
        }
      }));
      const r = this._configurationService.getValue(Qb.remoteSaving);
      (r || t.uri.scheme === Mt.vscodeRemote) && (this.configuration = {
        backupDelay: 1e4
      }), r && this.setSaveDelegate().catch(console.error);
    }
    async setSaveDelegate() {
      await this.getNotebookSerializer(), this.save = async (t, e) => {
        try {
          let n = this._notebookService.tryGetDataProviderSync(this.notebookModel.viewType)?.serializer;
          if (n || (this._notebookLogService.info("WorkingCopyModel", "No serializer found for notebook model, checking if provider still needs to be resolved"), n = await this.getNotebookSerializer()), e.isCancellationRequested) throw new Mc();
          return await n.save(this._notebookModel.uri, this._notebookModel.versionId, t, e);
        } catch (n) {
          throw n;
        }
      };
    }
    dispose() {
      this._notebookModel.dispose(), super.dispose();
    }
    get notebookModel() {
      return this._notebookModel;
    }
    async snapshot(t, e) {
      return this._notebookService.createNotebookTextDocumentSnapshot(this._notebookModel.uri, t, e);
    }
    async update(t, e) {
      const n = await this.getNotebookSerializer(),
        i = await aW(t),
        r = await n.dataToNotebook(i);
      if (e.isCancellationRequested) throw new Mc();
      this._notebookLogService.info("WorkingCopyModel", "Notebook content updated from file system - " + this._notebookModel.uri.toString()), this._notebookModel.reset(r.cells, r.metadata, n.options);
    }
    async getNotebookSerializer() {
      const t = await this._notebookService.withNotebookDataProvider(this.notebookModel.viewType);
      if (!(t instanceof _at)) throw new Error("CANNOT open file notebook with this provider");
      return t.serializer;
    }
    get versionId() {
      return this._notebookModel.alternativeVersionId;
    }
    pushStackElement() {
      this._notebookModel.pushStackElement();
    }
  },
  YVc = class {
    constructor(t, e, n, i) {
      this._viewType = t, this._notebookService = e, this._configurationService = n, this._notebookLogService = i;
    }
    async createModel(t, e, n) {
      const i = this._notebookService.getNotebookTextModel(t) ?? (await this._notebookService.createNotebookTextModel(this._viewType, t, e));
      return new nmI(i, this._notebookService, this._configurationService, this._notebookLogService);
    }
  };
YVc = Ae([F(1, zae), F(2, fi), F(3, KVc)], YVc), Ve(), Gqe(), qt(), id(), zp(), hu(), E(), Lt(), qt(), Xn(), fo(), Ve(), Rr(), Sn(), _d(), fs(), cd(), ao(), sh(), zp(), E(), Lt(), Ve(), qt(), E(), Lt(), qt(), Ve(), fo(), fs(), G4(), Xn(), Xi(), Eo(), Hle(), za(), ZI(), oye(), Gs(), yy(), nT(), gu(), Ri(), $o(), E(), kt();
var Ejn = Qn("elevatedFileService");
sb(), bi();
function imI(t) {
  return !!t.stat;
}