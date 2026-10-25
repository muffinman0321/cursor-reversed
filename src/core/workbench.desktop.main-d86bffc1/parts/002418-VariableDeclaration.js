var C_r = class extends Ee {
  constructor(e, t) {
    super(), this.resource = e, this.fileService = t, this._onDidChangeOrphaned = this._register(new be()), this.onDidChangeOrphaned = this._onDidChangeOrphaned.event, this.orphaned = !1, this._onWillDispose = this._register(new be()), this.onWillDispose = this._onWillDispose.event, this._register(this.fileService.onDidFilesChange(n => this.onDidFilesChange(n)));
  }
  isOrphaned() {
    return this.orphaned;
  }
  async onDidFilesChange(e) {
    let t = !1,
      n;
    if (this.orphaned ? e.contains(this.resource, 1) && (n = !1, t = !0) : e.contains(this.resource, 2) && (n = !0, t = !0), t && this.orphaned !== n) {
      let i = !1;
      n && (await $l(100, ur.None), this.isDisposed() ? i = !0 : i = !(await this.fileService.exists(this.resource))), this.orphaned !== i && !this.isDisposed() && this.setOrphaned(i);
    }
  }
  setOrphaned(e) {
    this.orphaned !== e && (this.orphaned = e, this._onDidChangeOrphaned.fire());
  }
  isDisposed() {
    return this._store.isDisposed;
  }
  dispose() {
    this.orphaned = !1, this._onWillDispose.fire(), super.dispose();
  }
  isModified() {
    return this.isDirty();
  }
};
C_r = re([C(1, Mi)], C_r), jXt(), gL(), ul();
var jQo = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
    super(), this.mainThreadWebview = t, this.mainThreadWebviewPanels = n, this._customEditorService = a, this._editorGroupService = c, this._editorService = l, this._instantiationService = u, this._webviewWorkbenchService = h, this._uriIdentityService = p, this._editorProviders = this._register(new fo()), this._editorRenameBackups = new Map(), this._webviewOriginStore = new pWn("mainThreadCustomEditors.origins", r), this._proxyCustomEditors = e.getProxy(og.ExtHostCustomEditors), this._register(o.registerWorkingCopyProvider(g => {
      const f = [];
      for (const v of s.workingCopies) v instanceof _ot && P3(g, v.editorResource) && f.push(v);
      return f;
    })), this._register(h.registerResolver({
      canResolve: g => (g instanceof Z2 && i.activateByEvent(`onCustomEditor:${g.viewType}`), !1),
      resolveWebview: () => {
        throw new Error("not implemented");
      }
    })), this._register(o.onWillRunWorkingCopyFileOperation(async g => this.onWillRunWorkingCopyFileOperation(g)));
  }
  $registerTextEditorProvider(e, t, n, i, r) {
    this.registerEditorProvider(1, kvr(e), t, n, i, !0, r);
  }
  $registerCustomEditorProvider(e, t, n, i, r) {
    this.registerEditorProvider(0, kvr(e), t, n, {}, i, r);
  }
  registerEditorProvider(e, t, n, i, r, s, o) {
    if (this._editorProviders.has(n)) throw new Error(`Provider for ${n} already registered`);
    const a = new We();
    a.add(this._customEditorService.registerCustomEditorCapabilities(n, {
      supportsMultipleEditorsPerDocument: s
    })), a.add(this._webviewWorkbenchService.registerResolver({
      canResolve: c => c instanceof Z2 && c.viewType === n,
      resolveWebview: async (c, l) => {
        const u = zn(),
          h = c.resource;
        c.webview.origin = this._webviewOriginStore.getOrigin(n, t.id), this.mainThreadWebviewPanels.addWebviewInput(u, c, {
          serializeBuffersForPostMessage: o
        }), c.webview.options = i, c.webview.extension = t;
        let p = c.backupId;
        c.oldResource && !c.backupId && (p = this._editorRenameBackups.get(c.oldResource.toString())?.backupId, this._editorRenameBackups.delete(c.oldResource.toString()));
        let g;
        try {
          g = await this.getOrCreateCustomEditorModel(e, h, n, {
            backupId: p
          }, l);
        } catch (v) {
          Vr(v), c.webview.setHtml(this.mainThreadWebview.getWebviewResolvedFailedContent(n));
          return;
        }
        if (l.isCancellationRequested) {
          g.dispose();
          return;
        }
        const f = c.webview.onDidDispose(() => {
          if (f.dispose(), g.object.isDirty()) {
            const v = g.object.onDidChangeDirty(() => {
              g.object.isDirty() || (v.dispose(), g.dispose());
            });
            return;
          }
          g.dispose();
        });
        r.supportsMove && c.onMove(async v => {
          const b = g;
          g = await this.getOrCreateCustomEditorModel(e, v, n, {}, ur.None), this._proxyCustomEditors.$onMoveCustomEditor(u, v, n), b.dispose();
        });
        try {
          await this._proxyCustomEditors.$resolveCustomEditor(this._uriIdentityService.asCanonicalUri(h), u, n, {
            title: c.getTitle(),
            contentOptions: c.webview.contentOptions,
            options: c.webview.options,
            active: c === this._editorService.activeEditor
          }, tHe(this._editorGroupService, c.group || 0), l);
        } catch (v) {
          Vr(v), c.webview.setHtml(this.mainThreadWebview.getWebviewResolvedFailedContent(n)), g.dispose();
          return;
        }
      }
    })), this._editorProviders.set(n, a);
  }
  $unregisterEditorProvider(e) {
    if (!this._editorProviders.has(e)) throw new Error(`No provider for ${e} registered`);
    this._editorProviders.deleteAndDispose(e), this._customEditorService.models.disposeAllModelsForView(e);
  }
  async getOrCreateCustomEditorModel(e, t, n, i, r) {
    const s = this._customEditorService.models.tryRetain(t, n);
    if (s) return s;
    switch (e) {
      case 1:
        {
          const o = w_r.create(this._instantiationService, n, t);
          return this._customEditorService.models.add(t, n, o);
        }
      case 0:
        {
          const o = _ot.create(this._instantiationService, this._proxyCustomEditors, n, t, i, () => Array.from(this.mainThreadWebviewPanels.webviewInputs).filter(a => a instanceof Z2 && xc(a.resource, t)), r);
          return this._customEditorService.models.add(t, n, o);
        }
    }
  }
  async $onDidEdit(e, t, n, i) {
    (await this.getCustomEditorModel(e, t)).pushEdit(n, i);
  }
  async $onContentChange(e, t) {
    (await this.getCustomEditorModel(e, t)).changeContent();
  }
  async getCustomEditorModel(e, t) {
    const n = Ae.revive(e),
      i = await this._customEditorService.models.get(n, t);
    if (!i || !(i instanceof _ot)) throw new Error("Could not find model for webview editor");
    return i;
  }
  async onWillRunWorkingCopyFileOperation(e) {
    e.operation === 2 && e.waitUntil((async () => {
      const t = [];
      for (const n of e.files) n.source && t.push(...(await this._customEditorService.models.getAllModels(n.source)));
      for (const n of t) if (n instanceof _ot && n.isDirty()) {
        const i = await n.backup(ur.None);
        i.meta && this._editorRenameBackups.set(n.editorResource.toString(), i.meta);
      }
    })());
  }
};
jQo = re([C(3, Ua), C(4, _n), C(5, VM), C(6, RH), C(7, Dvr), C(8, ys), C(9, hn), C(10, wt), C(11, nxt), C(12, xa)], jQo);
var lxt;
(e => {
  let t;
  (i => {
    i[i.Allowed = 0] = "Allowed", i[i.NotAllowed = 1] = "NotAllowed", i[i.Pending = 2] = "Pending";
  })(t = e.Type || (e.Type = {})), e.Allowed = Object.freeze({
    type: 0
  }), e.NotAllowed = Object.freeze({
    type: 1
  });
  class n {
    constructor(r) {
      this.operation = r, this.type = 2;
    }
  }
  e.Pending = n;
})(lxt || (lxt = {}));
var _ot = class extends C_r {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
    super(_ot.toWorkingCopyResource(t, n), c), this._proxy = e, this._viewType = t, this._editorResource = n, this._editable = r, this._getEditors = o, this._fileDialogService = a, this._labelService = l, this._undoService = u, this._environmentService = h, this._pathService = g, this._fromBackup = !1, this._hotExitState = lxt.Allowed, this._currentEditIndex = -1, this._savePoint = -1, this._edits = [], this._isDirtyFromContentChange = !1, this.typeId = Yrt, this._onDidChangeDirty = this._register(new be()), this.onDidChangeDirty = this._onDidChangeDirty.event, this._onDidChangeContent = this._register(new be()), this.onDidChangeContent = this._onDidChangeContent.event, this._onDidSave = this._register(new be()), this.onDidSave = this._onDidSave.event, this.onDidChangeReadonly = It.None, this._fromBackup = i, r && (this._register(p.registerWorkingCopy(this)), this._register(f.onWillStop(v => {
      v.veto(!0, k(2742, null, this.name));
    }))), s && (this._isDirtyFromContentChange = !0);
  }
  static async create(e, t, n, i, r, s, o) {
    const a = s();
    let c;
    a.length !== 0 && (c = a[0].untitledDocumentData);
    const {
      editable: l
    } = await t.$createCustomDocument(i, n, r.backupId, c, o);
    return e.createInstance(_ot, t, n, i, !!r.backupId, l, !!c, s);
  }
  get editorResource() {
    return this._editorResource;
  }
  dispose() {
    this._editable && this._undoService.removeElements(this._editorResource), this._proxy.$disposeCustomDocument(this._editorResource, this._viewType), super.dispose();
  }
  static toWorkingCopyResource(e, t) {
    const n = e.replace(/[^a-z0-9\-_]/gi, "-"),
      i = `/${K_n(t.with({
        query: null,
        fragment: null
      }).toString(!0))}`;
    return Ae.from({
      scheme: ft.vscodeCustomEditor,
      authority: n,
      path: i,
      query: JSON.stringify(t.toJSON())
    });
  }
  get name() {
    return du(this._labelService.getUriLabel(this._editorResource));
  }
  get capabilities() {
    return this.isUntitled() ? 2 : 0;
  }
  isDirty() {
    return this._isDirtyFromContentChange ? !0 : this._edits.length > 0 ? this._savePoint !== this._currentEditIndex : this._fromBackup;
  }
  isUntitled() {
    return this._editorResource.scheme === ft.untitled;
  }
  isReadonly() {
    return !this._editable;
  }
  get viewType() {
    return this._viewType;
  }
  get backupId() {
    return this._backupId;
  }
  pushEdit(e, t) {
    if (!this._editable) throw new Error("Document is not editable");
    this.change(() => {
      this.spliceEdits(e), this._currentEditIndex = this._edits.length - 1;
    }), this._undoService.pushElement({
      type: 0,
      resource: this._editorResource,
      label: t ?? k(2743, null),
      code: "undoredo.customEditorEdit",
      undo: () => this.undo(),
      redo: () => this.redo(),
      rebase: () => {}
    });
  }
  changeContent() {
    this.change(() => {
      this._isDirtyFromContentChange = !0;
    });
  }
  async undo() {
    if (!this._editable || this._currentEditIndex < 0) return;
    const e = this._edits[this._currentEditIndex];
    this.change(() => {
      --this._currentEditIndex;
    }), await this._proxy.$undo(this._editorResource, this.viewType, e, this.isDirty());
  }
  async redo() {
    if (!this._editable || this._currentEditIndex >= this._edits.length - 1) return;
    const e = this._edits[this._currentEditIndex + 1];
    this.change(() => {
      ++this._currentEditIndex;
    }), await this._proxy.$redo(this._editorResource, this.viewType, e, this.isDirty());
  }
  spliceEdits(e) {
    const t = this._currentEditIndex + 1,
      n = this._edits.length - this._currentEditIndex,
      i = typeof e == "number" ? this._edits.splice(t, n, e) : this._edits.splice(t, n);
    i.length && this._proxy.$disposeEdits(this._editorResource, this._viewType, i);
  }
  change(e) {
    const t = this.isDirty();
    e(), this._onDidChangeContent.fire(), this.isDirty() !== t && this._onDidChangeDirty.fire();
  }
  async revert(e) {
    this._editable && (this._currentEditIndex === this._savePoint && !this._isDirtyFromContentChange && !this._fromBackup || (e?.soft || this._proxy.$revert(this._editorResource, this.viewType, ur.None), this.change(() => {
      this._isDirtyFromContentChange = !1, this._fromBackup = !1, this._currentEditIndex = this._savePoint, this.spliceEdits();
    })));
  }
  async save(e) {
    const t = !!(await this.saveCustomEditor(e));
    return t && this._onDidSave.fire({
      reason: e?.reason,
      source: e?.source
    }), t;
  }
  async saveCustomEditor(e) {
    if (!this._editable) return;
    if (this.isUntitled()) {
      const n = await this.suggestUntitledSavePath(e);
      return n ? (await this.saveCustomEditorAs(this._editorResource, n, e), n) : void 0;
    }
    const t = Vb(n => this._proxy.$onSave(this._editorResource, this.viewType, n));
    this._ongoingSave?.cancel(), this._ongoingSave = t;
    try {
      await t, this._ongoingSave === t && this.change(() => {
        this._isDirtyFromContentChange = !1, this._savePoint = this._currentEditIndex, this._fromBackup = !1;
      });
    } finally {
      this._ongoingSave === t && (this._ongoingSave = void 0);
    }
    return this._editorResource;
  }
  suggestUntitledSavePath(e) {
    if (!this.isUntitled()) throw new Error("Resource is not untitled");
    const t = this._environmentService.remoteAuthority,
      n = rN(this._editorResource, t, this._pathService.defaultUriScheme);
    return this._fileDialogService.pickFileToSave(n, e?.availableFileSystems);
  }
  async saveCustomEditorAs(e, t, n) {
    return this._editable ? (await Vb(i => this._proxy.$onSaveAs(this._editorResource, this.viewType, t, i)), this.change(() => {
      this._savePoint = this._currentEditIndex;
    }), !0) : (await this.fileService.copy(e, t, !1), !0);
  }
  get canHotExit() {
    return typeof this._backupId == "string" && this._hotExitState.type === 0;
  }
  async backup(e) {
    const t = this._getEditors();
    if (!t.length) throw new Error("No editors found for resource, cannot back up");
    const n = t[0],
      r = {
        meta: {
          viewType: this.viewType,
          editorResource: this._editorResource,
          iconPath: n.iconPath,
          backupId: "",
          extension: n.extension ? {
            id: n.extension.id.value,
            location: n.extension.location
          } : void 0,
          webview: {
            origin: n.webview.origin,
            options: n.webview.options,
            state: n.webview.state
          }
        }
      };
    if (!this._editable) return r;
    this._hotExitState.type === 2 && this._hotExitState.operation.cancel();
    const s = new lxt.Pending(Vb(a => this._proxy.$backup(this._editorResource.toJSON(), this.viewType, a)));
    this._hotExitState = s, e.onCancellationRequested(() => {
      s.operation.cancel();
    });
    let o = "";
    try {
      const a = await s.operation;
      this._hotExitState === s && (this._hotExitState = lxt.Allowed, r.meta.backupId = a, this._backupId = a);
    } catch (a) {
      if (Ia(a)) throw a;
      this._hotExitState === s && (this._hotExitState = lxt.NotAllowed), a.message && (o = a.message);
    }
    if (this._hotExitState === lxt.Allowed) return r;
    throw new Error(`Cannot backup in this state: ${o}`);
  }
};
_ot = re([C(7, Uf), C(8, Mi), C(9, pc), C(10, qP), C(11, nr), C(12, VM), C(13, ql), C(14, Ua)], _ot), I(), ii(), Ct(), we(), Qt(), eo(), Sn(), Vn(), Rz(), zEe(), Gc(), $i(), mc(), vR(), Ar();
var X6b = class {
    constructor() {
      this._handlesToInputs = new Map(), this._inputsToHandles = new Map();
    }
    add(e, t) {
      this._handlesToInputs.set(e, t), this._inputsToHandles.set(t, e);
    }
    getHandleForInput(e) {
      return this._inputsToHandles.get(e);
    }
    getInputForHandle(e) {
      return this._handlesToInputs.get(e);
    }
    delete(e) {
      const t = this.getInputForHandle(e);
      this._handlesToInputs.delete(e), t && this._inputsToHandles.delete(t);
    }
    get size() {
      return this._handlesToInputs.size;
    }
    [Symbol.iterator]() {
      return this._handlesToInputs.values();
    }
  },
  Z6b = class {
    constructor(e) {
      this.prefix = e;
    }
    fromExternal(e) {
      return this.prefix + e;
    }
    toExternal(e) {
      return e.startsWith(this.prefix) ? e.substr(this.prefix.length) : void 0;
    }
  },
  VQo = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c) {
      super(), this._mainThreadWebviews = t, this._configurationService = n, this._editorGroupService = i, this._editorService = r, this._webviewWorkbenchService = a, this._uiOverlayService = c, this.webviewPanelViewType = new Z6b("mainThreadWebview-"), this._webviewInputs = new X6b(), this._revivers = this._register(new fo()), this.webviewOriginStore = new pWn("mainThreadWebviewPanel.origins", o), this._proxy = e.getProxy(og.ExtHostWebviewPanels), this._register(It.any(r.onDidActiveEditorChange, r.onDidVisibleEditorsChange, i.onDidAddGroup, i.onDidRemoveGroup, i.onDidMoveGroup)(() => {
        this.updateWebviewViewStates(this._editorService.activeEditor);
      })), this._register(a.onDidChangeActiveWebviewEditor(l => {
        this.updateWebviewViewStates(l);
      })), this._register(a.registerResolver({
        canResolve: l => {
          const u = this.webviewPanelViewType.toExternal(l.viewType);
          return typeof u == "string" && s.activateByEvent(`onWebviewPanel:${u}`), !1;
        },
        resolveWebview: () => {
          throw new Error("not implemented");
        }
      }));
    }
    get webviewInputs() {
      return this._webviewInputs;
    }
    addWebviewInput(e, t, n) {
      this._webviewInputs.add(e, t), this._mainThreadWebviews.addWebview(e, t.webview, n);
      const i = t.webview.onDidDispose(() => {
        i.dispose(), this._proxy.$onDidDisposeWebviewPanel(e).finally(() => {
          this._webviewInputs.delete(e);
        });
      });
    }
    $createWebviewPanel(e, t, n, i, r) {
      const s = this._uiOverlayService.shouldBlockNewPanelsFromPoppingUpIfTimeIsLessThan;
      if (s !== void 0 && Date.now() < s) return;
      const o = this.getTargetGroupFromShowOptions(r),
        a = r ? {
          preserveFocus: !!r.preserveFocus,
          group: o
        } : {},
        c = kvr(e),
        l = this.webviewOriginStore.getOrigin(n, c.id),
        u = this._webviewWorkbenchService.openWebview({
          origin: l,
          providedViewType: n,
          title: i.title,
          options: J6b(i.panelOptions),
          contentOptions: wvr(i.webviewOptions),
          extension: c
        }, this.webviewPanelViewType.fromExternal(n), i.title, void 0, a);
      this.addWebviewInput(t, u, {
        serializeBuffersForPostMessage: i.serializeBuffersForPostMessage
      });
    }
    $disposeWebview(e) {
      const t = this.tryGetWebviewInput(e);
      t && t.dispose();
    }
    $setTitle(e, t) {
      this.tryGetWebviewInput(e)?.setName(t);
    }
    $setIconPath(e, t) {
      const n = this.tryGetWebviewInput(e);
      n && (n.iconPath = Q6b(t));
    }
    $reveal(e, t) {
      const n = this.tryGetWebviewInput(e);
      if (!n || n.isDisposed()) return;
      const i = this.getTargetGroupFromShowOptions(t);
      this._webviewWorkbenchService.revealWebview(n, i, !!t.preserveFocus);
    }
    getTargetGroupFromShowOptions(e) {
      if (typeof e.viewColumn > "u" || e.viewColumn === f1 || this._editorGroupService.count === 1 && this._editorGroupService.activeGroup.isEmpty) return f1;
      if (e.viewColumn === cb) return cb;
      if (e.viewColumn >= 0) {
        const t = this._editorGroupService.getGroups(2)[e.viewColumn];
        if (t) return t.id;
        const n = this._editorGroupService.findGroup({
          location: 1
        });
        if (n) {
          const i = cDe(this._configurationService);
          return this._editorGroupService.addGroup(n, i);
        }
      }
      return f1;
    }
    $registerSerializer(e, t) {
      if (this._revivers.has(e)) throw new Error(`Reviver for ${e} already registered`);
      this._revivers.set(e, this._webviewWorkbenchService.registerResolver({
        canResolve: n => n.viewType === this.webviewPanelViewType.fromExternal(e),
        resolveWebview: async n => {
          const i = this.webviewPanelViewType.toExternal(n.viewType);
          if (!i) {
            n.webview.setHtml(this._mainThreadWebviews.getWebviewResolvedFailedContent(n.viewType));
            return;
          }
          const r = zn();
          this.addWebviewInput(r, n, t);
          let s;
          if (n.webview.state) try {
            s = JSON.parse(n.webview.state);
          } catch (o) {
            console.error("Could not load webview state", o, n.webview.state);
          }
          try {
            await this._proxy.$deserializeWebviewPanel(r, i, {
              title: n.getTitle(),
              state: s,
              panelOptions: n.webview.options,
              webviewOptions: n.webview.contentOptions,
              active: n === this._editorService.activeEditor
            }, tHe(this._editorGroupService, n.group || 0));
          } catch (o) {
            Vr(o), n.webview.setHtml(this._mainThreadWebviews.getWebviewResolvedFailedContent(i));
          }
        }
      }));
    }
    $unregisterSerializer(e) {
      if (!this._revivers.has(e)) throw new Error(`No reviver for ${e} registered`);
      this._revivers.deleteAndDispose(e);
    }
    updateWebviewViewStates(e) {
      if (!this._webviewInputs.size) return;
      const t = {},
        n = (i, r, s) => {
          if (!(s instanceof VF)) return;
          s.updateGroup(i.id);
          const o = this._webviewInputs.getHandleForInput(s);
          o && (t[o] = {
            visible: r === i.activeEditor,
            active: s === e,
            position: tHe(this._editorGroupService, i.id)
          });
        };
      for (const i of this._editorGroupService.groups) for (const r of i.editors) r instanceof rI ? (n(i, r, r.primary), n(i, r, r.secondary)) : n(i, r, r);
      Object.keys(t).length && this._proxy.$onDidChangeWebviewPanelViewStates(t);
    }
    tryGetWebviewInput(e) {
      return this._webviewInputs.getInputForHandle(e);
    }
  };
VQo = re([C(2, qt), C(3, ys), C(4, hn), C(5, Ua), C(6, _n), C(7, nxt), C(8, m1)], VQo);
function Q6b(e) {
  if (e) return Ft.isThemeIcon(e) ? e : {
    light: Ae.revive(e.light),
    dark: Ae.revive(e.dark)
  };
}
function J6b(e) {
  return {
    enableFindWidget: e.enableFindWidget,
    retainContextWhenHidden: e.retainContextWhenHidden
  };
}
I(), ii(), we(), eo(), I(), gn(), Lr(), Ct(), we(), nt();
var qQo = vn("webviewViewService"),
  e4b = class extends Ee {
    constructor() {
      super(...arguments), this._resolvers = new Map(), this._awaitingRevival = new Map(), this._onNewResolverRegistered = this._register(new be()), this.onNewResolverRegistered = this._onNewResolverRegistered.event;
    }
    register(e, t) {
      if (this._resolvers.has(e)) throw new Error(`View resolver already registered for ${e}`);
      this._resolvers.set(e, t), this._onNewResolverRegistered.fire({
        viewType: e
      });
      const n = this._awaitingRevival.get(e);
      return n && t.resolve(n.webview, ur.None).then(() => {
        this._awaitingRevival.delete(e), n.resolve();
      }), en(() => {
        this._resolvers.delete(e);
      });
    }
    resolve(e, t, n) {
      const i = this._resolvers.get(e);
      if (!i) {
        if (this._awaitingRevival.has(e)) throw new Error("View already awaiting revival");
        const {
          promise: r,
          resolve: s
        } = Gfe();
        return this._awaitingRevival.set(e, {
          webview: t,
          resolve: s
        }), r;
      }
      return i.resolve(t, n);
    }
  },
  zQo = class extends Ee {
    constructor(e, t, n) {
      super(), this.mainThreadWebviews = t, this._webviewViewService = n, this._webviewViews = this._register(new fo()), this._webviewViewProviders = this._register(new fo()), this._proxy = e.getProxy(og.ExtHostWebviewViews);
    }
    $setWebviewViewTitle(e, t) {
      const n = this.getWebviewView(e);
      n.title = t;
    }
    $setWebviewViewDescription(e, t) {
      const n = this.getWebviewView(e);
      n.description = t;
    }
    $setWebviewViewBadge(e, t) {
      const n = this.getWebviewView(e);
      n.badge = t;
    }
    $show(e, t) {
      this.getWebviewView(e).show(t);
    }
    $registerWebviewViewProvider(e, t, n) {
      if (this._webviewViewProviders.has(t)) throw new Error(`View provider for ${t} already registered`);
      const i = kvr(e),
        r = this._webviewViewService.register(t, {
          resolve: async (s, o) => {
            const a = zn();
            this._webviewViews.set(a, s), this.mainThreadWebviews.addWebview(a, s.webview, {
              serializeBuffersForPostMessage: n.serializeBuffersForPostMessage
            });
            let c;
            if (s.webview.state) try {
              c = JSON.parse(s.webview.state);
            } catch (u) {
              console.error("Could not load webview state", u, s.webview.state);
            }
            s.webview.extension = i, n && (s.webview.options = n);
            const l = new We();
            l.add(s.onDidChangeVisibility(u => {
              this._proxy.$onDidChangeWebviewViewVisibility(a, u);
            })), l.add(s.onDispose(() => {
              this._proxy.$disposeWebviewView(a), this._webviewViews.deleteAndDispose(a), l.dispose();
            }));
            try {
              await this._proxy.$resolveWebviewView(a, t, s.title, c, o);
            } catch (u) {
              Vr(u), s.webview.setHtml(this.mainThreadWebviews.getWebviewResolvedFailedContent(t));
            }
          }
        });
      this._webviewViewProviders.set(t, r);
    }
    $unregisterWebviewViewProvider(e) {
      if (!this._webviewViewProviders.has(e)) throw new Error(`No view provider for ${e} registered`);
      this._webviewViewProviders.deleteAndDispose(e);
    }
    getWebviewView(e) {
      const t = this._webviewViews.get(e);
      if (!t) throw new Error("unknown webview view");
      return t;
    }
  };
zQo = re([C(2, qQo)], zQo);
var Y5p = class extends Ee {
  constructor(e, t) {
    super();
    const n = this._register(t.createInstance(dWn, e));
    e.set(zp.MainThreadWebviews, n);
    const i = this._register(t.createInstance(VQo, e, n));
    e.set(zp.MainThreadWebviewPanels, i);
    const r = this._register(t.createInstance(jQo, e, n, i));
    e.set(zp.MainThreadCustomEditors, r);
    const s = this._register(t.createInstance(zQo, e, n));
    e.set(zp.MainThreadWebviewViews, s);
  }
};
Y5p = re([ZQt, C(1, wt)], Y5p), I(), ii(), we(), qn(), Qt(), ut(), tf(), Wi(), nt(), xu(), tr(), eh(), sz(), I(), Fo(), ii(), we(), ut(), _h(), nt(), pr();
var Gae = vn("requestService"),
  t4b = class {
    constructor(e) {
      this.original = e;
    }
    toJSON() {
      if (!this.headers) {
        const e = Object.create(null);
        for (const t in this.original) t.toLowerCase() === "authorization" || t.toLowerCase() === "proxy-authorization" ? e[t] = "*****" : e[t] = this.original[t];
        this.headers = e;
      }
      return this.headers;
    }
  },
  n4b = class extends Ee {
    constructor(e) {
      super(), this.logService = e, this.counter = 0;
    }
    async logAndRequest(e, t) {
      const n = `#${++this.counter}: ${e.url}`;
      this.logService.trace(`${n} - begin`, e.type, new t4b(e.headers ?? {}));
      try {
        const i = await t();
        return this.logService.trace(`${n} - end`, e.type, i.res.statusCode, i.res.headers), i;
      } catch (i) {
        throw this.logService.error(`${n} - error`, e.type, Wm(i)), i;
      }
    }
  };
function X5p(e) {
  return e.res.statusCode && e.res.statusCode >= 200 && e.res.statusCode < 300 || e.res.statusCode === 1223;
}
function Z5p(e) {
  return e.res.statusCode === 204;
}
async function T_r(e, t) {
  if (Z5p(e)) return null;
  const n = await b6(e.stream);
  return KKe(t ?? {
    source: "http"
  }, () => n.toString());
}
async function uxt(e, t) {
  if (!X5p(e)) throw new Error("Server returned " + e.res.statusCode);
  return T_r(e, t);
}
async function bot(e, t) {
  if (!X5p(e)) throw new Error("Server returned " + e.res.statusCode);
  if (Z5p(e)) return null;
  const n = await b6(e.stream),
    i = KKe(t ?? {
      source: "http"
    }, () => n.toString());
  try {
    return JSON.parse(i);
  } catch (r) {
    throw r.message += `:
` + i, r;
  }
}
function Q5p(e, t) {
  n9p(e, t);
}
var J5p = ["http.proxy", "http.proxyStrictSSL", "http.proxyKerberosServicePrincipal", "http.noProxy", "http.proxyAuthorization", "http.proxySupport", "http.systemCertificates", "http.experimental.systemCertificatesV2", "http.fetchAdditionalSupport"],
  KQo = [],
  e9p = void 0,
  t9p = void 0;
function n9p(e = !0, t = !0) {
  if (e9p === e && t9p === t) return;
  e9p = e, t9p = t;
  const n = yn.as(gu.Configuration),
    i = KQo;
  KQo = [{
    id: "http",
    order: 15,
    title: k(2221, null),
    type: "object",
    scope: 2,
    properties: {
      "http.useLocalProxyConfiguration": {
        type: "boolean",
        default: t,
        markdownDescription: k(2222, null),
        restricted: !0
      }
    }
  }, {
    id: "http",
    order: 15,
    title: k(2223, null),
    type: "object",
    scope: 1,
    properties: {
      "http.electronFetch": {
        type: "boolean",
        default: !1,
        description: k(2224, null),
        restricted: !0
      }
    }
  }, {
    id: "http",
    order: 15,
    title: k(2225, null),
    type: "object",
    scope: e ? 1 : 2,
    properties: {
      "http.proxy": {
        type: "string",
        pattern: "^(https?|socks|socks4a?|socks5h?)://([^:]*(:[^@]*)?@)?([^:]+|\\[[:0-9a-fA-F]+\\])(:\\d+)?/?$|^$",
        markdownDescription: k(2226, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.proxyStrictSSL": {
        type: "boolean",
        default: !0,
        markdownDescription: k(2227, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.proxyKerberosServicePrincipal": {
        type: "string",
        markdownDescription: k(2228, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.noProxy": {
        type: "array",
        items: {
          type: "string"
        },
        markdownDescription: k(2229, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.proxyAuthorization": {
        type: ["null", "string"],
        default: null,
        markdownDescription: k(2230, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.proxySupport": {
        type: "string",
        enum: ["off", "on", "fallback", "override"],
        enumDescriptions: [k(2231, null), k(2232, null), k(2233, null), k(2234, null)],
        default: "override",
        markdownDescription: k(2235, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.systemCertificates": {
        type: "boolean",
        default: !0,
        markdownDescription: k(2236, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.experimental.systemCertificatesV2": {
        type: "boolean",
        tags: ["experimental"],
        default: !1,
        markdownDescription: k(2237, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.fetchAdditionalSupport": {
        type: "boolean",
        default: !0,
        markdownDescription: k(2238, null, "`#http.useLocalProxyConfiguration#`", "`#http.proxySupport#`", "`#http.systemCertificates#`"),
        restricted: !0
      }
    }
  }], n.updateConfigurations({
    add: KQo,
    remove: i
  });
}
n9p(), OC(), di(), I(), Ui(), Qt(), Lr(), ii(), nt(), Xte(), pT(), di(), gn();
var i4b = 7e3;
function r4b(e, t) {
  const n = t.activationEvents;
  if (!n) return Promise.resolve(void 0);
  const i = [],
    r = [];
  for (const u of n) if (/^workspaceContains:/.test(u)) {
    const h = u.substr(18);
    h.indexOf("*") >= 0 || h.indexOf("?") >= 0 || e.forceUsingSearch ? r.push(h) : i.push(h);
  }
  if (i.length === 0 && r.length === 0) return Promise.resolve(void 0);
  const {
      promise: s,
      resolve: o
    } = Gfe(),
    a = u => o({
      activationEvent: u
    }),
    c = Promise.all(i.map(u => s4b(e, u, a))).then(() => {}),
    l = o4b(e, t.identifier, r, a);
  return Promise.all([c, l]).then(() => {
    o(void 0);
  }), s;
}
async function s4b(e, t, n) {
  for (const i of e.folders) if (await e.exists(Zr(Ae.revive(i), t))) {
    n(`workspaceContains:${t}`);
    return;
  }
}
async function o4b(e, t, n, i) {
  if (n.length === 0) return Promise.resolve(void 0);
  const r = new So(),
    s = e.checkExists(e.folders, n, r.token),
    o = setTimeout(async () => {
      r.cancel(), e.logService.info(`Not activating extension '${t.value}': Timed out while searching for 'workspaceContains' pattern ${n.join(",")}`);
    }, i4b);
  let a = !1;
  try {
    a = await s;
  } catch (c) {
    Ia(c) || Vr(c);
  }
  r.dispose(), clearTimeout(o), a && i(`workspaceContains:${n.join(",")}`);
}
function YQo(e, t, n, i) {
  const r = e.get(wt),
    s = e.get(AZ),
    a = r.createInstance(rz).file(t.map(c => awi(Ae.revive(c))), {
      _reason: "checkExists",
      includePattern: n,
      exists: !0
    });
  return s.fileSearch(a, i).then(c => !!c.limitHit, c => Ia(c) ? !1 : Promise.reject(c));
}
Xte(), $i(), pT(), l2e(), Nc(), br(), I(), nt();
var i9p = vn("canonicalUriIdentityService");
ea(), I(), we(), Mn(), nt();
var XQo = Zu("cppDiffingProviderBridgeService"),
  a4b = class extends Ee {
    constructor() {
      super(...arguments), this._providers = new Map(), this._nextToken = 0;
    }
    registerDiffingProvider(e) {
      const t = this._nextToken++;
      return this._providers.set(t, e), en(() => {
        this._providers.delete(t);
      });
    }
    getDiffingProvider() {
      return this._providers.values().next().value;
    }
  };
un(XQo, a4b, 1, 1), wo(), f2(), Dg();