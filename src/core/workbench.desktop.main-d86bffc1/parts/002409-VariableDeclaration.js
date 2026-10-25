var SWn = class {
    constructor(e, t, n, i) {
      this.uri = e, this.title = t, this.detail = n, this.description = i;
    }
  },
  Rne = class extends Nye {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
      super(i, void 0, s, o, a, c, u, h, p), this.base = e, this.input1 = t, this.input2 = n, this.result = i, this._instaService = r, this.configurationService = l, this.closeHandler = {
        showConfirm: () => this._inputModel?.shouldConfirmClose() ?? !1,
        confirm: async g => {
          nee(() => g.every(v => v.editor instanceof Rne));
          const f = g.map(v => v.editor._inputModel).filter(Pl);
          return await this._inputModel.confirmClose(f);
        }
      }, this.mergeEditorModeFactory = this._instaService.createInstance(this.useWorkingCopy ? FZo : yWn, this._instaService.createInstance(_9b));
    }
    get useWorkingCopy() {
      return this.configurationService.getValue("mergeEditor.useWorkingCopy") ?? !1;
    }
    dispose() {
      super.dispose();
    }
    get typeId() {
      return Rne.ID;
    }
    get editorId() {
      return yS.id;
    }
    get capabilities() {
      let e = super.capabilities | 256;
      return this.useWorkingCopy && (e |= 4), e;
    }
    getName() {
      return k(7755, null, super.getName());
    }
    async resolve() {
      if (!this._inputModel) {
        const e = this._register(await this.mergeEditorModeFactory.createInputModel({
          base: this.base,
          input1: this.input1,
          input2: this.input2,
          result: this.result
        }));
        this._inputModel = e, this._register(Kc(t => {
          e.isDirty.read(t), this._onDidChangeDirty.fire();
        })), await this._inputModel.model.onInitialized;
      }
      return this._inputModel;
    }
    async accept() {
      await this._inputModel?.accept();
    }
    async save(e, t) {
      await this._inputModel?.save(t);
    }
    toUntyped() {
      return {
        input1: {
          resource: this.input1.uri,
          label: this.input1.title,
          description: this.input1.description,
          detail: this.input1.detail
        },
        input2: {
          resource: this.input2.uri,
          label: this.input2.title,
          description: this.input2.description,
          detail: this.input2.detail
        },
        base: {
          resource: this.base
        },
        result: {
          resource: this.result
        },
        options: {
          override: this.typeId
        }
      };
    }
    matches(e) {
      return this === e ? !0 : e instanceof Rne ? xc(this.base, e.base) && xc(this.input1.uri, e.input1.uri) && xc(this.input2.uri, e.input2.uri) && xc(this.result, e.result) : $ve(e) ? (this.editorId === e.options?.override || e.options?.override === void 0) && xc(this.base, e.base.resource) && xc(this.input1.uri, e.input1.resource) && xc(this.input2.uri, e.input2.resource) && xc(this.result, e.result.resource) : !1;
    }
    async revert(e, t) {
      return this._inputModel?.revert(t);
    }
    isDirty() {
      return this._inputModel?.isDirty.get() ?? !1;
    }
    setLanguageId(e, t) {
      this._inputModel?.model.setLanguageId(e, t);
    }
  };
Rne.ID = "mergeEditor.Input", Rne = re([C(4, wt), C(5, hn), C(6, tm), C(7, pc), C(8, Mi), C(9, qt), C(10, Zw), C(11, Fv), C(12, iae)], Rne), I(), gn(), ii(), Ct(), we(), f2(), hi(), bu(), Ya(), Ir(), Qt(), Rue(), I(), we(), Ya(), nt(), Gl(), Vtl(), WSn(), Rue();
var A3p = class extends Ee {
    constructor(e, t) {
      super(), this.model = e, this._instantiationService = t, this._documents = nrs(this.model, this.model.documents), this._documentsArr = Os(this, n => {
        const i = this._documents.read(n);
        return i === "loading" ? [] : i;
      }), this.isLoading = Os(this, n => this._documents.read(n) === "loading"), this.items = W_n(this, this._documentsArr, (n, i) => i.add(this._instantiationService.createInstance($Zo, n, this))).recomputeInitiallyAndOnChange(this._store), this.focusedDiffItem = Os(this, n => this.items.read(n).find(i => i.isFocused.read(n))), this.activeDiffItem = S7c(this, (n, i) => this.focusedDiffItem.read(n) ?? (i && this.items.read(n).indexOf(i) !== -1) ? i : void 0);
    }
    async waitForDiffs() {
      for (const e of this.items.get()) await e.diffEditorViewModel.waitForDiff();
    }
    collapseAll() {
      Gh(e => {
        for (const t of this.items.get()) t.collapsed.set(!0, e);
      });
    }
    expandAll() {
      Gh(e => {
        for (const t of this.items.get()) t.collapsed.set(!1, e);
      });
    }
    get contextKeys() {
      return this.model.contextKeys;
    }
  },
  $Zo = class extends Ee {
    constructor(e, t, n, i) {
      super(), this._editorViewModel = t, this._instantiationService = n, this._modelService = i, this.collapsed = Qo(this, !1), this.lastTemplateData = Qo(this, {
        contentHeight: 500,
        selections: void 0
      }), this.isActive = Os(this, l => this._editorViewModel.activeDiffItem.read(l) === this), this._isFocusedSource = Qo(this, Nw(!1)), this.isFocused = Os(this, l => this._isFocusedSource.read(l).read(l)), this.isAlive = Qo(this, !0), this._register(en(() => {
        this.isAlive.set(!1, void 0);
      })), this.documentDiffItemRef = this._register(e.createNewRef(this));
      function r(l) {
        return {
          ...l,
          hideUnchangedRegions: {
            enabled: !0
          }
        };
      }
      const s = this._instantiationService.createInstance(KSn, r(this.documentDiffItem.options || {}));
      this.documentDiffItem.onOptionsDidChange && this._register(this.documentDiffItem.onOptionsDidChange(() => {
        s.updateOptions(r(this.documentDiffItem.options || {}));
      }));
      const o = new We(),
        a = this.documentDiffItem.original ?? o.add(this._modelService.createModel("", null)),
        c = this.documentDiffItem.modified ?? o.add(this._modelService.createModel("", null));
      o.add(this.documentDiffItemRef.createNewRef(this)), this.diffEditorViewModelRef = this._register(Zft.createWithDisposable(this._instantiationService.createInstance($Sn, {
        original: a,
        modified: c
      }, s), o, this));
    }
    get diffEditorViewModel() {
      return this.diffEditorViewModelRef.object;
    }
    get originalUri() {
      return this.documentDiffItem.original?.uri;
    }
    get modifiedUri() {
      return this.documentDiffItem.modified?.uri;
    }
    setIsFocused(e, t) {
      this._isFocusedSource.set(e, t);
    }
    get documentDiffItem() {
      return this.documentDiffItemRef.object;
    }
    getKey() {
      return JSON.stringify([this.originalUri?.toString(), this.modifiedUri?.toString()]);
    }
  };
$Zo = re([C(2, wt), C(3, yc)], $Zo), jl(), L_(), ut(), nt(), Nc(), Bx(), qx(), Dg(), I(), Si(), ut(), hh();
var R3p = Fi("multi-diff-editor-label-icon", Oe.diffMultiple, k(7857, null));
rZt();
var MH = class extends p0 {
  constructor(e, t, n, i = !1, r, s, o, a, c) {
    super(), this.multiDiffSource = e, this.label = t, this.initialResources = n, this.isTransient = i, this._textModelService = r, this._textResourceConfigurationService = s, this._instantiationService = o, this._multiDiffSourceResolverService = a, this._textFileService = c, this._name = "", this._viewModel = new cUc(() => this._createViewModel()), this._resolvedSource = new b7c(async () => {
      const l = this.initialResources ? {
        resources: H6c.const(this.initialResources)
      } : await this._multiDiffSourceResolverService.resolve(this.multiDiffSource);
      return {
        source: l,
        resources: l ? nrs(this, l.resources) : Nw([])
      };
    }), this.resources = Os(this, l => this._resolvedSource.cachedPromiseResult.read(l)?.data?.resources.read(l)), this.textFileServiceOnDidChange = this._register(new b9b(this._textFileService.files.onDidChangeDirty, l => l.resource.toString(), l => l.toString())), this._isDirtyObservables = W_n(this, this.resources.map(l => l ?? []), l => {
      const u = l.modifiedUri ? M3p(this.textFileServiceOnDidChange, this._textFileService, l.modifiedUri) : Nw(!1),
        h = l.originalUri ? M3p(this.textFileServiceOnDidChange, this._textFileService, l.originalUri) : Nw(!1);
      return Os(p => u.read(p) || h.read(p));
    }, l => l.getKey()), this._isDirtyObservable = Os(this, l => this._isDirtyObservables.read(l).some(u => u.read(l))).keepObserved(this._store), this.onDidChangeDirty = It.fromObservableLight(this._isDirtyObservable), this.closeHandler = {
      async confirm() {
        return 1;
      },
      showConfirm() {
        return !1;
      }
    }, this._register(Kc(l => {
      const u = this.resources.read(l),
        h = this.label ?? k(7859, null);
      u && u.length === 1 ? this._name = k(7860, null, h) : u ? this._name = k(7861, null, h, u.length) : this._name = h, this._onDidChangeLabel.fire();
    }));
  }
  static fromResourceMultiDiffEditorInput(e, t) {
    if (!e.multiDiffSource && !e.resources) throw new ld("MultiDiffEditorInput requires either multiDiffSource or resources");
    const n = e.multiDiffSource ?? Ae.parse(`multi-diff-editor:${new Date().getMilliseconds().toString() + Math.random().toString()}`);
    return t.createInstance(MH, n, e.label, e.resources?.map(i => new GEt(i.original.resource, i.modified.resource, i.goToFileResource)), e.isTransient ?? !1);
  }
  static fromSerialized(e, t) {
    return t.createInstance(MH, Ae.parse(e.multiDiffSourceUri), e.label, e.resources?.map(n => new GEt(n.originalUri ? Ae.parse(n.originalUri) : void 0, n.modifiedUri ? Ae.parse(n.modifiedUri) : void 0, n.goToFileUri ? Ae.parse(n.goToFileUri) : void 0)), !1);
  }
  get resource() {
    return this.multiDiffSource;
  }
  get capabilities() {
    return 2;
  }
  get typeId() {
    return MH.ID;
  }
  getName() {
    return this._name;
  }
  get editorId() {
    return yS.id;
  }
  getIcon() {
    return R3p;
  }
  serialize() {
    return {
      label: this.label,
      multiDiffSourceUri: this.multiDiffSource.toString(),
      resources: this.initialResources?.map(e => ({
        originalUri: e.originalUri?.toString(),
        modifiedUri: e.modifiedUri?.toString(),
        goToFileUri: e.goToFileUri?.toString()
      }))
    };
  }
  setLanguageId(e, t) {
    const i = this._viewModel.requireValue().activeDiffItem.get()?.documentDiffItem;
    if (!i) return;
    const r = i.modified ?? i.original;
    r && r.setLanguage(e, t);
  }
  async getViewModel() {
    return this._viewModel.getPromise();
  }
  async _createViewModel() {
    const e = await this._createModel();
    if (this.isDisposed()) throw e.dispose(), new Ml();
    this._register(e);
    const t = new A3p(e, this._instantiationService);
    if (this.isDisposed()) throw t.dispose(), new Ml();
    return this._register(t), await op(t.waitForDiffs(), 1e3), t;
  }
  async _createModel() {
    const e = await this._resolvedSource.getPromise(),
      t = this._textResourceConfigurationService,
      n = W_n(this, e.resources, async (a, c) => {
        let l, u;
        const h = new We();
        try {
          [l, u] = await Promise.all([a.originalUri ? this._textModelService.createModelReference(a.originalUri) : void 0, a.modifiedUri ? this._textModelService.createModelReference(a.modifiedUri) : void 0]), l && h.add(l), u && h.add(u);
        } catch (f) {
          console.error(f), Vr(f);
          return;
        }
        const p = a.modifiedUri ?? a.originalUri,
          g = {
            multiDiffEditorItem: a,
            original: l?.object.textEditorModel,
            modified: u?.object.textEditorModel,
            contextKeys: a.contextKeys,
            get options() {
              return {
                ...y9b(u?.object.isReadonly() ?? !0),
                ...S9b(t.getValue(p))
              };
            },
            onOptionsDidChange: f => this._textResourceConfigurationService.onDidChangeConfiguration(v => {
              (v.affectsConfiguration(p, "editor") || v.affectsConfiguration(p, "diffEditor")) && f();
            })
          };
        return c.add(Zft.createOfNonDisposable(g, h, this));
      }, a => JSON.stringify([a.modifiedUri?.toString(), a.originalUri?.toString()])),
      i = Qo("documents", "loading"),
      r = Os(async a => {
        const c = n.read(a),
          u = (await Promise.all(c)).filter(Pl);
        i.set(u, void 0);
      }),
      s = f9e(r);
    return await r.get(), {
      dispose: () => s.dispose(),
      documents: new f3t(i),
      contextKeys: e.source?.contextKeys
    };
  }
  matches(e) {
    return super.matches(e) ? !0 : e instanceof MH ? this.multiDiffSource.toString() === e.multiDiffSource.toString() : !1;
  }
  isDirty() {
    return this._isDirtyObservable.get();
  }
  async save(e, t) {
    return await this.doSaveOrRevert("save", e, t), this;
  }
  revert(e, t) {
    return this.doSaveOrRevert("revert", e, t);
  }
  async doSaveOrRevert(e, t, n) {
    const i = this._viewModel.currentValue?.items.get();
    i && (await Promise.all(i.map(async r => {
      const s = r.diffEditorViewModel.model,
        o = s.original.uri.scheme !== ft.untitled && this._textFileService.isDirty(s.original.uri);
      await Promise.all([o ? e === "save" ? this._textFileService.save(s.original.uri, n) : this._textFileService.revert(s.original.uri, n) : Promise.resolve(), e === "save" ? this._textFileService.save(s.modified.uri, n) : this._textFileService.revert(s.modified.uri, n)]);
    })));
  }
};
MH.ID = "workbench.input.multiDiffEditor", MH = re([C(4, wc), C(5, Fv), C(6, wt), C(7, n7n), C(8, tm)], MH);
var b9b = class extends Ee {
  constructor(e, t, n) {
    super(), this._event = e, this._getEventArgsKey = t, this._keyToString = n, this._count = 0, this._buckets = new Map(), this._eventSubscription = this._register(new on()), this._handleEventChange = i => {
      const r = this._getEventArgsKey(i),
        s = this._buckets.get(r);
      if (s) for (const o of s) o(i);
    };
  }
  filteredEvent(e) {
    return t => {
      const n = this._keyToString(e);
      let i = this._buckets.get(n);
      return i || (i = new Set(), this._buckets.set(n, i)), i.add(t), this._count++, this._count === 1 && (this._eventSubscription.value = this._event(this._handleEventChange)), {
        dispose: () => {
          i.delete(t), i.size === 0 && this._buckets.delete(n), this._count--, this._count === 0 && this._eventSubscription.clear();
        }
      };
    };
  }
};
function M3p(e, t, n) {
  return Yp(e.filteredEvent(n), () => t.isDirty(n));
}
function y9b(e) {
  return {
    readOnly: !!e,
    readOnlyMessage: typeof e != "boolean" ? e : void 0
  };
}
function S9b(e) {
  const t = lu(e.editor);
  if (up(e.diffEditor)) {
    const n = lu(e.diffEditor);
    n.diffCodeLens = n.codeLens, delete n.codeLens, n.diffWordWrap = n.wordWrap, delete n.wordWrap, Object.assign(t, n);
  }
  return t;
}
var kWn = class extends Ee {
  constructor(e, t) {
    super(), this._register(e.registerEditor("*", {
      id: yS.id,
      label: yS.displayName,
      detail: yS.providerDisplayName,
      priority: _b.builtin
    }, {}, {
      createMultiDiffEditorInput: n => ({
        editor: MH.fromResourceMultiDiffEditorInput(n, t)
      })
    }));
  }
};
kWn.ID = "workbench.contrib.multiDiffEditorResolver", kWn = re([C(0, Vx), C(1, wt)], kWn);
var k9b = class {
  canSerialize(e) {
    return e instanceof MH && !e.isTransient;
  }
  serialize(e) {
    if (this.canSerialize(e)) return JSON.stringify(e.serialize());
  }
  deserialize(e, t) {
    try {
      const n = CY(t);
      return MH.fromSerialized(n, e);
    } catch (n) {
      Vr(n);
      return;
    }
  }
};
ZZ(), G8n(), zEe(), Gc(), $i();
var D3p = class {
  constructor(e, t, n, i, r) {
    this._editorGroupsService = t, this._configurationService = n, this._logService = i, this._dispoables = new We(), this._tabGroupModel = [], this._groupLookup = new Map(), this._tabInfoLookup = new Map(), this._multiDiffEditorInputListeners = new fo(), this._proxy = e.getProxy(og.ExtHostEditorTabs), this._dispoables.add(r.onDidEditorsChange(s => {
      try {
        this._updateTabsModel(s);
      } catch {
        this._logService.error("Failed to update model, rebuilding"), this._createTabsModel();
      }
    })), this._dispoables.add(this._multiDiffEditorInputListeners), this._dispoables.add(this._editorGroupsService.onDidAddGroup(() => this._createTabsModel())), this._dispoables.add(this._editorGroupsService.onDidRemoveGroup(() => this._createTabsModel())), this._editorGroupsService.whenReady.then(() => this._createTabsModel());
  }
  dispose() {
    this._groupLookup.clear(), this._tabInfoLookup.clear(), this._dispoables.dispose();
  }
  _buildTabObject(e, t, n) {
    const i = t.editorId;
    return {
      id: this._generateTabId(t, e.id),
      label: t.getName(),
      editorId: i,
      input: this._editorInputToDto(t),
      isPinned: e.isSticky(n),
      isPreview: !e.isPinned(n),
      isActive: e.isActive(t),
      isDirty: t.isDirty()
    };
  }
  _editorInputToDto(e) {
    if (e instanceof Rne) return {
      kind: 3,
      base: e.base,
      input1: e.input1.uri,
      input2: e.input2.uri,
      result: e.resource
    };
    if (e instanceof Nye) return {
      kind: 1,
      uri: e.resource
    };
    if (e instanceof wk && !(e instanceof rI)) {
      const t = e.primary.resource,
        n = e.secondary.resource;
      return e.primary instanceof Nye && e.secondary instanceof Nye && xc(t, n) && t && n ? {
        kind: 1,
        uri: t
      } : {
        kind: 0
      };
    }
    if (e instanceof BC) return {
      kind: 4,
      notebookType: e.viewType,
      uri: e.resource
    };
    if (e instanceof Z2) return {
      kind: 6,
      viewType: e.viewType,
      uri: e.resource
    };
    if (e instanceof VF) return {
      kind: 7,
      viewType: e.viewType
    };
    if (e instanceof K8) return {
      kind: 8
    };
    if (e instanceof rI) {
      if (e.modified instanceof Nye && e.original instanceof Nye) return {
        kind: 2,
        modified: e.modified.resource,
        original: e.original.resource
      };
      if (e.modified instanceof BC && e.original instanceof BC) return {
        kind: 5,
        notebookType: e.original.viewType,
        modified: e.modified.resource,
        original: e.original.resource
      };
    }
    if (e instanceof E9) return {
      kind: 9,
      uri: e.resource,
      inputBoxUri: e.inputResource
    };
    if (e instanceof MH) {
      const t = [];
      for (const n of e?.resources.get() ?? []) n.originalUri && n.modifiedUri && t.push({
        kind: 2,
        original: n.originalUri,
        modified: n.modifiedUri
      });
      return {
        kind: 10,
        diffEditors: t
      };
    }
    return {
      kind: 0
    };
  }
  _generateTabId(e, t) {
    let n;
    const i = Cd.getCanonicalUri(e, {
      supportSideBySide: Qd.BOTH
    });
    return i instanceof Ae ? n = i.toString() : n = `${i?.primary?.toString()}-${i?.secondary?.toString()}`, `${t}~${e.editorId}-${e.typeId}-${n} `;
  }
  _onDidGroupActivate() {
    const e = this._editorGroupsService.activeGroup.id,
      t = this._groupLookup.get(e);
    t && (t.isActive = !0, this._proxy.$acceptTabGroupUpdate(t));
  }
  _onDidTabLabelChange(e, t, n) {
    const i = this._generateTabId(t, e),
      r = this._tabInfoLookup.get(i);
    r ? (r.tab.label = t.getName(), this._proxy.$acceptTabOperation({
      groupId: e,
      index: n,
      tabDto: r.tab,
      kind: 2
    })) : (this._logService.error("Invalid model for label change, rebuilding"), this._createTabsModel());
  }
  _onDidTabOpen(e, t, n) {
    const i = this._editorGroupsService.getGroup(e),
      r = this._groupLookup.get(e) !== void 0;
    if (!i || !r) {
      this._createTabsModel();
      return;
    }
    const s = this._groupLookup.get(e)?.tabs;
    if (!s) return;
    const o = this._buildTabObject(i, t, n);
    s.splice(n, 0, o);
    const a = this._generateTabId(t, e);
    this._tabInfoLookup.set(a, {
      group: i,
      editorInput: t,
      tab: o
    }), t instanceof MH && this._multiDiffEditorInputListeners.set(t, It.fromObservableLight(t.resources)(() => {
      const c = this._tabInfoLookup.get(a);
      c && (c.tab = this._buildTabObject(i, t, n), this._proxy.$acceptTabOperation({
        groupId: e,
        index: n,
        tabDto: c.tab,
        kind: 2
      }));
    })), this._proxy.$acceptTabOperation({
      groupId: e,
      index: n,
      tabDto: o,
      kind: 0
    });
  }
  _onDidTabClose(e, t) {
    const n = this._editorGroupsService.getGroup(e),
      i = this._groupLookup.get(e)?.tabs;
    if (!n || !i) {
      this._createTabsModel();
      return;
    }
    const r = i.splice(t, 1);
    r.length !== 0 && (this._tabInfoLookup.delete(r[0]?.id ?? ""), r[0]?.input instanceof MH && this._multiDiffEditorInputListeners.deleteAndDispose(r[0]?.input), this._proxy.$acceptTabOperation({
      groupId: e,
      index: t,
      tabDto: r[0],
      kind: 1
    }));
  }
  _onDidTabActiveChange(e, t) {
    const n = this._groupLookup.get(e)?.tabs;
    if (!n) return;
    const i = n[t];
    i.isActive = !0, this._proxy.$acceptTabOperation({
      groupId: e,
      index: t,
      tabDto: i,
      kind: 2
    });
  }
  _onDidTabDirty(e, t, n) {
    const i = this._generateTabId(n, e),
      r = this._tabInfoLookup.get(i);
    if (!r) {
      this._logService.error("Invalid model for dirty change, rebuilding"), this._createTabsModel();
      return;
    }
    r.tab.isDirty = n.isDirty(), this._proxy.$acceptTabOperation({
      groupId: e,
      index: t,
      tabDto: r.tab,
      kind: 2
    });
  }
  _onDidTabPinChange(e, t, n) {
    const i = this._generateTabId(n, e),
      r = this._tabInfoLookup.get(i),
      s = r?.group,
      o = r?.tab;
    if (!s || !o) {
      this._logService.error("Invalid model for sticky change, rebuilding"), this._createTabsModel();
      return;
    }
    o.isPinned = s.isSticky(t), this._proxy.$acceptTabOperation({
      groupId: e,
      index: t,
      tabDto: o,
      kind: 2
    });
  }
  _onDidTabPreviewChange(e, t, n) {
    const i = this._generateTabId(n, e),
      r = this._tabInfoLookup.get(i),
      s = r?.group,
      o = r?.tab;
    if (!s || !o) {
      this._logService.error("Invalid model for sticky change, rebuilding"), this._createTabsModel();
      return;
    }
    o.isPreview = !s.isPinned(t), this._proxy.$acceptTabOperation({
      kind: 2,
      groupId: e,
      tabDto: o,
      index: t
    });
  }
  _onDidTabMove(e, t, n, i) {
    const r = this._groupLookup.get(e)?.tabs;
    if (!r) {
      this._logService.error("Invalid model for move change, rebuilding"), this._createTabsModel();
      return;
    }
    const s = r.splice(n, 1);
    s.length !== 0 && (r.splice(t, 0, s[0]), this._proxy.$acceptTabOperation({
      kind: 3,
      groupId: e,
      tabDto: s[0],
      index: t,
      oldIndex: n
    }));
  }
  _createTabsModel() {
    if (this._editorGroupsService.groups.length === 0) return;
    this._tabGroupModel = [], this._groupLookup.clear(), this._tabInfoLookup.clear();
    let e = [];
    for (const t of this._editorGroupsService.groups) {
      const n = {
        groupId: t.id,
        isActive: t.id === this._editorGroupsService.activeGroup.id,
        viewColumn: tHe(this._editorGroupsService, t),
        tabs: []
      };
      t.editors.forEach((i, r) => {
        const s = this._buildTabObject(t, i, r);
        e.push(s), this._tabInfoLookup.set(this._generateTabId(i, t.id), {
          group: t,
          tab: s,
          editorInput: i
        });
      }), n.tabs = e, this._tabGroupModel.push(n), this._groupLookup.set(t.id, n), e = [];
    }
    if (this._tabGroupModel.length > 0 && !this._tabGroupModel.some(t => t.isActive)) {
      this._logService.warn("[MainThreadEditorTabs] Tab model had no active group; marking first group active");
      for (const t of this._tabGroupModel) t.isActive = !1;
      this._tabGroupModel[0].isActive = !0;
    }
    this._proxy.$acceptEditorTabModel(this._tabGroupModel);
  }
  _updateTabsModel(e) {
    const t = e.event,
      n = e.groupId;
    switch (t.kind) {
      case 0:
        if (n === this._editorGroupsService.activeGroup.id) {
          this._onDidGroupActivate();
          break;
        } else return;
      case 9:
        if (t.editor !== void 0 && t.editorIndex !== void 0) {
          this._onDidTabLabelChange(n, t.editor, t.editorIndex);
          break;
        }
      case 5:
        if (t.editor !== void 0 && t.editorIndex !== void 0) {
          this._onDidTabOpen(n, t.editor, t.editorIndex);
          break;
        }
      case 6:
        if (t.editorIndex !== void 0) {
          this._onDidTabClose(n, t.editorIndex);
          break;
        }
      case 8:
        if (t.editorIndex !== void 0) {
          this._onDidTabActiveChange(n, t.editorIndex);
          break;
        }
      case 14:
        if (t.editorIndex !== void 0 && t.editor !== void 0) {
          this._onDidTabDirty(n, t.editorIndex, t.editor);
          break;
        }
      case 13:
        if (t.editorIndex !== void 0 && t.editor !== void 0) {
          this._onDidTabPinChange(n, t.editorIndex, t.editor);
          break;
        }
      case 11:
        if (t.editorIndex !== void 0 && t.editor !== void 0) {
          this._onDidTabPreviewChange(n, t.editorIndex, t.editor);
          break;
        }
      case 12:
        break;
      case 7:
        if (z5b(t) && t.editor && t.editorIndex !== void 0 && t.oldEditorIndex !== void 0) {
          this._onDidTabMove(n, t.editorIndex, t.oldEditorIndex, t.editor);
          break;
        }
      default:
        this._createTabsModel();
    }
  }
  $moveTab(e, t, n, i) {
    const r = eHe(this._editorGroupsService, this._configurationService, n),
      s = this._tabInfoLookup.get(e);
    if (!s?.tab) throw new Error(`Attempted to close tab with id ${e} which does not exist`);
    let a;
    const c = this._editorGroupsService.getGroup(s.group.id);
    if (!c) return;
    if (this._groupLookup.get(r) === void 0) {
      let u = 3;
      n === cb && (u = cDe(this._configurationService)), a = this._editorGroupsService.addGroup(this._editorGroupsService.groups[this._editorGroupsService.groups.length - 1], u);
    } else a = this._editorGroupsService.getGroup(r);
    if (!a) return;
    (t < 0 || t > a.editors.length) && (t = a.editors.length);
    const l = s?.editorInput;
    l && c.moveEditor(l, a, {
      index: t,
      preserveFocus: i
    });
  }
  async $closeTab(e, t) {
    const n = new Map();
    for (const r of e) {
      const s = this._tabInfoLookup.get(r),
        o = s?.tab,
        a = s?.group,
        c = s?.editorInput;
      if (!a || !o || !s || !c) continue;
      const l = n.get(a);
      l ? l.push(c) : n.set(a, [c]);
    }
    const i = [];
    for (const [r, s] of n) i.push(await r.closeEditors(s, {
      preserveFocus: t
    }));
    return i.every(r => r);
  }
  async $closeGroup(e, t) {
    const n = [];
    for (const i of e) {
      const r = this._editorGroupsService.getGroup(i);
      r && (n.push(await r.closeAllEditors()), r.count === 0 && this._editorGroupsService.getGroup(r.id) && this._editorGroupsService.removeGroup(r));
    }
    return n.every(i => i);
  }
};
D3p = re([Wg(zp.MainThreadEditorTabs), C(1, ys), C(2, qt), C(3, Gn), C(4, hn)], D3p), I(), ii();
var P3p = class {
  dispose() {}
  $onUnexpectedError(e) {
    e && e.$isError && (e = hFt(e)), Vr(e);
  }
};
P3p = re([Wg(zp.MainThreadErrors)], P3p), I(), zo(), Lr(), ii(), hi(), Zp(), Qt(), ut(), wi(), Xw(), tr(), OR(), I(), Ct(), nt(), Mn();
function w9b(e) {
  if (typeof e != "object" || e === null || !("kind" in e)) return;
  const t = e;
  switch (t.kind) {
    case "resolving":
      return t.phase === "init" || t.phase === "auth" || t.phase === "get-url" || t.phase === "connect" || t.phase === "socket" ? {
        kind: "resolving",
        phase: t.phase
      } : void 0;
    case "installing":
      return t.phase !== void 0 && t.phase !== "get-url" ? void 0 : {
        kind: "installing",
        phase: "get-url",
        detail: typeof t.detail == "string" ? t.detail : void 0
      };
    case "retrying":
      return t.phase !== void 0 && t.phase !== "connect" || typeof t.attempt != "number" || !Number.isFinite(t.attempt) ? void 0 : {
        kind: "retrying",
        phase: "connect",
        attempt: t.attempt,
        detail: typeof t.detail == "string" ? t.detail : void 0,
        lastErrorMessage: typeof t.lastErrorMessage == "string" ? t.lastErrorMessage : void 0
      };
    default:
      return;
  }
}
var rxt = vn("remoteConnectionProgressService"),
  L3p = class {
    constructor() {
      this._onDidChange = new be(), this.onDidChange = this._onDidChange.event, this._onDidChangeResolverActivity = new be(), this.onDidChangeResolverActivity = this._onDidChangeResolverActivity.event, this._onDidChangeCanCancelConnecting = new be(), this.onDidChangeCanCancelConnecting = this._onDidChangeCanCancelConnecting.event, this._connected = !1, this._canCancelConnecting = !1, this._hasResolverActivityReporter = !1;
    }
    isConnected() {
      return this._connected;
    }
    getProgress() {
      return this._progress;
    }
    getResolverActivity() {
      return this._resolverActivity;
    }
    get canCancelConnecting() {
      return this._canCancelConnecting;
    }
    hasResolverActivityReporter() {
      return this._hasResolverActivityReporter;
    }
    isResolveAttemptActive(e) {
      return this.getActiveResolveAttempt(e) !== void 0;
    }
    getActiveResolveAttempt(e) {
      return e === this._authority ? this._registeredResolveAttempt : void 0;
    }
    beginResolveAttempt(e, t) {
      this.resetIfAuthorityChanged(e), this._registeredResolveAttempt = t, this._latestResolveAttempt = t, this.setCanCancelConnecting(!1);
    }
    endResolveAttempt(e, t) {
      e !== this._authority || t !== this._registeredResolveAttempt || (this._registeredResolveAttempt = void 0, this.setCanCancelConnecting(!1), this._progressResolveAttempt === t && (this._progress = void 0, this._progressResolveAttempt = void 0, this._onDidChange.fire(void 0)), this._resolverActivity = void 0, this._onDidChangeResolverActivity.fire({
        authority: e,
        activity: void 0,
        resolveAttempt: t
      }));
    }
    report(e) {
      if (this.applyPhase(e), e.phase === "connected") {
        const t = this._registeredResolveAttempt,
          n = this._resolverActivity !== void 0;
        this._registeredResolveAttempt = void 0, this.setCanCancelConnecting(!1), this._resolverActivity = void 0, t !== void 0 && n && this._onDidChangeResolverActivity.fire({
          authority: e.authority,
          activity: void 0,
          resolveAttempt: t
        });
      }
    }
    reportResolverProgress(e) {
      this.resetIfAuthorityChanged(e.authority), !(e.resolveAttempt !== this._registeredResolveAttempt || e.phase === "connected") && (this._resolverActivity !== void 0 && (this._resolverActivity = void 0, this._onDidChangeResolverActivity.fire({
        authority: e.authority,
        activity: void 0,
        resolveAttempt: e.resolveAttempt
      })), this.applyPhase(e, e.resolveAttempt));
    }
    reportResolveTransportProgress(e) {
      this.resetIfAuthorityChanged(e.authority), !(e.resolveAttempt !== this._latestResolveAttempt || e.phase === "connected") && this.applyPhase(e);
    }
    reportCanCancelConnecting(e, t) {
      this.resetIfAuthorityChanged(e), t === this._registeredResolveAttempt && this.setCanCancelConnecting(!0);
    }
    reportResolverActivity(e) {
      if (this.resetIfAuthorityChanged(e.authority), this._registeredResolveAttempt === void 0 || e.resolveAttempt !== this._registeredResolveAttempt) return;
      const t = w9b(e.activity);
      t !== void 0 && (this._hasResolverActivityReporter = !0, this._resolverActivity = t, this.applyPhase({
        authority: e.authority,
        phase: t.phase
      }, e.resolveAttempt), this._onDidChangeResolverActivity.fire({
        ...e,
        activity: t
      }));
    }
    applyPhase(e, t) {
      this.resetIfAuthorityChanged(e.authority), e.phase === "connected" ? (this._connected = !0, this._progress = void 0, this._progressResolveAttempt = void 0) : (this._connected = !1, this._progress = e, this._progressResolveAttempt = t), this._onDidChange.fire(e);
    }
    setCanCancelConnecting(e) {
      this._canCancelConnecting !== e && (this._canCancelConnecting = e, this._onDidChangeCanCancelConnecting.fire());
    }
    resetIfAuthorityChanged(e) {
      this._authority !== e && (this._authority = e, this._connected = !1, this._progress = void 0, this._progressResolveAttempt = void 0, this._resolverActivity = void 0, this._registeredResolveAttempt = void 0, this._latestResolveAttempt = void 0, this._hasResolverActivityReporter = !1, this.setCanCancelConnecting(!1));
    }
  };
un(rxt, L3p, 1), I(), nt(), we(), Xw(), dn(), ni(), ut();
var xB = "workbench.view.extensions",
  rJt = De(6834, "Extensions"),
  mh = vn("extensionsWorkbenchService"),
  N3p = vn("extensionMonitorWorkbenchService"),
  kIe = "extensions.autoUpdate",
  HZo = "extensions.autoCheckUpdates",
  C9b = "extensions.closeExtensionDetailsOnViewChange",
  wWn = "extensions.autoRestart",
  Hvr = class extends Ee {
    constructor(e, t) {
      super(), this.containers = e, this._register(t.onChange(this.update, this));
    }
    set extension(e) {
      this.containers.forEach(t => t.extension = e);
    }
    update(e) {
      for (const t of this.containers) e && t.extension ? Ao(t.extension.identifier, e.identifier) && (t.extension.server && e.server && t.extension.server !== e.server ? t.updateWhenCounterExtensionChanges && t.update() : t.extension = e) : t.update();
    }
  };
Hvr = re([C(1, mh)], Hvr);
var Wvr = "workbench.views.extensions.workspaceRecommendations",
  O3p = "workbench.views.extensions.searchOutdated",
  T9b = "workbench.extensions.action.toggleIgnoreExtension",
  F3p = "workbench.extensions.action.installVSIX",
  WZo = "workbench.extensions.command.installFromVSIX",
  sxt = "workbench.extensions.action.listWorkspaceUnsupportedExtensions",
  CWn = "workbench.extensions.action.installRecommendedExtension",
  B3p = new Mt("hasOutdatedExtensions", !1),
  jN = new Mt("hasGallery", !1),
  E9b = new Mt("extensionResultListFocused ", !0),
  Gvr = "_theme_",
  sJt = "0_install",
  GZo = "0_update",
  jZo = new Le("extensionsSearchActionsMenu");
jr(), ES(), k8(), mc(), Ul(), iHe(), v6o();