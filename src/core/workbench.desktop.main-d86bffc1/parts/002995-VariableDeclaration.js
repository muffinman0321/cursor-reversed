var PEa = class $Lr extends _gr {
    constructor(t, n, i, r) {
      super(r), this.resource = t, this.undo = n, this.redo = i;
    }
    static is(t) {
      return t instanceof $Lr ? !0 : up(t) && !!(t.undo && t.redo);
    }
    static lift(t) {
      return t instanceof $Lr ? t : new $Lr(t.resource, t.undo, t.redo, t.metadata);
    }
  },
  LEa = class {
    constructor(e, t, n, i, r, s) {
      this._undoRedoGroup = e, this._undoRedoSource = t, this._progress = n, this._token = i, this._edits = r, this._undoRedoService = s;
    }
    async apply() {
      const e = [];
      for (const t of this._edits) {
        if (this._token.isCancellationRequested) break;
        await t.redo(), this._undoRedoService.pushElement({
          type: 0,
          resource: t.resource,
          label: t.metadata?.label || "Custom Edit",
          code: "paste",
          undo: t.undo,
          redo: t.redo,
          rebase: () => {}
        }, this._undoRedoGroup, this._undoRedoSource), this._progress.report(void 0), e.push(t.resource);
      }
      return e;
    }
  };
LEa = re([C(5, qP)], LEa);
function Syk(e) {
  return e.map(t => {
    if (zM.is(t)) return zM.lift(t);
    if (KM.is(t)) return KM.lift(t);
    if (Ype.is(t)) return Ype.lift(t);
    if (PEa.is(t)) return PEa.lift(t);
    throw new Error("Unsupported edit");
  });
}
var NEa = class {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    this._label = e, this._code = t, this._editor = n, this._progress = i, this._token = r, this._edits = s, this._undoRedoGroup = o, this._undoRedoSource = a, this._confirmBeforeUndo = c, this._instaService = l, this._logService = u;
  }
  ariaMessage() {
    const e = new $c(),
      t = new $c();
    let n = 0;
    for (const i of this._edits) i instanceof zM ? (n += 1, t.set(i.resource, !0)) : i instanceof KM && e.set(i.oldResource ?? i.newResource, !0);
    return this._edits.length === 0 ? k(4835, null) : e.size === 0 ? n > 1 && t.size > 1 ? k(4836, null, n, t.size) : k(4837, null, n) : k(4838, null, n, t.size, e.size);
  }
  async perform() {
    if (this._edits.length === 0) return [];
    const e = [1];
    for (let s = 1; s < this._edits.length; s++) Object.getPrototypeOf(this._edits[s - 1]) === Object.getPrototypeOf(this._edits[s]) ? e[e.length - 1]++ : e.push(1);
    const t = this._edits.length > 1 ? 0 : void 0;
    this._progress.report({
      increment: t,
      total: 100
    });
    const n = {
        report: s => this._progress.report({
          increment: 100 / this._edits.length
        })
      },
      i = [];
    let r = 0;
    for (const s of e) {
      if (this._token.isCancellationRequested) break;
      const o = this._edits.slice(r, r + s);
      o[0] instanceof KM ? i.push(await this._performFileEdits(o, this._undoRedoGroup, this._undoRedoSource, this._confirmBeforeUndo, n)) : o[0] instanceof zM ? i.push(await this._performTextEdits(o, this._undoRedoGroup, this._undoRedoSource, n)) : o[0] instanceof Ype ? i.push(await this._performCellEdits(o, this._undoRedoGroup, this._undoRedoSource, n)) : o[0] instanceof PEa ? i.push(await this._performOpaqueEdits(o, this._undoRedoGroup, this._undoRedoSource, n)) : console.log("UNKNOWN EDIT"), r = r + s;
    }
    return i.flat();
  }
  async _performFileEdits(e, t, n, i, r) {
    return this._logService.debug("_performFileEdits", JSON.stringify(e)), await this._instaService.createInstance(MEa, this._label || k(4839, null), this._code || "undoredo.workspaceEdit", t, n, i, r, this._token, e).apply();
  }
  async _performTextEdits(e, t, n, i) {
    return this._logService.debug("_performTextEdits", JSON.stringify(e)), await this._instaService.createInstance(DEa, this._label || k(4840, null), this._code || "undoredo.workspaceEdit", this._editor, t, n, i, this._token, e).apply();
  }
  async _performCellEdits(e, t, n, i) {
    return this._logService.debug("_performCellEdits", JSON.stringify(e)), await this._instaService.createInstance(jXo, t, n, i, this._token, e).apply();
  }
  async _performOpaqueEdits(e, t, n, i) {
    return this._logService.debug("_performOpaqueEdits", JSON.stringify(e)), await this._instaService.createInstance(LEa, t, n, i, this._token, e).apply();
  }
};
NEa = re([C(9, wt), C(10, Gn)], NEa);
var OEa = class {
  constructor(e, t, n, i, r, s, o) {
    this._instaService = e, this._logService = t, this._editorService = n, this._lifecycleService = i, this._dialogService = r, this._workingCopyService = s, this._configService = o, this._activeUndoRedoGroups = new hA();
  }
  setPreviewHandler(e) {
    return this._previewHandler = e, en(() => {
      this._previewHandler === e && (this._previewHandler = void 0);
    });
  }
  hasPreviewHandler() {
    return !!this._previewHandler;
  }
  async apply(e, t) {
    let n = Syk(Array.isArray(e) ? e : e.edits);
    if (n.length === 0) return {
      ariaSummary: k(4841, null),
      isApplied: !1
    };
    this._previewHandler && (t?.showPreview || n.some(l => l.metadata?.needsConfirmation)) && (n = await this._previewHandler(n, t));
    let i = t?.editor;
    if (!i) {
      const l = this._editorService.activeTextEditorControl;
      Wp(l) ? i = l : XP(l) && (i = l.getModifiedEditor());
    }
    i && i.getOption(96) && (i = void 0);
    let r,
      s = () => {};
    if (typeof t?.undoRedoGroupId == "number") {
      for (const l of this._activeUndoRedoGroups) if (l.id === t.undoRedoGroupId) {
        r = l;
        break;
      }
    }
    r || (r = new Myn(), s = this._activeUndoRedoGroups.push(r));
    const o = t?.quotableLabel || t?.label,
      a = this._instaService.createInstance(NEa, o, t?.code, i, t?.progress ?? Iue.None, t?.token ?? ur.None, n, r, t?.undoRedoSource, !!t?.confirmBeforeUndo);
    let c;
    try {
      c = this._lifecycleService.onBeforeShutdown(u => u.veto(this._shouldVeto(o, u.reason), "veto.blukEditService"));
      const l = await a.perform();
      return t?.respectAutoSaveConfig && this._configService.getValue(QLm) === !0 && l.length > 1 && (await this._saveAll(l)), {
        ariaSummary: a.ariaMessage(),
        isApplied: n.length > 0
      };
    } catch (l) {
      throw this._logService.error(l), l;
    } finally {
      c?.dispose(), s();
    }
  }
  async _saveAll(e) {
    const t = new UO(e),
      n = this._workingCopyService.dirtyWorkingCopies.map(async r => {
        t.has(r.resource) && (await r.save());
      }),
      i = await Promise.allSettled(n);
    for (const r of i) r.status === "rejected" && this._logService.warn(r.reason);
  }
  async _shouldVeto(e, t) {
    let n, i;
    switch (t) {
      case 1:
        n = k(4842, null), i = k(4843, null);
        break;
      case 4:
        n = k(4844, null), i = k(4845, null);
        break;
      case 3:
        n = k(4846, null), i = k(4847, null);
        break;
      default:
        n = k(4848, null), i = k(4849, null);
        break;
    }
    return !(await this._dialogService.confirm({
      message: n,
      detail: k(4850, null, e || k(4851, null)),
      primaryButton: i
    })).confirmed;
  }
};
OEa = re([C(0, wt), C(1, Gn), C(2, hn), C(3, Ed), C(4, Mc), C(5, VM), C(6, qt)], OEa), un(wL, OEa, 1);
var QLm = "files.refactoring.autoSave";
yn.as(gu.Configuration).registerConfiguration({
  id: "files",
  properties: {
    [QLm]: {
      description: k(4852, null),
      default: !0,
      type: "boolean"
    }
  }
}), I(), pr(), ms(), I(), Kvn(), we(), Qt(), jl(), ut(), ni(), Sn(), dn(), ka(), jc(), yu(), nt(), ao(), xu(), Em(), lo(), Vn(), rf(), us(), TH(), bd(), I(), jl(), Qt(), El(), Gl(), Av(), we(), br(), rr(), hR(), nt(), Wi(), Ct(), I(), Wi(), Gl(), lc(), we(), Ct(), Xn();
var FEa = class {
  constructor(e, t, n, i) {
    this._conflicts = new $c(), this._disposables = new We(), this._onDidConflict = new be(), this.onDidConflict = this._onDidConflict.event;
    const r = new $c();
    for (const o of e) if (o instanceof zM) {
      if (r.set(o.resource, !0), typeof o.versionId == "number") {
        const a = n.getModel(o.resource);
        a && a.getVersionId() !== o.versionId && (this._conflicts.set(o.resource, !0), this._onDidConflict.fire(this));
      }
    } else o instanceof KM ? o.newResource ? r.set(o.newResource, !0) : o.oldResource && r.set(o.oldResource, !0) : o instanceof Ype ? r.set(o.resource, !0) : i.warn("UNKNOWN edit type", o);
    this._disposables.add(t.onDidFilesChange(o => {
      for (const a of r.keys()) if (!n.getModel(a) && o.contains(a)) {
        this._conflicts.set(a, !0), this._onDidConflict.fire(this);
        break;
      }
    }));
    const s = o => {
      r.has(o.uri) && (this._conflicts.set(o.uri, !0), this._onDidConflict.fire(this));
    };
    for (const o of n.getModels()) this._disposables.add(o.onDidChangeContent(() => s(o)));
  }
  dispose() {
    this._disposables.dispose(), this._onDidConflict.dispose();
  }
  list() {
    return [...this._conflicts.keys()];
  }
  hasConflicts() {
    return this._conflicts.size > 0;
  }
};
FEa = re([C(1, Mi), C(2, yc), C(3, Gn)], FEa), lc(), ut(), Ui(), Si(), eo(), WFt();
var kyk = class {
    constructor() {
      this._states = new WeakMap(), this._checkedCount = 0, this._onDidChange = new be(), this.onDidChange = this._onDidChange.event;
    }
    dispose() {
      this._onDidChange.dispose();
    }
    get checkedCount() {
      return this._checkedCount;
    }
    isChecked(e) {
      return this._states.get(e) ?? !1;
    }
    updateChecked(e, t) {
      const n = this._states.get(e);
      n !== t && (n === void 0 ? t && (this._checkedCount += 1) : t ? this._checkedCount += 1 : this._checkedCount -= 1, this._states.set(e, t), this._onDidChange.fire(e));
    }
  },
  wyk = class {
    constructor(e, t) {
      this.parent = e, this.textEdit = t;
    }
  },
  Cyk = class {
    constructor(e, t) {
      this.uri = e, this.parent = t, this.type = 0, this.textEdits = [], this.originalEdits = new Map();
    }
    addEdit(e, t, n) {
      this.type |= t, this.originalEdits.set(e, n), n instanceof zM ? this.textEdits.push(new wyk(this, n)) : t === 8 && (this.newUri = n.newResource);
    }
    needsConfirmation() {
      for (const [, e] of this.originalEdits) if (!this.parent.checked.isChecked(e)) return !0;
      return !1;
    }
  },
  JLm = class sng {
    constructor(t = sng._defaultMetadata) {
      this.metadata = t, this.operationByResource = new Map();
    }
    static keyOf(t) {
      return t?.label || "<default>";
    }
    get fileOperations() {
      return this.operationByResource.values();
    }
  };
JLm._defaultMetadata = Object.freeze({
  label: k(4876, null),
  icon: Oe.symbolFile,
  needsConfirmation: !1
});
var eNm = JLm,
  xZn = class {
    constructor(e, t, n) {
      this._bulkEdit = e, this._fileService = t, this.checked = new kyk(), this.fileOperations = [], this.categories = [], this.conflicts = n.createInstance(FEa, e);
    }
    static async create(e, t) {
      return await e.get(wt).createInstance(xZn, t)._init();
    }
    dispose() {
      this.checked.dispose(), this.conflicts.dispose();
    }
    async _init() {
      const e = new Map(),
        t = new Map(),
        n = new $c();
      for (let i = 0; i < this._bulkEdit.length; i++) {
        const r = this._bulkEdit[i];
        let s, o;
        if (this.checked.updateChecked(r, !r.metadata?.needsConfirmation), r instanceof zM) o = 1, s = r.resource;else if (r instanceof KM) {
          if (r.newResource && r.oldResource) {
            if (o = 8, s = r.oldResource, r.options?.overwrite === void 0 && r.options?.ignoreIfExists && (await this._fileService.exists(s))) continue;
            n.set(r.newResource, s);
          } else if (r.oldResource) {
            if (o = 4, s = r.oldResource, r.options?.ignoreIfNotExists && !(await this._fileService.exists(s))) continue;
          } else if (r.newResource) {
            if (o = 2, s = r.newResource, r.options?.overwrite === void 0 && r.options?.ignoreIfExists && (await this._fileService.exists(s))) continue;
          } else continue;
        } else continue;
        const a = (u, h) => {
          let p = Sl.getComparisonKey(u, !0),
            g = h.get(p);
          !g && n.has(u) && (u = n.get(u), p = Sl.getComparisonKey(u, !0), g = h.get(p)), g || (g = new Cyk(u, this), h.set(p, g)), g.addEdit(i, o, r);
        };
        a(s, e);
        const c = eNm.keyOf(r.metadata);
        let l = t.get(c);
        l || (l = new eNm(r.metadata), t.set(c, l)), a(s, l.operationByResource);
      }
      e.forEach(i => this.fileOperations.push(i)), t.forEach(i => this.categories.push(i));
      for (const i of this.fileOperations) if (i.type !== 1) {
        let r = !0;
        for (const s of i.originalEdits.values()) s instanceof KM && (r = r && this.checked.isChecked(s));
        if (!r) for (const s of i.originalEdits.values()) this.checked.updateChecked(s, r);
      }
      return this.categories.sort((i, r) => i.metadata.needsConfirmation === r.metadata.needsConfirmation ? i.metadata.label.localeCompare(r.metadata.label) : i.metadata.needsConfirmation ? -1 : 1), this;
    }
    getWorkspaceEdit() {
      const e = [];
      let t = !0;
      for (let n = 0; n < this._bulkEdit.length; n++) {
        const i = this._bulkEdit[n];
        if (this.checked.isChecked(i)) {
          e[n] = i;
          continue;
        }
        t = !1;
      }
      return t ? this._bulkEdit : (Lvn(e), e);
    }
    async getFileEditOperation(e) {
      const t = await e.options.contents;
      if (t) return Iv.replaceMove(_t.lift({
        startLineNumber: 0,
        startColumn: 0,
        endLineNumber: Number.MAX_VALUE,
        endColumn: 0
      }), t.toString());
    }
    async getFileEdits(e) {
      for (const t of this.fileOperations) if (t.uri.toString() === e.toString()) {
        const n = [];
        let i = !1;
        for (const r of t.originalEdits.values()) r instanceof KM ? n.push(this.getFileEditOperation(r)) : r instanceof zM ? this.checked.isChecked(r) && n.push(Promise.resolve(Iv.replaceMove(_t.lift(r.textEdit.range), r.textEdit.insertAsSnippet ? Lae.asInsertText(r.textEdit.text) : r.textEdit.text))) : this.checked.isChecked(r) || (i = !0);
        return i ? [] : (await Promise.all(n)).filter(r => r !== void 0).sort((r, s) => _t.compareRangesUsingStarts(r.range, s.range));
      }
      return [];
    }
    getUriOfEdit(e) {
      for (const t of this.fileOperations) for (const n of t.originalEdits.values()) if (n === e) return t.uri;
      throw new Error("invalid edit");
    }
  };
xZn = re([C(1, Mi), C(2, wt)], xZn);
var IFe = class {
  constructor(e, t, n, i) {
    this._operations = e, this._languageService = t, this._modelService = n, this._textModelResolverService = i, this._disposables = new We(), this._modelPreviewEdits = new Map(), this._instanceId = zn(), this._disposables.add(this._textModelResolverService.registerTextModelContentProvider(IFe.Schema, this)), this._ready = this._init();
  }
  static fromPreviewUri(e) {
    return Ae.parse(e.query);
  }
  dispose() {
    this._disposables.dispose();
  }
  asPreviewUri(e) {
    return Ae.from({
      scheme: IFe.Schema,
      authority: this._instanceId,
      path: e.path,
      query: e.toString()
    });
  }
  async _init() {
    for (const e of this._operations.fileOperations) await this._applyTextEditsToPreviewModel(e.uri);
    this._disposables.add(It.debounce(this._operations.checked.onDidChange, (e, t) => t, agt)(e => {
      const t = this._operations.getUriOfEdit(e);
      this._applyTextEditsToPreviewModel(t);
    }));
  }
  async _applyTextEditsToPreviewModel(e) {
    const t = await this._getOrCreatePreviewModel(e),
      n = this._modelPreviewEdits.get(t.id);
    n && t.applyEdits(n);
    const i = await this._operations.getFileEdits(e),
      r = t.applyEdits(i, !0);
    this._modelPreviewEdits.set(t.id, r);
  }
  async _getOrCreatePreviewModel(e) {
    const t = this.asPreviewUri(e);
    let n = this._modelService.getModel(t);
    if (!n) {
      try {
        const i = await this._textModelResolverService.createModelReference(e),
          r = i.object.textEditorModel;
        n = this._modelService.createModel(Gyn(r.createSnapshot()), this._languageService.createById(r.getLanguageId()), t), i.dispose();
      } catch {
        n = this._modelService.createModel("", this._languageService.createByFilepathOrFirstLine(t), t);
      }
      queueMicrotask(async () => {
        await vV(this._textModelResolverService.createModelReference(n.uri), this._disposables);
      });
    }
    return n;
  }
  async provideTextContent(e) {
    return e.toString() === IFe.emptyPreview.toString() ? this._modelService.createModel("", null, e) : (await this._ready, this._modelService.getModel(e));
  }
};
IFe.Schema = "vscode-bulkeditpreview-editor", IFe.emptyPreview = Ae.from({
  scheme: IFe.Schema,
  fragment: "empty"
}), IFe = re([C(1, gc), C(2, yc), C(3, wc)], IFe), I(), jl(), Ky(), Pve(), rr(), Jt(), we(), Av(), Wi(), ut(), xu(), Cse(), Ui(), us(), Ar(), Ls(), Qt(), jT(), nt(), eF();
var Bme = class {
    constructor(e, t) {
      this.parent = e, this.category = t;
    }
    isChecked() {
      const e = this.parent;
      let t = !0;
      for (const n of this.category.fileOperations) for (const i of n.originalEdits.values()) t = t && e.checked.isChecked(i);
      return t;
    }
    setChecked(e) {
      const t = this.parent;
      for (const n of this.category.fileOperations) for (const i of n.originalEdits.values()) t.checked.updateChecked(i, e);
    }
  },
  Ume = class {
    constructor(e, t) {
      this.parent = e, this.edit = t;
    }
    isChecked() {
      const e = this.parent instanceof Bme ? this.parent.parent : this.parent;
      let t = !0;
      this.edit.type === 1 && (t = !this.edit.textEdits.every(n => !e.checked.isChecked(n.textEdit)));
      for (const n of this.edit.originalEdits.values()) n instanceof KM && (t = t && e.checked.isChecked(n));
      if (this.parent instanceof Bme && this.edit.type === 1) {
        for (const n of e.categories) for (const i of n.fileOperations) if (i.uri.toString() === this.edit.uri.toString()) for (const r of i.originalEdits.values()) r instanceof KM && (t = t && e.checked.isChecked(r));
      }
      return t;
    }
    setChecked(e) {
      const t = this.parent instanceof Bme ? this.parent.parent : this.parent;
      for (const n of this.edit.originalEdits.values()) t.checked.updateChecked(n, e);
      if (this.parent instanceof Bme && this.edit.type !== 1) {
        for (const n of t.categories) for (const i of n.fileOperations) if (i.uri.toString() === this.edit.uri.toString()) for (const r of i.originalEdits.values()) t.checked.updateChecked(r, e);
      }
    }
    isDisabled() {
      if (this.parent instanceof Bme && this.edit.type === 1) {
        const e = this.parent.parent;
        let t = !0;
        for (const n of e.categories) for (const i of n.fileOperations) if (i.uri.toString() === this.edit.uri.toString()) for (const r of i.originalEdits.values()) r instanceof KM && (t = t && e.checked.isChecked(r));
        return !t;
      }
      return !1;
    }
  },
  pje = class {
    constructor(e, t, n, i, r, s, o) {
      this.parent = e, this.idx = t, this.edit = n, this.prefix = i, this.selecting = r, this.inserting = s, this.suffix = o;
    }
    isChecked() {
      let e = this.parent.parent;
      return e instanceof Bme && (e = e.parent), e.checked.isChecked(this.edit.textEdit);
    }
    setChecked(e) {
      let t = this.parent.parent;
      if (t instanceof Bme && (t = t.parent), t.checked.updateChecked(this.edit.textEdit, e), e) for (const n of this.parent.edit.originalEdits.values()) n instanceof KM && t.checked.updateChecked(n, e);
    }
    isDisabled() {
      return this.parent.isDisabled();
    }
  },
  BEa = class {
    constructor(e, t) {
      this._textModelService = e, this._instantiationService = t, this.groupByFile = !0;
    }
    hasChildren(e) {
      return e instanceof Ume ? e.edit.textEdits.length > 0 : !(e instanceof pje);
    }
    async getChildren(e) {
      if (e instanceof xZn) return this.groupByFile ? e.fileOperations.map(t => new Ume(e, t)) : e.categories.map(t => new Bme(e, t));
      if (e instanceof Bme) return Array.from(e.category.fileOperations, t => new Ume(e, t));
      if (e instanceof Ume && e.edit.textEdits.length > 0) {
        let t, n;
        try {
          const r = await this._textModelService.createModelReference(e.edit.uri);
          t = r.object.textEditorModel, n = r;
        } catch {
          t = this._instantiationService.createInstance(wD, "", ky, wD.DEFAULT_CREATION_OPTIONS, null, !1, !1), n = t;
        }
        const i = e.edit.textEdits.map((r, s) => {
          const o = t.validateRange(r.textEdit.textEdit.range),
            a = t.tokenization.getLineTokens(o.startLineNumber);
          let c = 23;
          for (let h = a.findTokenIndexAtOffset(o.startColumn - 1) - 1; c < 50 && h >= 0; h--) c = o.startColumn - a.getStartOffset(h);
          const l = t.tokenization.getLineTokens(o.endLineNumber);
          let u = 0;
          for (let h = l.findTokenIndexAtOffset(o.endColumn - 1); u < 50 && h < l.getCount(); h++) u += l.getEndOffset(h) - l.getStartOffset(h);
          return new pje(e, s, r, t.getValueInRange(new _t(o.startLineNumber, o.startColumn - c, o.startLineNumber, o.startColumn)), t.getValueInRange(o), r.textEdit.textEdit.insertAsSnippet ? Lae.asInsertText(r.textEdit.textEdit.text) : r.textEdit.textEdit.text, t.getValueInRange(new _t(o.endLineNumber, o.endColumn, o.endLineNumber, o.endColumn + u)));
        });
        return n.dispose(), i;
      }
      return [];
    }
  };
BEa = re([C(0, wc), C(1, wt)], BEa);
var Tyk = class {
  compare(e, t) {
    return e instanceof Ume && t instanceof Ume ? tNm(e.edit, t.edit) : e instanceof pje && t instanceof pje ? _t.compareRangesUsingStarts(e.edit.textEdit.textEdit.range, t.edit.textEdit.textEdit.range) : 0;
  }
};
function tNm(e, t) {
  return k5(e.uri.toString(), t.uri.toString());
}
var UEa = class {
  constructor(e) {
    this._labelService = e;
  }
  getWidgetAriaLabel() {
    return k(4877, null);
  }
  getRole(e) {
    return "checkbox";
  }
  getAriaLabel(e) {
    if (e instanceof Ume) {
      if (e.edit.textEdits.length > 0) return e.edit.type & 8 && e.edit.newUri ? k(4878, null, this._labelService.getUriLabel(e.edit.uri, {
        relative: !0
      }), this._labelService.getUriLabel(e.edit.newUri, {
        relative: !0
      })) : e.edit.type & 2 ? k(4879, null, this._labelService.getUriLabel(e.edit.uri, {
        relative: !0
      })) : e.edit.type & 4 ? k(4880, null, this._labelService.getUriLabel(e.edit.uri, {
        relative: !0
      })) : k(4881, null, this._labelService.getUriLabel(e.edit.uri, {
        relative: !0
      }));
      if (e.edit.type & 8 && e.edit.newUri) return k(4882, null, this._labelService.getUriLabel(e.edit.uri, {
        relative: !0
      }), this._labelService.getUriLabel(e.edit.newUri, {
        relative: !0
      }));
      if (e.edit.type & 2) return k(4883, null, this._labelService.getUriLabel(e.edit.uri, {
        relative: !0
      }));
      if (e.edit.type & 4) return k(4884, null, this._labelService.getUriLabel(e.edit.uri, {
        relative: !0
      }));
    }
    if (e instanceof pje) {
      if (e.selecting.length > 0 && e.inserting.length > 0) return k(4885, null, e.edit.textEdit.textEdit.range.startLineNumber, e.selecting, e.inserting);
      if (e.selecting.length > 0 && e.inserting.length === 0) return k(4886, null, e.edit.textEdit.textEdit.range.startLineNumber, e.selecting);
      if (e.selecting.length === 0 && e.inserting.length > 0) return k(4887, null, e.edit.textEdit.textEdit.range.startLineNumber, e.selecting);
    }
    return null;
  }
};
UEa = re([C(0, pc)], UEa);
var Eyk = class {
    getId(e) {
      return e instanceof Ume ? e.edit.uri + (e.parent instanceof Bme ? JSON.stringify(e.parent.category.metadata) : "") : e instanceof pje ? e.parent.edit.uri.toString() + e.idx : JSON.stringify(e.category.metadata);
    }
  },
  Iyk = class {
    constructor(e) {
      e.classList.add("category"), this.icon = document.createElement("div"), e.appendChild(this.icon), this.label = new oG(e);
    }
  },
  wrn = class {
    constructor(e) {
      this._themeService = e, this.templateId = wrn.id;
    }
    renderTemplate(e) {
      return new Iyk(e);
    }
    renderElement(e, t, n) {
      n.icon.style.setProperty("--background-dark", null), n.icon.style.setProperty("--background-light", null), n.icon.style.color = "";
      const {
        metadata: i
      } = e.element.category;
      if (Ft.isThemeIcon(i.iconPath)) {
        const r = Ft.asClassName(i.iconPath);
        n.icon.className = r ? `theme-icon ${r}` : "", n.icon.style.color = i.iconPath.color ? this._themeService.getColorTheme().getColor(i.iconPath.color.id)?.toString() ?? "" : "";
      } else Ae.isUri(i.iconPath) ? (n.icon.className = "uri-icon", n.icon.style.setProperty("--background-dark", PE(i.iconPath)), n.icon.style.setProperty("--background-light", PE(i.iconPath))) : i.iconPath && (n.icon.className = "uri-icon", n.icon.style.setProperty("--background-dark", PE(i.iconPath.dark)), n.icon.style.setProperty("--background-light", PE(i.iconPath.light)));
      n.label.setLabel(i.label, i.description, {
        descriptionMatches: LE(e.filterData)
      });
    }
    disposeTemplate(e) {
      e.label.dispose();
    }
  };
wrn.id = "CategoryElementRenderer", wrn = re([C(0, Gr)], wrn);
var $Ea = class {
  constructor(e, t, n) {
    this._labelService = n, this._disposables = new We(), this._localDisposables = new We(), this._checkbox = document.createElement("input"), this._checkbox.className = "edit-checkbox", this._checkbox.type = "checkbox", this._checkbox.setAttribute("role", "checkbox"), e.appendChild(this._checkbox), this._label = t.create(e, {
      supportHighlights: !0
    }), this._details = document.createElement("span"), this._details.className = "details", e.appendChild(this._details);
  }
  dispose() {
    this._localDisposables.dispose(), this._disposables.dispose(), this._label.dispose();
  }
  set(e, t) {
    if (this._localDisposables.clear(), this._checkbox.checked = e.isChecked(), this._checkbox.disabled = e.isDisabled(), this._localDisposables.add(Yt(this._checkbox, "change", () => {
      e.setChecked(this._checkbox.checked);
    })), e.edit.type & 8 && e.edit.newUri) this._label.setResource({
      resource: e.edit.uri,
      name: k(4888, null, this._labelService.getUriLabel(e.edit.uri, {
        relative: !0
      }), this._labelService.getUriLabel(e.edit.newUri, {
        relative: !0
      }))
    }, {
      fileDecorations: {
        colors: !0,
        badges: !1
      }
    }), this._details.innerText = k(4889, null);else {
      const n = {
        matches: LE(t),
        fileKind: Mg.FILE,
        fileDecorations: {
          colors: !0,
          badges: !1
        },
        extraClasses: []
      };
      e.edit.type & 2 ? this._details.innerText = k(4890, null) : e.edit.type & 4 ? (this._details.innerText = k(4891, null), n.extraClasses.push("delete")) : this._details.innerText = "", this._label.setFile(e.edit.uri, n);
    }
  }
};
$Ea = re([C(2, pc)], $Ea);
var Crn = class {
  constructor(e, t) {
    this._resourceLabels = e, this._labelService = t, this.templateId = Crn.id;
  }
  renderTemplate(e) {
    return new $Ea(e, this._resourceLabels, this._labelService);
  }
  renderElement(e, t, n) {
    n.set(e.element, e.filterData);
  }
  disposeTemplate(e) {
    e.dispose();
  }
};
Crn.id = "FileElementRenderer", Crn = re([C(1, pc)], Crn);
var HEa = class {
  constructor(e, t) {
    this._themeService = t, this._disposables = new We(), this._localDisposables = new We(), e.classList.add("textedit"), this._checkbox = document.createElement("input"), this._checkbox.className = "edit-checkbox", this._checkbox.type = "checkbox", this._checkbox.setAttribute("role", "checkbox"), e.appendChild(this._checkbox), this._icon = document.createElement("div"), e.appendChild(this._icon), this._label = this._disposables.add(new nT(e));
  }
  dispose() {
    this._localDisposables.dispose(), this._disposables.dispose();
  }
  set(e) {
    this._localDisposables.clear(), this._localDisposables.add(Yt(this._checkbox, "change", a => {
      e.setChecked(this._checkbox.checked), a.preventDefault();
    })), e.parent.isChecked() ? (this._checkbox.checked = e.isChecked(), this._checkbox.disabled = e.isDisabled()) : (this._checkbox.checked = e.isChecked(), this._checkbox.disabled = e.isDisabled());
    let t = "";
    t += e.prefix, t += e.selecting, t += e.inserting, t += e.suffix;
    const n = {
        start: e.prefix.length,
        end: e.prefix.length + e.selecting.length,
        extraClasses: ["remove"]
      },
      i = {
        start: n.end,
        end: n.end + e.inserting.length,
        extraClasses: ["insert"]
      };
    let r;
    const {
      metadata: s
    } = e.edit.textEdit;
    s && s.description ? r = k(4892, null, s.label, s.description) : s && (r = s.label);
    const o = s?.iconPath;
    if (!o) this._icon.style.display = "none";else if (this._icon.style.display = "block", this._icon.style.setProperty("--background-dark", null), this._icon.style.setProperty("--background-light", null), Ft.isThemeIcon(o)) {
      const a = Ft.asClassName(o);
      this._icon.className = a ? `theme-icon ${a}` : "", this._icon.style.color = o.color ? this._themeService.getColorTheme().getColor(o.color.id)?.toString() ?? "" : "";
    } else Ae.isUri(o) ? (this._icon.className = "uri-icon", this._icon.style.setProperty("--background-dark", PE(o)), this._icon.style.setProperty("--background-light", PE(o))) : (this._icon.className = "uri-icon", this._icon.style.setProperty("--background-dark", PE(o.dark)), this._icon.style.setProperty("--background-light", PE(o.light)));
    this._label.set(t, [n, i], r, !0), this._icon.title = r || "";
  }
};
HEa = re([C(1, Gr)], HEa);
var Trn = class {
  constructor(e) {
    this._themeService = e, this.templateId = Trn.id;
  }
  renderTemplate(e) {
    return new HEa(e, this._themeService);
  }
  renderElement({
    element: e
  }, t, n) {
    n.set(e);
  }
  disposeTemplate(e) {
    e.dispose();
  }
};
Trn.id = "TextEditElementRenderer", Trn = re([C(0, Gr)], Trn);
var xyk = class {
    getHeight() {
      return 23;
    }
    getTemplateId(e) {
      return e instanceof Ume ? Crn.id : e instanceof pje ? Trn.id : wrn.id;
    }
  },
  Ayk = class {
    getKeyboardNavigationLabel(e) {
      if (e instanceof Ume) return _o(e.edit.uri);
      if (e instanceof Bme) return e.category.metadata.label;
    }
  };
$i();