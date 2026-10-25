var Bfb = class $Lt {
    constructor(e, n, i) {
      this.selections = e, this.options = n, this.visibleRanges = i;
    }
    static readFromEditor(e, n, i) {
      const r = $Lt._readSelectionsFromCodeEditor(e, i),
        s = $Lt._readOptionsFromCodeEditor(e, n, i),
        o = $Lt._readVisibleRangesFromCodeEditor(e, i);
      return new $Lt(r, s, o);
    }
    static _readSelectionsFromCodeEditor(e, n) {
      let i = null;
      return n && (i = n.getSelections()), !i && e && (i = e.selections), i || (i = [new _u(1, 1, 1, 1)]), i;
    }
    static _readOptionsFromCodeEditor(e, n, i) {
      if (n.isDisposed()) {
        if (e) return e.options;
        throw new Error("No valid properties");
      }
      let r, s;
      if (i) {
        const a = i.getOptions(),
          l = a.get(69);
        r = a.get(28), s = l.renderType;
      } else e ? (r = e.options.cursorStyle, s = e.options.lineNumbers) : (r = ahe.Line, s = 1);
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
    static _readVisibleRangesFromCodeEditor(e, n) {
      return n ? n.getVisibleRanges() : [];
    }
    generateDelta(e, n) {
      const i = {
        options: null,
        selections: null,
        visibleRanges: null
      };
      return (!e || !$Lt._selectionsEqual(e.selections, this.selections)) && (i.selections = {
        selections: this.selections,
        source: n ?? void 0
      }), (!e || !$Lt._optionsEqual(e.options, this.options)) && (i.options = this.options), (!e || !$Lt._rangesEqual(e.visibleRanges, this.visibleRanges)) && (i.visibleRanges = this.visibleRanges), i.selections || i.options || i.visibleRanges ? i : null;
    }
    static _selectionsEqual(e, n) {
      return dm(e, n, (i, r) => i.equalsSelection(r));
    }
    static _rangesEqual(e, n) {
      return dm(e, n, (i, r) => i.equalsRange(r));
    }
    static _optionsEqual(e, n) {
      return e && !n || !e && n ? !1 : !e && !n ? !0 : e.tabSize === n.tabSize && e.indentSize === n.indentSize && e.insertSpaces === n.insertSpaces && e.cursorStyle === n.cursorStyle && e.lineNumbers === n.lineNumbers;
    }
  },
  UkE = class {
    constructor(t, e, n, i, r, s, o) {
      this._modelListeners = new Pt(), this._codeEditorListeners = new Pt(), this._id = t, this._model = e, this._codeEditor = null, this._properties = null, this._focusTracker = i, this._mainThreadDocuments = r, this._modelService = s, this._clipboardService = o, this._onPropertiesChanged = new Ze(), this._modelListeners.add(this._model.onDidChangeOptions(a => {
        this._updatePropertiesNow(null);
      })), this.setCodeEditor(n), this._updatePropertiesNow(null);
    }
    dispose() {
      this._modelListeners.dispose(), this._codeEditor = null, this._codeEditorListeners.dispose();
    }
    _updatePropertiesNow(t) {
      this._setProperties(Bfb.readFromEditor(this._properties, this._model, this._codeEditor), t);
    }
    _setProperties(t, e) {
      const n = t.generateDelta(this._properties, e);
      this._properties = t, n && this._onPropertiesChanged.fire(n);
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
    hasCodeEditor(t) {
      return this._codeEditor === t;
    }
    setCodeEditor(t) {
      if (!this.hasCodeEditor(t) && (this._codeEditorListeners.clear(), this._codeEditor = t, this._codeEditor)) {
        this._codeEditorListeners.add(this._codeEditor.onDidChangeModel(() => {
          this.setCodeEditor(null);
        })), this._codeEditorListeners.add(this._codeEditor.onDidFocusEditorWidget(() => {
          this._focusTracker.onGainedFocus();
        })), this._codeEditorListeners.add(this._codeEditor.onDidBlurEditorWidget(() => {
          this._focusTracker.onLostFocus();
        }));
        let e = null;
        this._codeEditorListeners.add(this._mainThreadDocuments.onIsCaughtUpWithContentChanges(r => {
          if (r.toString() === this._model.uri.toString()) {
            const s = e;
            e = null, this._updatePropertiesNow(s);
          }
        }));
        const n = () => this._codeEditor && this._codeEditor.getModel() === this._model,
          i = r => {
            this._mainThreadDocuments.isCaughtUpWithContentChanges(this._model.uri) ? (e = null, this._updatePropertiesNow(r)) : e = r;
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
    setSelections(t) {
      if (this._codeEditor) {
        this._codeEditor.setSelections(t);
        return;
      }
      const e = t.map(_u.liftSelection);
      this._setProperties(new Bfb(e, this._properties.options, this._properties.visibleRanges), null);
    }
    _setIndentConfiguration(t) {
      const e = this._modelService.getCreationOptions(this._model.getLanguageId(), this._model.uri, this._model.isForSimpleWidget);
      if (t.tabSize === "auto" || t.insertSpaces === "auto") {
        let i = e.insertSpaces,
          r = e.tabSize;
        t.insertSpaces !== "auto" && typeof t.insertSpaces < "u" && (i = t.insertSpaces), t.tabSize !== "auto" && typeof t.tabSize < "u" && (r = t.tabSize), this._model.detectIndentation(i, r);
        return;
      }
      const n = {};
      typeof t.insertSpaces < "u" && (n.insertSpaces = t.insertSpaces), typeof t.tabSize < "u" && (n.tabSize = t.tabSize), typeof t.indentSize < "u" && (n.indentSize = t.indentSize), this._model.updateOptions(n);
    }
    setConfiguration(t) {
      if (this._setIndentConfiguration(t), !!this._codeEditor) {
        if (t.cursorStyle) {
          const e = md1(t.cursorStyle);
          this._codeEditor.updateOptions({
            cursorStyle: e
          });
        }
        if (typeof t.lineNumbers < "u") {
          let e;
          switch (t.lineNumbers) {
            case 1:
              e = "on";
              break;
            case 2:
              e = "relative";
              break;
            case 3:
              e = "interval";
              break;
            default:
              e = "off";
          }
          this._codeEditor.updateOptions({
            lineNumbers: e
          });
        }
      }
    }
    setDecorations(t, e) {
      this._codeEditor && this._codeEditor.setDecorationsByType("exthost-api", t, e);
    }
    setDecorationsFast(t, e) {
      if (!this._codeEditor) return;
      const n = [];
      for (let i = 0, r = Math.floor(e.length / 4); i < r; i++) n[i] = new zt(e[4 * i], e[4 * i + 1], e[4 * i + 2], e[4 * i + 3]);
      this._codeEditor.setDecorationsByTypeFast(t, n);
    }
    revealRange(t, e) {
      if (this._codeEditor) switch (e) {
        case nzi.Default:
          this._codeEditor.revealRange(t, 0);
          break;
        case nzi.InCenter:
          this._codeEditor.revealRangeInCenter(t, 0);
          break;
        case nzi.InCenterIfOutsideViewport:
          this._codeEditor.revealRangeInCenterIfOutsideViewport(t, 0);
          break;
        case nzi.AtTop:
          this._codeEditor.revealRangeAtTop(t, 0);
          break;
        default:
          console.warn(`Unknown revealType: ${e}`);
          break;
      }
    }
    isFocused() {
      return this._codeEditor ? this._codeEditor.hasTextFocus() : !1;
    }
    matches(t) {
      return t ? t.getControl() === this._codeEditor : !1;
    }
    applyEdits(t, e, n) {
      if (this._model.getVersionId() !== t || !this._codeEditor) return !1;
      typeof n.setEndOfLine < "u" && this._model.pushEOL(n.setEndOfLine);
      const i = e.map(r => ({
        range: zt.lift(r.range),
        text: r.text,
        forceMoveMarkers: r.forceMoveMarkers
      }));
      return n.undoStopBefore && this._codeEditor.pushUndoStop(), this._codeEditor.executeEdits("MainThreadTextEditor", i), n.undoStopAfter && this._codeEditor.pushUndoStop(), !0;
    }
    async insertSnippet(t, e, n, i) {
      if (!this._codeEditor || !this._codeEditor.hasModel()) return !1;
      let r;
      if (T0e.guessNeedsClipboard(e)) {
        const l = new sPr(this._codeEditor, 5);
        if (r = await this._clipboardService.readText(), !l.validate(this._codeEditor)) return !1;
      }
      if (this._codeEditor.getModel().getVersionId() !== t) return !1;
      const o = $x.get(this._codeEditor);
      if (!o) return !1;
      this._codeEditor.focus();
      const a = n.map(l => ({
        range: zt.lift(l),
        template: e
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
E(), bi(), Ve(), sp(), Sn(), lf(), ds(), dB(), oxt(), $o(), Nd(), hb(), G4(), A0(), ur(), FDn(), Qc(), zp(), Jw(), ho(), qt();
var ozi = class {
  constructor(t, e, n, i, r, s, o, a) {
    this._editorLocator = t, this._codeEditorService = n, this._editorService = i, this._editorGroupService = r, this._configurationService = s, this._quickDiffModelService = o, this._uriIdentityService = a, this._toDispose = new Pt(), this._instanceId = String(++ozi.INSTANCE_COUNT), this._proxy = e.getProxy(kb.ExtHostEditors), this._textEditorsListenersMap = Object.create(null), this._editorPositionData = null, this._toDispose.add(this._editorService.onDidVisibleEditorsChange(() => this._updateActiveAndVisibleTextEditors())), this._toDispose.add(this._editorGroupService.onDidRemoveGroup(() => this._updateActiveAndVisibleTextEditors())), this._toDispose.add(this._editorGroupService.onDidMoveGroup(() => this._updateActiveAndVisibleTextEditors())), this._registeredDecorationTypes = Object.create(null);
  }
  dispose() {
    Object.keys(this._textEditorsListenersMap).forEach(t => {
      Bc(this._textEditorsListenersMap[t]);
    }), this._textEditorsListenersMap = Object.create(null), this._toDispose.dispose();
    for (const t in this._registeredDecorationTypes) this._codeEditorService.removeDecorationType(t);
    this._registeredDecorationTypes = Object.create(null);
  }
  handleTextEditorAdded(t) {
    const e = t.getId(),
      n = [];
    n.push(t.onPropertiesChanged(r => {
      this._proxy.$acceptEditorPropertiesChanged(e, r);
    }));
    const i = this._getTextEditorDiffInformation(t, n);
    n.push(eh(r => {
      const s = i.read(r);
      this._proxy.$acceptEditorDiffInformation(e, s);
    })), this._textEditorsListenersMap[e] = n;
  }
  handleTextEditorRemoved(t) {
    Bc(this._textEditorsListenersMap[t]), delete this._textEditorsListenersMap[t];
  }
  _updateActiveAndVisibleTextEditors() {
    const t = this._getTextEditorPositionData();
    Jh(this._editorPositionData, t) || (this._editorPositionData = t, this._proxy.$acceptEditorPositionData(this._editorPositionData));
  }
  _getTextEditorPositionData() {
    const t = Object.create(null);
    for (const e of this._editorService.visibleEditorPanes) {
      const n = this._editorLocator.findTextEditorIdFor(e);
      n && (t[n] = EXt(this._editorGroupService, e.group));
    }
    return t;
  }
  _getTextEditorDiffInformation(t, e) {
    const n = t.getCodeEditor();
    if (!n) return _E(void 0);
    const [i] = this._codeEditorService.listDiffEditors().filter(o => o.getOriginalEditor().getId() === n.getId() || o.getModifiedEditor().getId() === n.getId()),
      r = i ? qv(this, i.onDidChangeModel, () => i.getModel()) : qv(this, n.onDidChangeModel, () => n.getModel()),
      s = ea(o => {
        const a = r.read(o);
        if (!a) return _E(void 0);
        const l = BYo(a) ? a.uri : a.modified.uri;
        if (BYo(a)) {
          const d = this._quickDiffModelService.createQuickDiffModelReference(l);
          return d ? (e.push(d), qv(this, d.object.onDidChange, () => d.object.getQuickDiffResults().map(h => ({
            original: h.original,
            modified: h.modified,
            changes: h.changes2
          })))) : _E(void 0);
        }
        const c = this._configurationService.getValue("diffEditor.diffAlgorithm"),
          u = this._quickDiffModelService.createQuickDiffModelReference(l, {
            algorithm: c
          });
        return u ? (e.push(u), qv(sn.any(u.object.onDidChange, i.onDidUpdateDiff), () => {
          const d = u.object.getQuickDiffResults().map(f => ({
              original: f.original,
              modified: f.modified,
              changes: f.changes2
            })),
            h = i.getDiffComputationResult()?.changes2 ?? [],
            p = [{
              original: a.original.uri,
              modified: a.modified.uri,
              changes: h.map(f => f)
            }];
          return [...d, ...p];
        })) : _E(void 0);
      });
    return A8({
      owner: this,
      equalsFn: (o, a) => dm(o, a, (l, c) => vb1(this._uriIdentityService, l, c))
    }, o => {
      const a = r.read(o),
        l = s.read(o).read(o);
      if (!a || !l) return;
      const c = BYo(a) ? a.getVersionId() : a.modified.getVersionId();
      return l.map(u => {
        const d = u.changes.map(h => [h.original.startLineNumber, h.original.endLineNumberExclusive, h.modified.startLineNumber, h.modified.endLineNumberExclusive]);
        return {
          documentVersion: c,
          original: u.original,
          modified: u.modified,
          changes: d
        };
      });
    });
  }
  async $tryShowTextDocument(t, e) {
    const n = st.revive(t),
      i = {
        preserveFocus: e.preserveFocus,
        pinned: e.pinned,
        selection: e.selection,
        activation: e.preserveFocus ? MZ.RESTORE : void 0,
        override: sit.EXCLUSIVE_ONLY
      },
      r = {
        resource: n,
        options: i
      },
      s = await this._editorService.openEditor(r, TXt(this._editorGroupService, this._configurationService, e.position));
    if (!s) return;
    const o = s.getControl(),
      a = hO(o);
    return a ? this._editorLocator.getIdOfCodeEditor(a) : void 0;
  }
  async $tryShowEditor(t, e) {
    const n = this._editorLocator.getEditor(t);
    if (n) {
      const i = n.getModel();
      await this._editorService.openEditor({
        resource: i.uri,
        options: {
          preserveFocus: !1
        }
      }, TXt(this._editorGroupService, this._configurationService, e));
      return;
    }
  }
  async $tryHideEditor(t) {
    const e = this._editorLocator.getEditor(t);
    if (e) {
      const n = this._editorService.visibleEditorPanes;
      for (const i of n) if (e.matches(i)) {
        await i.group.closeEditor(i.input);
        return;
      }
    }
  }
  $trySetSelections(t, e) {
    const n = this._editorLocator.getEditor(t);
    return n ? (n.setSelections(e), Promise.resolve(void 0)) : Promise.reject(_S(`TextEditor(${t})`));
  }
  $trySetDecorations(t, e, n) {
    e = `${this._instanceId}-${e}`;
    const i = this._editorLocator.getEditor(t);
    return i ? (i.setDecorations(e, n), Promise.resolve(void 0)) : Promise.reject(_S(`TextEditor(${t})`));
  }
  $trySetDecorationsFast(t, e, n) {
    e = `${this._instanceId}-${e}`;
    const i = this._editorLocator.getEditor(t);
    return i ? (i.setDecorationsFast(e, n), Promise.resolve(void 0)) : Promise.reject(_S(`TextEditor(${t})`));
  }
  $tryRevealRange(t, e, n) {
    const i = this._editorLocator.getEditor(t);
    return i ? (i.revealRange(e, n), Promise.resolve()) : Promise.reject(_S(`TextEditor(${t})`));
  }
  $trySetOptions(t, e) {
    const n = this._editorLocator.getEditor(t);
    return n ? (n.setConfiguration(e), Promise.resolve(void 0)) : Promise.reject(_S(`TextEditor(${t})`));
  }
  $tryApplyEdits(t, e, n, i) {
    const r = this._editorLocator.getEditor(t);
    return r ? Promise.resolve(r.applyEdits(e, n, i)) : Promise.reject(_S(`TextEditor(${t})`));
  }
  $tryInsertSnippet(t, e, n, i, r) {
    const s = this._editorLocator.getEditor(t);
    return s ? Promise.resolve(s.insertSnippet(e, n, i, r)) : Promise.reject(_S(`TextEditor(${t})`));
  }
  $registerTextEditorDecorationType(t, e, n) {
    e = `${this._instanceId}-${e}`, this._registeredDecorationTypes[e] = !0, this._codeEditorService.registerDecorationType(`exthost-api-${t}`, e, n);
  }
  $removeTextEditorDecorationType(t) {
    t = `${this._instanceId}-${t}`, delete this._registeredDecorationTypes[t], this._codeEditorService.removeDecorationType(t);
  }
  $getDiffInformation(t) {
    const e = this._editorLocator.getEditor(t);
    if (!e) return Promise.reject(new Error("No such TextEditor"));
    const n = e.getCodeEditor();
    if (!n) return Promise.reject(new Error("No such CodeEditor"));
    const i = n.getId(),
      r = this._codeEditorService.listDiffEditors(),
      [s] = r.filter(a => a.getOriginalEditor().getId() === i || a.getModifiedEditor().getId() === i);
    if (s) return Promise.resolve(s.getLineChanges() || []);
    if (!n.hasModel()) return Promise.resolve([]);
    const o = this._quickDiffModelService.createQuickDiffModelReference(n.getModel().uri);
    if (!o) return Promise.resolve([]);
    try {
      const a = o.object.quickDiffs.find(c => c.isSCM),
        l = o.object.changes.filter(c => c.label === a?.label);
      return Promise.resolve(l.map(c => c.change) ?? []);
    } finally {
      o.dispose();
    }
  }
};
ozi.INSTANCE_COUNT = 0, ozi = Ae([F(2, Xu), F(3, mr), F(4, wa), F(5, fi), F(6, Mct), F(7, rh)], ozi), us.registerCommand("_workbench.revertAllDirty", async function (t) {
  if (!t.get(oy).extensionTestsLocationURI) throw new Error("Command is only available when running extension tests.");
  const n = t.get(i5);
  for (const i of n.dirtyWorkingCopies) await i.revert({
    soft: !0
  });
}), JMn(), oxt(), $o(), Nd(), y_(), ao(), Hle(), zp(), M_(), sh(), $4t(), r7(), ur(), FDn(), rp(), cV(), bs(), za(), Da(), Yi();
var jkE = new Set([Mt.outputChannel]),
  $kE = {
    limit: 8 * 1024 * 1024
  };
function Xzs(t) {
  return jkE.has(t.uri.scheme) && t.getValueLength() > $kE.limit;
}
var HkE = "chunked_document_open_sync",
  WkE = 5 * 1024 * 1024;
function GkE(t, e, n = WkE) {
  if (!e || t.getValueLength() <= n) return {
    lines: t.getLinesContent()
  };
  const i = [];
  let r = "";
  const s = t.createSnapshot();
  let o;
  for (; (o = s.read()) !== null;) {
    let a = r + o;
    r = "", a.length > 0 && K9(a.charCodeAt(a.length - 1)) && (r = a[a.length - 1], a = a.substring(0, a.length - 1)), a.length > 0 && i.push(Ar.fromString(a));
  }
  return r.length > 0 && i.push(Ar.fromString(r)), {
    contentChunks: i
  };
}
var qkE = class {
    constructor(t) {
      this.editor = t, this.id = `${t.getId()},${t.getModel().id}`;
    }
  },
  QBc = class {
    constructor(t, e, n, i, r, s) {
      this.removedDocuments = t, this.addedDocuments = e, this.removedEditors = n, this.addedEditors = i, this.oldActiveEditor = r, this.newActiveEditor = s, this.isEmpty = this.removedDocuments.length === 0 && this.addedDocuments.length === 0 && this.removedEditors.length === 0 && this.addedEditors.length === 0 && r === s;
    }
    toString() {
      let t = `DocumentAndEditorStateDelta
`;
      return t += `	Removed Documents: [${this.removedDocuments.map(e => e.uri.toString(!0)).join(", ")}]
`, t += `	Added Documents: [${this.addedDocuments.map(e => e.uri.toString(!0)).join(", ")}]
`, t += `	Removed Editors: [${this.removedEditors.map(e => e.id).join(", ")}]
`, t += `	Added Editors: [${this.addedEditors.map(e => e.id).join(", ")}]
`, t += `	New Active Editor: ${this.newActiveEditor}
`, t;
    }
  },
  ZBc = class {
    constructor(t, e, n) {
      this.documents = t, this.textEditors = e, this.activeEditor = n;
    }
    static compute(t, e) {
      if (!t) return new QBc([], [...e.documents.values()], [], [...e.textEditors.values()], void 0, e.activeEditor);
      const n = Whd(t.documents, e.documents),
        i = FYy(t.textEditors, e.textEditors),
        r = t.activeEditor !== e.activeEditor ? t.activeEditor : void 0,
        s = t.activeEditor !== e.activeEditor ? e.activeEditor : void 0;
      return new QBc(n.removed, n.added, i.removed, i.added, r, s);
    }
  },
  JBc = class {
    constructor(t, e, n, i, r) {
      this._onDidChangeState = t, this._modelService = e, this._codeEditorService = n, this._editorService = i, this._paneCompositeService = r, this._toDispose = new Pt(), this._toDisposeOnEditorRemove = new ua(), this._activeEditorOrder = 0, this._modelService.onModelAdded(this._updateStateOnModelAdd, this, this._toDispose), this._modelService.onModelSyncRequested(this._updateStateOnModelAdd, this, this._toDispose), this._modelService.onModelRemoved(s => this._updateState(), this, this._toDispose), this._editorService.onDidActiveEditorChange(s => this._updateState(), this, this._toDispose), this._codeEditorService.onCodeEditorAdd(this._onDidAddEditor, this, this._toDispose), this._codeEditorService.onCodeEditorRemove(this._onDidRemoveEditor, this, this._toDispose), this._codeEditorService.listCodeEditors().forEach(this._onDidAddEditor, this), sn.filter(this._paneCompositeService.onDidPaneCompositeOpen, s => s.viewContainerLocation === 1)(s => this._activeEditorOrder = 1, void 0, this._toDispose), sn.filter(this._paneCompositeService.onDidPaneCompositeClose, s => s.viewContainerLocation === 1)(s => this._activeEditorOrder = 0, void 0, this._toDispose), this._editorService.onDidVisibleEditorsChange(s => this._activeEditorOrder = 0, void 0, this._toDispose), this._updateState();
    }
    dispose() {
      this._toDispose.dispose(), this._toDisposeOnEditorRemove.dispose();
    }
    _onDidAddEditor(t) {
      this._toDisposeOnEditorRemove.set(t.getId(), bS(t.onDidChangeModel(() => this._updateState()), t.onDidFocusEditorText(() => this._updateState()), t.onDidFocusEditorWidget(() => this._updateState(t)))), this._updateState();
    }
    _onDidRemoveEditor(t) {
      const e = t.getId();
      this._toDisposeOnEditorRemove.has(e) && (this._toDisposeOnEditorRemove.deleteAndDispose(e), this._updateState());
    }
    refreshState() {
      this._updateState();
    }
    _updateStateOnModelAdd(t) {
      if (!(!cHe(t) || Xzs(t))) {
        if (!this._currentState) {
          this._updateState();
          return;
        }
        this._currentState = new ZBc(this._currentState.documents.add(t), this._currentState.textEditors, this._currentState.activeEditor), this._onDidChangeState(new QBc([], [t], [], [], void 0, void 0));
      }
    }
    _updateState(t) {
      const e = new Set();
      for (const o of this._modelService.getModels()) cHe(o) && !Xzs(o) && e.add(o);
      const n = new Map();
      let i = null;
      for (const o of this._codeEditorService.listCodeEditors()) {
        if (o.isSimpleWidget) continue;
        const a = o.getModel();
        if (o.hasModel() && a && cHe(a) && !Xzs(a) && !a.isDisposed() && this._modelService.getModel(a.uri)) {
          const l = new qkE(o);
          n.set(l.id, l), (o.hasTextFocus() || t === o && o.hasWidgetFocus()) && (i = l.id);
        }
      }
      if (!i) {
        let o;
        if (this._activeEditorOrder === 0 ? o = this._getActiveEditorFromEditorPart() || this._getActiveEditorFromPanel() : o = this._getActiveEditorFromPanel() || this._getActiveEditorFromEditorPart(), o) for (const a of n.values()) o === a.editor && (i = a.id);
      }
      const r = new ZBc(e, n, i),
        s = ZBc.compute(this._currentState, r);
      s.isEmpty || (this._currentState = r, this._onDidChangeState(s));
    }
    _getActiveEditorFromPanel() {
      const t = this._paneCompositeService.getActivePaneComposite(1);
      if (t instanceof fct) {
        const e = t.getControl();
        if (Z1(e)) return e;
      }
    }
    _getActiveEditorFromEditorPart() {
      let t = this._editorService.activeTextEditorControl;
      return Gj(t) && (t = t.getModifiedEditor()), t;
    }
  };
JBc = Ae([F(1, ld), F(2, Xu), F(3, mr), F(4, jO)], JBc);
var Ufb = class {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b) {
    this._modelService = e, this._textFileService = n, this._editorService = i, this._editorGroupService = a, this._clipboardService = h, this._metricsService = _, this._experimentService = b, this._toDispose = new Pt(), this._textEditors = this._toDispose.add(new ua()), this._metricsHostTags = {
      role: GQm(t.extensionHostRole),
      kind: XI(t.extensionHostKind)
    }, this._proxy = this._wrapProxy(t.getProxy(kb.ExtHostDocumentsAndEditors));
    const y = S => Xzs(S) ? (this._metricsService.increment({
      stat: "documentsAndEditors.sync_size_cap_revoked",
      tags: {
        ...this._metricsHostTags,
        scheme: S.uri.scheme
      }
    }), this._stateComputer.refreshState(), !0) : !1;
    this._mainThreadDocuments = this._toDispose.add(new XBc(t, y, this._modelService, this._textFileService, s, o, c, d, u, p)), t.set(hg.MainThreadDocuments, this._mainThreadDocuments), this._mainThreadEditors = this._toDispose.add(new ozi(this, t, r, this._editorService, this._editorGroupService, f, g, d)), t.set(hg.MainThreadTextEditors, this._mainThreadEditors), this._stateComputer = this._toDispose.add(new JBc(S => this._onDelta(S), e, r, this._editorService, l));
  }
  dispose() {
    this._toDispose.dispose();
  }
  _wrapProxy(t) {
    return new Proxy(t, {
      get: (e, n) => {
        const i = e[n];
        return typeof i != "function" ? i : (...r) => {
          const s = performance.now(),
            o = i.apply(e, r),
            a = String(n),
            l = () => {
              this._metricsService.increment({
                stat: "documentsAndEditors.count",
                tags: {
                  method: a
                }
              }), this._metricsService.distribution({
                stat: "documentsAndEditors.duration",
                value: performance.now() - s,
                tags: {
                  method: a
                }
              });
            };
          return o instanceof Promise ? o.finally(l) : (l(), o);
        };
      }
    });
  }
  _onDelta(t) {
    const e = [],
      n = [],
      i = t.removedDocuments.map(o => o.uri);
    for (const o of t.addedEditors) {
      const a = new UkE(o.id, o.editor.getModel(), o.editor, {
        onGainedFocus() {},
        onLostFocus() {}
      }, this._mainThreadDocuments, this._modelService, this._clipboardService);
      this._textEditors.set(o.id, a), n.push(a);
    }
    for (const {
      id: o
    } of t.removedEditors) this._textEditors.get(o) && (this._textEditors.deleteAndDispose(o), e.push(o));
    const r = Object.create(null);
    let s = !0;
    if (t.newActiveEditor !== void 0 && (s = !1, r.newActiveEditor = t.newActiveEditor), i.length > 0 && (s = !1, r.removedDocuments = i), e.length > 0 && (s = !1, r.removedEditors = e), t.addedDocuments.length > 0) {
      s = !1;
      for (const o of t.addedDocuments) o.syncedWithLSP = !0;
      r.addedDocuments = t.addedDocuments.map(o => this._toModelAddData(o));
    }
    t.addedEditors.length > 0 && (s = !1, r.addedEditors = n.map(o => this._toTextEditorAddData(o))), s || (this._recordDeltaMetrics(r), this._proxy.$acceptDocumentsAndEditorsDelta(new eIe(r)), i.forEach(this._mainThreadDocuments.handleModelRemoved, this._mainThreadDocuments), t.addedDocuments.forEach(this._mainThreadDocuments.handleModelAdded, this._mainThreadDocuments), e.forEach(this._mainThreadEditors.handleTextEditorRemoved, this._mainThreadEditors), n.forEach(this._mainThreadEditors.handleTextEditorAdded, this._mainThreadEditors));
  }
  _recordDeltaMetrics(t) {
    const e = this._metricsHostTags;
    if (t.addedDocuments?.length) {
      this._metricsService.distribution({
        stat: "documentsAndEditors.delta.documents_added",
        value: t.addedDocuments.length,
        tags: e
      });
      const n = t.addedDocuments.reduce((i, r) => i + (r.lines?.length ?? 0), 0);
      this._metricsService.distribution({
        stat: "documentsAndEditors.delta.total_lines_added",
        value: n,
        tags: e
      });
    }
    t.removedDocuments?.length && this._metricsService.distribution({
      stat: "documentsAndEditors.delta.documents_removed",
      value: t.removedDocuments.length,
      tags: e
    }), t.addedEditors?.length && this._metricsService.distribution({
      stat: "documentsAndEditors.delta.editors_added",
      value: t.addedEditors.length,
      tags: e
    }), t.removedEditors?.length && this._metricsService.distribution({
      stat: "documentsAndEditors.delta.editors_removed",
      value: t.removedEditors.length,
      tags: e
    });
  }
  _toModelAddData(t) {
    const e = this._experimentService.checkFeatureGate(HkE, {
      disableExposureLog: !0
    });
    return {
      uri: t.uri,
      versionId: t.getVersionId(),
      ...GkE(t, e),
      EOL: t.getEOL(),
      languageId: t.getLanguageId(),
      isDirty: this._textFileService.isDirty(t.uri),
      encoding: this._textFileService.getEncoding(t.uri)
    };
  }
  _toTextEditorAddData(t) {
    const e = t.getProperties();
    return {
      id: t.getId(),
      documentUri: t.getModel().uri,
      options: e.options,
      selections: e.selections,
      visibleRanges: e.visibleRanges,
      editorPosition: this._findEditorPosition(t)
    };
  }
  _findEditorPosition(t) {
    for (const e of this._editorService.visibleEditorPanes) if (t.matches(e)) return EXt(this._editorGroupService, e.group);
  }
  findTextEditorIdFor(t) {
    for (const [e, n] of this._textEditors) if (n.matches(t)) return e;
  }
  getIdOfCodeEditor(t) {
    for (const [e, n] of this._textEditors) if (n.getCodeEditor() === t) return e;
  }
  getEditor(t) {
    return this._textEditors.get(t);
  }
};
Ufb = Ae([Gzs, F(1, ld), F(2, lv), F(3, mr), F(4, Xu), F(5, Vr), F(6, zh), F(7, wa), F(8, jO), F(9, cs), F(10, NX), F(11, rh), F(12, Wf), F(13, yd), F(14, fi), F(15, Mct), F(16, Mh), F(17, Pr)], Ufb), E(), qt(), Ve(), Rr(), Sn(), ur(), Xi(), cd(), Fle(), E(), qt(), cd(), BO(), OV(), kt(), ur(), Ve(), To(), ho();
var e7c = {
  LEFT: "left",
  RIGHT: "right",
  FIRST: "first",
  LAST: "last"
};
function Qzs(t) {
  const e = t;
  return !!(e && typeof e == "object" && Array.isArray(e.editors) && Array.isArray(e.mru));
}
function t7c(t) {
  const e = t;
  return e.kind === 5 && e.editorIndex !== void 0;
}
function zkE(t) {
  const e = t;
  return e.kind === 7 && e.editorIndex !== void 0 && e.oldEditorIndex !== void 0;
}
function VkE(t) {
  const e = t;
  return e.kind === 6 && e.editorIndex !== void 0 && e.context !== void 0 && e.sticky !== void 0;
}