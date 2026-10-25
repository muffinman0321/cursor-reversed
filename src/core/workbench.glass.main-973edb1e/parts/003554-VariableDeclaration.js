var VYi = class extends at {
  constructor(t, e, n, i, r, s, o, a) {
    super(), this.editorService = t, this.textFileService = e, this.lifecycleService = n, this.hostService = i, this.codeEditorService = r, this.filesConfigurationService = s, this.workingCopyEditorService = o, this.editorGroupService = a, this.ensureDirtyFilesAreOpenedWorker = this._register(new Xpn(l => this.ensureDirtyTextFilesAreOpened(l), this.getDirtyTextFileTrackerDelay())), this.registerListeners();
  }
  registerListeners() {
    this._register(this.textFileService.files.onDidChangeDirty(t => this.ensureDirtyFilesAreOpenedWorker.work(t.resource))), this._register(this.textFileService.files.onDidSaveError(t => this.ensureDirtyFilesAreOpenedWorker.work(t.resource))), this._register(this.textFileService.untitled.onDidChangeDirty(t => this.ensureDirtyFilesAreOpenedWorker.work(t.resource))), this._register(this.hostService.onDidChangeFocus(t => t ? this.reloadVisibleTextFileEditors() : void 0)), this._register(this.lifecycleService.onDidShutdown(() => this.dispose()));
  }
  getDirtyTextFileTrackerDelay() {
    return 800;
  }
  ensureDirtyTextFilesAreOpened(t) {
    this.doEnsureDirtyTextFilesAreOpened(Tk(t.filter(e => {
      if (!this.textFileService.isDirty(e)) return !1;
      const n = this.textFileService.files.get(e);
      if (n?.hasState(2) || e.scheme !== Mt.untitled && !n?.hasState(5) && this.filesConfigurationService.hasShortAutoSaveDelay(e) || this.editorService.isOpened({
        resource: e,
        typeId: e.scheme === Mt.untitled ? BV.ID : DXt,
        editorId: lT.id
      })) return !1;
      const i = n ?? this.textFileService.untitled.get(e);
      return !(i && this.workingCopyEditorService.findEditor(i));
    }), e => e.toString()));
  }
  doEnsureDirtyTextFilesAreOpened(t) {
    t.length && this.editorGroupService.count !== 0 && this.editorService.openEditors(t.map(e => ({
      resource: e,
      options: {
        inactive: !0,
        pinned: !0,
        preserveFocus: !0
      }
    })));
  }
  reloadVisibleTextFileEditors() {
    Tk(xm(this.codeEditorService.listCodeEditors().map(t => {
      const e = t.getModel()?.uri;
      if (!e) return;
      const n = this.textFileService.files.get(e);
      if (!(!n || n.isDirty() || !n.isResolved())) return n;
    })), t => t.resource.toString()).forEach(t => this.textFileService.files.resolve(t.resource, {
      reload: {
        async: !0
      }
    }));
  }
};
VYi.ID = "workbench.contrib.textFileEditorTracker", VYi = Ae([F(0, mr), F(1, lv), F(2, Cp), F(3, Ec), F(4, Xu), F(5, gT), F(6, Hpt), F(7, wa)], VYi), E(), Lt(), nT(), Rr(), gu(), Sn(), y_(), kt(), Ve(), Pm(), hu(), Fle(), Vi(), fU(), E(), cd(), fxt(), fs(), y_(), kt(), Ve(), Pm(), fU(), Xf(), ZI(), $o(), Rr(), qt(), Yi(), AC(), sh(), mT(), zPe();
var L3b = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t),
  O3b = t => {
    throw TypeError(t);
  },
  AQe = (t, e) => (n, i) => e(n, i, t),
  tbI = (t, e, n) => {
    if (e != null) {
      typeof e != "object" && typeof e != "function" && O3b("Object expected");
      var i, r;
      n && (i = e[L3b("asyncDispose")]), i === void 0 && (i = e[L3b("dispose")], n && (r = i)), typeof i != "function" && O3b("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), t.push([n, i, e]);
    } else n && t.push([n]);
    return e;
  },
  nbI = (t, e, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
        return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
      },
      r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = t.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
        } catch (l) {
          r(l);
        }
        if (n) throw e;
      };
    return s();
  },
  M8e = class extends UMe {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _) {
      super(t, e, p, l, u, d, h, g, _), this.instantiationService = a, this.textModelService = c, this.pathService = f, this.forceOpenAs = 0, this.model = void 0, this.cachedTextFileModelReference = void 0, this.modelListeners = this._register(new Pt()), this.model = this.textFileService.files.get(t), n && this.setPreferredName(n), i && this.setPreferredDescription(i), r && this.setPreferredEncoding(r), s && this.setPreferredLanguageId(s), typeof o == "string" && this.setPreferredContents(o), this._register(this.textFileService.files.onDidCreate(b => this.onDidCreateTextFileModel(b))), this.model && this.registerModelListeners(this.model);
    }
    get typeId() {
      return DXt;
    }
    get editorId() {
      return lT.id;
    }
    get capabilities() {
      let t = 32;
      return this.model ? this.model.isReadonly() && (t |= 2) : this.fileService.hasProvider(this.resource) ? this.filesConfigurationService.isReadonly(this.resource) && (t |= 2) : t |= 4, t & 2 || (t |= 128), t;
    }
    onDidCreateTextFileModel(t) {
      Xc(t.resource, this.resource) && (this.model = t, this.registerModelListeners(t));
    }
    registerModelListeners(t) {
      this.modelListeners.clear(), this.modelListeners.add(t.onDidChangeDirty(() => this._onDidChangeDirty.fire())), this.modelListeners.add(t.onDidChangeReadonly(() => this._onDidChangeCapabilities.fire())), this.modelListeners.add(t.onDidSaveError(() => this._onDidChangeDirty.fire())), this.modelListeners.add(sn.once(t.onWillDispose)(() => {
        this.modelListeners.clear(), this.model = void 0;
      }));
    }
    getName() {
      return this.preferredName || super.getName();
    }
    setPreferredName(t) {
      this.allowLabelOverride() && this.preferredName !== t && (this.preferredName = t, this._onDidChangeLabel.fire());
    }
    allowLabelOverride() {
      return this.resource.scheme !== this.pathService.defaultUriScheme && this.resource.scheme !== Mt.vscodeUserData && this.resource.scheme !== Mt.file && this.resource.scheme !== Mt.vscodeRemote;
    }
    getPreferredName() {
      return this.preferredName;
    }
    isReadonly() {
      return this.model ? this.model.isReadonly() : this.filesConfigurationService.isReadonly(this.resource);
    }
    getDescription(t) {
      return this.preferredDescription || super.getDescription(t);
    }
    setPreferredDescription(t) {
      this.allowLabelOverride() && this.preferredDescription !== t && (this.preferredDescription = t, this._onDidChangeLabel.fire());
    }
    getPreferredDescription() {
      return this.preferredDescription;
    }
    getTitle(t) {
      let e = super.getTitle(t);
      const n = this.getPreferredTitle();
      return n && (e = `${n} (${e})`), e;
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
    async setEncoding(t, e) {
      return this.setPreferredEncoding(t), this.model?.setEncoding(t, e);
    }
    setPreferredEncoding(t) {
      this.preferredEncoding = t, this.setForceOpenAsText();
    }
    getLanguageId() {
      return this.model ? this.model.getLanguageId() : this.preferredLanguageId;
    }
    getPreferredLanguageId() {
      return this.preferredLanguageId;
    }
    setLanguageId(t, e) {
      this.setPreferredLanguageId(t), this.model?.setLanguageId(t, e);
    }
    setPreferredLanguageId(t) {
      this.preferredLanguageId = t, this.setForceOpenAsText();
    }
    setPreferredContents(t) {
      this.preferredContents = t, this.setForceOpenAsText();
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
    prefersEditorPane(t) {
      return this.forceOpenAs === 2 ? t.find(e => e.typeId === nAl) : t.find(e => e.typeId === cDi);
    }
    resolve(t) {
      return this.forceOpenAs === 2 ? this.doResolveAsBinary() : this.doResolveAsText(t);
    }
    async doResolveAsText(t) {
      try {
        const e = this.preferredContents;
        this.preferredContents = void 0, await this.textFileService.files.resolve(this.resource, {
          languageId: this.preferredLanguageId,
          encoding: this.preferredEncoding,
          contents: typeof e == "string" ? Rli(e) : void 0,
          reload: {
            async: !0
          },
          allowBinary: this.forceOpenAs === 1,
          reason: 1,
          limits: this.ensureLimits(t)
        }), this.cachedTextFileModelReference || (this.cachedTextFileModelReference = await this.textModelService.createModelReference(this.resource));
        const n = this.cachedTextFileModelReference.object;
        return this.isDisposed() && this.disposeModelReference(), n;
      } catch (e) {
        if (e.textFileOperationResult === 0) return this.doResolveAsBinary();
        throw e;
      }
    }
    async doResolveAsBinary() {
      var t = [];
      try {
        const i = tbI(t, new jbr(this.instantiationService.createInstance(lVi, this.preferredResource, this.getName())));
        return await i.value.resolve(), i.transferOut();
      } catch (i) {
        var e = i,
          n = !0;
      } finally {
        nbI(t, e, n);
      }
    }
    isResolved() {
      return !!this.model;
    }
    async rename(t, e) {
      return {
        editor: {
          resource: e,
          encoding: this.getEncoding(),
          options: {
            viewState: ayn(this, t, this.editorService)
          }
        }
      };
    }
    toUntyped(t) {
      const e = {
        resource: this.preferredResource,
        forceFile: !0,
        options: {
          override: this.editorId
        }
      };
      return typeof t?.preserveViewState == "number" && (e.encoding = this.getEncoding(), e.languageId = this.getLanguageId(), e.contents = (() => {
        const n = this.textFileService.files.get(this.resource);
        if (n?.isDirty() && !n.textEditorModel.isTooLargeForHeapOperation()) return n.textEditorModel.getValue();
      })(), e.options = {
        ...e.options,
        viewState: ayn(this, t.preserveViewState, this.editorService)
      }), e;
    }
    matches(t) {
      return this === t ? !0 : t instanceof M8e ? Xc(t.resource, this.resource) : jY(t) ? super.matches(t) : !1;
    }
    dispose() {
      this.model = void 0, this.disposeModelReference(), super.dispose();
    }
    disposeModelReference() {
      Bc(this.cachedTextFileModelReference), this.cachedTextFileModelReference = void 0;
    }
  };
M8e = Ae([AQe(7, _n), AQe(8, lv), AQe(9, zh), AQe(10, Kp), AQe(11, Vr), AQe(12, gT), AQe(13, mr), AQe(14, yd), AQe(15, ew), AQe(16, KCe)], M8e), _ut(), Gs(), kc(), er(), au(), qt(), $o(), Ri(), Yi(), jM(), cd(), yy(), OE();
var F3b = "saveConflictResolutionContext",
  IYc = "conflictResolution",
  xYc = "learnMoreDirtyWriteError",
  B3b = D(6950, null),
  KYi = class extends at {
    constructor(t, e, n, i, r, s, o, a) {
      super(), this.notificationService = t, this.textFileService = e, this.editorService = i, this.instantiationService = s, this.storageService = o, this.prettyDialogService = a, this.messages = new od(), this.activeConflictResolutionResource = void 0, this.conflictResolutionContext = new pn(F3b, !1, !0).bindTo(n);
      const l = this._register(s.createInstance(DVe));
      this._register(r.registerTextModelContentProvider(IYc, l)), this.textFileService.files.saveErrorHandler = this, this.registerListeners();
    }
    registerListeners() {
      this._register(this.textFileService.files.onDidSave(t => this.onFileSavedOrReverted(t.model.resource))), this._register(this.textFileService.files.onDidRevert(t => this.onFileSavedOrReverted(t.resource))), this._register(this.editorService.onDidActiveEditorChange(() => this.onActiveEditorChanged()));
    }
    onActiveEditorChanged() {
      let t = !1,
        e;
      const n = this.editorService.activeEditor;
      n instanceof DP && n.original.resource?.scheme === IYc && (t = !0, e = n.modified.resource), this.conflictResolutionContext.set(t), this.activeConflictResolutionResource = e;
    }
    onFileSavedOrReverted(t) {
      const e = this.messages.get(t);
      e && (e.close(), this.messages.delete(t));
    }
    onSaveError(t, e, n) {
      const i = t,
        r = e.resource;
      let s;
      const o = [],
        a = [];
      if (i.fileOperationResult === 3) {
        if (this.activeConflictResolutionResource && Xc(this.activeConflictResolutionResource, e.resource)) {
          if (this.storageService.getBoolean(xYc, -1)) return;
          s = B3b, o.push(this.instantiationService.createInstance(fQs)), a.push(this.instantiationService.createInstance(RYc));
        } else s = D(6951, null, Ta(r)), o.push(this.instantiationService.createInstance(PYc, e)), o.push(this.instantiationService.createInstance(lbI, e, n)), a.push(this.instantiationService.createInstance(DYc));
      } else {
        const l = i.fileOperationResult === 5,
          c = l && i.options?.unlock,
          u = i.fileOperationResult === 6,
          d = r.scheme === Mt.file;
        d && (u || c) ? o.push(this.instantiationService.createInstance(rbI, e, n, !!c)) : l ? o.push(this.instantiationService.createInstance(abI, e, n)) : o.push(this.instantiationService.createInstance(sbI, e, n)), o.push(this.instantiationService.createInstance(MYc, e)), o.push(this.instantiationService.createInstance(obI, e)), l ? c && d ? s = D(La ? 6952 : 6953, null, Ta(r)) : s = D(6954, null, Ta(r)) : d && u ? s = D(La ? 6955 : 6956, null, Ta(r)) : s = D(6957, null, Ta(r), Gg(t, !1));
      }
      if (n.showPrettyDialogOnError) {
        const l = o.length > 0 ? {
            id: o[0].id,
            label: o[0].label
          } : void 0,
          c = o.slice(1).map(d => ({
            id: d.id,
            label: d.label,
            type: "secondary"
          })),
          u = {
            id: "cancel",
            label: "Cancel"
          };
        this.prettyDialogService.openDialog({
          title: "Save Error",
          message: s,
          primaryButton: l,
          extraButtons: c,
          cancelButton: u
        }).then(async d => {
          const h = o.find(p => p.id === d);
          h && (await h.run()), Bc(o), Bc(a);
        });
      } else {
        const l = {
            primary: o,
            secondary: a
          },
          c = this.notificationService.notify({
            id: `${sR(e.resource.toString())}`,
            severity: ii.Error,
            message: s,
            actions: l
          });
        sn.once(c.onDidClose)(() => {
          Bc(o), Bc(a);
        }), this.messages.set(e.resource, c);
      }
    }
    dispose() {
      super.dispose(), this.messages.clear();
    }
  };
KYi.ID = "workbench.contrib.textFileSaveErrorHandler", KYi = Ae([F(0, $r), F(1, lv), F(2, Dr), F(3, mr), F(4, zh), F(5, _n), F(6, yi), F(7, r0)], KYi);
var AYc = [];
function ibI() {
  for (; AYc.length > 0;) AYc.pop()?.close();
}
var fQs = class extends rl {
  constructor(t) {
    super("workbench.files.action.resolveConflictLearnMore", D(6958, null)), this.openerService = t;
  }
  async run() {
    await this.openerService.open(st.parse("https://go.microsoft.com/fwlink/?linkid=868264"));
  }
};
fQs = Ae([F(0, oc)], fQs);
var RYc = class extends rl {
  constructor(t) {
    super("workbench.files.action.resolveConflictLearnMoreDoNotShowAgain", D(6959, null)), this.storageService = t;
  }
  async run(t) {
    this.storageService.store(xYc, !0, -1, 0), t.dispose();
  }
};
RYc = Ae([F(0, yi)], RYc);
var PYc = class extends rl {
  constructor(t, e, n, i, r) {
    super("workbench.files.action.resolveConflict", D(6960, null)), this.model = t, this.editorService = e, this.notificationService = n, this.instantiationService = i, this.productService = r;
  }
  async run() {
    if (!this.model.isDisposed()) {
      const t = this.model.resource,
        e = Ta(t),
        n = D(6961, null, e, e, this.productService.nameLong);
      await DVe.open(t, IYc, n, this.editorService, {
        pinned: !0
      });
      const i = {
          primary: [this.instantiationService.createInstance(fQs)]
        },
        r = this.notificationService.notify({
          id: `${sR(t.toString())}`,
          severity: ii.Info,
          message: B3b,
          actions: i,
          neverShowAgain: {
            id: xYc,
            isSecondary: !0
          }
        });
      sn.once(r.onDidClose)(() => Bc(i.primary)), AYc.push(r);
    }
  }
};
PYc = Ae([F(1, mr), F(2, $r), F(3, _n), F(4, _c)], PYc);
var rbI = class extends rl {
    constructor(t, e, n) {
      super("workbench.files.action.saveModelElevated", D(n ? La ? 6962 : 6963 : La ? 6964 : 6965, null)), this.model = t, this.options = e, this.triedToUnlock = n;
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
  sbI = class extends rl {
    constructor(t, e) {
      super("workbench.files.action.saveModel", D(6966, null)), this.model = t, this.options = e;
    }
    async run() {
      this.model.isDisposed() || (await this.model.save({
        ...this.options,
        reason: 1
      }));
    }
  },
  obI = class extends rl {
    constructor(t) {
      super("workbench.files.action.revertModel", D(6967, null)), this.model = t;
    }
    async run() {
      this.model.isDisposed() || (await this.model.revert());
    }
  },
  MYc = class extends rl {
    constructor(t, e) {
      super("workbench.files.action.saveModelAs", uUl.value), this.model = t, this.editorService = e;
    }
    async run() {
      if (!this.model.isDisposed()) {
        const t = this.findEditor();
        t && (await this.editorService.save(t, {
          saveAs: !0,
          reason: 1
        }));
      }
    }
    findEditor() {
      let t;
      const e = this.editorService.findEditors(this.model.resource, {
        supportSideBySide: Mm.PRIMARY
      });
      for (const n of e) if (n.editor instanceof M8e) {
        t = n;
        break;
      } else t || (t = n);
      return t;
    }
  };
MYc = Ae([F(1, mr)], MYc);
var abI = class extends rl {
    constructor(t, e) {
      super("workbench.files.action.unlock", D(6968, null)), this.model = t, this.options = e;
    }
    async run() {
      this.model.isDisposed() || (await this.model.save({
        ...this.options,
        writeUnlock: !0,
        reason: 1
      }));
    }
  },
  lbI = class extends rl {
    constructor(t, e) {
      super("workbench.files.action.saveIgnoreModifiedSince", D(6969, null)), this.model = t, this.options = e;
    }
    async run() {
      this.model.isDisposed() || (await this.model.save({
        ...this.options,
        ignoreModifiedSince: !0,
        reason: 1
      }));
    }
  },
  DYc = class extends rl {
    constructor(t) {
      super("workbench.files.action.configureSaveConflict", D(6970, null)), this.preferencesService = t;
    }
    async run() {
      this.preferencesService.openSettings({
        query: "files.saveConflictResolution"
      });
    }
  };
DYc = Ae([F(0, xy)], DYc);
var cbI = (t, e) => U3b(t, e, !0),
  ubI = (t, e) => U3b(t, e, !1);
async function U3b(t, e, n) {
  const i = t.get(mr),
    r = i.activeEditorPane;
  if (!r) return;
  const s = r.input,
    o = r.group;
  if (ibI(), n) {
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
    resource: e
  }, o), o.closeEditor(s);
}
E(), Lt(), jl(), fU(), er(), dB(), LF(), cd(), Fle();
var qjn = class extends $pt {
  constructor(t, e, n, i) {
    super(qjn.ID, t, {
      openInternal: (r, s) => this.openInternal(r, s)
    }, e, i), this.editorResolverService = n;
  }
  async openInternal(t, e) {
    if (t instanceof M8e && this.group.activeEditor) {
      const n = this.group.activeEditor,
        i = n?.toUntyped();
      if (!i) return;
      let r = await this.editorResolverService.resolveEditor({
        ...i,
        options: {
          ...e,
          override: sit.PICK
        }
      }, this.group);
      if (r === 2) r = void 0;else if (r === 1) return;
      if (Y8t(r)) for (const s of r.editor instanceof DP ? [r.editor.original, r.editor.modified] : [r.editor]) s instanceof M8e && (s.setForceOpenAsText(), s.setPreferredLanguageId(Tbs));
      await this.group.replaceEditors([{
        editor: n,
        replacement: r?.editor ?? t,
        options: {
          ...(r?.options ?? e)
        }
      }]);
    }
  }
  getTitle() {
    return this.input ? this.input.getName() : D(6941, null);
  }
};
qjn.ID = nAl, qjn = Ae([F(1, Ul), F(2, NF), F(3, yi)], qjn), US(), Ri(), Q4(), Xf(), Un(), E(), qt(), wr(), Ve(), Ows(), fs(), Rr(), ur(), M_(), $o(), zp(), Wj(), rB(), sb(), fo(), Xn(), bd(), Ucs(), ZI(), cve();
var YYi = new b1t(),
  XYi = class {
    constructor(t, e, n, i, r, s, o, a, l, c) {
      this.fileService = t, this.configurationService = e, this.contextService = n, this.clipboardService = i, this.editorService = r, this.uriIdentityService = s, this.bulkEditService = o, this.progressService = a, this.filesConfigurationService = c, this.disposables = new Pt(), this.fileChangeEvents = [], this.config = this.configurationService.getValue("explorer"), this.model = new l7g(this.contextService, this.uriIdentityService, this.fileService, this.configurationService, this.filesConfigurationService), this.disposables.add(this.model), this.disposables.add(this.fileService.onDidRunOperation(u => this.onDidRunOperation(u))), this.onFileChangesScheduler = new Wu(async () => {
        const u = this.fileChangeEvents;
        this.fileChangeEvents = [];
        const d = [2];
        this.config.sortOrder === "modified" && d.push(0);
        const h = new dbI(u, d, f => this.uriIdentityService.extUri.ignorePathCasing(f));
        let p = !1;
        h.isEmpty || this.roots.forEach(f => {
          this.view && !p && (p = j3b(f, this.view, h));
        }), u.forEach(f => {
          if (!p) for (const g of f.rawAdded) {
            const _ = this.model.findClosest(Dc(g));
            if (_ && !_.getChild(Ta(g))) {
              p = !0;
              break;
            }
          }
        }), p && (await this.refresh(!1));
      }, XYi.EXPLORER_FILE_CHANGES_REACT_DELAY), this.disposables.add(this.fileService.onDidFilesChange(u => {
        this.fileChangeEvents.push(u), !this.editable && (this.onFileChangesScheduler.isScheduled() || this.onFileChangesScheduler.schedule());
      })), this.disposables.add(this.configurationService.onDidChangeConfiguration(u => this.onConfigurationUpdated(u))), this.disposables.add(sn.any(this.fileService.onDidChangeFileSystemProviderRegistrations, this.fileService.onDidChangeFileSystemProviderCapabilities)(async u => {
        let d = !1;
        this.model.roots.forEach(h => {
          h.resource.scheme === u.scheme && (d = !0, h.forgetChildren());
        }), d && this.view && (await this.view.setTreeInput());
      })), this.disposables.add(this.model.onDidChangeRoots(() => {
        this.view?.setTreeInput();
      })), this.disposables.add(l.onDidChangeFocus(u => {
        u && this.refresh(!1);
      })), this.revealExcludeMatcher = new cle(u => hbI(e.getValue({
        resource: u
      })), u => u.affectsConfiguration("explorer.autoRevealExclude"), n, e), this.disposables.add(this.revealExcludeMatcher);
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
    registerView(t) {
      this.view = t;
    }
    getContext(t, e = !1) {
      if (!this.view) return [];
      const n = new Set(this.view.getContext(t));
      return n.forEach(i => {
        try {
          if (t && !e && this.view?.isItemCollapsed(i) && i.nestedChildren) for (const r of i.nestedChildren) n.add(r);
        } catch {
          return;
        }
      }), [...n];
    }
    async applyBulkEdit(t, e) {
      const n = new Al(),
        i = e.progressLocation ?? 10;
      let r;
      i === 10 ? r = {
        location: i,
        title: e.progressLabel,
        cancellable: t.length > 1
      } : r = {
        location: i,
        title: e.progressLabel,
        cancellable: t.length > 1,
        delay: 500
      };
      const s = this.progressService.withProgress(r, async o => {
        await this.bulkEditService.apply(t, {
          undoRedoSource: YYi,
          label: e.undoLabel,
          code: "undoredo.explorerOperation",
          progress: o,
          token: n.token,
          confirmBeforeUndo: e.confirmBeforeUndo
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
    findClosest(t) {
      return this.model.findClosest(t);
    }
    findClosestRoot(t) {
      const e = this.model.roots.filter(n => this.uriIdentityService.extUri.isEqualOrParent(t, n.resource)).sort((n, i) => i.resource.path.length - n.resource.path.length);
      return e.length ? e[0] : null;
    }
    async setEditable(t, e) {
      if (!this.view) return;
      e ? this.editable = {
        stat: t,
        data: e
      } : this.editable = void 0;
      const n = this.isEditable(t);
      try {
        await this.view.setEditable(t, n);
      } catch {
        return;
      }
      !this.editable && this.fileChangeEvents.length && !this.onFileChangesScheduler.isScheduled() && this.onFileChangesScheduler.schedule();
    }
    async setToCopy(t, e) {
      const n = this.cutItems;
      this.cutItems = e ? t : void 0, await this.clipboardService.writeResources(t.map(i => i.resource)), this.view?.itemsCopied(t, e, n);
    }
    isCut(t) {
      return !!this.cutItems && this.cutItems.some(e => this.uriIdentityService.extUri.isEqual(e.resource, t.resource));
    }
    getEditable() {
      return this.editable;
    }
    getEditableData(t) {
      return this.editable && this.editable.stat === t ? this.editable.data : void 0;
    }
    isEditable(t) {
      return !!this.editable && (this.editable.stat === t || !t);
    }
    async select(t, e) {
      if (!this.view) return;
      const n = e === "force",
        i = this.findClosest(t);
      if (i) return this.shouldAutoRevealItem(i, n) ? (await this.view.selectResource(i.resource, e), Promise.resolve(void 0)) : void 0;
      const r = {
          resolveTo: [t],
          resolveMetadata: this.config.sortOrder === "modified"
        },
        s = this.findClosestRoot(t);
      if (s) try {
        const o = await this.fileService.resolve(s.resource, r),
          a = cBe.create(this.fileService, this.configurationService, this.filesConfigurationService, o, void 0, r.resolveTo);
        cBe.mergeLocalWithDisk(a, s);
        const l = s.find(t);
        if (await this.view.refresh(!0, s), l && !this.shouldAutoRevealItem(l, n)) return;
        await this.view.selectResource(l ? l.resource : void 0, e);
      } catch (o) {
        s.error = o, await this.view.refresh(!1, s);
      }
    }
    async refresh(t = !0) {
      if (!this.view?.hasPhantomElements() && (this.model.roots.forEach(e => e.forgetChildren()), this.view)) {
        await this.view.refresh(!0);
        const e = this.editorService.activeEditor?.resource,
          n = this.configurationService.getValue().explorer.autoReveal;
        t && e && n && this.select(e, n);
      }
    }
    async onDidRunOperation(t) {
      const e = this.config.fileNesting.enabled;
      if (t.isOperation(0) || t.isOperation(3)) {
        const n = t.target,
          i = Dc(n.resource),
          r = this.model.findAll(i);
        r.length && (await Promise.all(r.map(async s => {
          const o = this.config.sortOrder === "modified";
          if (!s.isDirectoryResolved) {
            const l = await this.fileService.resolve(s.resource, {
              resolveMetadata: o
            });
            if (l) {
              const c = cBe.create(this.fileService, this.configurationService, this.filesConfigurationService, l, s.parent);
              cBe.mergeLocalWithDisk(c, s);
            }
          }
          const a = cBe.create(this.fileService, this.configurationService, this.filesConfigurationService, n, s.parent);
          s.removeChild(a), s.addChild(a), await this.view?.refresh(e, s);
        })));
      } else if (t.isOperation(2)) {
        const n = t.resource,
          i = t.target,
          r = Dc(n),
          s = Dc(i.resource),
          o = this.model.findAll(n);
        if (o.every(l => !l.nestedParent) && this.uriIdentityService.extUri.isEqual(r, s)) await Promise.all(o.map(async l => {
          l.rename(i), await this.view?.refresh(e, l.parent);
        }));else {
          const l = this.model.findAll(s);
          l.length && o.length && (await Promise.all(o.map(async (c, u) => {
            const d = c.parent,
              h = c.nestedParent;
            c.move(l[u]), h && (await this.view?.refresh(!1, h)), await this.view?.refresh(!1, d), await this.view?.refresh(e, l[u]);
          })));
        }
      } else if (t.isOperation(1)) {
        const n = this.model.findAll(t.resource);
        await Promise.all(n.map(async i => {
          if (i.parent) {
            const r = i.parent;
            r.removeChild(i), this.view?.focusNext();
            const s = i.nestedParent;
            s && (s.removeChild(i), await this.view?.refresh(!1, s)), await this.view?.refresh(e, r), this.view?.getFocus().length === 0 && this.view?.focusLast();
          }
        }));
      }
    }
    shouldAutoRevealItem(t, e) {
      if (t === void 0 || e) return !0;
      if (this.revealExcludeMatcher.matches(t.resource, r => !!(t.parent && t.parent.getChild(r)))) return !1;
      const n = t.root;
      let i = t.parent;
      for (; i !== n;) {
        if (i === void 0) return !0;
        if (this.revealExcludeMatcher.matches(i.resource)) return !1;
        i = i.parent;
      }
      return !0;
    }
    async onConfigurationUpdated(t) {
      if (!t.affectsConfiguration("explorer")) return;
      let e = !1;
      t.affectsConfiguration("explorer.fileNesting") && (e = !0);
      const n = this.configurationService.getValue(),
        i = n?.explorer?.sortOrder || "default";
      this.config.sortOrder !== i && (e = this.config.sortOrder !== void 0);
      const r = n?.explorer?.sortOrderLexicographicOptions || "default";
      this.config.sortOrderLexicographicOptions !== r && (e = e || this.config.sortOrderLexicographicOptions !== void 0);
      const s = n?.explorer?.sortOrderReverse || !1;
      this.config.sortOrderReverse !== s && (e = e || this.config.sortOrderReverse !== void 0), this.config = n.explorer, e && (await this.refresh());
    }
    dispose() {
      this.disposables.dispose();
    }
  };
XYi.EXPLORER_FILE_CHANGES_REACT_DELAY = 500, XYi = Ae([F(0, Vr), F(1, fi), F(2, kr), F(3, Wf), F(4, mr), F(5, rh), F(6, R6e), F(7, HS), F(8, Ec), F(9, gT)], XYi);
var dbI = class xoo {
  constructor(e, n, i) {
    n.includes(1) && (this.added = xoo.merge(e.flatMap(r => r.rawAdded), i)), n.includes(0) && (this.updated = xoo.merge(e.flatMap(r => r.rawUpdated), i)), n.includes(2) && (this.deleted = xoo.merge(e.flatMap(r => r.rawDeleted), i));
  }
  static merge(e, n) {
    if (e.length === 0) return;
    const i = dz.forUris(n);
    return i.fill(e.map(r => [r, !0])), i;
  }
  get isEmpty() {
    return !this.added && !this.updated && !this.deleted;
  }
  affectsItem(e) {
    return !!(this.added?.get(e) || this.updated?.get(e) || this.deleted?.findSubstr(e));
  }
  affectsSubtree(e) {
    return !!(this.added?.findSuperstr(e) || this.updated?.findSuperstr(e) || this.deleted?.findSuperstr(e));
  }
};
function j3b(t, e, n) {
  for (const [i, r] of t.children) {
    if (n.affectsItem(r.resource)) {
      if (e.isItemVisible(r)) return !0;
      continue;
    }
    if (r.isDirectory && r.isDirectoryResolved && n.affectsSubtree(r.resource) && e.isItemVisible(r) && j3b(r, e, n)) return !0;
  }
  return !1;
}
function hbI(t) {
  const e = t && t.explorer && t.explorer.autoRevealExclude;
  return e || {};
}
mDi(), Yi(), E(), Lt(), Ve(), Sn(), ur(), fs(), wr(), hu(), Gs(), kc(), Gl(), zp(), bd(), zv(), sh(), Hm(), mp(), Nnc();