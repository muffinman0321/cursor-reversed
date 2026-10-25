var m3p = class qlt {
    constructor(t, n, i) {
      this.selections = t, this.options = n, this.visibleRanges = i;
    }
    static readFromEditor(t, n, i) {
      const r = qlt._readSelectionsFromCodeEditor(t, i),
        s = qlt._readOptionsFromCodeEditor(t, n, i),
        o = qlt._readVisibleRangesFromCodeEditor(t, i);
      return new qlt(r, s, o);
    }
    static _readSelectionsFromCodeEditor(t, n) {
      let i = null;
      return n && (i = n.getSelections()), !i && t && (i = t.selections), i || (i = [new Ja(1, 1, 1, 1)]), i;
    }
    static _readOptionsFromCodeEditor(t, n, i) {
      if (n.isDisposed()) {
        if (t) return t.options;
        throw new Error("No valid properties");
      }
      let r, s;
      if (i) {
        const a = i.getOptions(),
          c = a.get(69);
        r = a.get(28), s = c.renderType;
      } else t ? (r = t.options.cursorStyle, s = t.options.lineNumbers) : (r = x6.Line, s = 1);
      const o = n.getOptions();
      return {
        insertSpaces: o.insertSpaces,
        tabSize: o.tabSize,
        indentSize: o.indentSize,
        originalIndentSize: o.originalIndentSize,
        cursorStyle: r,
        lineNumbers: s
      };
    }
    static _readVisibleRangesFromCodeEditor(t, n) {
      return n ? n.getVisibleRanges() : [];
    }
    generateDelta(t, n) {
      const i = {
        options: null,
        selections: null,
        visibleRanges: null
      };
      return (!t || !qlt._selectionsEqual(t.selections, this.selections)) && (i.selections = {
        selections: this.selections,
        source: n ?? void 0
      }), (!t || !qlt._optionsEqual(t.options, this.options)) && (i.options = this.options), (!t || !qlt._rangesEqual(t.visibleRanges, this.visibleRanges)) && (i.visibleRanges = this.visibleRanges), i.selections || i.options || i.visibleRanges ? i : null;
    }
    static _selectionsEqual(t, n) {
      return nh(t, n, (i, r) => i.equalsSelection(r));
    }
    static _rangesEqual(t, n) {
      return nh(t, n, (i, r) => i.equalsRange(r));
    }
    static _optionsEqual(t, n) {
      return t && !n || !t && n ? !1 : !t && !n ? !0 : t.tabSize === n.tabSize && t.indentSize === n.indentSize && t.insertSpaces === n.insertSpaces && t.cursorStyle === n.cursorStyle && t.lineNumbers === n.lineNumbers;
    }
  },
  O5b = class {
    constructor(e, t, n, i, r, s, o) {
      this._modelListeners = new We(), this._codeEditorListeners = new We(), this._id = e, this._model = t, this._codeEditor = null, this._properties = null, this._focusTracker = i, this._mainThreadDocuments = r, this._modelService = s, this._clipboardService = o, this._onPropertiesChanged = new be(), this._modelListeners.add(this._model.onDidChangeOptions(a => {
        this._updatePropertiesNow(null);
      })), this.setCodeEditor(n), this._updatePropertiesNow(null);
    }
    dispose() {
      this._modelListeners.dispose(), this._codeEditor = null, this._codeEditorListeners.dispose();
    }
    _updatePropertiesNow(e) {
      this._setProperties(m3p.readFromEditor(this._properties, this._model, this._codeEditor), e);
    }
    _setProperties(e, t) {
      const n = e.generateDelta(this._properties, t);
      this._properties = e, n && this._onPropertiesChanged.fire(n);
    }
    getId() {
      return this._id;
    }
    getModel() {
      return this._model;
    }
    getCodeEditor() {
      return this._codeEditor;
    }
    hasCodeEditor(e) {
      return this._codeEditor === e;
    }
    setCodeEditor(e) {
      if (!this.hasCodeEditor(e) && (this._codeEditorListeners.clear(), this._codeEditor = e, this._codeEditor)) {
        this._codeEditorListeners.add(this._codeEditor.onDidChangeModel(() => {
          this.setCodeEditor(null);
        })), this._codeEditorListeners.add(this._codeEditor.onDidFocusEditorWidget(() => {
          this._focusTracker.onGainedFocus();
        })), this._codeEditorListeners.add(this._codeEditor.onDidBlurEditorWidget(() => {
          this._focusTracker.onLostFocus();
        }));
        let t = null;
        this._codeEditorListeners.add(this._mainThreadDocuments.onIsCaughtUpWithContentChanges(r => {
          if (r.toString() === this._model.uri.toString()) {
            const s = t;
            t = null, this._updatePropertiesNow(s);
          }
        }));
        const n = () => this._codeEditor && this._codeEditor.getModel() === this._model,
          i = r => {
            this._mainThreadDocuments.isCaughtUpWithContentChanges(this._model.uri) ? (t = null, this._updatePropertiesNow(r)) : t = r;
          };
        this._codeEditorListeners.add(this._codeEditor.onDidChangeCursorSelection(r => {
          n() && i(r.source);
        })), this._codeEditorListeners.add(this._codeEditor.onDidChangeConfiguration(r => {
          n() && i(null);
        })), this._codeEditorListeners.add(this._codeEditor.onDidLayoutChange(() => {
          n() && i(null);
        })), this._codeEditorListeners.add(this._codeEditor.onDidScrollChange(() => {
          n() && i(null);
        })), this._updatePropertiesNow(null);
      }
    }
    isVisible() {
      return !!this._codeEditor;
    }
    getProperties() {
      return this._properties;
    }
    get onPropertiesChanged() {
      return this._onPropertiesChanged.event;
    }
    setSelections(e) {
      if (this._codeEditor) {
        this._codeEditor.setSelections(e);
        return;
      }
      const t = e.map(Ja.liftSelection);
      this._setProperties(new m3p(t, this._properties.options, this._properties.visibleRanges), null);
    }
    _setIndentConfiguration(e) {
      const t = this._modelService.getCreationOptions(this._model.getLanguageId(), this._model.uri, this._model.isForSimpleWidget);
      if (e.tabSize === "auto" || e.insertSpaces === "auto") {
        let i = t.insertSpaces,
          r = t.tabSize;
        e.insertSpaces !== "auto" && typeof e.insertSpaces < "u" && (i = e.insertSpaces), e.tabSize !== "auto" && typeof e.tabSize < "u" && (r = e.tabSize), this._model.detectIndentation(i, r);
        return;
      }
      const n = {};
      typeof e.insertSpaces < "u" && (n.insertSpaces = e.insertSpaces), typeof e.tabSize < "u" && (n.tabSize = e.tabSize), typeof e.indentSize < "u" && (n.indentSize = e.indentSize), this._model.updateOptions(n);
    }
    setConfiguration(e) {
      if (this._setIndentConfiguration(e), !!this._codeEditor) {
        if (e.cursorStyle) {
          const t = QHg(e.cursorStyle);
          this._codeEditor.updateOptions({
            cursorStyle: t
          });
        }
        if (typeof e.lineNumbers < "u") {
          let t;
          switch (e.lineNumbers) {
            case 1:
              t = "on";
              break;
            case 2:
              t = "relative";
              break;
            case 3:
              t = "interval";
              break;
            default:
              t = "off";
          }
          this._codeEditor.updateOptions({
            lineNumbers: t
          });
        }
      }
    }
    setDecorations(e, t) {
      this._codeEditor && this._codeEditor.setDecorationsByType("exthost-api", e, t);
    }
    setDecorationsFast(e, t) {
      if (!this._codeEditor) return;
      const n = [];
      for (let i = 0, r = Math.floor(t.length / 4); i < r; i++) n[i] = new _t(t[4 * i], t[4 * i + 1], t[4 * i + 2], t[4 * i + 3]);
      this._codeEditor.setDecorationsByTypeFast(e, n);
    }
    revealRange(e, t) {
      if (this._codeEditor) switch (t) {
        case cWn.Default:
          this._codeEditor.revealRange(e, 0);
          break;
        case cWn.InCenter:
          this._codeEditor.revealRangeInCenter(e, 0);
          break;
        case cWn.InCenterIfOutsideViewport:
          this._codeEditor.revealRangeInCenterIfOutsideViewport(e, 0);
          break;
        case cWn.AtTop:
          this._codeEditor.revealRangeAtTop(e, 0);
          break;
        default:
          console.warn(`Unknown revealType: ${t}`);
          break;
      }
    }
    isFocused() {
      return this._codeEditor ? this._codeEditor.hasTextFocus() : !1;
    }
    matches(e) {
      return e ? e.getControl() === this._codeEditor : !1;
    }
    applyEdits(e, t, n) {
      if (this._model.getVersionId() !== e || !this._codeEditor) return !1;
      typeof n.setEndOfLine < "u" && this._model.pushEOL(n.setEndOfLine);
      const i = t.map(r => ({
        range: _t.lift(r.range),
        text: r.text,
        forceMoveMarkers: r.forceMoveMarkers
      }));
      return n.undoStopBefore && this._codeEditor.pushUndoStop(), this._codeEditor.executeEdits("MainThreadTextEditor", i), n.undoStopAfter && this._codeEditor.pushUndoStop(), !0;
    }
    async insertSnippet(e, t, n, i) {
      if (!this._codeEditor || !this._codeEditor.hasModel()) return !1;
      let r;
      if (Lae.guessNeedsClipboard(t)) {
        const c = new ikn(this._codeEditor, 5);
        if (r = await this._clipboardService.readText(), !c.validate(this._codeEditor)) return !1;
      }
      if (this._codeEditor.getModel().getVersionId() !== e) return !1;
      const o = Ew.get(this._codeEditor);
      if (!o) return !1;
      this._codeEditor.focus();
      const a = n.map(c => ({
        range: _t.lift(c),
        template: t
      }));
      return o.apply(a, {
        overwriteBefore: 0,
        overwriteAfter: 0,
        undoStopBefore: i.undoStopBefore,
        undoStopAfter: i.undoStopAfter,
        adjustWhitespace: !i.keepWhitespace,
        clipboardText: r
      }), !0;
    }
  };
I(), ii(), we(), bu(), Qt(), kd(), wi(), xD(), zEe(), $i(), Gc(), tf(), gL(), Dv(), Sn(), I(), lc(), nt(), Dg(), we(), TD(), ul(), jl(), Ab(), I(), ut(), nt(), Tm(), oc();
var gWn = vn("quickDiff"),
  rZo = Nt("editorGutter.modifiedBackground", {
    dark: "#1B81A8",
    light: "#2090D3",
    hcDark: "#1B81A8",
    hcLight: "#2090D3"
  }, k(9333, null)),
  sZo = Nt("editorGutter.addedBackground", {
    dark: "#487E02",
    light: "#48985D",
    hcDark: "#487E02",
    hcLight: "#48985D"
  }, k(9334, null)),
  oZo = Nt("editorGutter.deletedBackground", sse, k(9335, null)),
  aZo = Nt("minimapGutter.modifiedBackground", rZo, k(9336, null)),
  cZo = Nt("minimapGutter.addedBackground", sZo, k(9337, null)),
  g3p = Nt("minimapGutter.deletedBackground", oZo, k(9338, null)),
  lZo = Nt("editorOverviewRuler.modifiedForeground", pa(rZo, .6), k(9339, null)),
  Avr = Nt("editorOverviewRuler.addedForeground", pa(sZo, .6), k(9340, null)),
  uZo = Nt("editorOverviewRuler.deletedForeground", pa(oZo, .6), k(9341, null)),
  o_C = Nt("editorGutter.itemGlyphForeground", {
    dark: l1,
    light: l1,
    hcDark: Ri.black,
    hcLight: Ri.white
  }, k(9342, null)),
  a_C = Nt("editorGutter.itemBackground", {
    dark: z3t(WW, Fh),
    light: g2(z3t(WW, Fh), .05),
    hcDark: Ri.white,
    hcLight: Ri.black
  }, k(9343, null)),
  ext = (e => (e[e.Modify = 0] = "Modify", e[e.Add = 1] = "Add", e[e.Delete = 2] = "Delete", e))(ext || {});
function dZo(e) {
  return e.originalEndLineNumber === 0 ? 1 : e.modifiedEndLineNumber === 0 ? 2 : 0;
}
function F5b(e, t) {
  switch (t) {
    case 0:
      return e.getColor(rZo);
    case 1:
      return e.getColor(sZo);
    case 2:
      return e.getColor(oZo);
  }
}
function f3p(e, t) {
  let n = e.modifiedStartLineNumber - t.modifiedStartLineNumber;
  return n !== 0 || (n = e.modifiedEndLineNumber - t.modifiedEndLineNumber, n !== 0) || (n = e.originalStartLineNumber - t.originalStartLineNumber, n !== 0) ? n : e.originalEndLineNumber - t.originalEndLineNumber;
}
function B5b(e) {
  const t = e.modifiedEndLineNumber - e.modifiedStartLineNumber + 1,
    n = e.originalEndLineNumber - e.originalStartLineNumber + 1;
  return e.originalEndLineNumber === 0 ? t : e.modifiedEndLineNumber === 0 ? n : t + n;
}
function hZo(e) {
  return e.modifiedEndLineNumber === 0 ? e.modifiedStartLineNumber === 0 ? 1 : e.modifiedStartLineNumber : e.modifiedEndLineNumber;
}
function U5b(e, t) {
  return e === 1 && t.modifiedStartLineNumber === 0 && t.modifiedEndLineNumber === 0 ? !0 : e >= t.modifiedStartLineNumber && e <= (t.modifiedEndLineNumber || t.modifiedStartLineNumber);
}
gn(), cE(), br(), ii(), Ag(), WSn(), Sse(), Sn(), bp(), Ct();
var txt = vn("IQuickDiffModelService"),
  $5b = {
    algorithm: "legacy",
    maxComputationTimeMs: 1e3
  },
  pZo = class extends K5e {
    constructor(e) {
      super(), this._instantiationService = e;
    }
    createReferencedObject(e, t, n) {
      return this._instantiationService.createInstance(gZo, t, n);
    }
    destroyReferencedObject(e, t) {
      t.dispose();
    }
  };
pZo = re([C(0, wt)], pZo);
var mZo = class {
  constructor(e, t, n) {
    this.instantiationService = e, this.textFileService = t, this.uriIdentityService = n, this._references = this.instantiationService.createInstance(pZo);
  }
  createQuickDiffModelReference(e, t = $5b) {
    const n = this.textFileService.files.get(e);
    if (n?.isResolved()) return e = this.uriIdentityService.asCanonicalUri(e).with({
      query: JSON.stringify(t)
    }), this._references.acquire(e.toString(), n, t);
  }
};
mZo = re([C(0, wt), C(1, tm), C(2, xa)], mZo);
var gZo = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this.options = t, this.scmService = n, this.quickDiffService = i, this.editorWorkerService = r, this.configurationService = s, this.textModelResolverService = o, this.progressService = a, this._originalEditorModels = new $c(), this._originalEditorModelsDisposables = this._register(new We()), this._disposed = !1, this._quickDiffs = [], this._diffDelayer = new qO(200), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._changes = [], this._quickDiffChanges = new Map(), this._repositoryDisposables = new fo(), this._model = e, this._register(e.textEditorModel.onDidChangeContent(() => this.triggerDiff())), this._register(It.filter(s.onDidChangeConfiguration, c => c.affectsConfiguration("scm.diffDecorationsIgnoreTrimWhitespace") || c.affectsConfiguration("diffEditor.ignoreTrimWhitespace"))(this.triggerDiff, this)), this._register(n.onDidAddRepository(this.onDidAddRepository, this));
    for (const c of n.repositories) this.onDidAddRepository(c);
    this._register(this._model.onDidChangeEncoding(() => {
      this._diffDelayer.cancel(), this._quickDiffs = [], this._originalEditorModels.clear(), this._quickDiffsPromise = void 0, this.setChanges([], new Map()), this.triggerDiff();
    })), this._register(this.quickDiffService.onDidChangeQuickDiffProviders(() => this.triggerDiff())), this.triggerDiff();
  }
  get originalTextModels() {
    return ba.map(this._originalEditorModels.values(), e => e.textEditorModel);
  }
  get changes() {
    return this._changes;
  }
  get quickDiffChanges() {
    return this._quickDiffChanges;
  }
  get quickDiffs() {
    return this._quickDiffs;
  }
  getQuickDiffResults() {
    return this._quickDiffs.map(e => {
      const t = this.changes.filter(n => n.label === e.label);
      return {
        label: e.label,
        original: e.originalResource,
        modified: this._model.resource,
        changes: t.map(n => n.change),
        changes2: t.map(n => n.change2)
      };
    });
  }
  getDiffEditorModel(e) {
    const t = this._originalEditorModels.get(e);
    return t ? {
      modified: this._model.textEditorModel,
      original: t.textEditorModel
    } : void 0;
  }
  onDidAddRepository(e) {
    const t = new We();
    t.add(e.provider.onDidChangeResources(this.triggerDiff, this));
    const n = It.filter(this.scmService.onDidRemoveRepository, i => i === e);
    t.add(n(() => this._repositoryDisposables.deleteAndDispose(e))), this._repositoryDisposables.set(e, t), this.triggerDiff();
  }
  triggerDiff() {
    this._diffDelayer && this._diffDelayer.trigger(async () => {
      const e = await this.diff(),
        t = Array.from(this._originalEditorModels.values());
      !e || this._disposed || this._model.isDisposed() || t.some(n => n.isDisposed()) || this.setChanges(e.changes, e.mapChanges);
    }).catch(e => Vr(e));
  }
  setChanges(e, t) {
    const n = jes(this.changes, e, (i, r) => f3p(i.change, r.change));
    this._changes = e, this._quickDiffChanges = t, this._onDidChange.fire({
      changes: e,
      diff: n
    });
  }
  diff() {
    return this.progressService.withProgress({
      location: 3,
      delay: 250
    }, async () => {
      if (this._disposed || this._model.isDisposed()) return null;
      const e = await this.getQuickDiffsPromise();
      if (this._disposed || this._model.isDisposed() || e.length === 0) return Promise.resolve({
        changes: [],
        mapChanges: new Map()
      });
      const t = e.filter(a => this.editorWorkerService.canComputeDirtyDiff(a.originalResource, this._model.resource));
      if (t.length === 0) return Promise.resolve({
        changes: [],
        mapChanges: new Map()
      });
      const n = this.configurationService.getValue("scm.diffDecorationsIgnoreTrimWhitespace"),
        i = n === "inherit" ? this.configurationService.getValue("diffEditor.ignoreTrimWhitespace") : n !== "false",
        r = [];
      for (const a of t) {
        const c = await this._diff(a.originalResource, this._model.resource, i);
        if (c.changes && c.changes2 && c.changes.length === c.changes2.length) for (let l = 0; l < c.changes.length; l++) r.push({
          label: a.label,
          original: a.originalResource,
          modified: this._model.resource,
          change: c.changes[l],
          change2: c.changes2[l]
        });
      }
      const s = r.sort((a, c) => f3p(a.change, c.change)),
        o = new Map();
      for (let a = 0; a < s.length; a++) {
        const c = s[a].label;
        o.has(c) || o.set(c, []), o.get(c).push(a);
      }
      return {
        changes: s,
        mapChanges: o
      };
    });
  }
  async _diff(e, t, n) {
    const i = this.options.maxComputationTimeMs ?? Number.MAX_SAFE_INTEGER,
      r = await this.editorWorkerService.computeDiff(e, t, {
        computeMoves: !1,
        ignoreTrimWhitespace: n,
        maxComputationTimeMs: i
      }, this.options.algorithm);
    return {
      changes: r ? fnl(HSn.fromDiffResult(r)) : null,
      changes2: r?.changes ?? null
    };
  }
  getQuickDiffsPromise() {
    return this._quickDiffsPromise ? this._quickDiffsPromise : (this._quickDiffsPromise = this.getOriginalResource().then(async e => this._disposed ? [] : e.length === 0 ? (this._quickDiffs = [], this._originalEditorModels.clear(), []) : nh(this._quickDiffs, e, (t, n) => t.originalResource.toString() === n.originalResource.toString() && t.label === n.label) ? e : (this._quickDiffs = e, this._originalEditorModels.clear(), this._originalEditorModelsDisposables.clear(), (await Promise.all(e.map(async t => {
      try {
        const n = await this.textModelResolverService.createModelReference(t.originalResource);
        if (this._originalEditorModelsDisposables.isDisposed) return n.dispose(), [];
        if (this._originalEditorModels.set(t.originalResource, n.object), zhh(n.object)) {
          const i = this._model.getEncoding();
          i && n.object.setEncoding(i, 1);
        }
        return this._originalEditorModelsDisposables.add(n), this._originalEditorModelsDisposables.add(n.object.textEditorModel.onDidChangeContent(() => this.triggerDiff())), t;
      } catch {
        return [];
      }
    }))).flat())), this._quickDiffsPromise.finally(() => {
      this._quickDiffsPromise = void 0;
    }));
  }
  async getOriginalResource() {
    if (this._disposed) return Promise.resolve([]);
    const e = this._model.resource,
      t = this._model.textEditorModel ? xMe(this._model.textEditorModel) : void 0;
    return this.quickDiffService.getQuickDiffs(e, this._model.getLanguageId(), t);
  }
  findNextClosestChange(e, t = !0, n) {
    let i;
    !n && t && (i = this.quickDiffs.find(o => o.isSCM)?.label);
    const r = new Set(this.quickDiffs.filter(o => o.visible).map(o => o.label)),
      s = [];
    for (let o = 0; o < this.changes.length; o++) {
      if (n && this.changes[o].label !== n || !r.has(this.changes[o].label)) continue;
      const a = this.changes[o],
        c = s.length;
      if (t) {
        if (hZo(a.change) >= e) if (i && a.label !== i) s.push(o);else return o;
      } else if (a.change.modifiedStartLineNumber > e) return o;
      if (s.length > 0 && s.length === c) return s[0];
    }
    return s.length > 0 ? s[0] : 0;
  }
  findPreviousClosestChange(e, t = !0, n) {
    const i = new Set(this.quickDiffs.filter(r => r.visible).map(r => r.label));
    for (let r = this.changes.length - 1; r >= 0; r--) {
      if (n && this.changes[r].label !== n || !i.has(this.changes[r].label)) continue;
      const s = this.changes[r].change;
      if (t) {
        if (s.modifiedStartLineNumber <= e) return r;
      } else if (hZo(s) < e) return r;
    }
    return this.changes.length - 1;
  }
  dispose() {
    this._disposed = !0, this._quickDiffs = [], this._diffDelayer.cancel(), this._originalEditorModels.clear(), this._repositoryDisposables.dispose(), super.dispose();
  }
};
gZo = re([C(2, H0), C(3, gWn), C(4, ZC), C(5, qt), C(6, wc), C(7, Om)], gZo), Ya(), ul(), Ab(), br(), Ct();
var fWn = class {
  constructor(e, t, n, i, r, s, o, a) {
    this._editorLocator = e, this._codeEditorService = n, this._editorService = i, this._editorGroupService = r, this._configurationService = s, this._quickDiffModelService = o, this._uriIdentityService = a, this._toDispose = new We(), this._instanceId = String(++fWn.INSTANCE_COUNT), this._proxy = t.getProxy(og.ExtHostEditors), this._textEditorsListenersMap = Object.create(null), this._editorPositionData = null, this._toDispose.add(this._editorService.onDidVisibleEditorsChange(() => this._updateActiveAndVisibleTextEditors())), this._toDispose.add(this._editorGroupService.onDidRemoveGroup(() => this._updateActiveAndVisibleTextEditors())), this._toDispose.add(this._editorGroupService.onDidMoveGroup(() => this._updateActiveAndVisibleTextEditors())), this._registeredDecorationTypes = Object.create(null);
  }
  dispose() {
    Object.keys(this._textEditorsListenersMap).forEach(e => {
      Oo(this._textEditorsListenersMap[e]);
    }), this._textEditorsListenersMap = Object.create(null), this._toDispose.dispose();
    for (const e in this._registeredDecorationTypes) this._codeEditorService.removeDecorationType(e);
    this._registeredDecorationTypes = Object.create(null);
  }
  handleTextEditorAdded(e) {
    const t = e.getId(),
      n = [];
    n.push(e.onPropertiesChanged(r => {
      this._proxy.$acceptEditorPropertiesChanged(t, r);
    }));
    const i = this._getTextEditorDiffInformation(e, n);
    n.push(Kc(r => {
      const s = i.read(r);
      this._proxy.$acceptEditorDiffInformation(t, s);
    })), this._textEditorsListenersMap[t] = n;
  }
  handleTextEditorRemoved(e) {
    Oo(this._textEditorsListenersMap[e]), delete this._textEditorsListenersMap[e];
  }
  _updateActiveAndVisibleTextEditors() {
    const e = this._getTextEditorPositionData();
    Wd(this._editorPositionData, e) || (this._editorPositionData = e, this._proxy.$acceptEditorPositionData(this._editorPositionData));
  }
  _getTextEditorPositionData() {
    const e = Object.create(null);
    for (const t of this._editorService.visibleEditorPanes) {
      const n = this._editorLocator.findTextEditorIdFor(t);
      n && (e[n] = tHe(this._editorGroupService, t.group));
    }
    return e;
  }
  _getTextEditorDiffInformation(e, t) {
    const n = e.getCodeEditor();
    if (!n) return Nw(void 0);
    const [i] = this._codeEditorService.listDiffEditors().filter(o => o.getOriginalEditor().getId() === n.getId() || o.getModifiedEditor().getId() === n.getId()),
      r = i ? Yp(this, i.onDidChangeModel, () => i.getModel()) : Yp(this, n.onDidChangeModel, () => n.getModel()),
      s = Os(o => {
        const a = r.read(o);
        if (!a) return Nw(void 0);
        const c = oas(a) ? a.uri : a.modified.uri;
        if (oas(a)) {
          const h = this._quickDiffModelService.createQuickDiffModelReference(c);
          return h ? (t.push(h), Yp(this, h.object.onDidChange, () => h.object.getQuickDiffResults().map(p => ({
            original: p.original,
            modified: p.modified,
            changes: p.changes2
          })))) : Nw(void 0);
        }
        const l = this._configurationService.getValue("diffEditor.diffAlgorithm"),
          u = this._quickDiffModelService.createQuickDiffModelReference(c, {
            algorithm: l
          });
        return u ? (t.push(u), Yp(It.any(u.object.onDidChange, i.onDidUpdateDiff), () => {
          const h = u.object.getQuickDiffResults().map(f => ({
              original: f.original,
              modified: f.modified,
              changes: f.changes2
            })),
            p = i.getDiffComputationResult()?.changes2 ?? [],
            g = [{
              original: a.original.uri,
              modified: a.modified.uri,
              changes: p.map(f => f)
            }];
          return [...h, ...g];
        })) : Nw(void 0);
      });
    return O3({
      owner: this,
      equalsFn: (o, a) => nh(o, a, (c, l) => gXg(this._uriIdentityService, c, l))
    }, o => {
      const a = r.read(o),
        c = s.read(o).read(o);
      if (!a || !c) return;
      const l = oas(a) ? a.getVersionId() : a.modified.getVersionId();
      return c.map(u => {
        const h = u.changes.map(p => [p.original.startLineNumber, p.original.endLineNumberExclusive, p.modified.startLineNumber, p.modified.endLineNumberExclusive]);
        return {
          documentVersion: l,
          original: u.original,
          modified: u.modified,
          changes: h
        };
      });
    });
  }
  async $tryShowTextDocument(e, t) {
    const n = Ae.revive(e),
      i = {
        preserveFocus: t.preserveFocus,
        pinned: t.pinned,
        selection: t.selection,
        activation: t.preserveFocus ? YU.RESTORE : void 0,
        override: x6e.EXCLUSIVE_ONLY
      },
      r = {
        resource: n,
        options: i
      },
      s = await this._editorService.openEditor(r, eHe(this._editorGroupService, this._configurationService, t.position));
    if (!s) return;
    const o = s.getControl(),
      a = iF(o);
    return a ? this._editorLocator.getIdOfCodeEditor(a) : void 0;
  }
  async $tryShowEditor(e, t) {
    const n = this._editorLocator.getEditor(e);
    if (n) {
      const i = n.getModel();
      await this._editorService.openEditor({
        resource: i.uri,
        options: {
          preserveFocus: !1
        }
      }, eHe(this._editorGroupService, this._configurationService, t));
      return;
    }
  }
  async $tryHideEditor(e) {
    const t = this._editorLocator.getEditor(e);
    if (t) {
      const n = this._editorService.visibleEditorPanes;
      for (const i of n) if (t.matches(i)) {
        await i.group.closeEditor(i.input);
        return;
      }
    }
  }
  $trySetSelections(e, t) {
    const n = this._editorLocator.getEditor(e);
    return n ? (n.setSelections(t), Promise.resolve(void 0)) : Promise.reject(C_(`TextEditor(${e})`));
  }
  $trySetDecorations(e, t, n) {
    t = `${this._instanceId}-${t}`;
    const i = this._editorLocator.getEditor(e);
    return i ? (i.setDecorations(t, n), Promise.resolve(void 0)) : Promise.reject(C_(`TextEditor(${e})`));
  }
  $trySetDecorationsFast(e, t, n) {
    t = `${this._instanceId}-${t}`;
    const i = this._editorLocator.getEditor(e);
    return i ? (i.setDecorationsFast(t, n), Promise.resolve(void 0)) : Promise.reject(C_(`TextEditor(${e})`));
  }
  $tryRevealRange(e, t, n) {
    const i = this._editorLocator.getEditor(e);
    return i ? (i.revealRange(t, n), Promise.resolve()) : Promise.reject(C_(`TextEditor(${e})`));
  }
  $trySetOptions(e, t) {
    const n = this._editorLocator.getEditor(e);
    return n ? (n.setConfiguration(t), Promise.resolve(void 0)) : Promise.reject(C_(`TextEditor(${e})`));
  }
  $tryApplyEdits(e, t, n, i) {
    const r = this._editorLocator.getEditor(e);
    return r ? Promise.resolve(r.applyEdits(t, n, i)) : Promise.reject(C_(`TextEditor(${e})`));
  }
  $tryInsertSnippet(e, t, n, i, r) {
    const s = this._editorLocator.getEditor(e);
    return s ? Promise.resolve(s.insertSnippet(t, n, i, r)) : Promise.reject(C_(`TextEditor(${e})`));
  }
  $registerTextEditorDecorationType(e, t, n) {
    t = `${this._instanceId}-${t}`, this._registeredDecorationTypes[t] = !0, this._codeEditorService.registerDecorationType(`exthost-api-${e}`, t, n);
  }
  $removeTextEditorDecorationType(e) {
    e = `${this._instanceId}-${e}`, delete this._registeredDecorationTypes[e], this._codeEditorService.removeDecorationType(e);
  }
  $getDiffInformation(e) {
    const t = this._editorLocator.getEditor(e);
    if (!t) return Promise.reject(new Error("No such TextEditor"));
    const n = t.getCodeEditor();
    if (!n) return Promise.reject(new Error("No such CodeEditor"));
    const i = n.getId(),
      r = this._codeEditorService.listDiffEditors(),
      [s] = r.filter(a => a.getOriginalEditor().getId() === i || a.getModifiedEditor().getId() === i);
    if (s) return Promise.resolve(s.getLineChanges() || []);
    if (!n.hasModel()) return Promise.resolve([]);
    const o = this._quickDiffModelService.createQuickDiffModelReference(n.getModel().uri);
    if (!o) return Promise.resolve([]);
    try {
      const a = o.object.quickDiffs.find(l => l.isSCM),
        c = o.object.changes.filter(l => l.label === a?.label);
      return Promise.resolve(c.map(l => l.change) ?? []);
    } finally {
      o.dispose();
    }
  }
};
fWn.INSTANCE_COUNT = 0, fWn = re([C(2, ic), C(3, hn), C(4, ys), C(5, qt), C(6, txt), C(7, xa)], fWn), xi.registerCommand("_workbench.revertAllDirty", async function (e) {
  if (!e.get(rv).extensionTestsLocationURI) throw new Error("Command is only available when running extension tests.");
  const n = e.get(VM);
  for (const i of n.dirtyWorkingCopies) await i.revert({
    soft: !0
  });
}), I8n(), zEe(), $i(), Gc(), Dg(), jr(), ul(), Lp(), Tu(), Dfe(), Gx(), Sn(), Tp(), k8(), Ks(), Fo(), Ls(), hi();
var H5b = new Set([ft.outputChannel]),
  W5b = {
    limit: 8 * 1024 * 1024
  };
function Rvr(e) {
  return H5b.has(e.uri.scheme) && e.getValueLength() > W5b.limit;
}
var G5b = "chunked_document_open_sync",
  j5b = 5 * 1024 * 1024;
function V5b(e, t, n = j5b) {
  if (!t || e.getValueLength() <= n) return {
    lines: e.getLinesContent()
  };
  const i = [];
  let r = "";
  const s = e.createSnapshot();
  let o;
  for (; (o = s.read()) !== null;) {
    let a = r + o;
    r = "", a.length > 0 && jO(a.charCodeAt(a.length - 1)) && (r = a[a.length - 1], a = a.substring(0, a.length - 1)), a.length > 0 && i.push(Ai.fromString(a));
  }
  return r.length > 0 && i.push(Ai.fromString(r)), {
    contentChunks: i
  };
}
var q5b = class {
    constructor(e) {
      this.editor = e, this.id = `${e.getId()},${e.getModel().id}`;
    }
  },
  fZo = class {
    constructor(e, t, n, i, r, s) {
      this.removedDocuments = e, this.addedDocuments = t, this.removedEditors = n, this.addedEditors = i, this.oldActiveEditor = r, this.newActiveEditor = s, this.isEmpty = this.removedDocuments.length === 0 && this.addedDocuments.length === 0 && this.removedEditors.length === 0 && this.addedEditors.length === 0 && r === s;
    }
    toString() {
      let e = `DocumentAndEditorStateDelta
`;
      return e += `	Removed Documents: [${this.removedDocuments.map(t => t.uri.toString(!0)).join(", ")}]
`, e += `	Added Documents: [${this.addedDocuments.map(t => t.uri.toString(!0)).join(", ")}]
`, e += `	Removed Editors: [${this.removedEditors.map(t => t.id).join(", ")}]
`, e += `	Added Editors: [${this.addedEditors.map(t => t.id).join(", ")}]
`, e += `	New Active Editor: ${this.newActiveEditor}
`, e;
    }
  },
  vZo = class {
    constructor(e, t, n) {
      this.documents = e, this.textEditors = t, this.activeEditor = n;
    }
    static compute(e, t) {
      if (!e) return new fZo([], [...t.documents.values()], [], [...t.textEditors.values()], void 0, t.activeEditor);
      const n = Rvn(e.documents, t.documents),
        i = Oes(e.textEditors, t.textEditors),
        r = e.activeEditor !== t.activeEditor ? e.activeEditor : void 0,
        s = e.activeEditor !== t.activeEditor ? t.activeEditor : void 0;
      return new fZo(n.removed, n.added, i.removed, i.added, r, s);
    }
  },
  _Zo = class {
    constructor(e, t, n, i, r) {
      this._onDidChangeState = e, this._modelService = t, this._codeEditorService = n, this._editorService = i, this._paneCompositeService = r, this._toDispose = new We(), this._toDisposeOnEditorRemove = new fo(), this._activeEditorOrder = 0, this._modelService.onModelAdded(this._updateStateOnModelAdd, this, this._toDispose), this._modelService.onModelSyncRequested(this._updateStateOnModelAdd, this, this._toDispose), this._modelService.onModelRemoved(s => this._updateState(), this, this._toDispose), this._editorService.onDidActiveEditorChange(s => this._updateState(), this, this._toDispose), this._codeEditorService.onCodeEditorAdd(this._onDidAddEditor, this, this._toDispose), this._codeEditorService.onCodeEditorRemove(this._onDidRemoveEditor, this, this._toDispose), this._codeEditorService.listCodeEditors().forEach(this._onDidAddEditor, this), It.filter(this._paneCompositeService.onDidPaneCompositeOpen, s => s.viewContainerLocation === 1)(s => this._activeEditorOrder = 1, void 0, this._toDispose), It.filter(this._paneCompositeService.onDidPaneCompositeClose, s => s.viewContainerLocation === 1)(s => this._activeEditorOrder = 0, void 0, this._toDispose), this._editorService.onDidVisibleEditorsChange(s => this._activeEditorOrder = 0, void 0, this._toDispose), this._updateState();
    }
    dispose() {
      this._toDispose.dispose(), this._toDisposeOnEditorRemove.dispose();
    }
    _onDidAddEditor(e) {
      this._toDisposeOnEditorRemove.set(e.getId(), T_(e.onDidChangeModel(() => this._updateState()), e.onDidFocusEditorText(() => this._updateState()), e.onDidFocusEditorWidget(() => this._updateState(e)))), this._updateState();
    }
    _onDidRemoveEditor(e) {
      const t = e.getId();
      this._toDisposeOnEditorRemove.has(t) && (this._toDisposeOnEditorRemove.deleteAndDispose(t), this._updateState());
    }
    refreshState() {
      this._updateState();
    }
    _updateStateOnModelAdd(e) {
      if (!(!xMe(e) || Rvr(e))) {
        if (!this._currentState) {
          this._updateState();
          return;
        }
        this._currentState = new vZo(this._currentState.documents.add(e), this._currentState.textEditors, this._currentState.activeEditor), this._onDidChangeState(new fZo([], [e], [], [], void 0, void 0));
      }
    }
    _updateState(e) {
      const t = new Set();
      for (const o of this._modelService.getModels()) xMe(o) && !Rvr(o) && t.add(o);
      const n = new Map();
      let i = null;
      for (const o of this._codeEditorService.listCodeEditors()) {
        if (o.isSimpleWidget) continue;
        const a = o.getModel();
        if (o.hasModel() && a && xMe(a) && !Rvr(a) && !a.isDisposed() && this._modelService.getModel(a.uri)) {
          const c = new q5b(o);
          n.set(c.id, c), (o.hasTextFocus() || e === o && o.hasWidgetFocus()) && (i = c.id);
        }
      }
      if (!i) {
        let o;
        if (this._activeEditorOrder === 0 ? o = this._getActiveEditorFromEditorPart() || this._getActiveEditorFromPanel() : o = this._getActiveEditorFromPanel() || this._getActiveEditorFromEditorPart(), o) for (const a of n.values()) o === a.editor && (i = a.id);
      }
      const r = new vZo(t, n, i),
        s = vZo.compute(this._currentState, r);
      s.isEmpty || (this._currentState = r, this._onDidChangeState(s));
    }
    _getActiveEditorFromPanel() {
      const e = this._paneCompositeService.getActivePaneComposite(1);
      if (e instanceof uHe) {
        const t = e.getControl();
        if (Wp(t)) return t;
      }
    }
    _getActiveEditorFromEditorPart() {
      let e = this._editorService.activeTextEditorControl;
      return XP(e) && (e = e.getModifiedEditor()), e;
    }
  };
_Zo = re([C(1, yc), C(2, ic), C(3, hn), C(4, UC)], _Zo);