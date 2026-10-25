var Z2 = class extends nJt {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
    super({
      providedId: e.viewType,
      viewType: e.viewType,
      name: "",
      iconPath: e.iconPath
    }, t, i, r), this.instantiationService = s, this.labelService = o, this.customEditorService = a, this.fileDialogService = c, this.undoRedoService = l, this.fileService = u, this.filesConfigurationService = h, this.editorGroupsService = p, this.layoutService = g, this.customEditorLabelService = f, this._editorName = void 0, this._shortDescription = void 0, this._mediumDescription = void 0, this._longDescription = void 0, this._shortTitle = void 0, this._mediumTitle = void 0, this._longTitle = void 0, this._editorResource = e.resource, this.oldResource = n.oldResource, this._defaultDirtyState = n.startsDirty, this._backupId = n.backupId, this._untitledDocumentData = n.untitledDocumentData, this.registerListeners();
  }
  static create(e, t, n, i, r) {
    return e.invokeFunction(s => {
      const o = s.get(Qrt).getValue(t),
        a = o ? Ai.fromString(o) : void 0,
        c = s.get(Hae).createWebviewOverlay({
          providedViewType: n,
          title: void 0,
          options: {
            customClasses: r?.customClasses
          },
          contentOptions: {},
          extension: void 0
        }),
        l = e.createInstance(Z2, {
          resource: t,
          viewType: n,
          iconPath: r?.iconPath
        }, c, {
          untitledDocumentData: a,
          oldResource: r?.oldResource
        });
      return typeof i < "u" && l.updateGroup(i), l;
    });
  }
  get resource() {
    return this._editorResource;
  }
  registerListeners() {
    this._register(this.labelService.onDidChangeFormatters(e => this.onLabelEvent(e.scheme))), this._register(this.fileService.onDidChangeFileSystemProviderRegistrations(e => this.onLabelEvent(e.scheme))), this._register(this.fileService.onDidChangeFileSystemProviderCapabilities(e => this.onLabelEvent(e.scheme))), this._register(this.customEditorLabelService.onDidChange(() => this.updateLabel())), this._register(this.filesConfigurationService.onDidChangeReadonly(() => this._onDidChangeCapabilities.fire()));
  }
  onLabelEvent(e) {
    e === this.resource.scheme && this.updateLabel();
  }
  updateLabel() {
    this._editorName = void 0, this._shortDescription = void 0, this._mediumDescription = void 0, this._longDescription = void 0, this._shortTitle = void 0, this._mediumTitle = void 0, this._longTitle = void 0, this._onDidChangeLabel.fire();
  }
  get typeId() {
    return Z2.typeId;
  }
  get editorId() {
    return this.viewType;
  }
  get capabilities() {
    let e = 0;
    return e |= 128, this.customEditorService.getCustomEditorCapabilities(this.viewType)?.supportsMultipleEditorsPerDocument || (e |= 8), this._modelRef ? this._modelRef.object.isReadonly() && (e |= 2) : this.filesConfigurationService.isReadonly(this.resource) && (e |= 2), this.resource.scheme === ft.untitled && (e |= 4), e;
  }
  getName() {
    return typeof this._editorName != "string" && (this._editorName = this.customEditorLabelService.getName(this.resource) ?? du(this.labelService.getUriLabel(this.resource))), this._editorName;
  }
  getDescription(e = 1) {
    switch (e) {
      case 0:
        return this.shortDescription;
      case 2:
        return this.longDescription;
      case 1:
      default:
        return this.mediumDescription;
    }
  }
  get shortDescription() {
    return typeof this._shortDescription != "string" && (this._shortDescription = this.labelService.getUriBasenameLabel(fl(this.resource))), this._shortDescription;
  }
  get mediumDescription() {
    return typeof this._mediumDescription != "string" && (this._mediumDescription = this.labelService.getUriLabel(fl(this.resource), {
      relative: !0
    })), this._mediumDescription;
  }
  get longDescription() {
    return typeof this._longDescription != "string" && (this._longDescription = this.labelService.getUriLabel(fl(this.resource))), this._longDescription;
  }
  get shortTitle() {
    return typeof this._shortTitle != "string" && (this._shortTitle = this.getName()), this._shortTitle;
  }
  get mediumTitle() {
    return typeof this._mediumTitle != "string" && (this._mediumTitle = this.labelService.getUriLabel(this.resource, {
      relative: !0
    })), this._mediumTitle;
  }
  get longTitle() {
    return typeof this._longTitle != "string" && (this._longTitle = this.labelService.getUriLabel(this.resource)), this._longTitle;
  }
  getTitle(e) {
    switch (e) {
      case 0:
        return this.shortTitle;
      case 2:
        return this.longTitle;
      default:
      case 1:
        return this.mediumTitle;
    }
  }
  matches(e) {
    return super.matches(e) ? !0 : this === e || e instanceof Z2 && this.viewType === e.viewType && xc(this.resource, e.resource);
  }
  copy() {
    return Z2.create(this.instantiationService, this.resource, this.viewType, this.group, {
      customClasses: this.webview.options.customClasses,
      iconPath: this.iconPath
    });
  }
  isReadonly() {
    return this._modelRef ? this._modelRef.object.isReadonly() : this.filesConfigurationService.isReadonly(this.resource);
  }
  isDirty() {
    return this._modelRef ? this._modelRef.object.isDirty() : !!this._defaultDirtyState;
  }
  async save(e, t) {
    if (!this._modelRef) return;
    const n = await this._modelRef.object.saveCustomEditor(t);
    if (n) return xc(n, this.resource) ? this : {
      resource: n
    };
  }
  async saveAs(e, t) {
    if (!this._modelRef) return;
    const n = this._editorResource,
      i = await this.fileDialogService.pickFileToSave(n, t?.availableFileSystems);
    if (i && (await this._modelRef.object.saveCustomEditorAs(this._editorResource, i, t))) return (await this.rename(e, i))?.editor;
  }
  async revert(e, t) {
    if (this._modelRef) return this._modelRef.object.revert(t);
    this._defaultDirtyState = !1, this._onDidChangeDirty.fire();
  }
  async resolve() {
    if (await super.resolve(), this.isDisposed()) return null;
    if (!this._modelRef) {
      const e = this.capabilities;
      this._modelRef = this._register(al(await this.customEditorService.models.tryRetain(this.resource, this.viewType))), this._register(this._modelRef.object.onDidChangeDirty(() => this._onDidChangeDirty.fire())), this._register(this._modelRef.object.onDidChangeReadonly(() => this._onDidChangeCapabilities.fire())), this._untitledDocumentData && (this._defaultDirtyState = !0), this.isDirty() && this._onDidChangeDirty.fire(), this.capabilities !== e && this._onDidChangeCapabilities.fire();
    }
    return null;
  }
  async rename(e, t) {
    return {
      editor: {
        resource: t
      }
    };
  }
  undo() {
    return al(this._modelRef), this.undoRedoService.undo(this.resource);
  }
  redo() {
    return al(this._modelRef), this.undoRedoService.redo(this.resource);
  }
  onMove(e) {
    this._moveHandler = e;
  }
  transfer(e) {
    if (super.transfer(e)) return e._moveHandler = this._moveHandler, this._moveHandler = void 0, e;
  }
  get backupId() {
    return this._modelRef ? this._modelRef.object.backupId : this._backupId;
  }
  get untitledDocumentData() {
    return this._untitledDocumentData;
  }
  toUntyped() {
    return {
      resource: this.resource,
      options: {
        override: this.viewType
      }
    };
  }
  claim(e, t, n) {
    if (this.doCanMove(t.vscodeWindowId) !== !0) throw e6t(k(5372, null), [uh({
      id: "openInOriginalWindow",
      label: k(5373, null),
      run: async () => {
        const i = this.editorGroupsService.getPart(this.layoutService.getContainer(Ii(this.webview.container).window));
        this.editorGroupsService.getPart(this.layoutService.getContainer(t.window)).activeGroup.moveEditor(this, i.activeGroup);
      }
    })], {
      forceMessage: !0
    });
    return super.claim(e, t, n);
  }
  canMove(e, t) {
    const n = this.editorGroupsService.getGroup(t);
    if (n) {
      const i = this.doCanMove(n.windowId);
      if (typeof i == "string") return i;
    }
    return super.canMove(e, t);
  }
  doCanMove(e) {
    return this.isModified() && this._modelRef?.object.canHotExit === !1 && Ii(this.webview.container).vscodeWindowId !== e ? k(5374, null, this.getName()) : !0;
  }
};
Z2.typeId = "workbench.editors.webviewEditor", Z2 = re([C(3, Gr), C(4, nxt), C(5, wt), C(6, pc), C(7, Dvr), C(8, Uf), C(9, qP), C(10, Mi), C(11, Zw), C(12, ys), C(13, Vc), C(14, iae)], Z2), I(), Ct(), ga(), Ui(), jT(), jl(), Sn(), jc(), nt(), Bx(), I(), Ct(), we(), nt();
var TZo = vn("IInteractiveDocumentService"),
  t9b = class extends Ee {
    constructor() {
      super(), this._onWillAddInteractiveDocument = this._register(new be()), this.onWillAddInteractiveDocument = this._onWillAddInteractiveDocument.event, this._onWillRemoveInteractiveDocument = this._register(new be()), this.onWillRemoveInteractiveDocument = this._onWillRemoveInteractiveDocument.event;
    }
    willCreateInteractiveDocument(e, t, n) {
      this._onWillAddInteractiveDocument.fire({
        notebookUri: e,
        inputUri: t,
        languageId: n
      });
    }
    willRemoveInteractiveDocument(e, t) {
      this._onWillRemoveInteractiveDocument.fire({
        notebookUri: e,
        inputUri: t
      });
    }
  };
I(), fkn(), we(), lc(), nt();
var mot = vn("IInteractiveHistoryService"),
  n9b = class extends Ee {
    constructor() {
      super(), this._history = new $c();
    }
    matchesCurrent(e, t) {
      const n = this._history.get(e);
      return n ? n.current() === t : !1;
    }
    addToHistory(e, t) {
      const n = this._history.get(e);
      if (!n) {
        this._history.set(e, new p9t([t], 50));
        return;
      }
      n.resetCursor(), n.add(t);
    }
    getPreviousValue(e) {
      return this._history.get(e)?.previous() ?? null;
    }
    getNextValue(e) {
      return this._history.get(e)?.next() ?? null;
    }
    replaceLast(e, t) {
      const n = this._history.get(e);
      if (n) n.replaceLast(t), n.resetCursor();else {
        this._history.set(e, new p9t([t], 50));
        return;
      }
    }
    clearHistory(e) {
      this._history.delete(e);
    }
    has(e) {
      return !!this._history.has(e);
    }
  };
dd(), ZZ(), zw();
var E9 = class extends p0 {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    const h = BC.getOrCreate(r, e, void 0, "interactive", {});
    super(), this._notebookService = c, this._fileDialogService = l, this.isScratchpad = u.getValue(Kr.InteractiveWindowPromptToSave) !== !0, this._notebookEditorInput = h, this._register(this._notebookEditorInput), this.name = n ?? E9.windowNames[e.path] ?? du(e.path, fD(e.path)), this._initLanguage = i, this._resource = e, this._inputResource = t, this._inputResolver = null, this._editorModelReference = null, this._inputModelRef = null, this._textModelService = s, this._interactiveDocumentService = o, this._historyService = a, this._registerListeners();
  }
  static create(e, t, n, i, r) {
    return e.createInstance(E9, t, n, i, r);
  }
  static setName(e, t) {
    t && (this.windowNames[e.path] = t);
  }
  get editorId() {
    return "interactive";
  }
  get typeId() {
    return E9.ID;
  }
  get language() {
    return this._inputModelRef?.object.textEditorModel.getLanguageId() ?? this._initLanguage;
  }
  get notebookEditorInput() {
    return this._notebookEditorInput;
  }
  get editorInputs() {
    return [this._notebookEditorInput];
  }
  get resource() {
    return this._resource;
  }
  get inputResource() {
    return this._inputResource;
  }
  get primary() {
    return this._notebookEditorInput;
  }
  _registerListeners() {
    const e = It.once(this.primary.onWillDispose);
    this._register(e(() => {
      this.isDisposed() || this.dispose();
    })), this._register(this.primary.onDidChangeDirty(() => this._onDidChangeDirty.fire())), this._register(this.primary.onDidChangeLabel(() => this._onDidChangeLabel.fire())), this._register(this.primary.onDidChangeCapabilities(() => this._onDidChangeCapabilities.fire()));
  }
  get capabilities() {
    return 6 | (this.isScratchpad ? 512 : 0);
  }
  async _resolveEditorModel() {
    return this._editorModelReference || (this._editorModelReference = await this._notebookEditorInput.resolve()), this._editorModelReference;
  }
  async resolve() {
    return this._editorModelReference ? this._editorModelReference : this._inputResolver ? this._inputResolver : (this._inputResolver = this._resolveEditorModel(), this._inputResolver);
  }
  async resolveInput(e) {
    if (this._inputModelRef) return this._inputModelRef.object.textEditorModel;
    const t = e ?? this._initLanguage ?? ky;
    return this._interactiveDocumentService.willCreateInteractiveDocument(this.resource, this.inputResource, t), this._inputModelRef = await this._textModelService.createModelReference(this.inputResource), this._inputModelRef.object.textEditorModel;
  }
  async save(e, t) {
    if (this._editorModelReference) return this.hasCapability(4) ? this.saveAs(e, t) : (await this._editorModelReference.save(t), this);
  }
  async saveAs(e, t) {
    if (!this._editorModelReference || !this._notebookService.getContributedNotebookType("interactive")) return;
    const i = this.getName() + ".ipynb",
      r = Zr(await this._fileDialogService.defaultFilePath(), i),
      s = await this._fileDialogService.pickFileToSave(r, t?.availableFileSystems);
    if (!s) return;
    const o = await this._editorModelReference.saveAs(s);
    return o && "resource" in o && o.resource && this._notebookService.getNotebookTextModel(o.resource)?.dispose(), o;
  }
  matches(e) {
    return super.matches(e) ? !0 : e instanceof E9 ? xc(this.resource, e.resource) && xc(this.inputResource, e.inputResource) : !1;
  }
  getName() {
    return this.name;
  }
  isDirty() {
    return this.isScratchpad ? !1 : this._editorModelReference?.isDirty() ?? !1;
  }
  isModified() {
    return this._editorModelReference?.isModified() ?? !1;
  }
  async revert(e, t) {
    this._editorModelReference && this._editorModelReference.isDirty() && (await this._editorModelReference.revert(t));
  }
  dispose() {
    this._editorModelReference?.revert({
      soft: !0
    }), this._notebookEditorInput?.dispose(), this._editorModelReference?.dispose(), this._editorModelReference = null, this._interactiveDocumentService.willRemoveInteractiveDocument(this.resource, this.inputResource), this._inputModelRef?.dispose(), this._inputModelRef = null, super.dispose();
  }
  get historyService() {
    return this._historyService;
  }
};
E9.windowNames = {}, E9.ID = "workbench.input.interactive", E9 = re([C(4, wt), C(5, wc), C(6, TZo), C(7, mot), C(8, P_), C(9, Uf), C(10, qt)], E9), I(), qC(), Ya(), Ui(), Ir(), L_(), ut(), Sn(), Wi(), nt(), xu(), Nc(), ipe(), hHe(), I(), qC(), ii(), Ct(), we(), Ya(), Ui(), Zp(), Gl(), jl(), ut(), jc(), nt(), Vn(), Nc(), YEe(), I(), I(), br(), ii(), aN(), rr();
var b3p = class nPt {
  constructor(t, n) {
    if (this.startLineNumber = t, this.lineCount = n, n < 0) throw new ld();
  }
  static join(t) {
    if (t.length === 0) return;
    let n = Number.MAX_SAFE_INTEGER,
      i = 0;
    for (const r of t) n = Math.min(n, r.startLineNumber), i = Math.max(i, r.startLineNumber + r.lineCount);
    return new nPt(n, i - n);
  }
  static fromLineNumbers(t, n) {
    return new nPt(t, n - t);
  }
  join(t) {
    return new nPt(Math.min(this.startLineNumber, t.startLineNumber), Math.max(this.endLineNumberExclusive, t.endLineNumberExclusive) - this.startLineNumber);
  }
  get endLineNumberExclusive() {
    return this.startLineNumber + this.lineCount;
  }
  get isEmpty() {
    return this.lineCount === 0;
  }
  touches(t) {
    return this.endLineNumberExclusive >= t.startLineNumber && t.endLineNumberExclusive >= this.startLineNumber;
  }
  isAfter(t) {
    return this.startLineNumber >= t.endLineNumberExclusive;
  }
  isBefore(t) {
    return t.startLineNumber >= this.endLineNumberExclusive;
  }
  delta(t) {
    return new nPt(this.startLineNumber + t, this.lineCount);
  }
  toString() {
    return `[${this.startLineNumber},${this.endLineNumberExclusive})`;
  }
  equals(t) {
    return this.startLineNumber === t.startLineNumber && this.lineCount === t.lineCount;
  }
  contains(t) {
    return this.startLineNumber <= t && t < this.endLineNumberExclusive;
  }
  deltaEnd(t) {
    return new nPt(this.startLineNumber, this.lineCount + t);
  }
  deltaStart(t) {
    return new nPt(this.startLineNumber + t, this.lineCount - t);
  }
  getLines(t) {
    const n = new Array(this.lineCount);
    for (let i = 0; i < this.lineCount; i++) n[i] = t.getLineContent(this.startLineNumber + i);
    return n;
  }
  containsRange(t) {
    return this.startLineNumber <= t.startLineNumber && t.endLineNumberExclusive <= this.endLineNumberExclusive;
  }
  toRange() {
    return new _t(this.startLineNumber, 1, this.endLineNumberExclusive, 1);
  }
  toInclusiveRange() {
    if (!this.isEmpty) return new _t(this.startLineNumber, 1, this.endLineNumberExclusive - 1, Sy.MAX_SAFE_SMALL_INTEGER);
  }
  toInclusiveRangeOrEmpty() {
    return this.isEmpty ? new _t(this.startLineNumber, 1, this.startLineNumber, 1) : new _t(this.startLineNumber, 1, this.endLineNumberExclusive - 1, Sy.MAX_SAFE_SMALL_INTEGER);
  }
  intersects(t) {
    return this.startLineNumber <= t.endLineNumberExclusive && t.startLineNumber <= this.endLineNumberExclusive;
  }
};
b3p.compareByStart = OP(e => e.startLineNumber, b5);
var Uz = b3p,
  i9b = {
    start: "<<<<<<<",
    end: ">>>>>>>"
  };
I(), qC(), TD(), Sn(), I(), br(), HT(), qC(), ii(), rr(), I(), br(), ii(), we(), Ya(), Vn();
function r9b(e, t) {
  Object.entries(t).forEach(([n, i]) => {
    e.style.setProperty(n, s9b(i));
  });
}
function s9b(e) {
  return typeof e == "number" ? `${e}px` : e;
}
function EZo(e, t) {
  const n = new We();
  let i = [];
  return n.add(m9e({
    debugName: () => `Apply decorations from ${t.debugName}`
  }, r => {
    const s = t.read(r);
    e.changeDecorations(o => {
      i = o.deltaDecorations(i, s);
    });
  })), n.add({
    dispose: () => {
      e.changeDecorations(r => {
        i = r.deltaDecorations(i, []);
      });
    }
  }), n;
}
function* o9b(e, t, n) {
  const i = new Nfe(t);
  for (const r of e) {
    i.takeWhile(o => tee.isGreaterThan(n(r, o)));
    const s = i.takeWhile(o => tee.isNeitherLessOrGreaterThan(n(r, o)));
    yield {
      left: r,
      rights: s || []
    };
  }
}
function* y3p(e, t, n) {
  const i = new Nfe(t);
  for (const r of e) {
    const s = i.takeWhile(a => tee.isGreaterThan(n(r, a)));
    s && (yield {
      rights: s
    });
    const o = i.takeWhile(a => tee.isNeitherLessOrGreaterThan(n(r, a)));
    yield {
      left: r,
      rights: o || []
    };
  }
}
function S3p(...e) {
  return [].concat(...e);
}
function IZo(e, t) {
  return Object.assign(e, t);
}
function xZo(e, t) {
  const n = {};
  for (const i in e) n[i] = e[i];
  for (const i in t) {
    const r = t[i];
    typeof n[i] == "object" && r && typeof r == "object" ? n[i] = xZo(n[i], r) : n[i] = r;
  }
  return n;
}
var AZo = class {
  constructor(e, t) {
    this.key = e, this.storageService = t, this.hasValue = !1, this.value = void 0;
  }
  get() {
    if (!this.hasValue) {
      const e = this.storageService.get(this.key, 0);
      if (e !== void 0) try {
        this.value = JSON.parse(e);
      } catch (t) {
        Vr(t);
      }
      this.hasValue = !0;
    }
    return this.value;
  }
  set(e) {
    this.value = e, this.storageService.store(this.key, JSON.stringify(this.value), 0, 0);
  }
};
AZo = re([C(1, _n)], AZo), I(), br(), rr();
var vWn = class {
    constructor(e, t) {
      this.range = e, this.newLines = t;
    }
    equals(e) {
      return this.range.equals(e.range) && nh(this.newLines, e.newLines);
    }
    toEdits(e) {
      return new c9b([this]).toEdits(e);
    }
  },
  a9b = class {
    constructor(e, t) {
      this.range = e, this.newText = t;
    }
    equals(e) {
      return _t.equalsRange(this.range, e.range) && this.newText === e.newText;
    }
  },
  c9b = class {
    constructor(e) {
      this.edits = e;
    }
    toEdits(e) {
      return this.edits.map(t => t.range.endLineNumberExclusive <= e ? {
        range: new _t(t.range.startLineNumber, 1, t.range.endLineNumberExclusive, 1),
        text: t.newLines.map(n => n + `
`).join("")
      } : t.range.startLineNumber === 1 ? {
        range: new _t(1, 1, e, Number.MAX_SAFE_INTEGER),
        text: t.newLines.join(`
`)
      } : {
        range: new _t(t.range.startLineNumber - 1, Number.MAX_SAFE_INTEGER, e, Number.MAX_SAFE_INTEGER),
        text: t.newLines.map(n => `
` + n).join("")
      });
    }
  };
I(), ya(), lve();
function l9b(e, t) {
  return !(t.lineNumber < e.startLineNumber || t.lineNumber > e.endLineNumber || t.lineNumber === e.startLineNumber && t.column < e.startColumn || t.lineNumber === e.endLineNumber && t.column >= e.endColumn);
}
function Pvr(e) {
  return e.startLineNumber === e.endLineNumber ? new jP(0, e.endColumn - e.startColumn) : new jP(e.endLineNumber - e.startLineNumber, e.endColumn - 1);
}
function k3p(e, t) {
  return e.lineNumber === t.lineNumber ? new jP(0, t.column - e.column) : new jP(t.lineNumber - e.lineNumber, t.column - 1);
}
function RZo(e, t) {
  return t.lineCount === 0 ? new Yn(e.lineNumber, e.column + t.columnCount) : new Yn(e.lineNumber + t.lineCount, t.columnCount + 1);
}
function w3p(e, t) {
  return e.endLineNumber < t.startLineNumber || e.endLineNumber === t.startLineNumber && e.endColumn <= t.startColumn;
}
var oOe = class tcn {
    constructor(t, n) {
      this.inputRange = t, this.outputRange = n;
    }
    static join(t) {
      return t.reduce((n, i) => n ? n.join(i) : i, void 0);
    }
    extendInputRange(t) {
      if (!t.containsRange(this.inputRange)) throw new ld();
      const n = t.startLineNumber - this.inputRange.startLineNumber,
        i = t.endLineNumberExclusive - this.inputRange.endLineNumberExclusive;
      return new tcn(t, new Uz(this.outputRange.startLineNumber + n, this.outputRange.lineCount - n + i));
    }
    join(t) {
      return new tcn(this.inputRange.join(t.inputRange), this.outputRange.join(t.outputRange));
    }
    get resultingDeltaFromOriginalToModified() {
      return this.outputRange.endLineNumberExclusive - this.inputRange.endLineNumberExclusive;
    }
    toString() {
      return `${this.inputRange.toString()} -> ${this.outputRange.toString()}`;
    }
    addOutputLineDelta(t) {
      return new tcn(this.inputRange, this.outputRange.delta(t));
    }
    addInputLineDelta(t) {
      return new tcn(this.inputRange.delta(t), this.outputRange);
    }
    reverse() {
      return new tcn(this.outputRange, this.inputRange);
    }
  },
  got = class r8a {
    constructor(t, n) {
      this.lineRangeMappings = t, this.inputLineCount = n, nee(() => YRe(t, (i, r) => i.inputRange.isBefore(r.inputRange) && i.outputRange.isBefore(r.outputRange) && r.inputRange.startLineNumber - i.inputRange.endLineNumberExclusive === r.outputRange.startLineNumber - i.outputRange.endLineNumberExclusive));
    }
    static betweenOutputs(t, n, i) {
      const s = C3p.compute(t, n).map(o => new oOe(o.output1Range, o.output2Range));
      return new r8a(s, i);
    }
    project(t) {
      const n = Ure(this.lineRangeMappings, s => s.inputRange.startLineNumber <= t);
      if (!n) return new oOe(new Uz(t, 1), new Uz(t, 1));
      if (n.inputRange.contains(t)) return n;
      const i = new Uz(t, 1),
        r = new Uz(t + n.outputRange.endLineNumberExclusive - n.inputRange.endLineNumberExclusive, 1);
      return new oOe(i, r);
    }
    get outputLineCount() {
      const t = this.lineRangeMappings.at(-1),
        n = t ? t.outputRange.endLineNumberExclusive - t.inputRange.endLineNumberExclusive : 0;
      return this.inputLineCount + n;
    }
    reverse() {
      return new r8a(this.lineRangeMappings.map(t => t.reverse()), this.outputLineCount);
    }
  },
  C3p = class OQm {
    constructor(t, n, i, r, s) {
      this.inputRange = t, this.output1Range = n, this.output1LineMappings = i, this.output2Range = r, this.output2LineMappings = s;
    }
    static compute(t, n) {
      const i = OP(u => u.inputRange.startLineNumber, b5),
        r = S3p(t.map(u => ({
          source: 0,
          diff: u
        })), n.map(u => ({
          source: 1,
          diff: u
        }))).sort(OP(u => u.diff, i)),
        s = [new Array(), new Array()],
        o = [0, 0],
        a = new Array();
      function c(u) {
        const h = oOe.join(s[0]) || new oOe(u, u.delta(o[0])),
          p = oOe.join(s[1]) || new oOe(u, u.delta(o[1]));
        a.push(new OQm(l, h.extendInputRange(l).outputRange, s[0], p.extendInputRange(l).outputRange, s[1])), s[0] = [], s[1] = [];
      }
      let l;
      for (const u of r) {
        const h = u.diff.inputRange;
        l && !l.touches(h) && (c(l), l = void 0), o[u.source] = u.diff.resultingDeltaFromOriginalToModified, l = l ? l.join(h) : h, s[u.source].push(u.diff);
      }
      return l && c(l), a;
    }
    toString() {
      return `${this.output1Range} <- ${this.inputRange} -> ${this.output2Range}`;
    }
  },
  Lvr = class ZPr extends oOe {
    constructor(t, n, i, r, s) {
      super(t, i), this.inputTextModel = n, this.outputTextModel = r, this.rangeMappings = s || [new ixt(this.inputRange.toRange(), this.outputRange.toRange())];
    }
    static join(t) {
      return t.reduce((n, i) => n ? n.join(i) : i, void 0);
    }
    addOutputLineDelta(t) {
      return new ZPr(this.inputRange, this.inputTextModel, this.outputRange.delta(t), this.outputTextModel, this.rangeMappings.map(n => n.addOutputLineDelta(t)));
    }
    addInputLineDelta(t) {
      return new ZPr(this.inputRange.delta(t), this.inputTextModel, this.outputRange, this.outputTextModel, this.rangeMappings.map(n => n.addInputLineDelta(t)));
    }
    join(t) {
      return new ZPr(this.inputRange.join(t.inputRange), this.inputTextModel, this.outputRange.join(t.outputRange), this.outputTextModel);
    }
    getLineEdit() {
      return new vWn(this.inputRange, this.getOutputLines());
    }
    getReverseLineEdit() {
      return new vWn(this.outputRange, this.getInputLines());
    }
    getOutputLines() {
      return this.outputRange.getLines(this.outputTextModel);
    }
    getInputLines() {
      return this.inputRange.getLines(this.inputTextModel);
    }
  },
  ixt = class QPr {
    constructor(t, n) {
      this.inputRange = t, this.outputRange = n;
    }
    toString() {
      function t(n) {
        return `[${n.startLineNumber}:${n.startColumn}, ${n.endLineNumber}:${n.endColumn})`;
      }
      return `${t(this.inputRange)} -> ${t(this.outputRange)}`;
    }
    addOutputLineDelta(t) {
      return new QPr(this.inputRange, new _t(this.outputRange.startLineNumber + t, this.outputRange.startColumn, this.outputRange.endLineNumber + t, this.outputRange.endColumn));
    }
    addInputLineDelta(t) {
      return new QPr(new _t(this.inputRange.startLineNumber + t, this.inputRange.startColumn, this.inputRange.endLineNumber + t, this.inputRange.endColumn), this.outputRange);
    }
    reverse() {
      return new QPr(this.outputRange, this.inputRange);
    }
  },
  Nvr = class FQm {
    constructor(t, n) {
      this.rangeMappings = t, this.inputLineCount = n, nee(() => YRe(t, (i, r) => w3p(i.inputRange, r.inputRange) && w3p(i.outputRange, r.outputRange)));
    }
    project(t) {
      const n = Ure(this.rangeMappings, s => s.inputRange.getStartPosition().isBeforeOrEqual(t));
      if (!n) return new ixt(_t.fromPositions(t, t), _t.fromPositions(t, t));
      if (l9b(n.inputRange, t)) return n;
      const i = k3p(n.inputRange.getEndPosition(), t),
        r = RZo(n.outputRange.getEndPosition(), i);
      return new ixt(_t.fromPositions(t), _t.fromPositions(r));
    }
    projectRange(t) {
      const n = this.project(t.getStartPosition()),
        i = this.project(t.getEndPosition());
      return new ixt(n.inputRange.plusRange(i.inputRange), n.outputRange.plusRange(i.outputRange));
    }
    get outputLineCount() {
      const t = this.rangeMappings.at(-1),
        n = t ? t.outputRange.endLineNumber - t.inputRange.endLineNumber : 0;
      return this.inputLineCount + n;
    }
    reverse() {
      return new FQm(this.rangeMappings.map(t => t.reverse()), this.outputLineCount);
    }
  };
b$();
var Ovr = class {
  constructor(e, t) {
    this.editorWorkerService = e, this.configurationService = t, this.mergeAlgorithm = JW("mergeEditor.diffAlgorithm", "advanced", this.configurationService).map(n => n === "smart" ? "legacy" : n === "experimental" ? "advanced" : n);
  }
  async computeDiff(e, t, n) {
    const i = this.mergeAlgorithm.read(n),
      r = e.getVersionId(),
      s = t.getVersionId(),
      o = await this.editorWorkerService.computeDiff(e.uri, t.uri, {
        ignoreTrimWhitespace: !1,
        maxComputationTimeMs: 0,
        computeMoves: !1
      }, i);
    if (!o) throw new Error("Diff computation failed");
    if (e.isDisposed() || t.isDisposed()) return {
      diffs: null
    };
    const a = o.changes.map(u => new Lvr(T3p(u.original), e, T3p(u.modified), t, u.innerChanges?.map(h => u9b(h)))),
      c = e.getVersionId(),
      l = t.getVersionId();
    return r !== c || s !== l ? {
      diffs: null
    } : (nee(() => {
      for (const u of a) {
        const h = u.inputRange,
          p = u.outputRange,
          g = u.inputTextModel,
          f = u.outputTextModel;
        for (const v of u.rangeMappings) {
          let b = h.startLineNumber - 1 <= v.inputRange.startLineNumber && v.inputRange.endLineNumber <= h.endLineNumberExclusive;
          b && v.inputRange.startLineNumber === h.startLineNumber - 1 && (b = v.inputRange.endColumn >= g.getLineMaxColumn(v.inputRange.startLineNumber)), b && v.inputRange.endLineNumber === h.endLineNumberExclusive && (b = v.inputRange.endColumn === 1);
          let y = p.startLineNumber - 1 <= v.outputRange.startLineNumber && v.outputRange.endLineNumber <= p.endLineNumberExclusive;
          if (y && v.outputRange.startLineNumber === p.startLineNumber - 1 && (y = v.outputRange.endColumn >= f.getLineMaxColumn(v.outputRange.endLineNumber)), y && v.outputRange.endLineNumber === p.endLineNumberExclusive && (y = v.outputRange.endColumn === 1), !b || !y) return !1;
        }
      }
      return a.length === 0 || a[0].inputRange.startLineNumber === a[0].outputRange.startLineNumber && YRe(a, (u, h) => h.inputRange.startLineNumber - u.inputRange.endLineNumberExclusive === h.outputRange.startLineNumber - u.outputRange.endLineNumberExclusive && u.inputRange.endLineNumberExclusive < h.inputRange.startLineNumber && u.outputRange.endLineNumberExclusive < h.outputRange.startLineNumber);
    }), {
      diffs: a
    });
  }
};
Ovr = re([C(0, ZC), C(1, qt)], Ovr);
function T3p(e) {
  return new Uz(e.startLineNumber, e.length);
}
function u9b(e) {
  return new ixt(e.originalRange, e.modifiedRange);
}
I(), br(), ii(), Ya(), rr(), El(), ut(), zP(), YEe(), I(), br(), ii(), we(), I(), ii();
var MZo = class {
  constructor() {
    this._isOccupied = !1;
  }
  runExclusivelyOrSkip(e) {
    if (!this._isOccupied) {
      this._isOccupied = !0;
      try {
        e();
      } finally {
        this._isOccupied = !1;
      }
    }
  }
  runExclusivelyOrThrow(e) {
    if (this._isOccupied) throw new ld("ReentrancyBarrier: reentrant call detected!");
    this._isOccupied = !0;
    try {
      e();
    } finally {
      this._isOccupied = !1;
    }
  }
  get isOccupied() {
    return this._isOccupied;
  }
  makeExclusiveOrSkip(e) {
    return (...t) => {
      if (!this._isOccupied) {
        this._isOccupied = !0;
        try {
          return e(...t);
        } finally {
          this._isOccupied = !1;
        }
      }
    };
  }
};
Ya();
var DZo = class extends Ee {
  constructor(e, t, n) {
    super(), this.baseTextModel = e, this.textModel = t, this.diffComputer = n, this._recomputeCount = 0, this._state = Qo(this, 1), this._diffs = Qo(this, []), this._barrier = new MZo(), this._isDisposed = !1, this._isInitializing = !0;
    const i = bY("recompute");
    this._register(Kc(r => {
      i.read(r), this._recompute(r);
    })), this._register(e.onDidChangeContent(this._barrier.makeExclusiveOrSkip(() => {
      i.trigger(void 0);
    }))), this._register(t.onDidChangeContent(this._barrier.makeExclusiveOrSkip(() => {
      i.trigger(void 0);
    }))), this._register(en(() => {
      this._isDisposed = !0;
    }));
  }
  get isApplyingChange() {
    return this._barrier.isOccupied;
  }
  get state() {
    return this._state;
  }
  get diffs() {
    return this._diffs;
  }
  _recompute(e) {
    this._recomputeCount++;
    const t = this._recomputeCount;
    this._state.get() === 1 && (this._isInitializing = !0), Gh(i => {
      this._state.set(this._isInitializing ? 1 : 3, i, 0);
    }), this.diffComputer.computeDiff(this.baseTextModel, this.textModel, e).then(i => {
      this._isDisposed || t === this._recomputeCount && Gh(r => {
        i.diffs ? (this._state.set(2, r, 1), this._diffs.set(i.diffs, r, 1)) : this._state.set(4, r, 1), this._isInitializing = !1;
      });
    });
  }
  ensureUpToDate() {
    if (this.state.get() !== 2) throw new ld("Cannot remove diffs when the model is not up to date");
  }
  removeDiffs(e, t, n) {
    this.ensureUpToDate(), e.sort(OP(c => c.inputRange.startLineNumber, b5)), e.reverse();
    const i = this._diffs.get(),
      r = new Set(e);
    if (r.size !== e.length) throw new ld();
    const s = new Set(i);
    for (const c of e) if (!s.has(c)) throw new ld();
    for (const c of e) this._barrier.runExclusivelyOrThrow(() => {
      const l = c.getReverseLineEdit().toEdits(this.textModel.getLineCount());
      this.textModel.pushEditOperations(null, l, () => null, n);
    });
    let o = 0;
    const a = [];
    for (const c of i) r.has(c) ? o += c.inputRange.lineCount - c.outputRange.lineCount : a.push(o !== 0 ? c.addOutputLineDelta(o) : c);
    this._diffs.set(a, t, 0);
  }
  applyEditRelativeToOriginal(e, t, n) {
    this.ensureUpToDate();
    const i = new Lvr(e.range, this.baseTextModel, new Uz(e.range.startLineNumber, e.newLines.length), this.textModel);
    let r = !1,
      s = 0;
    const o = new Array();
    for (const a of this.diffs.get()) {
      if (a.inputRange.touches(e.range)) throw new ld("Edit must be conflict free.");
      a.inputRange.isAfter(e.range) ? (r || (r = !0, o.push(i.addOutputLineDelta(s))), o.push(a.addOutputLineDelta(e.newLines.length - e.range.lineCount))) : o.push(a), r || (s += a.outputRange.lineCount - a.inputRange.lineCount);
    }
    r || (r = !0, o.push(i.addOutputLineDelta(s))), this._barrier.runExclusivelyOrThrow(() => {
      const a = new vWn(e.range.delta(s), e.newLines).toEdits(this.textModel.getLineCount());
      this.textModel.pushEditOperations(null, a, () => null, n);
    }), this._diffs.set(o, t, 0);
  }
  findTouchingDiffs(e) {
    return this.diffs.get().filter(t => t.inputRange.touches(e));
  }
  getResultLine(e, t) {
    let n = 0;
    const i = t ? this.diffs.read(t) : this.diffs.get();
    for (const r of i) {
      if (r.inputRange.contains(e) || r.inputRange.endLineNumberExclusive === e) return r;
      if (r.inputRange.endLineNumberExclusive < e) n = r.resultingDeltaFromOriginalToModified;else break;
    }
    return e + n;
  }
  getResultLineRange(e, t) {
    let n = this.getResultLine(e.startLineNumber, t);
    typeof n != "number" && (n = n.outputRange.startLineNumber);
    let i = this.getResultLine(e.endLineNumberExclusive, t);
    return typeof i != "number" && (i = i.outputRange.endLineNumberExclusive), Uz.fromLineNumbers(n, i);
  }
};
I(), br(), ii(), Ls(), aN(), ya(), rr();