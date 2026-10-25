var wpE = class extends fP {
    constructor() {
      super({
        id: "editor.action.showOrFocusStandaloneColorPicker",
        title: {
          ...xt(1025, "Show or Focus Standalone Color Picker"),
          mnemonicTitle: D(1024, null)
        },
        precondition: void 0,
        menu: [{
          id: Nt.CommandPalette
        }],
        metadata: {
          description: xt(1026, "Show or focus a standalone color picker which uses the default color provider. It displays hex/rgb/hsl colors.")
        }
      });
    }
    runEditorCommand(t, e) {
      vpt.get(e)?.showOrFocus();
    }
  },
  CpE = class extends xu {
    constructor() {
      super({
        id: "editor.action.hideColorPicker",
        label: xt(1027, "Hide the Color Picker"),
        precondition: ui.standaloneColorPickerVisible.isEqualTo(!0),
        kbOpts: {
          primary: Xe.Escape,
          weight: 100
        },
        metadata: {
          description: xt(1028, "Hide the standalone color picker.")
        }
      });
    }
    run(t, e) {
      vpt.get(e)?.hide();
    }
  },
  TpE = class extends xu {
    constructor() {
      super({
        id: "editor.action.insertColorWithStandaloneColorPicker",
        label: xt(1029, "Insert Color with Standalone Color Picker"),
        precondition: ui.standaloneColorPickerFocused.isEqualTo(!0),
        kbOpts: {
          primary: Xe.Enter,
          weight: 100
        },
        metadata: {
          description: xt(1030, "Insert hex/rgb/hsl colors with the focused standalone color picker.")
        }
      });
    }
    run(t, e) {
      vpt.get(e)?.insertColor();
    }
  };
Js(), Il(CpE), Il(TpE), Ht(wpE), nv(Mqs.ID, Mqs, 2), nv(vpt.ID, vpt, 1), nv(D6e.ID, D6e, 1), mqi(vPr), rSt.register(cui), us.registerCommand("_executeDocumentColorProvider", function (t, ...e) {
  const [n] = e;
  if (!(n instanceof st)) throw _S();
  const {
    model: i,
    colorProviderRegistry: r,
    defaultColorDecoratorsEnablement: s
  } = chh(t, n);
  return _ta(new dhh(), r, i, Qs.None, s);
}), us.registerCommand("_executeColorPresentationProvider", function (t, ...e) {
  const [n, i] = e,
    {
      uri: r,
      range: s
    } = i;
  if (!(r instanceof st) || !Array.isArray(n) || n.length !== 4 || !zt.isIRange(s)) throw _S();
  const {
      model: o,
      colorProviderRegistry: a,
      defaultColorDecoratorsEnablement: l
    } = chh(t, r),
    [c, u, d, h] = n;
  return _ta(new hhh({
    range: s,
    color: {
      red: c,
      green: u,
      blue: d,
      alpha: h
    }
  }), a, o, Qs.None, l);
}), E(), Oa(), Fd(), Js(), hf(), vD(), E(), T0(), $j(), qc(), Js(), wy();
var gqi = class Yvu {
  constructor(e, n, i) {
    this.languageConfigurationService = i, this._selection = e, this._insertSpace = n, this._usedEndToken = null;
  }
  static _haystackHasNeedleAtOffset(e, n, i) {
    if (i < 0) return !1;
    const r = n.length,
      s = e.length;
    if (i + r > s) return !1;
    for (let o = 0; o < r; o++) {
      const a = e.charCodeAt(i + o),
        l = n.charCodeAt(o);
      if (a !== l && !(a >= li.A && a <= li.Z && a + 32 === l) && !(l >= li.A && l <= li.Z && l + 32 === a)) return !1;
    }
    return !0;
  }
  _createOperationsForBlockComment(e, n, i, r, s, o) {
    const a = e.startLineNumber,
      l = e.startColumn,
      c = e.endLineNumber,
      u = e.endColumn,
      d = s.getLineContent(a),
      h = s.getLineContent(c);
    let p = d.lastIndexOf(n, l - 1 + n.length),
      f = h.indexOf(i, u - 1 - i.length);
    if (p !== -1 && f !== -1) if (a === c) d.substring(p + n.length, f).indexOf(i) >= 0 && (p = -1, f = -1);else {
      const _ = d.substring(p + n.length),
        b = h.substring(0, f);
      (_.indexOf(i) >= 0 || b.indexOf(i) >= 0) && (p = -1, f = -1);
    }
    let g;
    p !== -1 && f !== -1 ? (r && p + n.length < d.length && d.charCodeAt(p + n.length) === li.Space && (n = n + " "), r && f > 0 && h.charCodeAt(f - 1) === li.Space && (i = " " + i, f -= 1), g = Yvu._createRemoveBlockCommentOperations(new zt(a, p + n.length + 1, c, f + 1), n, i)) : (g = Yvu._createAddBlockCommentOperations(e, n, i, this._insertSpace), this._usedEndToken = g.length === 1 ? i : null);
    for (const _ of g) o.addTrackedEditOperation(_.range, _.text);
  }
  static _createRemoveBlockCommentOperations(e, n, i) {
    const r = [];
    return zt.isEmpty(e) ? r.push(Ak.delete(new zt(e.startLineNumber, e.startColumn - n.length, e.endLineNumber, e.endColumn + i.length))) : (r.push(Ak.delete(new zt(e.startLineNumber, e.startColumn - n.length, e.startLineNumber, e.startColumn))), r.push(Ak.delete(new zt(e.endLineNumber, e.endColumn, e.endLineNumber, e.endColumn + i.length)))), r;
  }
  static _createAddBlockCommentOperations(e, n, i, r) {
    const s = [];
    return zt.isEmpty(e) ? s.push(Ak.replace(new zt(e.startLineNumber, e.startColumn, e.endLineNumber, e.endColumn), n + "  " + i)) : (s.push(Ak.insert(new rr(e.startLineNumber, e.startColumn), n + (r ? " " : ""))), s.push(Ak.insert(new rr(e.endLineNumber, e.endColumn), (r ? " " : "") + i))), s;
  }
  getEditOperations(e, n) {
    const i = this._selection.startLineNumber,
      r = this._selection.startColumn;
    e.tokenization.tokenizeIfCheap(i);
    const s = e.getLanguageIdAtPosition(i, r),
      o = this.languageConfigurationService.getLanguageConfiguration(s).comments;
    !o || !o.blockCommentStartToken || !o.blockCommentEndToken || this._createOperationsForBlockComment(this._selection, o.blockCommentStartToken, o.blockCommentEndToken, this._insertSpace, e, n);
  }
  computeCursorState(e, n) {
    const i = n.getInverseEditOperations();
    if (i.length === 2) {
      const r = i[0],
        s = i[1];
      return new _u(r.range.endLineNumber, r.range.endColumn, s.range.startLineNumber, s.range.startColumn);
    } else {
      const r = i[0].range,
        s = this._usedEndToken ? -this._usedEndToken.length - 1 : 0;
      return new _u(r.endLineNumber, r.endColumn + s, r.endLineNumber, r.endColumn + s);
    }
  }
};
E(), T0(), Da(), Sz(), $j(), qc(), Js(), wy();
var EpE = class jLt {
  constructor(e, n, i, r, s, o, a) {
    this.languageConfigurationService = e, this._selection = n, this._indentSize = i, this._type = r, this._insertSpace = s, this._selectionId = null, this._deltaColumn = 0, this._moveEndPositionDown = !1, this._ignoreEmptyLines = o, this._ignoreFirstLine = a || !1;
  }
  static _gatherPreflightCommentStrings(e, n, i, r) {
    e.tokenization.tokenizeIfCheap(n);
    const s = e.getLanguageIdAtPosition(n, 1),
      o = r.getLanguageConfiguration(s).comments,
      a = o ? o.lineCommentToken : null;
    if (!a) return null;
    const l = [];
    for (let c = 0, u = i - n + 1; c < u; c++) l[c] = {
      ignore: !1,
      commentStr: a,
      commentStrOffset: 0,
      commentStrLength: a.length
    };
    return l;
  }
  static _analyzeLines(e, n, i, r, s, o, a, l, c) {
    let u = !0;
    const h = l.getLanguageConfiguration(c).comments?.lineCommentNoIndent ?? !1;
    let p;
    e === 0 ? p = !0 : e === 1 ? p = !1 : p = !0;
    for (let f = 0, g = r.length; f < g; f++) {
      const _ = r[f],
        b = s + f;
      if (b === s && a) {
        _.ignore = !0;
        continue;
      }
      const y = i.getLineContent(b),
        S = vY(y);
      if (S === -1) {
        _.ignore = o, _.commentStrOffset = h ? 0 : y.length;
        continue;
      }
      u = !1;
      const k = h ? 0 : S;
      if (_.ignore = !1, _.commentStrOffset = k, p && !gqi._haystackHasNeedleAtOffset(y, _.commentStr, k) && (e === 0 ? p = !1 : e === 1 || (_.ignore = !0)), p && n) {
        const w = S + _.commentStrLength;
        w < y.length && y.charCodeAt(w) === li.Space && (_.commentStrLength += 1);
      }
    }
    if (e === 0 && u) {
      p = !1;
      for (let f = 0, g = r.length; f < g; f++) r[f].ignore = !1;
    }
    return {
      supported: !0,
      shouldRemoveComments: p,
      lines: r
    };
  }
  static _gatherPreflightData(e, n, i, r, s, o, a, l) {
    const c = jLt._gatherPreflightCommentStrings(i, r, s, l),
      u = i.getLanguageIdAtPosition(r, 1);
    return c === null ? {
      supported: !1
    } : jLt._analyzeLines(e, n, i, c, r, o, a, l, u);
  }
  _executeLineComments(e, n, i, r) {
    let s;
    i.shouldRemoveComments ? s = jLt._createRemoveLineCommentsOperations(i.lines, r.startLineNumber) : (jLt._normalizeInsertionPoint(e, i.lines, r.startLineNumber, this._indentSize), s = this._createAddLineCommentsOperations(i.lines, r.startLineNumber));
    const o = new rr(r.positionLineNumber, r.positionColumn);
    for (let a = 0, l = s.length; a < l; a++) n.addEditOperation(s[a].range, s[a].text), zt.isEmpty(s[a].range) && zt.getStartPosition(s[a].range).equals(o) && e.getLineContent(o.lineNumber).length + 1 === o.column && (this._deltaColumn = (s[a].text || "").length);
    this._selectionId = n.trackSelection(r);
  }
  _attemptRemoveBlockComment(e, n, i, r) {
    let s = n.startLineNumber,
      o = n.endLineNumber;
    const a = r.length + Math.max(e.getLineFirstNonWhitespaceColumn(n.startLineNumber), n.startColumn);
    let l = e.getLineContent(s).lastIndexOf(i, a - 1),
      c = e.getLineContent(o).indexOf(r, n.endColumn - 1 - i.length);
    return l !== -1 && c === -1 && (c = e.getLineContent(s).indexOf(r, l + i.length), o = s), l === -1 && c !== -1 && (l = e.getLineContent(o).lastIndexOf(i, c), s = o), n.isEmpty() && (l === -1 || c === -1) && (l = e.getLineContent(s).indexOf(i), l !== -1 && (c = e.getLineContent(s).indexOf(r, l + i.length))), l !== -1 && e.getLineContent(s).charCodeAt(l + i.length) === li.Space && (i += " "), c !== -1 && e.getLineContent(o).charCodeAt(c - 1) === li.Space && (r = " " + r, c -= 1), l !== -1 && c !== -1 ? gqi._createRemoveBlockCommentOperations(new zt(s, l + i.length + 1, o, c + 1), i, r) : null;
  }
  _executeBlockComment(e, n, i) {
    e.tokenization.tokenizeIfCheap(i.startLineNumber);
    const r = e.getLanguageIdAtPosition(i.startLineNumber, 1),
      s = this.languageConfigurationService.getLanguageConfiguration(r).comments;
    if (!s || !s.blockCommentStartToken || !s.blockCommentEndToken) return;
    const o = s.blockCommentStartToken,
      a = s.blockCommentEndToken;
    let l = this._attemptRemoveBlockComment(e, i, o, a);
    if (!l) {
      if (i.isEmpty()) {
        const c = e.getLineContent(i.startLineNumber);
        let u = vY(c);
        u === -1 && (u = c.length), l = gqi._createAddBlockCommentOperations(new zt(i.startLineNumber, u + 1, i.startLineNumber, c.length + 1), o, a, this._insertSpace);
      } else l = gqi._createAddBlockCommentOperations(new zt(i.startLineNumber, e.getLineFirstNonWhitespaceColumn(i.startLineNumber), i.endLineNumber, e.getLineMaxColumn(i.endLineNumber)), o, a, this._insertSpace);
      l.length === 1 && (this._deltaColumn = o.length + 1);
    }
    this._selectionId = n.trackSelection(i);
    for (const c of l) n.addEditOperation(c.range, c.text);
  }
  getEditOperations(e, n) {
    let i = this._selection;
    if (this._moveEndPositionDown = !1, i.startLineNumber === i.endLineNumber && this._ignoreFirstLine) {
      n.addEditOperation(new zt(i.startLineNumber, e.getLineMaxColumn(i.startLineNumber), i.startLineNumber + 1, 1), i.startLineNumber === e.getLineCount() ? "" : `
`), this._selectionId = n.trackSelection(i);
      return;
    }
    i.startLineNumber < i.endLineNumber && i.endColumn === 1 && (this._moveEndPositionDown = !0, i = i.setEndPosition(i.endLineNumber - 1, e.getLineMaxColumn(i.endLineNumber - 1)));
    const r = jLt._gatherPreflightData(this._type, this._insertSpace, e, i.startLineNumber, i.endLineNumber, this._ignoreEmptyLines, this._ignoreFirstLine, this.languageConfigurationService);
    return r.supported ? this._executeLineComments(e, n, r, i) : this._executeBlockComment(e, n, i);
  }
  computeCursorState(e, n) {
    let i = n.getTrackedSelection(this._selectionId);
    return this._moveEndPositionDown && (i = i.setEndPosition(i.endLineNumber + 1, 1)), new _u(i.selectionStartLineNumber, i.selectionStartColumn + this._deltaColumn, i.positionLineNumber, i.positionColumn + this._deltaColumn);
  }
  static _createRemoveLineCommentsOperations(e, n) {
    const i = [];
    for (let r = 0, s = e.length; r < s; r++) {
      const o = e[r];
      o.ignore || i.push(Ak.delete(new zt(n + r, o.commentStrOffset + 1, n + r, o.commentStrOffset + o.commentStrLength + 1)));
    }
    return i;
  }
  _createAddLineCommentsOperations(e, n) {
    const i = [],
      r = this._insertSpace ? " " : "";
    for (let s = 0, o = e.length; s < o; s++) {
      const a = e[s];
      a.ignore || i.push(Ak.insert(new rr(n + s, a.commentStrOffset + 1), a.commentStr + r));
    }
    return i;
  }
  static nextVisibleColumn(e, n, i, r) {
    return i ? e + (n - e % n) : e + r;
  }
  static _normalizeInsertionPoint(e, n, i, r) {
    let s = rI.MAX_SAFE_SMALL_INTEGER,
      o,
      a;
    for (let l = 0, c = n.length; l < c; l++) {
      if (n[l].ignore) continue;
      const u = e.getLineContent(i + l);
      let d = 0;
      for (let h = 0, p = n[l].commentStrOffset; d < s && h < p; h++) d = jLt.nextVisibleColumn(d, r, u.charCodeAt(h) === li.Tab, 1);
      d < s && (s = d);
    }
    s = Math.floor(s / r) * r;
    for (let l = 0, c = n.length; l < c; l++) {
      if (n[l].ignore) continue;
      const u = e.getLineContent(i + l);
      let d = 0;
      for (o = 0, a = n[l].commentStrOffset; d < s && o < a; o++) d = jLt.nextVisibleColumn(d, r, u.charCodeAt(o) === li.Tab, 1);
      d > s ? n[l].commentStrOffset = o - 1 : n[l].commentStrOffset = o;
    }
  }
};
Lt(), ss();
var $Fc = class extends xu {
    constructor(t, e) {
      super(e), this._type = t;
    }
    run(t, e) {
      const n = t.get(yA);
      if (!e.hasModel()) return;
      const i = e.getModel(),
        r = [],
        s = i.getOptions(),
        o = e.getOption(23),
        a = e.getSelections().map((c, u) => ({
          selection: c,
          index: u,
          ignoreFirstLine: !1
        }));
      a.sort((c, u) => zt.compareRangesUsingStarts(c.selection, u.selection));
      let l = a[0];
      for (let c = 1; c < a.length; c++) {
        const u = a[c];
        l.selection.endLineNumber === u.selection.startLineNumber && (l.index < u.index ? u.ignoreFirstLine = !0 : (l.ignoreFirstLine = !0, l = u));
      }
      for (const c of a) r.push(new EpE(n, c.selection, s.indentSize, this._type, o.insertSpace, o.ignoreEmptyLines, c.ignoreFirstLine));
      e.pushUndoStop(), e.executeCommands(this.id, r), e.pushUndoStop();
    }
  },
  IpE = class extends $Fc {
    constructor() {
      super(0, {
        id: "editor.action.commentLine",
        label: xt(1033, "Toggle Line Comment"),
        precondition: ui.writable,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: dt.CtrlCmd | Xe.Slash,
          weight: 100
        },
        menuOpts: {
          menuId: Nt.MenubarEditMenu,
          group: "5_insert",
          title: D(1031, null),
          order: 1
        }
      });
    }
  },
  xpE = class extends $Fc {
    constructor() {
      super(1, {
        id: "editor.action.addCommentLine",
        label: xt(1034, "Add Line Comment"),
        precondition: ui.writable,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: Xl(wf, dt.CtrlCmd | Xe.KeyC),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.KeyC)
          },
          weight: 100
        }
      });
    }
  },
  ApE = class extends $Fc {
    constructor() {
      super(2, {
        id: "editor.action.removeCommentLine",
        label: xt(1035, "Remove Line Comment"),
        precondition: ui.writable,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: Xl(wf, dt.CtrlCmd | Xe.KeyU),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.KeyU)
          },
          weight: 100
        }
      });
    }
  },
  RpE = class extends xu {
    constructor() {
      super({
        id: "editor.action.blockComment",
        label: xt(1036, "Toggle Block Comment"),
        precondition: ui.writable,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: dt.Shift | dt.Alt | Xe.KeyA,
          linux: {
            primary: dt.CtrlCmd | dt.Shift | Xe.KeyA
          },
          weight: 100
        },
        menuOpts: {
          menuId: Nt.MenubarEditMenu,
          group: "5_insert",
          title: D(1032, null),
          order: 2
        }
      });
    }
    run(t, e) {
      const n = t.get(yA);
      if (!e.hasModel()) return;
      const i = e.getOption(23),
        r = [],
        s = e.getSelections();
      for (const o of s) r.push(new gqi(o, i.insertSpace, n));
      e.pushUndoStop(), e.executeCommands(this.id, r), e.pushUndoStop();
    }
  };
Il(IpE), Il(xpE), Il(ApE), Il(RpE), IXr(), E(), Oa(), Ve(), Fd(), hf(), Lt();
var HFc = class {
    constructor(t) {
      this.selections = t;
    }
    equals(t) {
      const e = this.selections.length,
        n = t.selections.length;
      if (e !== n) return !1;
      for (let i = 0; i < e; i++) if (!this.selections[i].equalsSelection(t.selections[i])) return !1;
      return !0;
    }
  },
  WFc = class {
    constructor(t, e, n) {
      this.cursorState = t, this.scrollTop = e, this.scrollLeft = n;
    }
  },
  idb = class Spy extends at {
    static get(e) {
      return e.getContribution(Spy.ID);
    }
    constructor(e) {
      super(), this._editor = e, this._isCursorUndoRedo = !1, this._undoStack = [], this._redoStack = [], this._register(e.onDidChangeModel(n => {
        this._undoStack = [], this._redoStack = [];
      })), this._register(e.onDidChangeModelContent(n => {
        this._undoStack = [], this._redoStack = [];
      })), this._register(e.onDidChangeCursorSelection(n => {
        if (this._isCursorUndoRedo || !n.oldSelections || n.oldModelVersionId !== n.modelVersionId) return;
        const i = new HFc(n.oldSelections);
        this._undoStack.length > 0 && this._undoStack[this._undoStack.length - 1].cursorState.equals(i) || (this._undoStack.push(new WFc(i, e.getScrollTop(), e.getScrollLeft())), this._redoStack = [], this._undoStack.length > 50 && this._undoStack.shift());
      }));
    }
    cursorUndo() {
      !this._editor.hasModel() || this._undoStack.length === 0 || (this._redoStack.push(new WFc(new HFc(this._editor.getSelections()), this._editor.getScrollTop(), this._editor.getScrollLeft())), this._applyState(this._undoStack.pop()));
    }
    cursorRedo() {
      !this._editor.hasModel() || this._redoStack.length === 0 || (this._undoStack.push(new WFc(new HFc(this._editor.getSelections()), this._editor.getScrollTop(), this._editor.getScrollLeft())), this._applyState(this._redoStack.pop()));
    }
    _applyState(e) {
      this._isCursorUndoRedo = !0, this._editor.setSelections(e.cursorState.selections), this._editor.setScrollPosition({
        scrollTop: e.scrollTop,
        scrollLeft: e.scrollLeft
      }), this._isCursorUndoRedo = !1;
    }
  };
idb.ID = "editor.contrib.cursorUndoRedoController";
var Dqs = idb,
  PpE = class extends xu {
    constructor() {
      super({
        id: "cursorUndo",
        label: xt(1047, "Cursor Undo"),
        precondition: void 0,
        kbOpts: {
          kbExpr: ui.textInputFocus,
          primary: dt.CtrlCmd | Xe.KeyU,
          weight: 100
        }
      });
    }
    run(t, e, n) {
      Dqs.get(e)?.cursorUndo();
    }
  },
  MpE = class extends xu {
    constructor() {
      super({
        id: "cursorRedo",
        label: xt(1048, "Cursor Redo"),
        precondition: void 0
      });
    }
    run(t, e, n) {
      Dqs.get(e)?.cursorRedo();
    }
  };
nv(Dqs.ID, Dqs, 0), Il(PpE), Il(MpE), E(), Oa(), Ve(), Ri(), Fd(), qc(), Js(), wy(), AC(), E(), Js(), wy();
var DpE = class {
  constructor(t, e, n) {
    this.selection = t, this.targetPosition = e, this.copy = n, this.targetSelection = null;
  }
  getEditOperations(t, e) {
    const n = t.getValueInRange(this.selection);
    if (this.copy || e.addEditOperation(this.selection, null), e.addEditOperation(new zt(this.targetPosition.lineNumber, this.targetPosition.column, this.targetPosition.lineNumber, this.targetPosition.column), n), this.selection.containsPosition(this.targetPosition) && !(this.copy && (this.selection.getEndPosition().equals(this.targetPosition) || this.selection.getStartPosition().equals(this.targetPosition)))) {
      this.targetSelection = this.selection;
      return;
    }
    if (this.copy) {
      this.targetSelection = new _u(this.targetPosition.lineNumber, this.targetPosition.column, this.selection.endLineNumber - this.selection.startLineNumber + this.targetPosition.lineNumber, this.selection.startLineNumber === this.selection.endLineNumber ? this.targetPosition.column + this.selection.endColumn - this.selection.startColumn : this.selection.endColumn);
      return;
    }
    if (this.targetPosition.lineNumber > this.selection.endLineNumber) {
      this.targetSelection = new _u(this.targetPosition.lineNumber - this.selection.endLineNumber + this.selection.startLineNumber, this.targetPosition.column, this.targetPosition.lineNumber, this.selection.startLineNumber === this.selection.endLineNumber ? this.targetPosition.column + this.selection.endColumn - this.selection.startColumn : this.selection.endColumn);
      return;
    }
    if (this.targetPosition.lineNumber < this.selection.endLineNumber) {
      this.targetSelection = new _u(this.targetPosition.lineNumber, this.targetPosition.column, this.targetPosition.lineNumber + this.selection.endLineNumber - this.selection.startLineNumber, this.selection.startLineNumber === this.selection.endLineNumber ? this.targetPosition.column + this.selection.endColumn - this.selection.startColumn : this.selection.endColumn);
      return;
    }
    this.selection.endColumn <= this.targetPosition.column ? this.targetSelection = new _u(this.targetPosition.lineNumber - this.selection.endLineNumber + this.selection.startLineNumber, this.selection.startLineNumber === this.selection.endLineNumber ? this.targetPosition.column - this.selection.endColumn + this.selection.startColumn : this.targetPosition.column - this.selection.endColumn + this.selection.startColumn, this.targetPosition.lineNumber, this.selection.startLineNumber === this.selection.endLineNumber ? this.targetPosition.column : this.selection.endColumn) : this.targetSelection = new _u(this.targetPosition.lineNumber - this.selection.endLineNumber + this.selection.startLineNumber, this.targetPosition.column, this.targetPosition.lineNumber, this.targetPosition.column + this.selection.endColumn - this.selection.startColumn);
  }
  computeCursorState(t, e) {
    return this.targetSelection;
  }
};
function F8n(t) {
  return vr ? t.altKey : t.ctrlKey;
}
var Nqs = class Kir extends at {
  static get(e) {
    return e.getContribution(Kir.ID);
  }
  constructor(e) {
    super(), this._editor = e, this._dndDecorationIds = this._editor.createDecorationsCollection(), this._register(this._editor.onMouseDown(n => this._onEditorMouseDown(n))), this._register(this._editor.onMouseUp(n => this._onEditorMouseUp(n))), this._register(this._editor.onMouseDrag(n => this._onEditorMouseDrag(n))), this._register(this._editor.onMouseDrop(n => this._onEditorMouseDrop(n))), this._register(this._editor.onMouseDropCanceled(() => this._onEditorMouseDropCanceled())), this._register(this._editor.onKeyDown(n => this.onEditorKeyDown(n))), this._register(this._editor.onKeyUp(n => this.onEditorKeyUp(n))), this._register(this._editor.onDidBlurEditorWidget(() => this.onEditorBlur())), this._register(this._editor.onDidBlurEditorText(() => this.onEditorBlur())), this._mouseDown = !1, this._modifierPressed = !1, this._dragSelection = null;
  }
  onEditorBlur() {
    this._removeDecoration(), this._dragSelection = null, this._mouseDown = !1, this._modifierPressed = !1;
  }
  onEditorKeyDown(e) {
    !this._editor.getOption(35) || this._editor.getOption(22) || (F8n(e) && (this._modifierPressed = !0), this._mouseDown && F8n(e) && this._editor.updateOptions({
      mouseStyle: "copy"
    }));
  }
  onEditorKeyUp(e) {
    !this._editor.getOption(35) || this._editor.getOption(22) || (F8n(e) && (this._modifierPressed = !1), this._mouseDown && e.keyCode === Kir.TRIGGER_KEY_VALUE && this._editor.updateOptions({
      mouseStyle: "default"
    }));
  }
  _onEditorMouseDown(e) {
    this._mouseDown = !0;
  }
  _onEditorMouseUp(e) {
    this._mouseDown = !1, this._editor.updateOptions({
      mouseStyle: "text"
    });
  }
  _onEditorMouseDrag(e) {
    const n = e.target;
    if (this._dragSelection === null) {
      const r = (this._editor.getSelections() || []).filter(s => n.position && s.containsPosition(n.position));
      if (r.length === 1) this._dragSelection = r[0];else return;
    }
    F8n(e.event) ? this._editor.updateOptions({
      mouseStyle: "copy"
    }) : this._editor.updateOptions({
      mouseStyle: "default"
    }), n.position && (this._dragSelection.containsPosition(n.position) ? this._removeDecoration() : this.showAt(n.position));
  }
  _onEditorMouseDropCanceled() {
    this._editor.updateOptions({
      mouseStyle: "text"
    }), this._removeDecoration(), this._dragSelection = null, this._mouseDown = !1;
  }
  _onEditorMouseDrop(e) {
    if (e.target && (this._hitContent(e.target) || this._hitMargin(e.target)) && e.target.position) {
      const n = new rr(e.target.position.lineNumber, e.target.position.column);
      if (this._dragSelection === null) {
        let i = null;
        if (e.event.shiftKey) {
          const r = this._editor.getSelection();
          if (r) {
            const {
              selectionStartLineNumber: s,
              selectionStartColumn: o
            } = r;
            i = [new _u(s, o, n.lineNumber, n.column)];
          }
        } else i = (this._editor.getSelections() || []).map(r => r.containsPosition(n) ? new _u(n.lineNumber, n.column, n.lineNumber, n.column) : r);
        this._editor.setSelections(i || [], "mouse", 3);
      } else (!this._dragSelection.containsPosition(n) || (F8n(e.event) || this._modifierPressed) && (this._dragSelection.getEndPosition().equals(n) || this._dragSelection.getStartPosition().equals(n))) && (this._editor.pushUndoStop(), this._editor.executeCommand(Kir.ID, new DpE(this._dragSelection, n, F8n(e.event) || this._modifierPressed)), this._editor.pushUndoStop());
    }
    this._editor.updateOptions({
      mouseStyle: "text"
    }), this._removeDecoration(), this._dragSelection = null, this._mouseDown = !1;
  }
  showAt(e) {
    this._dndDecorationIds.set([{
      range: new zt(e.lineNumber, e.column, e.lineNumber, e.column),
      options: Kir._DECORATION_OPTIONS
    }]), this._editor.revealPosition(e, 1);
  }
  _removeDecoration() {
    this._dndDecorationIds.clear();
  }
  _hitContent(e) {
    return e.type === 6 || e.type === 7;
  }
  _hitMargin(e) {
    return e.type === 2 || e.type === 3 || e.type === 4;
  }
  dispose() {
    this._removeDecoration(), this._dragSelection = null, this._mouseDown = !1, this._modifierPressed = !1, super.dispose();
  }
};
Nqs.ID = "editor.contrib.dragAndDrop", Nqs.TRIGGER_KEY_VALUE = vr ? Xe.Alt : Xe.Ctrl, Nqs._DECORATION_OPTIONS = eg.register({
  description: "dnd-target",
  className: "dnd-target"
});
var rdb = Nqs;
nv(rdb.ID, rdb, 2), E(), zve(), Oa(), Lt(), Fd(), hf(), Ubn(), Zea();
var Lqs,
  sdb = "editor.action.pasteAs";
nv(w4.ID, w4, 0), Zc(new class extends Uj {
  constructor() {
    super({
      id: pta,
      precondition: dPr,
      kbOpts: {
        weight: 100,
        primary: dt.CtrlCmd | Xe.Period
      }
    });
  }
  runEditorCommand(t, e) {
    return w4.get(e)?.changePasteType();
  }
}()), Zc(new class extends Uj {
  constructor() {
    super({
      id: "editor.hidePasteWidget",
      precondition: dPr,
      kbOpts: {
        weight: 100,
        primary: Xe.Escape
      }
    });
  }
  runEditorCommand(t, e) {
    w4.get(e)?.clearWidgets();
  }
}()), Il((Lqs = class extends xu {
  constructor() {
    super({
      id: sdb,
      label: xt(1051, "Paste As..."),
      precondition: ui.writable,
      metadata: {
        description: "Paste as",
        args: [{
          name: "args",
          schema: Lqs.argsSchema
        }]
      }
    });
  }
  run(t, e, n) {
    let i;
    return n && ("kind" in n ? i = {
      only: new PC(n.kind)
    } : "preferences" in n && (i = {
      preferences: n.preferences.map(r => new PC(r))
    })), w4.get(e)?.pasteAs(i);
  }
}, Lqs.argsSchema = {
  oneOf: [{
    type: "object",
    required: ["kind"],
    properties: {
      kind: {
        type: "string",
        description: D(1049, null)
      }
    }
  }, {
    type: "object",
    required: ["preferences"],
    properties: {
      preferences: {
        type: "array",
        description: D(1050, null),
        items: {
          type: "string"
        }
      }
    }
  }]
}, Lqs)), Il(class extends xu {
  constructor() {
    super({
      id: "editor.action.pasteAsText",
      label: xt(1052, "Paste as Text"),
      precondition: ui.writable
    });
  }
  run(t, e) {
    return w4.get(e)?.pasteAs({
      providerId: Obn.id
    });
  }
}), E(), Oa(), Fd(), Zea(), E(), ho(), Xn(), Ynt(), zve(), Ve(), bi(), Lt(), ur(), Vi(), dO(), kt(), Kea(), Js(), Bf(), E();
var NpE = class {
    constructor() {
      this._dragOperations = new Map();
    }
    removeDragOperationTransfer(t) {
      if (t && this._dragOperations.has(t)) {
        const e = this._dragOperations.get(t);
        return this._dragOperations.delete(t), e;
      }
    }
    addDragOperationTransfer(t, e) {
      this._dragOperations.set(t, e);
    }
  },
  F3e = class {
    constructor(t) {
      this.identifier = t;
    }
  };
E(), Un(), kt();
var vqi = Qn("treeViewsDndService");
Cn(vqi, NpE, 1), M6e(), rta(), tta(), ehh();
var GFc = "editor.dropIntoEditor.preferences",
  odb = "editor.changeDropType",
  qFc = new pn("dropWidgetVisible", !1, D(1070, null)),
  Qce = class extends at {
    constructor(t, e, n, i, r) {
      super(), this._configService = n, this._languageFeaturesService = i, this._treeViewsDragAndDropService = r, this.treeItemsTransfer = TD.getInstance(), this._dropProgressManager = this._register(e.createInstance(Jci, "dropIntoEditor", t)), this._postDropWidgetManager = this._register(e.createInstance(nui, "dropIntoEditor", t, qFc, {
        id: odb,
        label: D(1071, null)
      }, () => Qce._configureDefaultAction ? [Qce._configureDefaultAction] : [])), this._register(t.onDropIntoEditor(s => this.onDropIntoEditor(t, s.position, s.event)));
    }
    static get(t) {
      return t.getContribution(Qce.ID);
    }
    static setConfigureDefaultAction(t) {
      this._configureDefaultAction = t;
    }
    clearWidgets() {
      this._postDropWidgetManager.clear();
    }
    changeDropType() {
      this._postDropWidgetManager.tryShowSelector();
    }
    async onDropIntoEditor(t, e, n) {
      if (!n.dataTransfer || !t.hasModel()) return;
      Qce._currentDropOperation?.cancel(), t.focus(), t.setPosition(e);
      const i = XE(async r => {
        const s = new Pt(),
          o = s.add(new RHe(t, 1, void 0, r));
        try {
          const a = await this.extractDataTransferData(n);
          if (a.size === 0 || o.token.isCancellationRequested) return;
          const l = t.getModel();
          if (!l) return;
          const c = this._languageFeaturesService.documentDropEditProvider.ordered(l).filter(d => d.dropMimeTypes ? d.dropMimeTypes.some(h => a.matches(h)) : !0),
            u = await sve(this.getDropEdits(c, l, e, a, o.token), s);
          if (o.token.isCancellationRequested) return;
          if (u.edits.length) {
            const d = this.getInitialActiveEditIndex(l, u.edits),
              h = t.getOption(36).showDropSelector === "afterDrop";
            await this._postDropWidgetManager.applyEditAndShowIfNeeded([zt.fromPositions(e)], {
              activeEditIndex: d,
              allEdits: u.edits
            }, h, async p => p, r);
          }
        } finally {
          s.dispose(), Qce._currentDropOperation === i && (Qce._currentDropOperation = void 0);
        }
      });
      this._dropProgressManager.showWhile(e, D(1072, null), i, {
        cancel: () => i.cancel()
      }), Qce._currentDropOperation = i;
    }
    async getDropEdits(t, e, n, i, r) {
      const s = new Pt(),
        o = await QE(Promise.all(t.map(async l => {
          try {
            const c = await l.provideDocumentDropEdits(e, n, i, r);
            if (s.isDisposed) {
              c?.dispose();
              return;
            }
            return c && s.add(c), c?.edits.map(u => ({
              ...u,
              providerId: l.id
            }));
          } catch (c) {
            Ra(c) || console.error(c), console.error(c);
          }
        })), r),
        a = xm(o ?? []).flat();
      return {
        edits: Gdh(a),
        dispose: () => s.dispose()
      };
    }
    getInitialActiveEditIndex(t, e) {
      const n = this._configService.getValue(GFc, {
        resource: t.uri
      });
      for (const i of Array.isArray(n) ? n : []) {
        const r = new PC(i),
          s = e.findIndex(o => o.kind && r.contains(o.kind));
        if (s >= 0) return s;
      }
      return 0;
    }
    async extractDataTransferData(t) {
      if (!t.dataTransfer) return new Mbn();
      const e = ePr(t.dataTransfer);
      if (this.treeItemsTransfer.hasData(F3e.prototype)) {
        const n = this.treeItemsTransfer.getData(F3e.prototype);
        if (Array.isArray(n)) for (const i of n) {
          const r = await this._treeViewsDragAndDropService.removeDragOperationTransfer(i.identifier);
          if (r) for (const [s, o] of r) e.replace(s, o);
        }
      }
      return e;
    }
  };
Qce.ID = "editor.contrib.dropIntoEditorController", Qce = Ae([F(1, _n), F(2, fi), F(3, Dd), F(4, vqi)], Qce), nv(Qce.ID, Qce, 2), mqi(nPr), Zc(new class extends Uj {
  constructor() {
    super({
      id: odb,
      precondition: qFc,
      kbOpts: {
        weight: 100,
        primary: dt.CtrlCmd | Xe.Period
      }
    });
  }
  runEditorCommand(t, e, n) {
    Qce.get(e)?.changeDropType();
  }
}()), Zc(new class extends Uj {
  constructor() {
    super({
      id: "editor.hideDropWidget",
      precondition: qFc,
      kbOpts: {
        weight: 100,
        primary: Xe.Escape
      }
    });
  }
  runEditorCommand(t, e, n) {
    Qce.get(e)?.clearWidgets();
  }
}()), iqt(), E(), Xn(), fo(), bi(), Oa(), Ve(), Da(), Eo(), obn(), Fd(), hf(), Ey(), vD(), E(), qt(), E();