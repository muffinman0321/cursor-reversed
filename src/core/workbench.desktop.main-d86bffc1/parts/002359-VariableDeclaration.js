var qI = class {
  constructor(e, t, n, i, r, s, o, a) {
    this.toUnhook = new We(), this.workerRequestTokenId = 0, this.workerRequestCompleted = !1, this.workerRequestValue = new $c(), this.lastCursorPositionChangeTime = 0, this.renderDecorationsTimer = -1, this.runDelayer = this.toUnhook.add(new bg(25)), this.editor = e, this.providers = t, this.multiDocumentProviders = n, this.codeEditorService = s, this.textModelService = r, this.configurationService = o, this.logService = a, this._hasWordHighlights = bKo.bindTo(i), this._ignorePositionChangeEvent = !1, this.occurrencesHighlightEnablement = this.editor.getOption(82), this.occurrencesHighlightDelay = this.configurationService.getValue("editor.occurrencesHighlightDelay"), this.model = this.editor.getModel(), this.toUnhook.add(e.onDidChangeCursorPosition(c => {
      e.getModel().uri.toString() === "output:anysphere.cursor-always-local.Cursor%20Tab" && c.source !== "mouse" || this._ignorePositionChangeEvent || this.occurrencesHighlightEnablement !== "off" && this.runDelayer.trigger(() => {
        this._onPositionChanged(c);
      });
    })), this.toUnhook.add(e.onDidFocusEditorText(c => {
      this.occurrencesHighlightEnablement !== "off" && (this.workerRequest || this.runDelayer.trigger(() => {
        this._run();
      }));
    })), this.toUnhook.add(e.onDidChangeModelContent(c => {
      FP(this.model.uri, "output") || this._stopAll();
    })), this.toUnhook.add(e.onDidChangeModel(c => {
      !c.newModelUrl && c.oldModelUrl ? this._stopSingular() : qI.query && this._run();
    })), this.toUnhook.add(e.onDidChangeConfiguration(c => {
      const l = this.editor.getOption(82);
      if (this.occurrencesHighlightEnablement !== l) switch (this.occurrencesHighlightEnablement = l, l) {
        case "off":
          this._stopAll();
          break;
        case "singleFile":
          this._stopAll(qI.query?.modelInfo?.modelURI);
          break;
        case "multiFile":
          qI.query && this._run(!0);
          break;
        default:
          console.warn("Unknown occurrencesHighlight setting value:", l);
          break;
      }
    })), this.toUnhook.add(this.configurationService.onDidChangeConfiguration(c => {
      if (c.affectsConfiguration("editor.occurrencesHighlightDelay")) {
        const l = o.getValue("editor.occurrencesHighlightDelay");
        this.occurrencesHighlightDelay !== l && (this.occurrencesHighlightDelay = l);
      }
    })), this.toUnhook.add(e.onDidBlurEditorWidget(() => {
      const c = this.codeEditorService.getFocusedCodeEditor();
      c ? c.getModel()?.uri.scheme === ft.vscodeNotebookCell && this.editor.getModel()?.uri.scheme !== ft.vscodeNotebookCell && this._stopAll() : this._stopAll();
    })), this.decorations = this.editor.createDecorationsCollection(), this.workerRequestTokenId = 0, this.workerRequest = null, this.workerRequestCompleted = !1, this.lastCursorPositionChangeTime = 0, this.renderDecorationsTimer = -1, qI.query && this._run();
  }
  hasDecorations() {
    return this.decorations.length > 0;
  }
  restore(e) {
    this.occurrencesHighlightEnablement !== "off" && (this.runDelayer.cancel(), this.runDelayer.trigger(() => {
      this._run(!1, e);
    }));
  }
  trigger() {
    this.runDelayer.cancel(), this._run(!1, 0);
  }
  stop() {
    this.occurrencesHighlightEnablement !== "off" && this._stopAll();
  }
  _getSortedHighlights() {
    return this.decorations.getRanges().sort(_t.compareRangesUsingStarts);
  }
  moveNext() {
    const e = this._getSortedHighlights(),
      n = (e.findIndex(r => r.containsPosition(this.editor.getPosition())) + 1) % e.length,
      i = e[n];
    try {
      this._ignorePositionChangeEvent = !0, this.editor.setPosition(i.getStartPosition()), this.editor.revealRangeInCenterIfOutsideViewport(i);
      const r = this._getWord();
      if (r) {
        const s = this.editor.getModel().getLineContent(i.startLineNumber);
        Gy(`${s}, ${n + 1} of ${e.length} for '${r.word}'`);
      }
    } finally {
      this._ignorePositionChangeEvent = !1;
    }
  }
  moveBack() {
    const e = this._getSortedHighlights(),
      n = (e.findIndex(r => r.containsPosition(this.editor.getPosition())) - 1 + e.length) % e.length,
      i = e[n];
    try {
      this._ignorePositionChangeEvent = !0, this.editor.setPosition(i.getStartPosition()), this.editor.revealRangeInCenterIfOutsideViewport(i);
      const r = this._getWord();
      if (r) {
        const s = this.editor.getModel().getLineContent(i.startLineNumber);
        Gy(`${s}, ${n + 1} of ${e.length} for '${r.word}'`);
      }
    } finally {
      this._ignorePositionChangeEvent = !1;
    }
  }
  _removeSingleDecorations() {
    if (!this.editor.hasModel()) return;
    const e = qI.storedDecorationIDs.get(this.editor.getModel().uri);
    e && (this.editor.removeDecorations(e), qI.storedDecorationIDs.delete(this.editor.getModel().uri), this.decorations.length > 0 && (this.decorations.clear(), this._hasWordHighlights.set(!1)));
  }
  _removeAllDecorations(e) {
    const t = this.codeEditorService.listCodeEditors(),
      n = [];
    for (const i of t) {
      if (!i.hasModel() || xc(i.getModel().uri, e)) continue;
      const r = qI.storedDecorationIDs.get(i.getModel().uri);
      if (!r) continue;
      i.removeDecorations(r), n.push(i.getModel().uri);
      const s = eSe.get(i);
      s?.wordHighlighter && s.wordHighlighter.decorations.length > 0 && (s.wordHighlighter.decorations.clear(), s.wordHighlighter.workerRequest = null, s.wordHighlighter._hasWordHighlights.set(!1));
    }
    for (const i of n) qI.storedDecorationIDs.delete(i);
  }
  _stopSingular() {
    this._removeSingleDecorations(), this.editor.hasTextFocus() && (this.editor.getModel()?.uri.scheme !== ft.vscodeNotebookCell && qI.query?.modelInfo?.modelURI.scheme !== ft.vscodeNotebookCell ? (qI.query = null, this._run()) : qI.query?.modelInfo && (qI.query.modelInfo = null)), this.renderDecorationsTimer !== -1 && (clearTimeout(this.renderDecorationsTimer), this.renderDecorationsTimer = -1), this.workerRequest !== null && (this.workerRequest.cancel(), this.workerRequest = null), this.workerRequestCompleted || (this.workerRequestTokenId++, this.workerRequestCompleted = !0);
  }
  _stopAll(e) {
    this._removeAllDecorations(e), this.renderDecorationsTimer !== -1 && (clearTimeout(this.renderDecorationsTimer), this.renderDecorationsTimer = -1), this.workerRequest !== null && (this.workerRequest.cancel(), this.workerRequest = null), this.workerRequestCompleted || (this.workerRequestTokenId++, this.workerRequestCompleted = !0);
  }
  _onPositionChanged(e) {
    if (this.occurrencesHighlightEnablement === "off") {
      this._stopAll();
      return;
    }
    if (e.source !== "api" && e.reason !== 3) {
      this._stopAll();
      return;
    }
    this._run();
  }
  _getWord() {
    const e = this.editor.getSelection(),
      t = e.startLineNumber,
      n = e.startColumn;
    return this.model.isDisposed() ? null : this.model.getWordAtPosition({
      lineNumber: t,
      column: n
    });
  }
  getOtherModelsToHighlight(e) {
    if (!e) return [];
    if (e.uri.scheme === ft.vscodeNotebookCell) {
      const r = [],
        s = this.codeEditorService.listCodeEditors();
      for (const o of s) {
        const a = o.getModel();
        a && a !== e && a.uri.scheme === ft.vscodeNotebookCell && r.push(a);
      }
      return r;
    }
    const n = [],
      i = this.codeEditorService.listCodeEditors();
    for (const r of i) {
      if (!XP(r)) continue;
      const s = r.getModel();
      s && e === s.modified && n.push(s.modified);
    }
    if (n.length) return n;
    if (this.occurrencesHighlightEnablement === "singleFile") return [];
    for (const r of i) {
      const s = r.getModel();
      s && s !== e && n.push(s);
    }
    return n;
  }
  async _run(e, t) {
    if (this.editor.hasTextFocus()) {
      const i = this.editor.getSelection();
      if (!i || i.startLineNumber !== i.endLineNumber) {
        qI.query = null, this._stopAll();
        return;
      }
      const r = i.startColumn,
        s = i.endColumn,
        o = this._getWord();
      if (!o || o.startColumn > r || o.endColumn < s) {
        qI.query = null, this._stopAll();
        return;
      }
      qI.query = {
        modelInfo: {
          modelURI: this.model.uri,
          selection: i
        }
      };
    } else if (!qI.query) {
      this._stopAll();
      return;
    }
    if (this.lastCursorPositionChangeTime = new Date().getTime(), xc(this.editor.getModel().uri, qI.query.modelInfo?.modelURI)) {
      if (!e) {
        const o = this.decorations.getRanges();
        for (const a of o) if (a.containsPosition(this.editor.getPosition())) return;
      }
      this._stopAll(e ? this.model.uri : void 0);
      const i = ++this.workerRequestTokenId;
      this.workerRequestCompleted = !1;
      const r = this.getOtherModelsToHighlight(this.editor.getModel());
      if (!qI.query || !qI.query.modelInfo) return;
      const s = await this._tryCreateQueryModelReference(qI.query.modelInfo.modelURI);
      if (!s) return;
      try {
        this.workerRequest = this.computeWithModel(s.object.textEditorModel, qI.query.modelInfo.selection, r), this.workerRequest?.result.then(o => {
          i === this.workerRequestTokenId && (this.workerRequestCompleted = !0, this.workerRequestValue = o || [], this._beginRenderDecorations(t ?? this.occurrencesHighlightDelay));
        }, Vr);
      } catch (o) {
        this.logService.error("Unexpected error during occurrence request. Log: ", o);
      } finally {
        s.dispose();
      }
    } else if (this.model.uri.scheme === ft.vscodeNotebookCell) {
      const i = ++this.workerRequestTokenId;
      if (this.workerRequestCompleted = !1, !qI.query || !qI.query.modelInfo) return;
      const r = await this._tryCreateQueryModelReference(qI.query.modelInfo.modelURI);
      if (!r) return;
      try {
        this.workerRequest = this.computeWithModel(r.object.textEditorModel, qI.query.modelInfo.selection, [this.model]), this.workerRequest?.result.then(s => {
          i === this.workerRequestTokenId && (this.workerRequestCompleted = !0, this.workerRequestValue = s || [], this._beginRenderDecorations(t ?? this.occurrencesHighlightDelay));
        }, Vr);
      } catch (s) {
        this.logService.error("Unexpected error during occurrence request. Log: ", s);
      } finally {
        r.dispose();
      }
    }
  }
  async _tryCreateQueryModelReference(e) {
    try {
      return await this.textModelService.createModelReference(e);
    } catch (t) {
      this.logService.trace("[wordHighlighter] could not resolve query model", e.toString(), t);
      return;
    }
  }
  computeWithModel(e, t, n) {
    return n.length ? vMb(this.multiDocumentProviders, e, t, this.editor.getOption(136), n) : fMb(this.providers, e, t, this.editor.getOption(136));
  }
  _beginRenderDecorations(e) {
    const t = new Date().getTime(),
      n = this.lastCursorPositionChangeTime + e;
    t >= n ? (this.renderDecorationsTimer = -1, this.renderDecorations()) : this.renderDecorationsTimer = setTimeout(() => {
      this.renderDecorations();
    }, n - t);
  }
  renderDecorations() {
    this.renderDecorationsTimer = -1;
    const e = this.codeEditorService.listCodeEditors();
    for (const t of e) {
      const n = eSe.get(t);
      if (!n) continue;
      const i = [],
        r = t.getModel()?.uri;
      if (r && this.workerRequestValue.has(r)) {
        const s = qI.storedDecorationIDs.get(r),
          o = this.workerRequestValue.get(r);
        if (o) for (const c of o) c.range && i.push({
          range: c.range,
          options: nRb(c.kind)
        });
        let a = [];
        t.changeDecorations(c => {
          a = c.deltaDecorations(s ?? [], i);
        }), qI.storedDecorationIDs = qI.storedDecorationIDs.set(r, a), i.length > 0 && (n.wordHighlighter?.decorations.set(i), n.wordHighlighter?._hasWordHighlights.set(!0));
      }
    }
    this.workerRequest = null;
  }
  dispose() {
    this._stopSingular(), this.toUnhook.dispose();
  }
};
qI.storedDecorationIDs = new $c(), qI.query = null, qI = re([C(4, wc), C(5, ic), C(6, qt), C(7, Gn)], qI);
var eSe = class extends Ee {
  static get(e) {
    return e.getContribution(eSe.ID);
  }
  constructor(e, t, n, i, r, s, o) {
    super(), this._wordHighlighter = null;
    const a = () => {
      e.hasModel() && !e.getModel().isTooLargeForTokenization() && e.getModel().uri.scheme !== ft.accessibleView && (this._wordHighlighter = new qI(e, n.documentHighlightProvider, n.multiDocumentHighlightProvider, t, r, i, s, o));
    };
    this._register(e.onDidChangeModel(c => {
      this._wordHighlighter && (!c.newModelUrl && c.oldModelUrl?.scheme !== ft.vscodeNotebookCell && this.wordHighlighter?.stop(), this._wordHighlighter.dispose(), this._wordHighlighter = null), a();
    })), a();
  }
  get wordHighlighter() {
    return this._wordHighlighter;
  }
  saveViewState() {
    return !!(this._wordHighlighter && this._wordHighlighter.hasDecorations());
  }
  moveNext() {
    this._wordHighlighter?.moveNext();
  }
  moveBack() {
    this._wordHighlighter?.moveBack();
  }
  restoreViewState(e) {
    this._wordHighlighter && e && this._wordHighlighter.restore(250);
  }
  stopHighlighting() {
    this._wordHighlighter?.stop();
  }
  dispose() {
    this._wordHighlighter && (this._wordHighlighter.dispose(), this._wordHighlighter = null), super.dispose();
  }
};
eSe.ID = "editor.contrib.wordHighlighter", eSe = re([C(1, Tn), C(2, sl), C(3, ic), C(4, wc), C(5, qt), C(6, Gn)], eSe);
var XLp = class extends Ka {
    constructor(e, t) {
      super(t), this._isNext = e;
    }
    run(e, t) {
      const n = eSe.get(t);
      n && (this._isNext ? n.moveNext() : n.moveBack());
    }
  },
  _Mb = class extends XLp {
    constructor() {
      super(!0, {
        id: "editor.action.wordHighlight.next",
        label: De(1705, "Go to Next Symbol Highlight"),
        precondition: bKo,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: ve.F7,
          weight: 100
        }
      });
    }
  },
  bMb = class extends XLp {
    constructor() {
      super(!1, {
        id: "editor.action.wordHighlight.prev",
        label: De(1706, "Go to Previous Symbol Highlight"),
        precondition: bKo,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Me.Shift | ve.F7,
          weight: 100
        }
      });
    }
  },
  yMb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.wordHighlight.trigger",
        label: De(1707, "Trigger Symbol Highlight"),
        precondition: void 0,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: 0,
          weight: 100
        }
      });
    }
    run(e, t, n) {
      const i = eSe.get(t);
      i && i.restoreViewState(!0);
    }
  };
vp(eSe.ID, eSe, 0), vo(_Mb), vo(bMb), vo(yMb), aHn(_Ko), I(), Hr(), Cc(), M3t(), d1(), nse(), bki(), obn(), ya(), rr(), vf(), wd(), VT(), ut(), Hp(), dn(), sf();
var pfr = class extends h2 {
    constructor(e) {
      super(e), this._inSelectionMode = e.inSelectionMode, this._wordNavigationType = e.wordNavigationType;
    }
    runEditorCommand(e, t, n) {
      if (!t.hasModel()) return;
      const i = hue(t.getOption(136), t.getOption(135)),
        r = t.getModel(),
        s = t.getSelections(),
        o = s.length > 1,
        a = s.map(c => {
          const l = new Yn(c.positionLineNumber, c.positionColumn),
            u = this._move(i, r, l, this._wordNavigationType, o);
          return this._moveTo(c, u, this._inSelectionMode);
        });
      if (r.pushStackElement(), t._getViewModel().setCursorStates("moveWordCommand", 3, a.map(c => Ib.fromModelSelection(c))), a.length === 1) {
        const c = new Yn(a[0].positionLineNumber, a[0].positionColumn);
        t.revealPosition(c, 0);
      }
    }
    _moveTo(e, t, n) {
      return n ? new Ja(e.selectionStartLineNumber, e.selectionStartColumn, t.lineNumber, t.column) : new Ja(t.lineNumber, t.column, t.lineNumber, t.column);
    }
  },
  iot = class extends pfr {
    _move(e, t, n, i, r) {
      return T6.moveWordLeft(e, t, n, i, r);
    }
  },
  rot = class extends pfr {
    _move(e, t, n, i, r) {
      return T6.moveWordRight(e, t, n, i);
    }
  },
  SMb = class extends iot {
    constructor() {
      super({
        inSelectionMode: !1,
        wordNavigationType: 0,
        id: "cursorWordStartLeft",
        precondition: void 0
      });
    }
  },
  kMb = class extends iot {
    constructor() {
      super({
        inSelectionMode: !1,
        wordNavigationType: 2,
        id: "cursorWordEndLeft",
        precondition: void 0
      });
    }
  },
  wMb = class extends iot {
    constructor() {
      super({
        inSelectionMode: !1,
        wordNavigationType: 1,
        id: "cursorWordLeft",
        precondition: void 0,
        kbOpts: {
          kbExpr: he.and(mn.textInputFocus, he.and(AE, xve)?.negate()),
          primary: Me.CtrlCmd | ve.LeftArrow,
          mac: {
            primary: Me.Alt | ve.LeftArrow
          },
          weight: 100
        }
      });
    }
  },
  CMb = class extends iot {
    constructor() {
      super({
        inSelectionMode: !0,
        wordNavigationType: 0,
        id: "cursorWordStartLeftSelect",
        precondition: void 0
      });
    }
  },
  TMb = class extends iot {
    constructor() {
      super({
        inSelectionMode: !0,
        wordNavigationType: 2,
        id: "cursorWordEndLeftSelect",
        precondition: void 0
      });
    }
  },
  EMb = class extends iot {
    constructor() {
      super({
        inSelectionMode: !0,
        wordNavigationType: 1,
        id: "cursorWordLeftSelect",
        precondition: void 0,
        kbOpts: {
          kbExpr: he.and(mn.textInputFocus, he.and(AE, xve)?.negate()),
          primary: Me.CtrlCmd | Me.Shift | ve.LeftArrow,
          mac: {
            primary: Me.Alt | Me.Shift | ve.LeftArrow
          },
          weight: 100
        }
      });
    }
  },
  IMb = class extends iot {
    constructor() {
      super({
        inSelectionMode: !1,
        wordNavigationType: 3,
        id: "cursorWordAccessibilityLeft",
        precondition: void 0
      });
    }
    _move(e, t, n, i, r) {
      return super._move(hue(xY.wordSeparators.defaultValue, e.intlSegmenterLocales), t, n, i, r);
    }
  },
  xMb = class extends iot {
    constructor() {
      super({
        inSelectionMode: !0,
        wordNavigationType: 3,
        id: "cursorWordAccessibilityLeftSelect",
        precondition: void 0
      });
    }
    _move(e, t, n, i, r) {
      return super._move(hue(xY.wordSeparators.defaultValue, e.intlSegmenterLocales), t, n, i, r);
    }
  },
  AMb = class extends rot {
    constructor() {
      super({
        inSelectionMode: !1,
        wordNavigationType: 0,
        id: "cursorWordStartRight",
        precondition: void 0
      });
    }
  },
  RMb = class extends rot {
    constructor() {
      super({
        inSelectionMode: !1,
        wordNavigationType: 2,
        id: "cursorWordEndRight",
        precondition: void 0,
        kbOpts: {
          kbExpr: he.and(mn.textInputFocus, he.and(AE, xve)?.negate()),
          primary: Me.CtrlCmd | ve.RightArrow,
          mac: {
            primary: Me.Alt | ve.RightArrow
          },
          weight: 100
        }
      });
    }
  },
  MMb = class extends rot {
    constructor() {
      super({
        inSelectionMode: !1,
        wordNavigationType: 2,
        id: "cursorWordRight",
        precondition: void 0
      });
    }
  },
  DMb = class extends rot {
    constructor() {
      super({
        inSelectionMode: !0,
        wordNavigationType: 0,
        id: "cursorWordStartRightSelect",
        precondition: void 0
      });
    }
  },
  PMb = class extends rot {
    constructor() {
      super({
        inSelectionMode: !0,
        wordNavigationType: 2,
        id: "cursorWordEndRightSelect",
        precondition: void 0,
        kbOpts: {
          kbExpr: he.and(mn.textInputFocus, he.and(AE, xve)?.negate()),
          primary: Me.CtrlCmd | Me.Shift | ve.RightArrow,
          mac: {
            primary: Me.Alt | Me.Shift | ve.RightArrow
          },
          weight: 100
        }
      });
    }
  },
  LMb = class extends rot {
    constructor() {
      super({
        inSelectionMode: !0,
        wordNavigationType: 2,
        id: "cursorWordRightSelect",
        precondition: void 0
      });
    }
  },
  NMb = class extends rot {
    constructor() {
      super({
        inSelectionMode: !1,
        wordNavigationType: 3,
        id: "cursorWordAccessibilityRight",
        precondition: void 0
      });
    }
    _move(e, t, n, i, r) {
      return super._move(hue(xY.wordSeparators.defaultValue, e.intlSegmenterLocales), t, n, i, r);
    }
  },
  OMb = class extends rot {
    constructor() {
      super({
        inSelectionMode: !0,
        wordNavigationType: 3,
        id: "cursorWordAccessibilityRightSelect",
        precondition: void 0
      });
    }
    _move(e, t, n, i, r) {
      return super._move(hue(xY.wordSeparators.defaultValue, e.intlSegmenterLocales), t, n, i, r);
    }
  },
  mfr = class extends h2 {
    constructor(e) {
      super(e), this._whitespaceHeuristics = e.whitespaceHeuristics, this._wordNavigationType = e.wordNavigationType;
    }
    runEditorCommand(e, t, n) {
      const i = e.get(bC);
      if (!t.hasModel()) return;
      const r = hue(t.getOption(136), t.getOption(135)),
        s = t.getModel(),
        o = t.getSelections(),
        a = t.getOption(6),
        c = t.getOption(11),
        l = i.getLanguageConfiguration(s.getLanguageId()).getAutoClosingPairs(),
        u = t._getViewModel(),
        h = o.map(p => {
          const g = this._delete({
            wordSeparators: r,
            model: s,
            selection: p,
            whitespaceHeuristics: this._whitespaceHeuristics,
            autoClosingDelete: t.getOption(9),
            autoClosingBrackets: a,
            autoClosingQuotes: c,
            autoClosingPairs: l,
            autoClosedCharacters: u.getCursorAutoClosedCharacters()
          }, this._wordNavigationType);
          return new w6(g, "");
        });
      t.pushUndoStop(), t.executeCommands(this.id, h), t.pushUndoStop();
    }
  },
  yKo = class extends mfr {
    _delete(e, t) {
      const n = T6.deleteWordLeft(e, t);
      return n || new _t(1, 1, 1, 1);
    }
  },
  SKo = class extends mfr {
    _delete(e, t) {
      const n = T6.deleteWordRight(e, t);
      if (n) return n;
      const i = e.model.getLineCount(),
        r = e.model.getLineMaxColumn(i);
      return new _t(i, r, i, r);
    }
  },
  FMb = class extends yKo {
    constructor() {
      super({
        whitespaceHeuristics: !1,
        wordNavigationType: 0,
        id: "deleteWordStartLeft",
        precondition: mn.writable
      });
    }
  },
  BMb = class extends yKo {
    constructor() {
      super({
        whitespaceHeuristics: !1,
        wordNavigationType: 2,
        id: "deleteWordEndLeft",
        precondition: mn.writable
      });
    }
  },
  UMb = class extends yKo {
    constructor() {
      super({
        whitespaceHeuristics: !0,
        wordNavigationType: 0,
        id: "deleteWordLeft",
        precondition: mn.writable,
        kbOpts: {
          kbExpr: mn.textInputFocus,
          primary: Me.CtrlCmd | ve.Backspace,
          mac: {
            primary: Me.Alt | ve.Backspace
          },
          weight: 100
        }
      });
    }
  },
  $Mb = class extends SKo {
    constructor() {
      super({
        whitespaceHeuristics: !1,
        wordNavigationType: 0,
        id: "deleteWordStartRight",
        precondition: mn.writable
      });
    }
  },
  HMb = class extends SKo {
    constructor() {
      super({
        whitespaceHeuristics: !1,
        wordNavigationType: 2,
        id: "deleteWordEndRight",
        precondition: mn.writable
      });
    }
  },
  WMb = class extends SKo {
    constructor() {
      super({
        whitespaceHeuristics: !0,
        wordNavigationType: 2,
        id: "deleteWordRight",
        precondition: mn.writable,
        kbOpts: {
          kbExpr: mn.textInputFocus,
          primary: Me.CtrlCmd | ve.Delete,
          mac: {
            primary: Me.Alt | ve.Delete
          },
          weight: 100
        }
      });
    }
  },
  GMb = class extends Ka {
    constructor() {
      super({
        id: "deleteInsideWord",
        precondition: mn.writable,
        label: De(1708, "Delete Word")
      });
    }
    run(e, t, n) {
      if (!t.hasModel()) return;
      const i = hue(t.getOption(136), t.getOption(135)),
        r = t.getModel(),
        o = t.getSelections().map(a => {
          const c = T6.deleteInsideWord(i, r, a);
          return new w6(c, "");
        });
      t.pushUndoStop(), t.executeCommands(this.id, o), t.pushUndoStop();
    }
  };
Hc(new SMb()), Hc(new kMb()), Hc(new wMb()), Hc(new CMb()), Hc(new TMb()), Hc(new EMb()), Hc(new AMb()), Hc(new RMb()), Hc(new MMb()), Hc(new DMb()), Hc(new PMb()), Hc(new LMb()), Hc(new IMb()), Hc(new xMb()), Hc(new NMb()), Hc(new OMb()), Hc(new FMb()), Hc(new BMb()), Hc(new UMb()), Hc(new $Mb()), Hc(new HMb()), Hc(new WMb()), vo(GMb), I(), Hr(), Cc(), bki(), rr(), wd(), wi();
var jMb = class extends mfr {
    constructor() {
      super({
        whitespaceHeuristics: !0,
        wordNavigationType: 0,
        id: "deleteWordPartLeft",
        precondition: mn.writable,
        kbOpts: {
          kbExpr: mn.textInputFocus,
          primary: 0,
          mac: {
            primary: Me.WinCtrl | Me.Alt | ve.Backspace
          },
          weight: 100
        }
      });
    }
    _delete(e, t) {
      const n = abn.deleteWordPartLeft(e);
      return n || new _t(1, 1, 1, 1);
    }
  },
  VMb = class extends mfr {
    constructor() {
      super({
        whitespaceHeuristics: !0,
        wordNavigationType: 2,
        id: "deleteWordPartRight",
        precondition: mn.writable,
        kbOpts: {
          kbExpr: mn.textInputFocus,
          primary: 0,
          mac: {
            primary: Me.WinCtrl | Me.Alt | ve.Delete
          },
          weight: 100
        }
      });
    }
    _delete(e, t) {
      const n = abn.deleteWordPartRight(e);
      if (n) return n;
      const i = e.model.getLineCount(),
        r = e.model.getLineMaxColumn(i);
      return new _t(i, r, i, r);
    }
  },
  ZLp = class extends pfr {
    _move(e, t, n, i, r) {
      return abn.moveWordPartLeft(e, t, n, r);
    }
  },
  qMb = class extends ZLp {
    constructor() {
      super({
        inSelectionMode: !1,
        wordNavigationType: 0,
        id: "cursorWordPartLeft",
        precondition: void 0,
        kbOpts: {
          kbExpr: mn.textInputFocus,
          primary: 0,
          mac: {
            primary: Me.WinCtrl | Me.Alt | ve.LeftArrow
          },
          weight: 100
        }
      });
    }
  };
xi.registerCommandAlias("cursorWordPartStartLeft", "cursorWordPartLeft");
var zMb = class extends ZLp {
  constructor() {
    super({
      inSelectionMode: !0,
      wordNavigationType: 0,
      id: "cursorWordPartLeftSelect",
      precondition: void 0,
      kbOpts: {
        kbExpr: mn.textInputFocus,
        primary: 0,
        mac: {
          primary: Me.WinCtrl | Me.Alt | Me.Shift | ve.LeftArrow
        },
        weight: 100
      }
    });
  }
};
xi.registerCommandAlias("cursorWordPartStartLeftSelect", "cursorWordPartLeftSelect");
var QLp = class extends pfr {
    _move(e, t, n, i, r) {
      return abn.moveWordPartRight(e, t, n);
    }
  },
  KMb = class extends QLp {
    constructor() {
      super({
        inSelectionMode: !1,
        wordNavigationType: 2,
        id: "cursorWordPartRight",
        precondition: void 0,
        kbOpts: {
          kbExpr: mn.textInputFocus,
          primary: 0,
          mac: {
            primary: Me.WinCtrl | Me.Alt | ve.RightArrow
          },
          weight: 100
        }
      });
    }
  },
  YMb = class extends QLp {
    constructor() {
      super({
        inSelectionMode: !0,
        wordNavigationType: 2,
        id: "cursorWordPartRightSelect",
        precondition: void 0,
        kbOpts: {
          kbExpr: mn.textInputFocus,
          primary: 0,
          mac: {
            primary: Me.WinCtrl | Me.Alt | Me.Shift | ve.RightArrow
          },
          weight: 100
        }
      });
    }
  };
Hc(new jMb()), Hc(new VMb()), Hc(new qMb()), Hc(new zMb()), Hc(new KMb()), Hc(new YMb()), I(), we(), Cc(), Jt(), nt(), pH(), ga();
var XMb = class extends Ee {
    constructor(e) {
      super(), this.allowEditorOverflow = !0, this.editor = e;
      const t = ze("div.worktreeEditingHintWidget");
      t.style.width = "100%", t.style.boxSizing = "border-box", t.style.pointerEvents = "none", t.style.display = "none", t.style.justifyContent = "center", t.style.zIndex = "2540";
      const n = ze("div.worktreeEditingHintWidget__bubble");
      n.textContent = "Editing in worktree", t.appendChild(n), this.domNode = t, this.bubbleNode = n, this.editor.addOverlayWidget(this);
    }
    getId() {
      return "worktreeEditingHintWidget";
    }
    getDomNode() {
      return this.domNode;
    }
    getPosition() {
      return {
        preference: 2
      };
    }
    _getTargetWindow() {
      return Ii(this.domNode);
    }
    showFor(e) {
      const t = this._getTargetWindow();
      this.hideTimer !== void 0 && (t.clearTimeout(this.hideTimer), this.hideTimer = void 0), this.fadeTimer !== void 0 && (t.clearTimeout(this.fadeTimer), this.fadeTimer = void 0), this.domNode.style.display = "flex", this.domNode.classList.remove("is-hiding"), this.bubbleNode.offsetHeight, this.domNode.classList.add("is-visible"), this.editor.layoutOverlayWidget(this);
      const n = Math.min(200, e);
      this.hideTimer = t.setTimeout(() => {
        this.domNode.classList.add("is-hiding"), this.fadeTimer = t.setTimeout(() => {
          this.domNode.classList.remove("is-visible"), this.domNode.classList.remove("is-hiding"), this.domNode.style.display = "none", this.editor.layoutOverlayWidget(this);
        }, n);
      }, Math.max(0, e - n));
    }
    dispose() {
      const e = this._getTargetWindow();
      this.hideTimer !== void 0 && (e.clearTimeout(this.hideTimer), this.hideTimer = void 0), this.fadeTimer !== void 0 && (e.clearTimeout(this.fadeTimer), this.fadeTimer = void 0), this.editor.removeOverlayWidget(this), super.dispose();
    }
  },
  NHn = class extends Ee {
    constructor(e, t, n) {
      super(), this.hasShownForCurrentModel = !1, this.editor = e, this.instantiationService = t, this.worktreeManagerService = n, this.widget = this._register(new XMb(this.editor)), this._register(this.editor.onDidChangeModel(() => {
        this.hasShownForCurrentModel = !1, this.modelPathCache = this._getCurrentFsPath();
      })), this._register(this.editor.onDidChangeModelContent(() => {
        if (this.hasShownForCurrentModel) return;
        const i = this.modelPathCache ?? this._getCurrentFsPath();
        i && this._isInCursorWorktrees(i) && (this.hasShownForCurrentModel = !0, this.widget?.showFor(2500));
      })), this.modelPathCache = this._getCurrentFsPath();
    }
    _getCurrentFsPath() {
      const e = this.editor.getModel()?.uri;
      if (!(!e || e.scheme !== "file")) return e.fsPath;
    }
    _isInCursorWorktrees(e) {
      const t = this.worktreeManagerService.getWorktreesRoot(),
        n = this._withTrailingSep(yM(t)),
        i = yM(e);
      return hS === "\\" ? i.toLowerCase().startsWith(n.toLowerCase()) : i.startsWith(n);
    }
    _withTrailingSep(e) {
      return e.endsWith(hS) ? e : e + hS;
    }
  };
NHn.ID = "worktreeEditingHint", NHn = re([C(1, wt), C(2, Xoe)], NHn), vp(NHn.ID, NHn, 3), I(), we(), Cc(), Jt(), O$e(), Ct();
var kKo = class extends Ee {
  constructor(e) {
    super(), this._editor = e, this._hasShownNotification = !1, this._contentChangeListener = this._register(new on()), this._widget = this._register(new ZMb(this._editor)), this._register(this._editor.onDidChangeModel(() => {
      this._hasShownNotification = !1, this._setupContentChangeListener();
    })), this._setupContentChangeListener();
  }
  _setupContentChangeListener() {
    this._contentChangeListener.clear();
    const e = this._editor.getModel();
    if (!e) return;
    const t = e.uri;
    NEe(t) && (this._contentChangeListener.value = this._editor.onDidChangeModelContent(n => {
      !this._hasShownNotification && n.changes.length > 0 && (this._hasShownNotification = !0, this._widget.show(), this._contentChangeListener.clear());
    }));
  }
};
kKo.ID = "editor.contrib.worktreeNotification";
var ZMb = class extends Ee {
  constructor(e) {
    super(), this._editor = e, this.allowEditorOverflow = !0, this._isVisible = !1, this._onDidChangeVisibility = this._register(new be()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, this._domNode = ze("div.worktree-notification-widget"), this._domNode.style.cssText = `
			display: none;
			position: absolute;
			top: 16px;
			right: 16px;
			background-color: var(--vscode-notifications-background);
			color: var(--vscode-notifications-foreground);
			border: 1px solid var(--vscode-notifications-border);
			border-radius: 4px;
			padding: 8px 16px;
			box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
			z-index: 100;
			pointer-events: none;
			font-size: 13px;
			font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
			opacity: 0;
			transition: opacity 0.3s ease-in-out;
		`, this._contentNode = ze("div"), this._contentNode.textContent = "Editing in worktree", this._contentNode.style.cssText = `
			white-space: nowrap;
			user-select: none;
		`, this._domNode.appendChild(this._contentNode), this._editor.addOverlayWidget(this), this._register({
      dispose: () => {
        const t = this._getTargetWindow();
        this._hideTimeout !== void 0 && (t.clearTimeout(this._hideTimeout), this._hideTimeout = void 0);
      }
    });
  }
  _getTargetWindow() {
    return Ii(this._domNode);
  }
  getId() {
    return "editor.worktreeNotificationWidget";
  }
  getDomNode() {
    return this._domNode;
  }
  getPosition() {
    return {
      preference: 2
    };
  }
  show() {
    if (this._isVisible) return;
    this._isVisible = !0, this._hideTimeout !== void 0 && (this._getTargetWindow().clearTimeout(this._hideTimeout), this._hideTimeout = void 0), this._domNode.style.display = "block", this._domNode.offsetHeight, this._domNode.style.opacity = "1";
    const e = this._getTargetWindow();
    this._hideTimeout = e.setTimeout(() => {
      this._fadeOut();
    }, 3e3), this._onDidChangeVisibility.fire(!0);
  }
  _fadeOut() {
    this._domNode.style.opacity = "0";
    const e = this._getTargetWindow();
    this._hideTimeout = e.setTimeout(() => {
      this._hide();
    }, 300);
  }
  _hide() {
    this._isVisible && (this._isVisible = !1, this._domNode.style.display = "none", this._onDidChangeVisibility.fire(!1));
  }
  dispose() {
    this._editor.removeOverlayWidget(this), super.dispose();
  }
};
vp(kKo.ID, kKo, 2), I(), br(), Ya(), mnl(), Rue(), Ih(), Ese(), we(), Ct();
var wKo = class extends Ee {
  constructor(e, t, n) {
    super(), this._textModel = e, this._languageFeaturesService = t, this._outlineModelService = n, this._currentModel = Qo(this, void 0);
    const i = S6("documentSymbolProvider.onDidChange", this._languageFeaturesService.documentSymbolProvider.onDidChange),
      r = S6("_textModel.onDidChangeContent", It.debounce(s => this._textModel.onDidChangeContent(s), () => {}, 100));
    this._register(aw(async (s, o) => {
      i.read(s), r.read(s);
      const a = o.add(new Gel()),
        c = await this._outlineModelService.getOrCreate(this._textModel, a.token);
      o.isDisposed || this._currentModel.set(c, void 0);
    }));
  }
  getBreadcrumbItems(e, t) {
    const n = this._currentModel.read(t);
    if (!n) return [];
    const i = n.asListOfDocumentSymbols().filter(r => e.contains(r.range.startLineNumber) && !e.contains(r.range.endLineNumber));
    return i.sort(a6c(OP(r => r.range.endLineNumber - r.range.startLineNumber, b5))), i.map(r => ({
      name: r.name,
      kind: r.kind,
      startLineNumber: r.range.startLineNumber
    }));
  }
};
wKo = re([C(1, sl), C(2, Tse)], wKo), TXe.setBreadcrumbsSourceFactory((e, t) => t.createInstance(wKo, e)), Vnp(), I(), Cc(), I(), zC(), we(), Cc(), rr(), wd(), I(), Jt(), xI(), Ct(), we(), d1(), ya(), HCe(), Ab(), Na(), Ls(), u$(), Nft(), NY(), El(), r0e(), rr(), I(), I(), I();
function gfr() {}