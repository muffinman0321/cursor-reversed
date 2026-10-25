var BPm = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
  UPm = e => {
    throw TypeError(e);
  },
  EFe = (e, t) => (n, i) => t(n, i, e),
  Hvk = (e, t, n) => {
    if (t != null) {
      typeof t != "object" && typeof t != "function" && UPm("Object expected");
      var i, r;
      n && (i = t[BPm("asyncDispose")]), i === void 0 && (i = t[BPm("dispose")], n && (r = i)), typeof i != "function" && UPm("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), e.push([n, i, t]);
    } else n && e.push([n]);
    return t;
  },
  Wvk = (e, t, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
        return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
      },
      r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = e.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
        } catch (c) {
          r(c);
        }
        if (n) throw t;
      };
    return s();
  },
  Sxe = class extends Nye {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b) {
      super(e, t, g, c, u, h, p, v, b), this.instantiationService = a, this.textModelService = l, this.pathService = f, this.forceOpenAs = 0, this.model = void 0, this.cachedTextFileModelReference = void 0, this.modelListeners = this._register(new We()), this.model = this.textFileService.files.get(e), n && this.setPreferredName(n), i && this.setPreferredDescription(i), r && this.setPreferredEncoding(r), s && this.setPreferredLanguageId(s), typeof o == "string" && this.setPreferredContents(o), this._register(this.textFileService.files.onDidCreate(y => this.onDidCreateTextFileModel(y))), this.model && this.registerModelListeners(this.model);
    }
    get typeId() {
      return DEt;
    }
    get editorId() {
      return yS.id;
    }
    get capabilities() {
      let e = 32;
      return this.model ? this.model.isReadonly() && (e |= 2) : this.fileService.hasProvider(this.resource) ? this.filesConfigurationService.isReadonly(this.resource) && (e |= 2) : e |= 4, e & 2 || (e |= 128), e;
    }
    onDidCreateTextFileModel(e) {
      xc(e.resource, this.resource) && (this.model = e, this.registerModelListeners(e));
    }
    registerModelListeners(e) {
      this.modelListeners.clear(), this.modelListeners.add(e.onDidChangeDirty(() => this._onDidChangeDirty.fire())), this.modelListeners.add(e.onDidChangeReadonly(() => this._onDidChangeCapabilities.fire())), this.modelListeners.add(e.onDidSaveError(() => this._onDidChangeDirty.fire())), this.modelListeners.add(It.once(e.onWillDispose)(() => {
        this.modelListeners.clear(), this.model = void 0;
      }));
    }
    getName() {
      return this.preferredName || super.getName();
    }
    setPreferredName(e) {
      this.allowLabelOverride() && this.preferredName !== e && (this.preferredName = e, this._onDidChangeLabel.fire());
    }
    allowLabelOverride() {
      return this.resource.scheme !== this.pathService.defaultUriScheme && this.resource.scheme !== ft.vscodeUserData && this.resource.scheme !== ft.file && this.resource.scheme !== ft.vscodeRemote;
    }
    getPreferredName() {
      return this.preferredName;
    }
    isReadonly() {
      return this.model ? this.model.isReadonly() : this.filesConfigurationService.isReadonly(this.resource);
    }
    getDescription(e) {
      return this.preferredDescription || super.getDescription(e);
    }
    setPreferredDescription(e) {
      this.allowLabelOverride() && this.preferredDescription !== e && (this.preferredDescription = e, this._onDidChangeLabel.fire());
    }
    getPreferredDescription() {
      return this.preferredDescription;
    }
    getTitle(e) {
      let t = super.getTitle(e);
      const n = this.getPreferredTitle();
      return n && (t = `${n} (${t})`), t;
    }
    getPreferredTitle() {
      if (this.preferredName && this.preferredDescription) return `${this.preferredName} ${this.preferredDescription}`;
      if (this.preferredName || this.preferredDescription) return this.preferredName ?? this.preferredDescription;
    }
    getEncoding() {
      return this.model ? this.model.getEncoding() : this.preferredEncoding;
    }
    getPreferredEncoding() {
      return this.preferredEncoding;
    }
    async setEncoding(e, t) {
      return this.setPreferredEncoding(e), this.model?.setEncoding(e, t);
    }
    setPreferredEncoding(e) {
      this.preferredEncoding = e, this.setForceOpenAsText();
    }
    getLanguageId() {
      return this.model ? this.model.getLanguageId() : this.preferredLanguageId;
    }
    getPreferredLanguageId() {
      return this.preferredLanguageId;
    }
    setLanguageId(e, t) {
      this.setPreferredLanguageId(e), this.model?.setLanguageId(e, t);
    }
    setPreferredLanguageId(e) {
      this.preferredLanguageId = e, this.setForceOpenAsText();
    }
    setPreferredContents(e) {
      this.preferredContents = e, this.setForceOpenAsText();
    }
    setForceOpenAsText() {
      this.forceOpenAs = 1;
    }
    setForceOpenAsBinary() {
      this.forceOpenAs = 2;
    }
    isDirty() {
      return !!this.model?.isDirty();
    }
    isSaving() {
      return this.model?.hasState(0) || this.model?.hasState(3) || this.model?.hasState(5) ? !1 : this.filesConfigurationService.hasShortAutoSaveDelay(this) ? !0 : super.isSaving();
    }
    prefersEditorPane(e) {
      return this.forceOpenAs === 2 ? e.find(t => t.typeId === h4o) : e.find(t => t.typeId === MEt);
    }
    resolve(e) {
      return this.forceOpenAs === 2 ? this.doResolveAsBinary() : this.doResolveAsText(e);
    }
    async doResolveAsText(e) {
      try {
        const t = this.preferredContents;
        this.preferredContents = void 0, await this.textFileService.files.resolve(this.resource, {
          languageId: this.preferredLanguageId,
          encoding: this.preferredEncoding,
          contents: typeof t == "string" ? Wyn(t) : void 0,
          reload: {
            async: !0
          },
          allowBinary: this.forceOpenAs === 1,
          reason: 1,
          limits: this.ensureLimits(e)
        }), this.cachedTextFileModelReference || (this.cachedTextFileModelReference = await this.textModelService.createModelReference(this.resource));
        const n = this.cachedTextFileModelReference.object;
        return this.isDisposed() && this.disposeModelReference(), n;
      } catch (t) {
        if (t.textFileOperationResult === 0) return this.doResolveAsBinary();
        throw t;
      }
    }
    async doResolveAsBinary() {
      var e = [];
      try {
        const i = Hvk(e, new kFt(this.instantiationService.createInstance(ujn, this.preferredResource, this.getName())));
        return await i.value.resolve(), i.transferOut();
      } catch (i) {
        var t = i,
          n = !0;
      } finally {
        Wvk(e, t, n);
      }
    }
    isResolved() {
      return !!this.model;
    }
    async rename(e, t) {
      return {
        editor: {
          resource: t,
          encoding: this.getEncoding(),
          options: {
            viewState: Y9t(this, e, this.editorService)
          }
        }
      };
    }
    toUntyped(e) {
      const t = {
        resource: this.preferredResource,
        forceFile: !0,
        options: {
          override: this.editorId
        }
      };
      return typeof e?.preserveViewState == "number" && (t.encoding = this.getEncoding(), t.languageId = this.getLanguageId(), t.contents = (() => {
        const n = this.textFileService.files.get(this.resource);
        if (n?.isDirty() && !n.textEditorModel.isTooLargeForHeapOperation()) return n.textEditorModel.getValue();
      })(), t.options = {
        ...t.options,
        viewState: Y9t(this, e.preserveViewState, this.editorService)
      }), t;
    }
    matches(e) {
      return this === e ? !0 : e instanceof Sxe ? xc(e.resource, this.resource) : A$(e) ? super.matches(e) : !1;
    }
    dispose() {
      this.model = void 0, this.disposeModelReference(), super.dispose();
    }
    disposeModelReference() {
      Oo(this.cachedTextFileModelReference), this.cachedTextFileModelReference = void 0;
    }
  };
Sxe = re([EFe(7, wt), EFe(8, tm), EFe(9, wc), EFe(10, pc), EFe(11, Mi), EFe(12, Zw), EFe(13, hn), EFe(14, ql), EFe(15, Fv), EFe(16, iae)], Sxe), tr(), lo(), Vn(), Xa(), Ct(), $i(), qn(), hi(), QS(), Nc(), t_(), WR();
var $Pm = "saveConflictResolutionContext",
  ITa = "conflictResolution",
  xTa = "learnMoreDirtyWriteError",
  HPm = k(6950, null),
  pZn = class extends Ee {
    constructor(e, t, n, i, r, s, o, a) {
      super(), this.notificationService = e, this.textFileService = t, this.editorService = i, this.instantiationService = s, this.storageService = o, this.prettyDialogService = a, this.messages = new $c(), this.activeConflictResolutionResource = void 0, this.conflictResolutionContext = new Mt($Pm, !1, !0).bindTo(n);
      const c = this._register(s.createInstance(I2e));
      this._register(r.registerTextModelContentProvider(ITa, c)), this.textFileService.files.saveErrorHandler = this, this.registerListeners();
    }
    registerListeners() {
      this._register(this.textFileService.files.onDidSave(e => this.onFileSavedOrReverted(e.model.resource))), this._register(this.textFileService.files.onDidRevert(e => this.onFileSavedOrReverted(e.resource))), this._register(this.editorService.onDidActiveEditorChange(() => this.onActiveEditorChanged()));
    }
    onActiveEditorChanged() {
      let e = !1,
        t;
      const n = this.editorService.activeEditor;
      n instanceof rI && n.original.resource?.scheme === ITa && (e = !0, t = n.modified.resource), this.conflictResolutionContext.set(e), this.activeConflictResolutionResource = t;
    }
    onFileSavedOrReverted(e) {
      const t = this.messages.get(e);
      t && (t.close(), this.messages.delete(e));
    }
    onSaveError(e, t, n) {
      const i = e,
        r = t.resource;
      let s;
      const o = [],
        a = [];
      if (i.fileOperationResult === 3) {
        if (this.activeConflictResolutionResource && xc(this.activeConflictResolutionResource, t.resource)) {
          if (this.storageService.getBoolean(xTa, -1)) return;
          s = HPm, o.push(this.instantiationService.createInstance(zIr)), a.push(this.instantiationService.createInstance(RTa));
        } else s = k(6951, null, _o(r)), o.push(this.instantiationService.createInstance(MTa, t)), o.push(this.instantiationService.createInstance(Kvk, t, n)), a.push(this.instantiationService.createInstance(PTa));
      } else {
        const c = i.fileOperationResult === 5,
          l = c && i.options?.unlock,
          u = i.fileOperationResult === 6,
          h = r.scheme === ft.file;
        h && (u || l) ? o.push(this.instantiationService.createInstance(jvk, t, n, !!l)) : c ? o.push(this.instantiationService.createInstance(zvk, t, n)) : o.push(this.instantiationService.createInstance(Vvk, t, n)), o.push(this.instantiationService.createInstance(DTa, t)), o.push(this.instantiationService.createInstance(qvk, t)), c ? l && h ? s = k(Ho ? 6952 : 6953, null, _o(r)) : s = k(6954, null, _o(r)) : h && u ? s = k(Ho ? 6955 : 6956, null, _o(r)) : s = k(6957, null, _o(r), Rg(e, !1));
      }
      if (n.showPrettyDialogOnError) {
        const c = o.length > 0 ? {
            id: o[0].id,
            label: o[0].label
          } : void 0,
          l = o.slice(1).map(h => ({
            id: h.id,
            label: h.label,
            type: "secondary"
          })),
          u = {
            id: "cancel",
            label: "Cancel"
          };
        this.prettyDialogService.openDialog({
          title: "Save Error",
          message: s,
          primaryButton: c,
          extraButtons: l,
          cancelButton: u
        }).then(async h => {
          const p = o.find(g => g.id === h);
          p && (await p.run()), Oo(o), Oo(a);
        });
      } else {
        const c = {
            primary: o,
            secondary: a
          },
          l = this.notificationService.notify({
            id: `${vC(t.resource.toString())}`,
            severity: _i.Error,
            message: s,
            actions: c
          });
        It.once(l.onDidClose)(() => {
          Oo(o), Oo(a);
        }), this.messages.set(t.resource, l);
      }
    }
    dispose() {
      super.dispose(), this.messages.clear();
    }
  };
pZn.ID = "workbench.contrib.textFileSaveErrorHandler", pZn = re([C(0, pi), C(1, tm), C(2, Tn), C(3, hn), C(4, wc), C(5, wt), C(6, _n), C(7, m0)], pZn);
var ATa = [];
function Gvk() {
  for (; ATa.length > 0;) ATa.pop()?.close();
}
var zIr = class extends dr {
  constructor(e) {
    super("workbench.files.action.resolveConflictLearnMore", k(6958, null)), this.openerService = e;
  }
  async run() {
    await this.openerService.open(Ae.parse("https://go.microsoft.com/fwlink/?linkid=868264"));
  }
};
zIr = re([C(0, zs)], zIr);
var RTa = class extends dr {
  constructor(e) {
    super("workbench.files.action.resolveConflictLearnMoreDoNotShowAgain", k(6959, null)), this.storageService = e;
  }
  async run(e) {
    this.storageService.store(xTa, !0, -1, 0), e.dispose();
  }
};
RTa = re([C(0, _n)], RTa);
var MTa = class extends dr {
  constructor(e, t, n, i, r) {
    super("workbench.files.action.resolveConflict", k(6960, null)), this.model = e, this.editorService = t, this.notificationService = n, this.instantiationService = i, this.productService = r;
  }
  async run() {
    if (!this.model.isDisposed()) {
      const e = this.model.resource,
        t = _o(e),
        n = k(6961, null, t, t, this.productService.nameLong);
      await I2e.open(e, ITa, n, this.editorService, {
        pinned: !0
      });
      const i = {
          primary: [this.instantiationService.createInstance(zIr)]
        },
        r = this.notificationService.notify({
          id: `${vC(e.toString())}`,
          severity: _i.Info,
          message: HPm,
          actions: i,
          neverShowAgain: {
            id: xTa,
            isSecondary: !0
          }
        });
      It.once(r.onDidClose)(() => Oo(i.primary)), ATa.push(r);
    }
  }
};
MTa = re([C(1, hn), C(2, pi), C(3, wt), C(4, Ko)], MTa);
var jvk = class extends dr {
    constructor(e, t, n) {
      super("workbench.files.action.saveModelElevated", k(n ? Ho ? 6962 : 6963 : Ho ? 6964 : 6965, null)), this.model = e, this.options = t, this.triedToUnlock = n;
    }
    async run() {
      this.model.isDisposed() || (await this.model.save({
        ...this.options,
        writeElevated: !0,
        writeUnlock: this.triedToUnlock,
        reason: 1
      }));
    }
  },
  Vvk = class extends dr {
    constructor(e, t) {
      super("workbench.files.action.saveModel", k(6966, null)), this.model = e, this.options = t;
    }
    async run() {
      this.model.isDisposed() || (await this.model.save({
        ...this.options,
        reason: 1
      }));
    }
  },
  qvk = class extends dr {
    constructor(e) {
      super("workbench.files.action.revertModel", k(6967, null)), this.model = e;
    }
    async run() {
      this.model.isDisposed() || (await this.model.revert());
    }
  },
  DTa = class extends dr {
    constructor(e, t) {
      super("workbench.files.action.saveModelAs", rnm.value), this.model = e, this.editorService = t;
    }
    async run() {
      if (!this.model.isDisposed()) {
        const e = this.findEditor();
        e && (await this.editorService.save(e, {
          saveAs: !0,
          reason: 1
        }));
      }
    }
    findEditor() {
      let e;
      const t = this.editorService.findEditors(this.model.resource, {
        supportSideBySide: Qd.PRIMARY
      });
      for (const n of t) if (n.editor instanceof Sxe) {
        e = n;
        break;
      } else e || (e = n);
      return e;
    }
  };
DTa = re([C(1, hn)], DTa);
var zvk = class extends dr {
    constructor(e, t) {
      super("workbench.files.action.unlock", k(6968, null)), this.model = e, this.options = t;
    }
    async run() {
      this.model.isDisposed() || (await this.model.save({
        ...this.options,
        writeUnlock: !0,
        reason: 1
      }));
    }
  },
  Kvk = class extends dr {
    constructor(e, t) {
      super("workbench.files.action.saveIgnoreModifiedSince", k(6969, null)), this.model = e, this.options = t;
    }
    async run() {
      this.model.isDisposed() || (await this.model.save({
        ...this.options,
        ignoreModifiedSince: !0,
        reason: 1
      }));
    }
  },
  PTa = class extends dr {
    constructor(e) {
      super("workbench.files.action.configureSaveConflict", k(6970, null)), this.preferencesService = e;
    }
    async run() {
      this.preferencesService.openSettings({
        query: "files.saveConflictResolution"
      });
    }
  };
PTa = re([C(0, sg)], PTa);
var Yvk = (e, t) => WPm(e, t, !0),
  Xvk = (e, t) => WPm(e, t, !1);
async function WPm(e, t, n) {
  const i = e.get(hn),
    r = i.activeEditorPane;
  if (!r) return;
  const s = r.input,
    o = r.group;
  if (Gvk(), n) {
    const a = {
      ignoreModifiedSince: !0,
      reason: 1
    };
    await i.save({
      editor: s,
      groupId: o.id
    }, a);
  } else await i.revert({
    editor: s,
    groupId: o.id
  });
  return await i.openEditor({
    resource: t
  }, o), o.closeEditor(s);
}
I(), ut(), us(), UA(), Vn(), xD(), qx(), Nc(), Rz();
var frn = class extends AWe {
  constructor(e, t, n, i) {
    super(frn.ID, e, {
      openInternal: (r, s) => this.openInternal(r, s)
    }, t, i), this.editorResolverService = n;
  }
  async openInternal(e, t) {
    if (e instanceof Sxe && this.group.activeEditor) {
      const n = this.group.activeEditor,
        i = n?.toUntyped();
      if (!i) return;
      let r = await this.editorResolverService.resolveEditor({
        ...i,
        options: {
          ...t,
          override: x6e.PICK
        }
      }, this.group);
      if (r === 2) r = void 0;else if (r === 1) return;
      if (Pvt(r)) for (const s of r.editor instanceof rI ? [r.editor.original, r.editor.modified] : [r.editor]) s instanceof Sxe && (s.setForceOpenAsText(), s.setPreferredLanguageId(Nur));
      await this.group.replaceEditors([{
        editor: n,
        replacement: r?.editor ?? e,
        options: {
          ...(r?.options ?? t)
        }
      }]);
    }
  }
  getTitle() {
    return this.input ? this.input.getName() : k(6941, null);
  }
};
frn.ID = h4o, frn = re([C(1, Gr), C(2, Vx), C(3, _n)], frn), wm(), qn(), W0(), xu(), Mn(), I(), Ct(), di(), we(), Wi(), Ui(), Sn(), Lp(), $i(), ul(), zP(), bp(), Lr(), gn(), Ul(), enr(), aE(), gee();
var mZn = new Sft(),
  gZn = class {
    constructor(e, t, n, i, r, s, o, a, c, l) {
      this.fileService = e, this.configurationService = t, this.contextService = n, this.clipboardService = i, this.editorService = r, this.uriIdentityService = s, this.bulkEditService = o, this.progressService = a, this.filesConfigurationService = l, this.disposables = new We(), this.fileChangeEvents = [], this.config = this.configurationService.getValue("explorer"), this.model = new G2y(this.contextService, this.uriIdentityService, this.fileService, this.configurationService, this.filesConfigurationService), this.disposables.add(this.model), this.disposables.add(this.fileService.onDidRunOperation(u => this.onDidRunOperation(u))), this.onFileChangesScheduler = new sc(async () => {
        const u = this.fileChangeEvents;
        this.fileChangeEvents = [];
        const h = [2];
        this.config.sortOrder === "modified" && h.push(0);
        const p = new Zvk(u, h, f => this.uriIdentityService.extUri.ignorePathCasing(f));
        let g = !1;
        p.isEmpty || this.roots.forEach(f => {
          this.view && !g && (g = GPm(f, this.view, p));
        }), u.forEach(f => {
          if (!g) for (const v of f.rawAdded) {
            const b = this.model.findClosest(fl(v));
            if (b && !b.getChild(_o(v))) {
              g = !0;
              break;
            }
          }
        }), g && (await this.refresh(!1));
      }, gZn.EXPLORER_FILE_CHANGES_REACT_DELAY), this.disposables.add(this.fileService.onDidFilesChange(u => {
        this.fileChangeEvents.push(u), !this.editable && (this.onFileChangesScheduler.isScheduled() || this.onFileChangesScheduler.schedule());
      })), this.disposables.add(this.configurationService.onDidChangeConfiguration(u => this.onConfigurationUpdated(u))), this.disposables.add(It.any(this.fileService.onDidChangeFileSystemProviderRegistrations, this.fileService.onDidChangeFileSystemProviderCapabilities)(async u => {
        let h = !1;
        this.model.roots.forEach(p => {
          p.resource.scheme === u.scheme && (h = !0, p.forgetChildren());
        }), h && this.view && (await this.view.setTreeInput());
      })), this.disposables.add(this.model.onDidChangeRoots(() => {
        this.view?.setTreeInput();
      })), this.disposables.add(c.onDidChangeFocus(u => {
        u && this.refresh(!1);
      })), this.revealExcludeMatcher = new PZ(u => Qvk(t.getValue({
        resource: u
      })), u => u.affectsConfiguration("explorer.autoRevealExclude"), n, t), this.disposables.add(this.revealExcludeMatcher);
    }
    get roots() {
      return this.model.roots;
    }
    get sortOrderConfiguration() {
      return {
        sortOrder: this.config.sortOrder,
        lexicographicOptions: this.config.sortOrderLexicographicOptions,
        reverse: this.config.sortOrderReverse
      };
    }
    registerView(e) {
      this.view = e;
    }
    getContext(e, t = !1) {
      if (!this.view) return [];
      const n = new Set(this.view.getContext(e));
      return n.forEach(i => {
        try {
          if (e && !t && this.view?.isItemCollapsed(i) && i.nestedChildren) for (const r of i.nestedChildren) n.add(r);
        } catch {
          return;
        }
      }), [...n];
    }
    async applyBulkEdit(e, t) {
      const n = new So(),
        i = t.progressLocation ?? 10;
      let r;
      i === 10 ? r = {
        location: i,
        title: t.progressLabel,
        cancellable: e.length > 1
      } : r = {
        location: i,
        title: t.progressLabel,
        cancellable: e.length > 1,
        delay: 500
      };
      const s = this.progressService.withProgress(r, async o => {
        await this.bulkEditService.apply(e, {
          undoRedoSource: mZn,
          label: t.undoLabel,
          code: "undoredo.explorerOperation",
          progress: o,
          token: n.token,
          confirmBeforeUndo: t.confirmBeforeUndo
        });
      }, () => n.cancel());
      await this.progressService.withProgress({
        location: 1,
        delay: 500
      }, () => s), n.dispose();
    }
    hasViewFocus() {
      return !!this.view && this.view.hasFocus();
    }
    findClosest(e) {
      return this.model.findClosest(e);
    }
    findClosestRoot(e) {
      const t = this.model.roots.filter(n => this.uriIdentityService.extUri.isEqualOrParent(e, n.resource)).sort((n, i) => i.resource.path.length - n.resource.path.length);
      return t.length ? t[0] : null;
    }
    async setEditable(e, t) {
      if (!this.view) return;
      t ? this.editable = {
        stat: e,
        data: t
      } : this.editable = void 0;
      const n = this.isEditable(e);
      try {
        await this.view.setEditable(e, n);
      } catch {
        return;
      }
      !this.editable && this.fileChangeEvents.length && !this.onFileChangesScheduler.isScheduled() && this.onFileChangesScheduler.schedule();
    }
    async setToCopy(e, t) {
      const n = this.cutItems;
      this.cutItems = t ? e : void 0, await this.clipboardService.writeResources(e.map(i => i.resource)), this.view?.itemsCopied(e, t, n);
    }
    isCut(e) {
      return !!this.cutItems && this.cutItems.some(t => this.uriIdentityService.extUri.isEqual(t.resource, e.resource));
    }
    getEditable() {
      return this.editable;
    }
    getEditableData(e) {
      return this.editable && this.editable.stat === e ? this.editable.data : void 0;
    }
    isEditable(e) {
      return !!this.editable && (this.editable.stat === e || !e);
    }
    async select(e, t) {
      if (!this.view) return;
      const n = t === "force",
        i = this.findClosest(e);
      if (i) return this.shouldAutoRevealItem(i, n) ? (await this.view.selectResource(i.resource, t), Promise.resolve(void 0)) : void 0;
      const r = {
          resolveTo: [e],
          resolveMetadata: this.config.sortOrder === "modified"
        },
        s = this.findClosestRoot(e);
      if (s) try {
        const o = await this.fileService.resolve(s.resource, r),
          a = a7.create(this.fileService, this.configurationService, this.filesConfigurationService, o, void 0, r.resolveTo);
        a7.mergeLocalWithDisk(a, s);
        const c = s.find(e);
        if (await this.view.refresh(!0, s), c && !this.shouldAutoRevealItem(c, n)) return;
        await this.view.selectResource(c ? c.resource : void 0, t);
      } catch (o) {
        s.error = o, await this.view.refresh(!1, s);
      }
    }
    async refresh(e = !0) {
      if (!this.view?.hasPhantomElements() && (this.model.roots.forEach(t => t.forgetChildren()), this.view)) {
        await this.view.refresh(!0);
        const t = this.editorService.activeEditor?.resource,
          n = this.configurationService.getValue().explorer.autoReveal;
        e && t && n && this.select(t, n);
      }
    }
    async onDidRunOperation(e) {
      const t = this.config.fileNesting.enabled;
      if (e.isOperation(0) || e.isOperation(3)) {
        const n = e.target,
          i = fl(n.resource),
          r = this.model.findAll(i);
        r.length && (await Promise.all(r.map(async s => {
          const o = this.config.sortOrder === "modified";
          if (!s.isDirectoryResolved) {
            const c = await this.fileService.resolve(s.resource, {
              resolveMetadata: o
            });
            if (c) {
              const l = a7.create(this.fileService, this.configurationService, this.filesConfigurationService, c, s.parent);
              a7.mergeLocalWithDisk(l, s);
            }
          }
          const a = a7.create(this.fileService, this.configurationService, this.filesConfigurationService, n, s.parent);
          s.removeChild(a), s.addChild(a), await this.view?.refresh(t, s);
        })));
      } else if (e.isOperation(2)) {
        const n = e.resource,
          i = e.target,
          r = fl(n),
          s = fl(i.resource),
          o = this.model.findAll(n);
        if (o.every(c => !c.nestedParent) && this.uriIdentityService.extUri.isEqual(r, s)) await Promise.all(o.map(async c => {
          c.rename(i), await this.view?.refresh(t, c.parent);
        }));else {
          const c = this.model.findAll(s);
          c.length && o.length && (await Promise.all(o.map(async (l, u) => {
            const h = l.parent,
              p = l.nestedParent;
            l.move(c[u]), p && (await this.view?.refresh(!1, p)), await this.view?.refresh(!1, h), await this.view?.refresh(t, c[u]);
          })));
        }
      } else if (e.isOperation(1)) {
        const n = this.model.findAll(e.resource);
        await Promise.all(n.map(async i => {
          if (i.parent) {
            const r = i.parent;
            r.removeChild(i), this.view?.focusNext();
            const s = i.nestedParent;
            s && (s.removeChild(i), await this.view?.refresh(!1, s)), await this.view?.refresh(t, r), this.view?.getFocus().length === 0 && this.view?.focusLast();
          }
        }));
      }
    }
    shouldAutoRevealItem(e, t) {
      if (e === void 0 || t) return !0;
      if (this.revealExcludeMatcher.matches(e.resource, r => !!(e.parent && e.parent.getChild(r)))) return !1;
      const n = e.root;
      let i = e.parent;
      for (; i !== n;) {
        if (i === void 0) return !0;
        if (this.revealExcludeMatcher.matches(i.resource)) return !1;
        i = i.parent;
      }
      return !0;
    }
    async onConfigurationUpdated(e) {
      if (!e.affectsConfiguration("explorer")) return;
      let t = !1;
      e.affectsConfiguration("explorer.fileNesting") && (t = !0);
      const n = this.configurationService.getValue(),
        i = n?.explorer?.sortOrder || "default";
      this.config.sortOrder !== i && (t = this.config.sortOrder !== void 0);
      const r = n?.explorer?.sortOrderLexicographicOptions || "default";
      this.config.sortOrderLexicographicOptions !== r && (t = t || this.config.sortOrderLexicographicOptions !== void 0);
      const s = n?.explorer?.sortOrderReverse || !1;
      this.config.sortOrderReverse !== s && (t = t || this.config.sortOrderReverse !== void 0), this.config = n.explorer, t && (await this.refresh());
    }
    dispose() {
      this.disposables.dispose();
    }
  };
gZn.EXPLORER_FILE_CHANGES_REACT_DELAY = 500, gZn = re([C(0, Mi), C(1, qt), C(2, ei), C(3, Fu), C(4, hn), C(5, xa), C(6, wL), C(7, Om), C(8, ec), C(9, Zw)], gZn);
var Zvk = class BLr {
  constructor(t, n, i) {
    n.includes(1) && (this.added = BLr.merge(t.flatMap(r => r.rawAdded), i)), n.includes(0) && (this.updated = BLr.merge(t.flatMap(r => r.rawUpdated), i)), n.includes(2) && (this.deleted = BLr.merge(t.flatMap(r => r.rawDeleted), i));
  }
  static merge(t, n) {
    if (t.length === 0) return;
    const i = I6.forUris(n);
    return i.fill(t.map(r => [r, !0])), i;
  }
  get isEmpty() {
    return !this.added && !this.updated && !this.deleted;
  }
  affectsItem(t) {
    return !!(this.added?.get(t) || this.updated?.get(t) || this.deleted?.findSubstr(t));
  }
  affectsSubtree(t) {
    return !!(this.added?.findSuperstr(t) || this.updated?.findSuperstr(t) || this.deleted?.findSuperstr(t));
  }
};
function GPm(e, t, n) {
  for (const [i, r] of e.children) {
    if (n.affectsItem(r.resource)) {
      if (t.isItemVisible(r)) return !0;
      continue;
    }
    if (r.isDirectory && r.isDirectoryResolved && n.affectsSubtree(r.resource) && t.isItemVisible(r) && GPm(r, t, n)) return !0;
  }
  return !1;
}
function Qvk(e) {
  const t = e && e.explorer && e.explorer.autoRevealExclude;
  return t || {};
}
D8n(), hi(), I(), ut(), we(), Qt(), Sn(), Wi(), di(), lc(), tr(), lo(), ga(), ul(), Ul(), ap(), Tu(), qp(), A_(), I(), di();
var Jvk = ".folder-picker";
function jPm(e) {
  return hp(e) && e.id.endsWith(Jvk);
}
var fZn = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(), this.fileService = e, this.configurationService = t, this.contextService = n, this.notificationService = i, this.openerService = r, this.uriIdentityService = s, this.hostService = o, this.telemetryService = a, this.watchedWorkspaces = new $c(u => this.uriIdentityService.extUri.getComparisonKey(u));
    const l = c.userHome({
      preferLocal: !0
    });
    this.cursorManagedWorktreesRoot = Ae.joinPath(l, ...tnt.split("/")), this.cursorManagedWorktreesExclusion = `${this.cursorManagedWorktreesRoot.fsPath}${hS}**`, this.registerListeners(), this.refresh();
  }
  registerListeners() {
    this._register(this.contextService.onDidChangeWorkspaceFolders(e => this.onDidChangeWorkspaceFolders(e))), this._register(this.contextService.onDidChangeWorkbenchState(() => this.onDidChangeWorkbenchState())), this._register(this.configurationService.onDidChangeConfiguration(e => this.onDidChangeConfiguration(e))), this._register(this.fileService.onDidWatchError(e => this.onDidWatchError(e)));
  }
  onDidChangeWorkspaceFolders(e) {
    for (const t of e.removed) this.unwatchWorkspace(t);
    for (const t of e.added) this.watchWorkspace(t);
  }
  onDidChangeWorkbenchState() {
    this.refresh();
  }
  onDidChangeConfiguration(e) {
    (e.affectsConfiguration("files.watcherExclude") || e.affectsConfiguration("files.watcherInclude")) && this.refresh();
  }
  onDidWatchError(e) {
    const t = e.toString();
    let n;
    if (t.indexOf("ENOSPC") >= 0) {
      if (n = "ENOSPC", this.isCursorManagedCloudWorkspace()) return;
      this.notificationService.prompt(_i.Warning, k(7321, null), [{
        label: k(7322, null),
        run: () => this.openerService.open(Ae.parse("https://go.microsoft.com/fwlink/?linkid=867693"))
      }], {
        sticky: !0,
        neverShowAgain: {
          id: "ignoreEnospcError",
          isSecondary: !0,
          scope: mue.WORKSPACE
        }
      });
    } else t.indexOf("EUNKNOWN") >= 0 ? (n = "EUNKNOWN", this.notificationService.prompt(_i.Warning, k(7323, null), [{
      label: k(7324, null),
      run: () => this.hostService.reload()
    }], {
      sticky: !0,
      priority: Cy.SILENT
    })) : t.indexOf("ETERM") >= 0 && (n = "ETERM");
  }
  isCursorManagedCloudWorkspace() {
    return this.contextService.getWorkspace().folders.some(e => yR(e.uri.authority) !== void 0);
  }
  watchWorkspace(e) {
    if (jPm(fS(this.contextService.getWorkspace()))) return;
    const t = [],
      n = this.configurationService.getValue({
        resource: e.uri
      });
    if (n.files?.watcherExclude) for (const s in n.files.watcherExclude) s && n.files.watcherExclude[s] === !0 && t.push(s);
    for (const s of this.getAdditionalWatcherExcludes(e)) t.includes(s) || t.push(s);
    const i = new $c(s => this.uriIdentityService.extUri.getComparisonKey(s));
    if (i.set(e.uri, e.uri), n.files?.watcherInclude) {
      for (const s of n.files.watcherInclude) if (s) if (nN(s)) {
        const o = Ae.file(s).with({
          scheme: e.uri.scheme
        });
        this.uriIdentityService.extUri.isEqualOrParent(o, e.uri) && i.set(o, o);
      } else {
        const o = e.toResource(s);
        i.set(o, o);
      }
    }
    const r = new We();
    for (const [, s] of i) r.add(this.fileService.watch(s, {
      recursive: !0,
      excludes: t
    }));
    this.watchedWorkspaces.set(e.uri, r);
  }
  getAdditionalWatcherExcludes(e) {
    const t = [];
    return !this.uriIdentityService.extUri.isEqualOrParent(this.cursorManagedWorktreesRoot, e.uri) || this.uriIdentityService.extUri.isEqualOrParent(e.uri, this.cursorManagedWorktreesRoot) || t.push(this.cursorManagedWorktreesExclusion), t;
  }
  unwatchWorkspace(e) {
    this.watchedWorkspaces.has(e.uri) && (Oo(this.watchedWorkspaces.get(e.uri)), this.watchedWorkspaces.delete(e.uri));
  }
  refresh() {
    this.unwatchWorkspaces();
    for (const e of this.contextService.getWorkspace().folders) this.watchWorkspace(e);
  }
  unwatchWorkspaces() {
    for (const [, e] of this.watchedWorkspaces) e.dispose();
    this.watchedWorkspaces.clear();
  }
  dispose() {
    super.dispose(), this.unwatchWorkspaces();
  }
};
fZn.ID = "workbench.contrib.workspaceWatcher", fZn = re([C(0, Mi), C(1, qt), C(2, ei), C(3, pi), C(4, zs), C(5, xa), C(6, ec), C(7, jh), C(8, ql)], fZn), I(), ut(), UA(), we(), gL(), aE();
var vZn = class extends Ee {
  constructor(e, t, n) {
    super(), this.activityService = e, this.workingCopyService = t, this.filesConfigurationService = n, this.badgeHandle = this._register(new on()), this.lastKnownDirtyCount = 0, this.updateActivityBadge(), this.registerListeners();
  }
  registerListeners() {
    this._register(this.workingCopyService.onDidChangeDirty(e => this.onWorkingCopyDidChangeDirty(e)));
  }
  onWorkingCopyDidChangeDirty(e) {
    const t = e.isDirty();
    t && !(e.capabilities & 2) && this.filesConfigurationService.hasShortAutoSaveDelay(e.resource) || (t || this.lastKnownDirtyCount > 0) && this.updateActivityBadge();
  }
  updateActivityBadge() {
    const e = this.lastKnownDirtyCount = this.workingCopyService.dirtyCount;
    e > 0 ? this.badgeHandle.value = this.activityService.showViewContainerActivity(lj, {
      badge: new SQ(e, t => t === 1 ? k(7325, null) : k(7326, null, e))
    }) : this.badgeHandle.clear();
  }
};
vZn.ID = "workbench.contrib.dirtyFilesIndicator", vZn = re([C(0, MB), C(1, VM), C(2, Zw)], vZn), Cc(), zP(), I(), we(), Qt(), Ui(), jXt(), Wi();