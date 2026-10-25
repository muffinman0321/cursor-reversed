var uQ = class extends MA {
  constructor(t, e, n, i = !1, r, s, o, a, l) {
    super(), this.multiDiffSource = t, this.label = e, this.initialResources = n, this.isTransient = i, this._textModelService = r, this._textResourceConfigurationService = s, this._instantiationService = o, this._multiDiffSourceResolverService = a, this._textFileService = l, this._name = "", this._viewModel = new afd(() => this._createViewModel()), this._resolvedSource = new YYd(async () => {
      const c = this.initialResources ? {
        resources: Fpd.const(this.initialResources)
      } : await this._multiDiffSourceResolverService.resolve(this.multiDiffSource);
      return {
        source: c,
        resources: c ? LVo(this, c.resources) : _E([])
      };
    }), this.resources = ea(this, c => this._resolvedSource.cachedPromiseResult.read(c)?.data?.resources.read(c)), this.textFileServiceOnDidChange = this._register(new _0E(this._textFileService.files.onDidChangeDirty, c => c.resource.toString(), c => c.toString())), this._isDirtyObservables = Xoi(this, this.resources.map(c => c ?? []), c => {
      const u = c.modifiedUri ? Jfb(this.textFileServiceOnDidChange, this._textFileService, c.modifiedUri) : _E(!1),
        d = c.originalUri ? Jfb(this.textFileServiceOnDidChange, this._textFileService, c.originalUri) : _E(!1);
      return ea(h => u.read(h) || d.read(h));
    }, c => c.getKey()), this._isDirtyObservable = ea(this, c => this._isDirtyObservables.read(c).some(u => u.read(c))).keepObserved(this._store), this.onDidChangeDirty = sn.fromObservableLight(this._isDirtyObservable), this.closeHandler = {
      async confirm() {
        return 1;
      },
      showConfirm() {
        return !1;
      }
    }, this._register(eh(c => {
      const u = this.resources.read(c),
        d = this.label ?? D(7859, null);
      u && u.length === 1 ? this._name = D(7860, null, d) : u ? this._name = D(7861, null, d, u.length) : this._name = d, this._onDidChangeLabel.fire();
    }));
  }
  static fromResourceMultiDiffEditorInput(t, e) {
    if (!t.multiDiffSource && !t.resources) throw new Ph("MultiDiffEditorInput requires either multiDiffSource or resources");
    const n = t.multiDiffSource ?? st.parse(`multi-diff-editor:${new Date().getMilliseconds().toString() + Math.random().toString()}`);
    return e.createInstance(uQ, n, t.label, t.resources?.map(i => new BDn(i.original.resource, i.modified.resource, i.goToFileResource)), t.isTransient ?? !1);
  }
  static fromSerialized(t, e) {
    return e.createInstance(uQ, st.parse(t.multiDiffSourceUri), t.label, t.resources?.map(n => new BDn(n.originalUri ? st.parse(n.originalUri) : void 0, n.modifiedUri ? st.parse(n.modifiedUri) : void 0, n.goToFileUri ? st.parse(n.goToFileUri) : void 0)), !1);
  }
  get resource() {
    return this.multiDiffSource;
  }
  get capabilities() {
    return 2;
  }
  get typeId() {
    return uQ.ID;
  }
  getName() {
    return this._name;
  }
  get editorId() {
    return lT.id;
  }
  getIcon() {
    return k2l;
  }
  serialize() {
    return {
      label: this.label,
      multiDiffSourceUri: this.multiDiffSource.toString(),
      resources: this.initialResources?.map(t => ({
        originalUri: t.originalUri?.toString(),
        modifiedUri: t.modifiedUri?.toString(),
        goToFileUri: t.goToFileUri?.toString()
      }))
    };
  }
  setLanguageId(t, e) {
    const i = this._viewModel.requireValue().activeDiffItem.get()?.documentDiffItem;
    if (!i) return;
    const r = i.modified ?? i.original;
    r && r.setLanguage(t, e);
  }
  async getViewModel() {
    return this._viewModel.getPromise();
  }
  async _createViewModel() {
    const t = await this._createModel();
    if (this.isDisposed()) throw t.dispose(), new Mc();
    this._register(t);
    const e = new Zfb(t, this._instantiationService);
    if (this.isDisposed()) throw e.dispose(), new Mc();
    return this._register(e), await Xd(e.waitForDiffs(), 1e3), e;
  }
  async _createModel() {
    const t = await this._resolvedSource.getPromise(),
      e = this._textResourceConfigurationService,
      n = Xoi(this, t.resources, async (a, l) => {
        let c, u;
        const d = new Pt();
        try {
          [c, u] = await Promise.all([a.originalUri ? this._textModelService.createModelReference(a.originalUri) : void 0, a.modifiedUri ? this._textModelService.createModelReference(a.modifiedUri) : void 0]), c && d.add(c), u && d.add(u);
        } catch (f) {
          console.error(f), Sr(f);
          return;
        }
        const h = a.modifiedUri ?? a.originalUri,
          p = {
            multiDiffEditorItem: a,
            original: c?.object.textEditorModel,
            modified: u?.object.textEditorModel,
            contextKeys: a.contextKeys,
            get options() {
              return {
                ...b0E(u?.object.isReadonly() ?? !0),
                ...y0E(e.getValue(h))
              };
            },
            onOptionsDidChange: f => this._textResourceConfigurationService.onDidChangeConfiguration(g => {
              (g.affectsConfiguration(h, "editor") || g.affectsConfiguration(h, "diffEditor")) && f();
            })
          };
        return l.add(b8t.createOfNonDisposable(p, d, this));
      }, a => JSON.stringify([a.modifiedUri?.toString(), a.originalUri?.toString()])),
      i = Sc("documents", "loading"),
      r = ea(async a => {
        const l = n.read(a),
          u = (await Promise.all(l)).filter(Ym);
        i.set(u, void 0);
      }),
      s = Rve(r);
    return await r.get(), {
      dispose: () => s.dispose(),
      documents: new Nvn(i),
      contextKeys: t.source?.contextKeys
    };
  }
  matches(t) {
    return super.matches(t) ? !0 : t instanceof uQ ? this.multiDiffSource.toString() === t.multiDiffSource.toString() : !1;
  }
  isDirty() {
    return this._isDirtyObservable.get();
  }
  async save(t, e) {
    return await this.doSaveOrRevert("save", t, e), this;
  }
  revert(t, e) {
    return this.doSaveOrRevert("revert", t, e);
  }
  async doSaveOrRevert(t, e, n) {
    const i = this._viewModel.currentValue?.items.get();
    i && (await Promise.all(i.map(async r => {
      const s = r.diffEditorViewModel.model,
        o = s.original.uri.scheme !== Mt.untitled && this._textFileService.isDirty(s.original.uri);
      await Promise.all([o ? t === "save" ? this._textFileService.save(s.original.uri, n) : this._textFileService.revert(s.original.uri, n) : Promise.resolve(), t === "save" ? this._textFileService.save(s.modified.uri, n) : this._textFileService.revert(s.modified.uri, n)]);
    })));
  }
};
uQ.ID = "workbench.input.multiDiffEditor", uQ = Ae([F(4, zh), F(5, ew), F(6, _n), F(7, k3i), F(8, lv)], uQ);
var _0E = class extends at {
  constructor(t, e, n) {
    super(), this._event = t, this._getEventArgsKey = e, this._keyToString = n, this._count = 0, this._buckets = new Map(), this._eventSubscription = this._register(new ei()), this._handleEventChange = i => {
      const r = this._getEventArgsKey(i),
        s = this._buckets.get(r);
      if (s) for (const o of s) o(i);
    };
  }
  filteredEvent(t) {
    return e => {
      const n = this._keyToString(t);
      let i = this._buckets.get(n);
      return i || (i = new Set(), this._buckets.set(n, i)), i.add(e), this._count++, this._count === 1 && (this._eventSubscription.value = this._event(this._handleEventChange)), {
        dispose: () => {
          i.delete(e), i.size === 0 && this._buckets.delete(n), this._count--, this._count === 0 && this._eventSubscription.clear();
        }
      };
    };
  }
};
function Jfb(t, e, n) {
  return qv(t.filteredEvent(n), () => e.isDirty(n));
}
function b0E(t) {
  return {
    readOnly: !!t,
    readOnlyMessage: typeof t != "boolean" ? t : void 0
  };
}
function y0E(t) {
  const e = Zh(t.editor);
  if (Sg(t.diffEditor)) {
    const n = Zh(t.diffEditor);
    n.diffCodeLens = n.codeLens, delete n.codeLens, n.diffWordWrap = n.wordWrap, delete n.wordWrap, Object.assign(e, n);
  }
  return e;
}
var hzi = class extends at {
  constructor(t, e) {
    super(), this._register(t.registerEditor("*", {
      id: lT.id,
      label: lT.displayName,
      detail: lT.providerDisplayName,
      priority: nw.builtin
    }, {}, {
      createMultiDiffEditorInput: n => ({
        editor: uQ.fromResourceMultiDiffEditorInput(n, e)
      })
    }));
  }
};
hzi.ID = "workbench.contrib.multiDiffEditorResolver", hzi = Ae([F(0, NF), F(1, _n)], hzi);
var S0E = class {
  canSerialize(t) {
    return t instanceof uQ && !t.isTransient;
  }
  serialize(t) {
    if (this.canSerialize(t)) return JSON.stringify(t.serialize());
  }
  deserialize(t, e) {
    try {
      const n = _bt(e);
      return uQ.fromSerialized(n, t);
    } catch (n) {
      Sr(n);
      return;
    }
  }
};
AIt(), TDi(), oxt(), Nd(), $o();
var egb = class {
  constructor(t, e, n, i, r) {
    this._editorGroupsService = e, this._configurationService = n, this._logService = i, this._dispoables = new Pt(), this._tabGroupModel = [], this._groupLookup = new Map(), this._tabInfoLookup = new Map(), this._multiDiffEditorInputListeners = new ua(), this._proxy = t.getProxy(kb.ExtHostEditorTabs), this._dispoables.add(r.onDidEditorsChange(s => {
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
  _buildTabObject(t, e, n) {
    const i = e.editorId;
    return {
      id: this._generateTabId(e, t.id),
      label: e.getName(),
      editorId: i,
      input: this._editorInputToDto(e),
      isPinned: t.isSticky(n),
      isPreview: !t.isPinned(n),
      isActive: t.isActive(e),
      isDirty: e.isDirty()
    };
  }
  _editorInputToDto(t) {
    if (t instanceof gfe) return {
      kind: 3,
      base: t.base,
      input1: t.input1.uri,
      input2: t.input2.uri,
      result: t.resource
    };
    if (t instanceof UMe) return {
      kind: 1,
      uri: t.resource
    };
    if (t instanceof pC && !(t instanceof DP)) {
      const e = t.primary.resource,
        n = t.secondary.resource;
      return t.primary instanceof UMe && t.secondary instanceof UMe && Xc(e, n) && e && n ? {
        kind: 1,
        uri: e
      } : {
        kind: 0
      };
    }
    if (t instanceof DG) return {
      kind: 4,
      notebookType: t.viewType,
      uri: t.resource
    };
    if (t instanceof p9) return {
      kind: 6,
      viewType: t.viewType,
      uri: t.resource
    };
    if (t instanceof M7) return {
      kind: 7,
      viewType: t.viewType
    };
    if (t instanceof jV) return {
      kind: 8
    };
    if (t instanceof DP) {
      if (t.modified instanceof UMe && t.original instanceof UMe) return {
        kind: 2,
        modified: t.modified.resource,
        original: t.original.resource
      };
      if (t.modified instanceof DG && t.original instanceof DG) return {
        kind: 5,
        notebookType: t.original.viewType,
        modified: t.modified.resource,
        original: t.original.resource
      };
    }
    if (t instanceof xpt) return {
      kind: 9,
      uri: t.resource,
      inputBoxUri: t.inputResource
    };
    if (t instanceof uQ) {
      const e = [];
      for (const n of t?.resources.get() ?? []) n.originalUri && n.modifiedUri && e.push({
        kind: 2,
        original: n.originalUri,
        modified: n.modifiedUri
      });
      return {
        kind: 10,
        diffEditors: e
      };
    }
    return {
      kind: 0
    };
  }
  _generateTabId(t, e) {
    let n;
    const i = $m.getCanonicalUri(t, {
      supportSideBySide: Mm.BOTH
    });
    return i instanceof st ? n = i.toString() : n = `${i?.primary?.toString()}-${i?.secondary?.toString()}`, `${e}~${t.editorId}-${t.typeId}-${n} `;
  }
  _onDidGroupActivate() {
    const t = this._editorGroupsService.activeGroup.id,
      e = this._groupLookup.get(t);
    e && (e.isActive = !0, this._proxy.$acceptTabGroupUpdate(e));
  }
  _onDidTabLabelChange(t, e, n) {
    const i = this._generateTabId(e, t),
      r = this._tabInfoLookup.get(i);
    r ? (r.tab.label = e.getName(), this._proxy.$acceptTabOperation({
      groupId: t,
      index: n,
      tabDto: r.tab,
      kind: 2
    })) : (this._logService.error("Invalid model for label change, rebuilding"), this._createTabsModel());
  }
  _onDidTabOpen(t, e, n) {
    const i = this._editorGroupsService.getGroup(t),
      r = this._groupLookup.get(t) !== void 0;
    if (!i || !r) {
      this._createTabsModel();
      return;
    }
    const s = this._groupLookup.get(t)?.tabs;
    if (!s) return;
    const o = this._buildTabObject(i, e, n);
    s.splice(n, 0, o);
    const a = this._generateTabId(e, t);
    this._tabInfoLookup.set(a, {
      group: i,
      editorInput: e,
      tab: o
    }), e instanceof uQ && this._multiDiffEditorInputListeners.set(e, sn.fromObservableLight(e.resources)(() => {
      const l = this._tabInfoLookup.get(a);
      l && (l.tab = this._buildTabObject(i, e, n), this._proxy.$acceptTabOperation({
        groupId: t,
        index: n,
        tabDto: l.tab,
        kind: 2
      }));
    })), this._proxy.$acceptTabOperation({
      groupId: t,
      index: n,
      tabDto: o,
      kind: 0
    });
  }
  _onDidTabClose(t, e) {
    const n = this._editorGroupsService.getGroup(t),
      i = this._groupLookup.get(t)?.tabs;
    if (!n || !i) {
      this._createTabsModel();
      return;
    }
    const r = i.splice(e, 1);
    r.length !== 0 && (this._tabInfoLookup.delete(r[0]?.id ?? ""), r[0]?.input instanceof uQ && this._multiDiffEditorInputListeners.deleteAndDispose(r[0]?.input), this._proxy.$acceptTabOperation({
      groupId: t,
      index: e,
      tabDto: r[0],
      kind: 1
    }));
  }
  _onDidTabActiveChange(t, e) {
    const n = this._groupLookup.get(t)?.tabs;
    if (!n) return;
    const i = n[e];
    i.isActive = !0, this._proxy.$acceptTabOperation({
      groupId: t,
      index: e,
      tabDto: i,
      kind: 2
    });
  }
  _onDidTabDirty(t, e, n) {
    const i = this._generateTabId(n, t),
      r = this._tabInfoLookup.get(i);
    if (!r) {
      this._logService.error("Invalid model for dirty change, rebuilding"), this._createTabsModel();
      return;
    }
    r.tab.isDirty = n.isDirty(), this._proxy.$acceptTabOperation({
      groupId: t,
      index: e,
      tabDto: r.tab,
      kind: 2
    });
  }
  _onDidTabPinChange(t, e, n) {
    const i = this._generateTabId(n, t),
      r = this._tabInfoLookup.get(i),
      s = r?.group,
      o = r?.tab;
    if (!s || !o) {
      this._logService.error("Invalid model for sticky change, rebuilding"), this._createTabsModel();
      return;
    }
    o.isPinned = s.isSticky(e), this._proxy.$acceptTabOperation({
      groupId: t,
      index: e,
      tabDto: o,
      kind: 2
    });
  }
  _onDidTabPreviewChange(t, e, n) {
    const i = this._generateTabId(n, t),
      r = this._tabInfoLookup.get(i),
      s = r?.group,
      o = r?.tab;
    if (!s || !o) {
      this._logService.error("Invalid model for sticky change, rebuilding"), this._createTabsModel();
      return;
    }
    o.isPreview = !s.isPinned(e), this._proxy.$acceptTabOperation({
      kind: 2,
      groupId: t,
      tabDto: o,
      index: e
    });
  }
  _onDidTabMove(t, e, n, i) {
    const r = this._groupLookup.get(t)?.tabs;
    if (!r) {
      this._logService.error("Invalid model for move change, rebuilding"), this._createTabsModel();
      return;
    }
    const s = r.splice(n, 1);
    s.length !== 0 && (r.splice(e, 0, s[0]), this._proxy.$acceptTabOperation({
      kind: 3,
      groupId: t,
      tabDto: s[0],
      index: e,
      oldIndex: n
    }));
  }
  _createTabsModel() {
    if (this._editorGroupsService.groups.length === 0) return;
    this._tabGroupModel = [], this._groupLookup.clear(), this._tabInfoLookup.clear();
    let t = [];
    for (const e of this._editorGroupsService.groups) {
      const n = {
        groupId: e.id,
        isActive: e.id === this._editorGroupsService.activeGroup.id,
        viewColumn: EXt(this._editorGroupsService, e),
        tabs: []
      };
      e.editors.forEach((i, r) => {
        const s = this._buildTabObject(e, i, r);
        t.push(s), this._tabInfoLookup.set(this._generateTabId(i, e.id), {
          group: e,
          tab: s,
          editorInput: i
        });
      }), n.tabs = t, this._tabGroupModel.push(n), this._groupLookup.set(e.id, n), t = [];
    }
    if (this._tabGroupModel.length > 0 && !this._tabGroupModel.some(e => e.isActive)) {
      this._logService.warn("[MainThreadEditorTabs] Tab model had no active group; marking first group active");
      for (const e of this._tabGroupModel) e.isActive = !1;
      this._tabGroupModel[0].isActive = !0;
    }
    this._proxy.$acceptEditorTabModel(this._tabGroupModel);
  }
  _updateTabsModel(t) {
    const e = t.event,
      n = t.groupId;
    switch (e.kind) {
      case 0:
        if (n === this._editorGroupsService.activeGroup.id) {
          this._onDidGroupActivate();
          break;
        } else return;
      case 9:
        if (e.editor !== void 0 && e.editorIndex !== void 0) {
          this._onDidTabLabelChange(n, e.editor, e.editorIndex);
          break;
        }
      case 5:
        if (e.editor !== void 0 && e.editorIndex !== void 0) {
          this._onDidTabOpen(n, e.editor, e.editorIndex);
          break;
        }
      case 6:
        if (e.editorIndex !== void 0) {
          this._onDidTabClose(n, e.editorIndex);
          break;
        }
      case 8:
        if (e.editorIndex !== void 0) {
          this._onDidTabActiveChange(n, e.editorIndex);
          break;
        }
      case 14:
        if (e.editorIndex !== void 0 && e.editor !== void 0) {
          this._onDidTabDirty(n, e.editorIndex, e.editor);
          break;
        }
      case 13:
        if (e.editorIndex !== void 0 && e.editor !== void 0) {
          this._onDidTabPinChange(n, e.editorIndex, e.editor);
          break;
        }
      case 11:
        if (e.editorIndex !== void 0 && e.editor !== void 0) {
          this._onDidTabPreviewChange(n, e.editorIndex, e.editor);
          break;
        }
      case 12:
        break;
      case 7:
        if (zkE(e) && e.editor && e.editorIndex !== void 0 && e.oldEditorIndex !== void 0) {
          this._onDidTabMove(n, e.editorIndex, e.oldEditorIndex, e.editor);
          break;
        }
      default:
        this._createTabsModel();
    }
  }
  $moveTab(t, e, n, i) {
    const r = TXt(this._editorGroupsService, this._configurationService, n),
      s = this._tabInfoLookup.get(t);
    if (!s?.tab) throw new Error(`Attempted to close tab with id ${t} which does not exist`);
    let a;
    const l = this._editorGroupsService.getGroup(s.group.id);
    if (!l) return;
    if (this._groupLookup.get(r) === void 0) {
      let u = 3;
      n === _2 && (u = BHe(this._configurationService)), a = this._editorGroupsService.addGroup(this._editorGroupsService.groups[this._editorGroupsService.groups.length - 1], u);
    } else a = this._editorGroupsService.getGroup(r);
    if (!a) return;
    (e < 0 || e > a.editors.length) && (e = a.editors.length);
    const c = s?.editorInput;
    c && l.moveEditor(c, a, {
      index: e,
      preserveFocus: i
    });
  }
  async $closeTab(t, e) {
    const n = new Map();
    for (const r of t) {
      const s = this._tabInfoLookup.get(r),
        o = s?.tab,
        a = s?.group,
        l = s?.editorInput;
      if (!a || !o || !s || !l) continue;
      const c = n.get(a);
      c ? c.push(l) : n.set(a, [l]);
    }
    const i = [];
    for (const [r, s] of n) i.push(await r.closeEditors(s, {
      preserveFocus: e
    }));
    return i.every(r => r);
  }
  async $closeGroup(t, e) {
    const n = [];
    for (const i of t) {
      const r = this._editorGroupsService.getGroup(i);
      r && (n.push(await r.closeAllEditors()), r.count === 0 && this._editorGroupsService.getGroup(r.id) && this._editorGroupsService.removeGroup(r));
    }
    return n.every(i => i);
  }
};
egb = Ae([Uv(hg.MainThreadEditorTabs), F(1, wa), F(2, fi), F(3, Ni), F(4, mr)], egb), E(), bi();
var tgb = class {
  dispose() {}
  $onUnexpectedError(t) {
    t && t.$isError && (t = kpn(t)), Sr(t);
  }
};
tgb = Ae([Uv(hg.MainThreadErrors)], tgb), E(), gu(), fo(), bi(), Yi(), rb(), Sn(), Lt(), ds(), n5(), Gs(), AM(), E(), qt(), kt(), Un();
function k0E(t) {
  if (typeof t != "object" || t === null || !("kind" in t)) return;
  const e = t;
  switch (e.kind) {
    case "resolving":
      return e.phase === "init" || e.phase === "auth" || e.phase === "get-url" || e.phase === "connect" || e.phase === "socket" ? {
        kind: "resolving",
        phase: e.phase
      } : void 0;
    case "installing":
      return e.phase !== void 0 && e.phase !== "get-url" ? void 0 : {
        kind: "installing",
        phase: "get-url",
        detail: typeof e.detail == "string" ? e.detail : void 0
      };
    case "retrying":
      return e.phase !== void 0 && e.phase !== "connect" || typeof e.attempt != "number" || !Number.isFinite(e.attempt) ? void 0 : {
        kind: "retrying",
        phase: "connect",
        attempt: e.attempt,
        detail: typeof e.detail == "string" ? e.detail : void 0,
        lastErrorMessage: typeof e.lastErrorMessage == "string" ? e.lastErrorMessage : void 0
      };
    default:
      return;
  }
}
var iQe = Qn("remoteConnectionProgressService"),
  ngb = class {
    constructor() {
      this._onDidChange = new Ze(), this.onDidChange = this._onDidChange.event, this._onDidChangeResolverActivity = new Ze(), this.onDidChangeResolverActivity = this._onDidChangeResolverActivity.event, this._onDidChangeCanCancelConnecting = new Ze(), this.onDidChangeCanCancelConnecting = this._onDidChangeCanCancelConnecting.event, this._connected = !1, this._canCancelConnecting = !1, this._hasResolverActivityReporter = !1;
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
    isResolveAttemptActive(t) {
      return this.getActiveResolveAttempt(t) !== void 0;
    }
    getActiveResolveAttempt(t) {
      return t === this._authority ? this._registeredResolveAttempt : void 0;
    }
    beginResolveAttempt(t, e) {
      this.resetIfAuthorityChanged(t), this._registeredResolveAttempt = e, this._latestResolveAttempt = e, this.setCanCancelConnecting(!1);
    }
    endResolveAttempt(t, e) {
      t !== this._authority || e !== this._registeredResolveAttempt || (this._registeredResolveAttempt = void 0, this.setCanCancelConnecting(!1), this._progressResolveAttempt === e && (this._progress = void 0, this._progressResolveAttempt = void 0, this._onDidChange.fire(void 0)), this._resolverActivity = void 0, this._onDidChangeResolverActivity.fire({
        authority: t,
        activity: void 0,
        resolveAttempt: e
      }));
    }
    report(t) {
      if (this.applyPhase(t), t.phase === "connected") {
        const e = this._registeredResolveAttempt,
          n = this._resolverActivity !== void 0;
        this._registeredResolveAttempt = void 0, this.setCanCancelConnecting(!1), this._resolverActivity = void 0, e !== void 0 && n && this._onDidChangeResolverActivity.fire({
          authority: t.authority,
          activity: void 0,
          resolveAttempt: e
        });
      }
    }
    reportResolverProgress(t) {
      this.resetIfAuthorityChanged(t.authority), !(t.resolveAttempt !== this._registeredResolveAttempt || t.phase === "connected") && (this._resolverActivity !== void 0 && (this._resolverActivity = void 0, this._onDidChangeResolverActivity.fire({
        authority: t.authority,
        activity: void 0,
        resolveAttempt: t.resolveAttempt
      })), this.applyPhase(t, t.resolveAttempt));
    }
    reportResolveTransportProgress(t) {
      this.resetIfAuthorityChanged(t.authority), !(t.resolveAttempt !== this._latestResolveAttempt || t.phase === "connected") && this.applyPhase(t);
    }
    reportCanCancelConnecting(t, e) {
      this.resetIfAuthorityChanged(t), e === this._registeredResolveAttempt && this.setCanCancelConnecting(!0);
    }
    reportResolverActivity(t) {
      if (this.resetIfAuthorityChanged(t.authority), this._registeredResolveAttempt === void 0 || t.resolveAttempt !== this._registeredResolveAttempt) return;
      const e = k0E(t.activity);
      e !== void 0 && (this._hasResolverActivityReporter = !0, this._resolverActivity = e, this.applyPhase({
        authority: t.authority,
        phase: e.phase
      }, t.resolveAttempt), this._onDidChangeResolverActivity.fire({
        ...t,
        activity: e
      }));
    }
    applyPhase(t, e) {
      this.resetIfAuthorityChanged(t.authority), t.phase === "connected" ? (this._connected = !0, this._progress = void 0, this._progressResolveAttempt = void 0) : (this._connected = !1, this._progress = t, this._progressResolveAttempt = e), this._onDidChange.fire(t);
    }
    setCanCancelConnecting(t) {
      this._canCancelConnecting !== t && (this._canCancelConnecting = t, this._onDidChangeCanCancelConnecting.fire());
    }
    resetIfAuthorityChanged(t) {
      this._authority !== t && (this._authority = t, this._connected = !1, this._progress = void 0, this._progressResolveAttempt = void 0, this._resolverActivity = void 0, this._registeredResolveAttempt = void 0, this._latestResolveAttempt = void 0, this._hasResolverActivityReporter = !1, this.setCanCancelConnecting(!1));
    }
  };
Cn(iQe, ngb, 1), F$(), ao(), FA(), cV(), id(), bd(), S9e(), hxl();
var igb = class {
  constructor(t, e, n, i, r, s, o, a, l, c) {
    this._extensionService = e, this._notificationService = n, this._extensionsWorkbenchService = i, this._hostService = r, this._extensionEnablementService = s, this._timerService = o, this._commandService = a, this._environmentService = l, this._remoteConnectionProgressService = c, this._extensionHostKind = t.extensionHostKind, this._extensionHostRole = t.extensionHostRole;
    const u = t;
    this._internalExtensionService = u.internalExtensionService, u._setExtensionHostProxy(new w0E(t.getProxy(kb.ExtHostExtensionService))), u._setAllMainProxyIdentifiers(Object.keys(hg).map(d => hg[d]));
  }
  dispose() {}
  $getExtension(t) {
    return this._extensionService.getExtension(t);
  }
  $activateExtension(t, e) {
    return this._internalExtensionService._activateById(t, e);
  }
  async $onWillActivateExtension(t) {
    this._internalExtensionService._onWillActivateExtension(t);
  }
  $onDidActivateExtension(t, e, n, i, r) {
    this._internalExtensionService._onDidActivateExtension(t, e, n, i, r);
  }
  $onExtensionRuntimeError(t, e) {
    const n = kpn(e);
    this._internalExtensionService._onExtensionRuntimeError(t, n), console.error(`[${t.value}]${n.message}`), console.error(n.stack);
  }
  async $onExtensionActivationError(t, e, n) {
    const i = kpn(e);
    if (this._internalExtensionService._onDidActivateExtensionError(t, i), n) {
      const s = await this._extensionService.getExtension(t.value);
      if (s) {
        const a = (await this._extensionsWorkbenchService.queryLocal()).find(l => Yc(l.identifier, {
          id: n.dependency
        }));
        if (a?.local) {
          await this._handleMissingInstalledDependency(s, a.local);
          return;
        } else {
          await this._handleMissingNotInstalledDependency(s, n.dependency);
          return;
        }
      }
    }
    if (!this._environmentService.isBuilt || this._environmentService.isExtensionDevelopment) {
      console.log("[Extension Activation Error]", i), this._notificationService.error(i);
      return;
    }
    console.error(i.message);
  }
  async _handleMissingInstalledDependency(t, e) {
    const n = t.displayName || t.name;
    if (this._extensionEnablementService.isEnabled(e)) this._notificationService.notify({
      severity: Wa.Error,
      message: D(2744, null, n, e.manifest.displayName || e.manifest.name),
      actions: {
        primary: [new rl("reload", D(2745, null), "", !0, () => this._hostService.reload())]
      }
    });else {
      const i = this._extensionEnablementService.getEnablementState(e);
      i === 5 ? this._notificationService.notify({
        severity: Wa.Error,
        message: D(2746, null, n, e.manifest.displayName || e.manifest.name)
      }) : i === 0 ? this._notificationService.notify({
        severity: Wa.Error,
        message: D(2747, null, n, e.manifest.displayName || e.manifest.name),
        actions: {
          primary: [new rl("manageWorkspaceTrust", D(2748, null), "", !0, () => this._commandService.executeCommand("workbench.trust.manage"))]
        }
      }) : this._extensionEnablementService.canChangeEnablement(e) ? this._notificationService.notify({
        severity: Wa.Error,
        message: D(2749, null, n, e.manifest.displayName || e.manifest.name),
        actions: {
          primary: [new rl("enable", D(2750, null), "", !0, () => this._extensionEnablementService.setEnablement([e], i === 9 ? 11 : 12).then(() => this._hostService.reload(), r => this._notificationService.error(r)))]
        }
      }) : this._notificationService.notify({
        severity: Wa.Error,
        message: D(2751, null, n, e.manifest.displayName || e.manifest.name)
      });
    }
  }
  async _handleMissingNotInstalledDependency(t, e) {
    const n = t.displayName || t.name;
    let i = null;
    try {
      i = (await this._extensionsWorkbenchService.getExtensions([{
        id: e
      }], Qs.None))[0];
    } catch {}
    i ? this._notificationService.notify({
      severity: Wa.Error,
      message: D(2752, null, n, i.displayName, i.publisherDisplayName),
      actions: {
        primary: [new rl("install", D(2753, null), "", !0, () => this._extensionsWorkbenchService.install(i).then(() => this._hostService.reload(), r => this._notificationService.error(r)))]
      }
    }) : this._notificationService.error(D(2754, null, n, e));
  }
  $reportRemoteAuthorityResolverCanCancelConnecting(t, e) {
    this._remoteConnectionProgressService.reportCanCancelConnecting(t, e);
  }
  $reportRemoteConnectionProgress(t, e, n) {
    this._remoteConnectionProgressService.reportResolveTransportProgress({
      authority: t,
      phase: e,
      resolveAttempt: n
    });
  }
  $reportRemoteConnectionResolverProgress(t, e, n) {
    this._remoteConnectionProgressService.reportResolverProgress({
      authority: t,
      phase: e,
      resolveAttempt: n
    });
  }
  $reportRemoteConnectionState(t, e, n) {
    this._remoteConnectionProgressService.reportResolverActivity({
      authority: t,
      activity: e,
      resolveAttempt: n
    });
  }
  async $setPerformanceMarks(t) {
    if (this._extensionHostKind === 1) {
      const e = this._extensionHostRole ? J6(this._extensionHostRole) : "user";
      this._timerService.setPerformanceMarks(`${IXt}${e}`, t);
    } else this._extensionHostKind === 2 ? this._timerService.setPerformanceMarks("workerExtHost", t) : this._timerService.setPerformanceMarks("remoteExtHost", t);
  }
  async $asBrowserUri(t) {
    return Gp.uriToBrowserUri(st.revive(t));
  }
};
igb = Ae([Uv(hg.MainThreadExtensionService), F(1, nd), F(2, $r), F(3, O$), F(4, Ec), F(5, mU), F(6, IVe), F(7, sr), F(8, cs), F(9, iQe)], igb);
var w0E = class {
  constructor(t) {
    this._actual = t;
  }
  async resolveAuthority(t, e, n) {
    return C0E(await this._actual.$resolveAuthority(t, e, n));
  }
  async rollbackResolvedAuthority(t) {
    await this._actual.$rollbackResolvedAuthority(t);
  }
  async getCanonicalURI(t, e) {
    const n = await this._actual.$getCanonicalURI(t, e);
    return n && st.revive(n);
  }
  startExtensionHost(t) {
    return this._actual.$startExtensionHost(t);
  }
  extensionTestsExecute() {
    return this._actual.$extensionTestsExecute();
  }
  activateByEvent(t, e, n = () => {}, i) {
    return n(`activateByEvent:${t}:start`), n$e(this._actual.$activateByEvent(t, e).finally(() => {
      n(`activateByEvent:${t}:end`);
    }), "Activate by event aborted", i);
  }
  activate(t, e) {
    return this._actual.$activate(t, e);
  }
  setRemoteEnvironment(t) {
    return this._actual.$setRemoteEnvironment(t);
  }
  updateRemoteConnectionData(t) {
    return this._actual.$updateRemoteConnectionData(t);
  }
  deltaExtensions(t) {
    return this._actual.$deltaExtensions(t);
  }
  dumpRecentEventLoopDelay() {
    return this._actual.$dumpRecentEventLoopDelay();
  }
  dumpActiveResources() {
    return this._actual.$dumpActiveResources();
  }
  dumpChildProcesses() {
    return this._actual.$dumpChildProcesses();
  }
  test_latency(t) {
    return this._actual.$test_latency(t);
  }
  test_up(t) {
    return this._actual.$test_up(t);
  }
  test_down(t) {
    return this._actual.$test_down(t);
  }
};
function C0E(t) {
  return t.type === "ok" ? {
    type: "ok",
    value: {
      ...t.value,
      authority: T0E(t.value.authority)
    }
  } : t;
}
function T0E(t) {
  return {
    ...t,
    connectTo: E0E(t.connectTo)
  };
}
function E0E(t) {
  return t.type === 0 ? new jrf(t.host, t.port) : new Urf(t.id);
}
E(), qt(), Ve(), Sn(), fs(), za();