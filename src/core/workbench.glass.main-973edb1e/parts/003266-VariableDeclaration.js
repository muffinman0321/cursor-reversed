var TvE = class extends xu {
    constructor() {
      super({
        id: "editor.action.insertCursorAbove",
        label: xt(1440, "Add Cursor Above"),
        precondition: void 0,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: dt.CtrlCmd | dt.Alt | Xe.UpArrow,
          linux: {
            primary: dt.Shift | dt.Alt | Xe.UpArrow,
            secondary: [dt.CtrlCmd | dt.Shift | Xe.UpArrow]
          },
          weight: 100
        },
        menuOpts: {
          menuId: Nt.MenubarSelectionMenu,
          group: "3_multi",
          title: D(1432, null),
          order: 2
        }
      });
    }
    run(t, e, n) {
      if (!e.hasModel()) return;
      let i = !0;
      n && n.logicalLine === !1 && (i = !1);
      const r = e._getViewModel();
      if (r.cursorConfig.readOnly) return;
      r.model.pushStackElement();
      const s = r.getCursorStates();
      r.setCursorStates(n.source, 3, jj.addCursorUp(r, s, i)), r.revealTopMostCursor(n.source), ZDt(s, r.getCursorStates());
    }
  },
  EvE = class extends xu {
    constructor() {
      super({
        id: "editor.action.insertCursorBelow",
        label: xt(1441, "Add Cursor Below"),
        precondition: void 0,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: dt.CtrlCmd | dt.Alt | Xe.DownArrow,
          linux: {
            primary: dt.Shift | dt.Alt | Xe.DownArrow,
            secondary: [dt.CtrlCmd | dt.Shift | Xe.DownArrow]
          },
          weight: 100
        },
        menuOpts: {
          menuId: Nt.MenubarSelectionMenu,
          group: "3_multi",
          title: D(1433, null),
          order: 3
        }
      });
    }
    run(t, e, n) {
      if (!e.hasModel()) return;
      let i = !0;
      n && n.logicalLine === !1 && (i = !1);
      const r = e._getViewModel();
      if (r.cursorConfig.readOnly) return;
      r.model.pushStackElement();
      const s = r.getCursorStates();
      r.setCursorStates(n.source, 3, jj.addCursorDown(r, s, i)), r.revealBottomMostCursor(n.source), ZDt(s, r.getCursorStates());
    }
  },
  IvE = class extends xu {
    constructor() {
      super({
        id: "editor.action.insertCursorAtEndOfEachLineSelected",
        label: xt(1442, "Add Cursors to Line Ends"),
        precondition: void 0,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: dt.Shift | dt.Alt | Xe.KeyI,
          weight: 100
        },
        menuOpts: {
          menuId: Nt.MenubarSelectionMenu,
          group: "3_multi",
          title: D(1434, null),
          order: 4
        }
      });
    }
    getCursorsForSelection(t, e, n) {
      if (!t.isEmpty()) {
        for (let i = t.startLineNumber; i < t.endLineNumber; i++) {
          const r = e.getLineMaxColumn(i);
          n.push(new _u(i, r, i, r));
        }
        t.endColumn > 1 && n.push(new _u(t.endLineNumber, t.endColumn, t.endLineNumber, t.endColumn));
      }
    }
    run(t, e) {
      if (!e.hasModel()) return;
      const n = e.getModel(),
        i = e.getSelections(),
        r = e._getViewModel(),
        s = r.getCursorStates(),
        o = [];
      i.forEach(a => this.getCursorsForSelection(a, n, o)), o.length > 0 && e.setSelections(o), ZDt(s, r.getCursorStates());
    }
  },
  xvE = class extends xu {
    constructor() {
      super({
        id: "editor.action.addCursorsToBottom",
        label: xt(1443, "Add Cursors to Bottom"),
        precondition: void 0
      });
    }
    run(t, e) {
      if (!e.hasModel()) return;
      const n = e.getSelections(),
        i = e.getModel().getLineCount(),
        r = [];
      for (let a = n[0].startLineNumber; a <= i; a++) r.push(new _u(a, n[0].startColumn, a, n[0].endColumn));
      const s = e._getViewModel(),
        o = s.getCursorStates();
      r.length > 0 && e.setSelections(r), ZDt(o, s.getCursorStates());
    }
  },
  AvE = class extends xu {
    constructor() {
      super({
        id: "editor.action.addCursorsToTop",
        label: xt(1444, "Add Cursors to Top"),
        precondition: void 0
      });
    }
    run(t, e) {
      if (!e.hasModel()) return;
      const n = e.getSelections(),
        i = [];
      for (let o = n[0].startLineNumber; o >= 1; o--) i.push(new _u(o, n[0].startColumn, o, n[0].endColumn));
      const r = e._getViewModel(),
        s = r.getCursorStates();
      i.length > 0 && e.setSelections(i), ZDt(s, r.getCursorStates());
    }
  },
  Jqs = class {
    constructor(t, e, n) {
      this.selections = t, this.revealRange = e, this.revealScrollType = n;
    }
  },
  Khb = class Jvu {
    constructor(e, n, i, r, s, o, a) {
      this._editor = e, this.findController = n, this.isDisconnectedFromFindController = i, this.searchText = r, this.wholeWord = s, this.matchCase = o, this.currentMatch = a;
    }
    static create(e, n) {
      if (!e.hasModel()) return null;
      const i = n.getState();
      if (!e.hasTextFocus() && i.isRevealed && i.searchString.length > 0) return new Jvu(e, n, !1, i.searchString, i.wholeWord, i.matchCase, null);
      let r = !1,
        s,
        o;
      const a = e.getSelections();
      a.length === 1 && a[0].isEmpty() ? (r = !0, s = !0, o = !0) : (s = i.wholeWord, o = i.matchCase);
      const l = e.getSelection();
      let c,
        u = null;
      if (l.isEmpty()) {
        const d = e.getConfiguredWordAtPosition(l.getStartPosition());
        if (!d) return null;
        c = d.word, u = new _u(l.startLineNumber, d.startColumn, l.startLineNumber, d.endColumn);
      } else c = e.getModel().getValueInRange(l).replace(/\r\n/g, `
`);
      return new Jvu(e, n, r, c, s, o, u);
    }
    addSelectionToNextFindMatch() {
      if (!this._editor.hasModel()) return null;
      const e = this._getNextMatch();
      if (!e) return null;
      const n = this._editor.getSelections();
      return new Jqs(n.concat(e), e, 0);
    }
    moveSelectionToNextFindMatch() {
      if (!this._editor.hasModel()) return null;
      const e = this._getNextMatch();
      if (!e) return null;
      const n = this._editor.getSelections();
      return new Jqs(n.slice(0, n.length - 1).concat(e), e, 0);
    }
    _getNextMatch() {
      if (!this._editor.hasModel()) return null;
      if (this.currentMatch) {
        const r = this.currentMatch;
        return this.currentMatch = null, r;
      }
      this.findController.highlightFindOptions();
      const e = this._editor.getSelections(),
        n = e[e.length - 1],
        i = this._editor.getModel().findNextMatch(this.searchText, n.getEndPosition(), !1, this.matchCase, this.wholeWord ? this._editor.getOption(136) : null, !1);
      return i ? new _u(i.range.startLineNumber, i.range.startColumn, i.range.endLineNumber, i.range.endColumn) : null;
    }
    addSelectionToPreviousFindMatch() {
      if (!this._editor.hasModel()) return null;
      const e = this._getPreviousMatch();
      if (!e) return null;
      const n = this._editor.getSelections();
      return new Jqs(n.concat(e), e, 0);
    }
    moveSelectionToPreviousFindMatch() {
      if (!this._editor.hasModel()) return null;
      const e = this._getPreviousMatch();
      if (!e) return null;
      const n = this._editor.getSelections();
      return new Jqs(n.slice(0, n.length - 1).concat(e), e, 0);
    }
    _getPreviousMatch() {
      if (!this._editor.hasModel()) return null;
      if (this.currentMatch) {
        const r = this.currentMatch;
        return this.currentMatch = null, r;
      }
      this.findController.highlightFindOptions();
      const e = this._editor.getSelections(),
        n = e[e.length - 1],
        i = this._editor.getModel().findPreviousMatch(this.searchText, n.getStartPosition(), !1, this.matchCase, this.wholeWord ? this._editor.getOption(136) : null, !1);
      return i ? new _u(i.range.startLineNumber, i.range.startColumn, i.range.endLineNumber, i.range.endColumn) : null;
    }
    selectAll(e) {
      if (!this._editor.hasModel()) return [];
      this.findController.highlightFindOptions();
      const n = this._editor.getModel();
      return e ? n.findMatches(this.searchText, e, !1, this.matchCase, this.wholeWord ? this._editor.getOption(136) : null, !1, rI.MAX_SAFE_SMALL_INTEGER) : n.findMatches(this.searchText, !0, !1, this.matchCase, this.wholeWord ? this._editor.getOption(136) : null, !1, rI.MAX_SAFE_SMALL_INTEGER);
    }
  },
  Yhb = class qpy extends at {
    constructor(e) {
      super(), this._sessionDispose = this._register(new Pt()), this._editor = e, this._ignoreSelectionChange = !1, this._session = null;
    }
    static get(e) {
      return e.getContribution(qpy.ID);
    }
    dispose() {
      this._endSession(), super.dispose();
    }
    _beginSessionIfNeeded(e) {
      if (!this._session) {
        const n = Khb.create(this._editor, e);
        if (!n) return;
        this._session = n;
        const i = {
          searchString: this._session.searchText
        };
        this._session.isDisconnectedFromFindController && (i.wholeWordOverride = 1, i.matchCaseOverride = 1, i.isRegexOverride = 2), e.getState().change(i, !1), this._sessionDispose.add(this._editor.onDidChangeCursorSelection(r => {
          this._ignoreSelectionChange || this._endSession();
        })), this._sessionDispose.add(this._editor.onDidBlurEditorText(() => {
          this._endSession();
        })), this._sessionDispose.add(e.getState().onFindReplaceStateChange(r => {
          (r.matchCase || r.wholeWord) && this._endSession();
        }));
      }
    }
    _endSession() {
      if (this._sessionDispose.clear(), this._session && this._session.isDisconnectedFromFindController) {
        const e = {
          wholeWordOverride: 0,
          matchCaseOverride: 0,
          isRegexOverride: 0
        };
        this._session.findController.getState().change(e, !1);
      }
      this._session = null;
    }
    _setSelections(e) {
      this._ignoreSelectionChange = !0, this._editor.setSelections(e), this._ignoreSelectionChange = !1;
    }
    _expandEmptyToWord(e, n) {
      if (!n.isEmpty()) return n;
      const i = this._editor.getConfiguredWordAtPosition(n.getStartPosition());
      return i ? new _u(n.startLineNumber, i.startColumn, n.startLineNumber, i.endColumn) : n;
    }
    _applySessionResult(e) {
      e && (this._setSelections(e.selections), e.revealRange && this._editor.revealRangeInCenterIfOutsideViewport(e.revealRange, e.revealScrollType));
    }
    getSession(e) {
      return this._session;
    }
    addSelectionToNextFindMatch(e) {
      if (this._editor.hasModel()) {
        if (!this._session) {
          const n = this._editor.getSelections();
          if (n.length > 1) {
            const r = e.getState().matchCase;
            if (!Xhb(this._editor.getModel(), n, r)) {
              const o = this._editor.getModel(),
                a = [];
              for (let l = 0, c = n.length; l < c; l++) a[l] = this._expandEmptyToWord(o, n[l]);
              this._editor.setSelections(a);
              return;
            }
          }
        }
        this._beginSessionIfNeeded(e), this._session && this._applySessionResult(this._session.addSelectionToNextFindMatch());
      }
    }
    addSelectionToPreviousFindMatch(e) {
      this._beginSessionIfNeeded(e), this._session && this._applySessionResult(this._session.addSelectionToPreviousFindMatch());
    }
    moveSelectionToNextFindMatch(e) {
      this._beginSessionIfNeeded(e), this._session && this._applySessionResult(this._session.moveSelectionToNextFindMatch());
    }
    moveSelectionToPreviousFindMatch(e) {
      this._beginSessionIfNeeded(e), this._session && this._applySessionResult(this._session.moveSelectionToPreviousFindMatch());
    }
    selectAll(e) {
      if (!this._editor.hasModel()) return;
      let n = null;
      const i = e.getState();
      if (i.isRevealed && i.searchString.length > 0 && i.isRegex) {
        const r = this._editor.getModel();
        i.searchScope ? n = r.findMatches(i.searchString, i.searchScope, i.isRegex, i.matchCase, i.wholeWord ? this._editor.getOption(136) : null, !1, rI.MAX_SAFE_SMALL_INTEGER) : n = r.findMatches(i.searchString, !0, i.isRegex, i.matchCase, i.wholeWord ? this._editor.getOption(136) : null, !1, rI.MAX_SAFE_SMALL_INTEGER);
      } else {
        if (this._beginSessionIfNeeded(e), !this._session) return;
        n = this._session.selectAll(i.searchScope);
      }
      if (n.length > 0) {
        const r = this._editor.getSelection();
        for (let s = 0, o = n.length; s < o; s++) {
          const a = n[s];
          if (a.range.intersectRanges(r)) {
            n[s] = n[0], n[0] = a;
            break;
          }
        }
        this._setSelections(n.map(s => new _u(s.range.startLineNumber, s.range.startColumn, s.range.endLineNumber, s.range.endColumn)));
      }
    }
    selectAllUsingSelections(e) {
      e.length > 0 && this._setSelections(e);
    }
  };
Yhb.ID = "editor.contrib.multiCursorController";
var ezs = Yhb,
  W8n = class extends xu {
    run(t, e) {
      const n = ezs.get(e);
      if (!n) return;
      const i = e._getViewModel();
      if (i) {
        const r = i.getCursorStates(),
          s = DB.get(e);
        if (s) this._run(n, s);else {
          const o = t.get(_n).createInstance(DB, e);
          this._run(n, o), o.dispose();
        }
        ZDt(r, i.getCursorStates());
      }
    }
  },
  RvE = class extends W8n {
    constructor() {
      super({
        id: "editor.action.addSelectionToNextFindMatch",
        label: xt(1445, "Add Selection to Next Find Match"),
        precondition: void 0,
        kbOpts: {
          kbExpr: ui.focus,
          primary: dt.CtrlCmd | Xe.KeyD,
          weight: 100
        },
        menuOpts: {
          menuId: Nt.MenubarSelectionMenu,
          group: "3_multi",
          title: D(1435, null),
          order: 5
        }
      });
    }
    _run(t, e) {
      t.addSelectionToNextFindMatch(e);
    }
  },
  PvE = class extends W8n {
    constructor() {
      super({
        id: "editor.action.addSelectionToPreviousFindMatch",
        label: xt(1446, "Add Selection to Previous Find Match"),
        precondition: void 0,
        menuOpts: {
          menuId: Nt.MenubarSelectionMenu,
          group: "3_multi",
          title: D(1436, null),
          order: 6
        }
      });
    }
    _run(t, e) {
      t.addSelectionToPreviousFindMatch(e);
    }
  },
  MvE = class extends W8n {
    constructor() {
      super({
        id: "editor.action.moveSelectionToNextFindMatch",
        label: xt(1447, "Move Last Selection to Next Find Match"),
        precondition: void 0,
        kbOpts: {
          kbExpr: ui.focus,
          primary: Xl(wf, dt.CtrlCmd | Xe.KeyD),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.KeyD)
          },
          weight: 100
        }
      });
    }
    _run(t, e) {
      t.moveSelectionToNextFindMatch(e);
    }
  },
  DvE = class extends W8n {
    constructor() {
      super({
        id: "editor.action.moveSelectionToPreviousFindMatch",
        label: xt(1448, "Move Last Selection to Previous Find Match"),
        precondition: void 0
      });
    }
    _run(t, e) {
      t.moveSelectionToPreviousFindMatch(e);
    }
  },
  NvE = class extends W8n {
    constructor() {
      super({
        id: "editor.action.selectHighlights",
        label: xt(1449, "Select All Occurrences of Find Match"),
        precondition: void 0,
        kbOpts: {
          kbExpr: ui.focus,
          primary: dt.CtrlCmd | dt.Shift | Xe.KeyL,
          weight: 100
        },
        menuOpts: {
          menuId: Nt.MenubarSelectionMenu,
          group: "3_multi",
          title: D(1437, null),
          order: 7
        }
      });
    }
    _run(t, e) {
      t.selectAll(e);
    }
  },
  LvE = class extends W8n {
    constructor() {
      super({
        id: "editor.action.changeAll",
        label: xt(1450, "Change All Occurrences"),
        precondition: ft.and(ui.writable, ui.editorTextFocus),
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: dt.CtrlCmd | Xe.F2,
          weight: 100
        },
        contextMenuOpts: {
          group: "1_modification",
          order: 1.2
        }
      });
    }
    _run(t, e) {
      t.selectAll(e);
    }
  },
  OvE = class {
    constructor(t, e, n, i, r) {
      this._model = t, this._searchText = e, this._matchCase = n, this._wordSeparators = i, this._cachedFindMatches = null, this._modelVersionId = this._model.getVersionId(), r && this._model === r._model && this._searchText === r._searchText && this._matchCase === r._matchCase && this._wordSeparators === r._wordSeparators && this._modelVersionId === r._modelVersionId && (this._cachedFindMatches = r._cachedFindMatches);
    }
    findMatches() {
      return this._cachedFindMatches === null && (this._cachedFindMatches = this._model.findMatches(this._searchText, !0, !1, this._matchCase, this._wordSeparators, !1).map(t => t.range), this._cachedFindMatches.sort(zt.compareRangesUsingStarts)), this._cachedFindMatches;
    }
  },
  G8n = class extends at {
    constructor(t, e) {
      super(), this._languageFeaturesService = e, this.editor = t, this._isEnabled = t.getOption(113), this._decorations = t.createDecorationsCollection(), this.updateSoon = this._register(new Wu(() => this._update(), 300)), this.state = null, this._register(t.onDidChangeConfiguration(i => {
        this._isEnabled = t.getOption(113);
      })), this._register(t.onDidChangeCursorSelection(i => {
        this._isEnabled && (i.selection.isEmpty() ? i.reason === 3 ? (this.state && this._setState(null), this.updateSoon.schedule()) : this._setState(null) : this._update());
      })), this._register(t.onDidChangeModel(i => {
        this._setState(null);
      })), this._register(t.onDidChangeModelContent(i => {
        this._isEnabled && this.updateSoon.schedule();
      }));
      const n = DB.get(t);
      n && this._register(n.getState().onFindReplaceStateChange(i => {
        this._update();
      })), this.updateSoon.schedule();
    }
    _update() {
      this._setState(G8n._createState(this.state, this._isEnabled, this.editor));
    }
    static _createState(t, e, n) {
      if (!e || !n.hasModel()) return null;
      const i = n.getSelection();
      if (i.startLineNumber !== i.endLineNumber) return null;
      const r = ezs.get(n);
      if (!r) return null;
      const s = DB.get(n);
      if (!s) return null;
      let o = r.getSession(s);
      if (!o) {
        const c = n.getSelections();
        if (c.length > 1) {
          const d = s.getState().matchCase;
          if (!Xhb(n.getModel(), c, d)) return null;
        }
        o = Khb.create(n, s);
      }
      if (!o || o.currentMatch || /^[ \t]+$/.test(o.searchText) || o.searchText.length > 200) return null;
      const a = s.getState(),
        l = a.matchCase;
      if (a.isRevealed) {
        let c = a.searchString;
        l || (c = c.toLowerCase());
        let u = o.searchText;
        if (l || (u = u.toLowerCase()), c === u && o.matchCase === a.matchCase && o.wholeWord === a.wholeWord && !a.isRegex) return null;
      }
      return new OvE(n.getModel(), o.searchText, o.matchCase, o.wholeWord ? n.getOption(136) : null, t);
    }
    _setState(t) {
      if (this.state = t, !this.state) {
        this._decorations.clear();
        return;
      }
      if (!this.editor.hasModel()) return;
      const e = this.editor.getModel();
      if (e.isTooLargeForTokenization()) return;
      const n = this.state.findMatches(),
        i = this.editor.getSelections();
      i.sort(zt.compareRangesUsingStarts);
      const r = [];
      for (let l = 0, c = 0, u = n.length, d = i.length; l < u;) {
        const h = n[l];
        if (c >= d) r.push(h), l++;else {
          const p = zt.compareRangesUsingStarts(h, i[c]);
          p < 0 ? ((i[c].isEmpty() || !zt.areIntersecting(h, i[c])) && r.push(h), l++) : (p > 0 || l++, c++);
        }
      }
      const s = this.editor.getOption(82) !== "off",
        o = this._languageFeaturesService.documentHighlightProvider.has(e) && s,
        a = r.map(l => ({
          range: l,
          options: CvE(o)
        }));
      this._decorations.set(a);
    }
    dispose() {
      this._setState(null), super.dispose();
    }
  };
G8n.ID = "editor.contrib.selectionHighlighter", G8n = Ae([F(1, Dd)], G8n);
function Xhb(t, e, n) {
  const i = Qhb(t, e[0], !n);
  for (let r = 1, s = e.length; r < s; r++) {
    const o = e[r];
    if (o.isEmpty()) return !1;
    const a = Qhb(t, o, !n);
    if (i !== a) return !1;
  }
  return !0;
}
function Qhb(t, e, n) {
  const i = t.getValueInRange(e);
  return n ? i.toLowerCase() : i;
}
var FvE = class extends xu {
    constructor() {
      super({
        id: "editor.action.focusNextCursor",
        label: xt(1451, "Focus Next Cursor"),
        metadata: {
          description: D(1438, null),
          args: []
        },
        precondition: void 0
      });
    }
    run(t, e, n) {
      if (!e.hasModel()) return;
      const i = e._getViewModel();
      if (i.cursorConfig.readOnly) return;
      i.model.pushStackElement();
      const r = Array.from(i.getCursorStates()),
        s = r.shift();
      s && (r.push(s), i.setCursorStates(n.source, 3, r), i.revealPrimaryCursor(n.source, !0), ZDt(r, i.getCursorStates()));
    }
  },
  BvE = class extends xu {
    constructor() {
      super({
        id: "editor.action.focusPreviousCursor",
        label: xt(1452, "Focus Previous Cursor"),
        metadata: {
          description: D(1439, null),
          args: []
        },
        precondition: void 0
      });
    }
    run(t, e, n) {
      if (!e.hasModel()) return;
      const i = e._getViewModel();
      if (i.cursorConfig.readOnly) return;
      i.model.pushStackElement();
      const r = Array.from(i.getCursorStates()),
        s = r.pop();
      s && (r.unshift(s), i.setCursorStates(n.source, 3, r), i.revealPrimaryCursor(n.source, !0), ZDt(r, i.getCursorStates()));
    }
  };
nv(ezs.ID, ezs, 4), nv(G8n.ID, G8n, 1), Il(TvE), Il(EvE), Il(IvE), Il(RvE), Il(PvE), Il(MvE), Il(DvE), Il(NvE), Il(LvE), Il(xvE), Il(AvE), Il(FvE), Il(BvE), E(), Oa(), cP(), Ve(), Fd(), hf(), Ey(), Bf(), E(), Xn(), bi(), qt(), Ve(), zvn(), Ey(), E(), fo(), bi(), Eo(), Sn(), qc(), Ey(), Bf(), Pm(), ds(), Vi();
var Orn = {
  Visible: new pn("parameterHintsVisible", !1),
  MultipleSignatures: new pn("parameterHintsMultipleSignatures", !1)
};
async function Zhb(t, e, n, i, r) {
  const s = t.ordered(e);
  for (const o of s) try {
    const a = await o.provideSignatureHelp(e, n, r, i);
    if (a) return a;
  } catch (a) {
    aP(a);
  }
}
us.registerCommand("_executeSignatureHelpProvider", async (t, ...e) => {
  const [n, i, r] = e;
  Gv(st.isUri(n)), Gv(rr.isIPosition(i)), Gv(typeof r == "string" || !r);
  const s = t.get(Dd),
    o = await t.get(zh).createModelReference(n);
  try {
    const a = await Zhb(s.signatureHelpProvider, o.object.textEditorModel, rr.lift(i), {
      triggerKind: dHe.Invoke,
      isRetrigger: !1,
      triggerCharacter: r
    }, Qs.None);
    return a ? (setTimeout(() => a.dispose(), 0), a.value) : void 0;
  } finally {
    o.dispose();
  }
});
var JDt;
(t => {
  let e;
  (r => {
    r[r.Default = 0] = "Default", r[r.Active = 1] = "Active", r[r.Pending = 2] = "Pending";
  })(e = t.Type || (t.Type = {})), t.Default = {
    type: 0
  };
  class n {
    constructor(s, o) {
      this.request = s, this.previouslyActiveHints = o, this.type = 2;
    }
  }
  t.Pending = n;
  class i {
    constructor(s) {
      this.hints = s, this.type = 1;
    }
  }
  t.Active = i;
})(JDt || (JDt = {}));
var Jhb = class zpy extends at {
  constructor(e, n, i = zpy.DEFAULT_DELAY) {
    super(), this._onChangedHints = this._register(new Ze()), this.onChangedHints = this._onChangedHints.event, this.triggerOnType = !1, this._state = JDt.Default, this._pendingTriggers = [], this._lastSignatureHelpResult = this._register(new ei()), this.triggerChars = new lai(), this.retriggerChars = new lai(), this.triggerId = 0, this.editor = e, this.providers = n, this.throttledDelayer = new OI(i), this._register(this.editor.onDidBlurEditorWidget(() => this.cancel())), this._register(this.editor.onDidChangeConfiguration(() => this.onEditorConfigurationChange())), this._register(this.editor.onDidChangeModel(r => this.onModelChanged())), this._register(this.editor.onDidChangeModelLanguage(r => this.onModelChanged())), this._register(this.editor.onDidChangeCursorSelection(r => this.onCursorChange(r))), this._register(this.editor.onDidChangeModelContent(r => this.onModelContentChange())), this._register(this.providers.onDidChange(this.onModelChanged, this)), this._register(this.editor.onDidType(r => this.onDidType(r))), this.onEditorConfigurationChange(), this.onModelChanged();
  }
  get state() {
    return this._state;
  }
  set state(e) {
    this._state.type === 2 && this._state.request.cancel(), this._state = e;
  }
  cancel(e = !1) {
    this.state = JDt.Default, this.throttledDelayer.cancel(), e || this._onChangedHints.fire(void 0);
  }
  trigger(e, n) {
    const i = this.editor.getModel();
    if (!i || !this.providers.has(i)) return;
    const r = ++this.triggerId;
    this._pendingTriggers.push(e), this.throttledDelayer.trigger(() => this.doTrigger(r), n).catch(Sr);
  }
  next() {
    if (this.state.type !== 1) return;
    const e = this.state.hints.signatures.length,
      n = this.state.hints.activeSignature,
      i = n % e === e - 1,
      r = this.editor.getOption(90).cycle;
    if ((e < 2 || i) && !r) {
      this.cancel();
      return;
    }
    this.updateActiveSignature(i && r ? 0 : n + 1);
  }
  previous() {
    if (this.state.type !== 1) return;
    const e = this.state.hints.signatures.length,
      n = this.state.hints.activeSignature,
      i = n === 0,
      r = this.editor.getOption(90).cycle;
    if ((e < 2 || i) && !r) {
      this.cancel();
      return;
    }
    this.updateActiveSignature(i && r ? e - 1 : n - 1);
  }
  updateActiveSignature(e) {
    this.state.type === 1 && (this.state = new JDt.Active({
      ...this.state.hints,
      activeSignature: e
    }), this._onChangedHints.fire(this.state.hints));
  }
  async doTrigger(e) {
    const n = this.state.type === 1 || this.state.type === 2,
      i = this.getLastActiveHints();
    if (this.cancel(!0), this._pendingTriggers.length === 0) return !1;
    const r = this._pendingTriggers.reduce(UvE);
    this._pendingTriggers = [];
    const s = {
      triggerKind: r.triggerKind,
      triggerCharacter: r.triggerCharacter,
      isRetrigger: n,
      activeSignatureHelp: i
    };
    if (!this.editor.hasModel()) return !1;
    const o = this.editor.getModel(),
      a = this.editor.getPosition();
    this.state = new JDt.Pending(XE(l => Zhb(this.providers, o, a, s, l)), i);
    try {
      const l = await this.state.request;
      return e !== this.triggerId ? (l?.dispose(), !1) : !l || !l.value.signatures || l.value.signatures.length === 0 ? (l?.dispose(), this._lastSignatureHelpResult.clear(), this.cancel(), !1) : (this.state = new JDt.Active(l.value), this._lastSignatureHelpResult.value = l, this._onChangedHints.fire(this.state.hints), !0);
    } catch (l) {
      return e === this.triggerId && (this.state = JDt.Default), Sr(l), !1;
    }
  }
  getLastActiveHints() {
    switch (this.state.type) {
      case 1:
        return this.state.hints;
      case 2:
        return this.state.previouslyActiveHints;
      default:
        return;
    }
  }
  get isTriggered() {
    return this.state.type === 1 || this.state.type === 2 || this.throttledDelayer.isTriggered();
  }
  onModelChanged() {
    this.cancel(), this.triggerChars.clear(), this.retriggerChars.clear();
    const e = this.editor.getModel();
    if (e) for (const n of this.providers.ordered(e)) {
      for (const i of n.signatureHelpTriggerCharacters || []) if (i.length) {
        const r = i.charCodeAt(0);
        this.triggerChars.add(r), this.retriggerChars.add(r);
      }
      for (const i of n.signatureHelpRetriggerCharacters || []) i.length && this.retriggerChars.add(i.charCodeAt(0));
    }
  }
  onDidType(e) {
    if (!this.triggerOnType) return;
    const n = e.length - 1,
      i = e.charCodeAt(n);
    (this.triggerChars.has(i) || this.isTriggered && this.retriggerChars.has(i)) && this.trigger({
      triggerKind: dHe.TriggerCharacter,
      triggerCharacter: e.charAt(n)
    });
  }
  onCursorChange(e) {
    e.source === "mouse" ? this.cancel() : this.isTriggered && this.trigger({
      triggerKind: dHe.ContentChange
    });
  }
  onModelContentChange() {
    this.isTriggered && this.trigger({
      triggerKind: dHe.ContentChange
    });
  }
  onEditorConfigurationChange() {
    this.triggerOnType = this.editor.getOption(90).enabled, this.triggerOnType || this.cancel();
  }
  dispose() {
    this.cancel(!0), super.dispose();
  }
};
Jhb.DEFAULT_DELAY = 120;
var epb = Jhb;
function UvE(t, e) {
  switch (e.triggerKind) {
    case dHe.Invoke:
      return e;
    case dHe.ContentChange:
      return t;
    case dHe.TriggerCharacter:
    default:
      return e;
  }
}
Lt(), Vi(), kt(), E(), qn(), gD(), aB(), vs(), qt(), Ve(), Da(), Eo(), u2(), Vp(), Coe(), Lt(), Vi(), kc(), Ip(), v_(), na();
var A1e = wi,
  jvE = Xa("parameter-hints-next", yt.chevronDown, D(1454, null)),
  $vE = Xa("parameter-hints-previous", yt.chevronUp, D(1455, null)),
  Mqi = class extends at {
    constructor(t, e, n, i, r) {
      super(), this.editor = t, this.model = e, this.renderDisposeables = this._register(new Pt()), this.visible = !1, this.announcedLabel = null, this.allowEditorOverflow = !0, this.markdownRenderer = new FY({
        editor: t
      }, r, i), this.keyVisible = Orn.Visible.bindTo(n), this.keyMultipleSignatures = Orn.MultipleSignatures.bindTo(n);
    }
    createParameterHintDOMNodes() {
      const t = A1e(".editor-widget.parameter-hints-widget"),
        e = gr(t, A1e(".phwrapper"));
      e.tabIndex = -1;
      const n = gr(e, A1e(".controls")),
        i = gr(n, A1e(".button" + ni.asCSSSelector($vE))),
        r = gr(n, A1e(".overloads")),
        s = gr(n, A1e(".button" + ni.asCSSSelector(jvE)));
      this._register(si(i, "click", d => {
        Md.stop(d), this.previous();
      })), this._register(si(s, "click", d => {
        Md.stop(d), this.next();
      }));
      const o = A1e(".body"),
        a = new f0e(o, {
          alwaysConsumeMouseWheel: !0
        });
      this._register(a), e.appendChild(a.getDomNode());
      const l = gr(o, A1e(".signature")),
        c = gr(o, A1e(".docs"));
      t.style.userSelect = "text", this.domNodes = {
        element: t,
        signature: l,
        overloads: r,
        docs: c,
        scrollbar: a
      }, this.editor.addContentWidget(this), this.hide(), this._register(this.editor.onDidChangeCursorSelection(d => {
        this.visible && this.editor.layoutContentWidget(this);
      }));
      const u = () => {
        if (!this.domNodes) return;
        const d = this.editor.getOption(52),
          h = this.domNodes.element;
        h.style.fontSize = `${d.fontSize}px`, h.style.lineHeight = `${d.lineHeight / d.fontSize}`, h.style.setProperty("--vscode-parameterHintsWidget-editorFontFamily", d.fontFamily), h.style.setProperty("--vscode-parameterHintsWidget-editorFontFamilyDefault", W3.fontFamily);
      };
      u(), this._register(sn.chain(this.editor.onDidChangeConfiguration.bind(this.editor), d => d.filter(h => h.hasChanged(52)))(u)), this._register(this.editor.onDidLayoutChange(d => this.updateMaxHeight())), this.updateMaxHeight();
    }
    show() {
      this.visible || (this.domNodes || this.createParameterHintDOMNodes(), this.keyVisible.set(!0), this.visible = !0, setTimeout(() => {
        this.domNodes?.element.classList.add("visible");
      }, 100), this.editor.layoutContentWidget(this));
    }
    hide() {
      this.renderDisposeables.clear(), this.visible && (this.keyVisible.reset(), this.visible = !1, this.announcedLabel = null, this.domNodes?.element.classList.remove("visible"), this.editor.layoutContentWidget(this));
    }
    getPosition() {
      return this.visible ? {
        position: this.editor.getPosition(),
        preference: [1, 2]
      } : null;
    }
    render(t) {
      if (this.renderDisposeables.clear(), !this.domNodes) return;
      const e = t.signatures.length > 1;
      this.domNodes.element.classList.toggle("multiple", e), this.keyMultipleSignatures.set(e), this.domNodes.signature.innerText = "", this.domNodes.docs.innerText = "";
      const n = t.signatures[t.activeSignature];
      if (!n) return;
      const i = gr(this.domNodes.signature, A1e(".code")),
        r = n.parameters.length > 0,
        s = n.activeParameter ?? t.activeParameter;
      if (r) this.renderParameters(i, n, s);else {
        const l = gr(i, A1e("span"));
        l.textContent = n.label;
      }
      const o = n.parameters[s];
      if (o?.documentation) {
        const l = A1e("span.documentation");
        if (typeof o.documentation == "string") l.textContent = o.documentation;else {
          const c = this.renderMarkdownDocs(o.documentation);
          l.appendChild(c.element);
        }
        gr(this.domNodes.docs, A1e("p", {}, l));
      }
      if (n.documentation !== void 0) if (typeof n.documentation == "string") gr(this.domNodes.docs, A1e("p", {}, n.documentation));else {
        const l = this.renderMarkdownDocs(n.documentation);
        gr(this.domNodes.docs, l.element);
      }
      const a = this.hasDocs(n, o);
      if (this.domNodes.signature.classList.toggle("has-docs", a), this.domNodes.docs.classList.toggle("empty", !a), this.domNodes.overloads.textContent = String(t.activeSignature + 1).padStart(t.signatures.length.toString().length, "0") + "/" + t.signatures.length, o) {
        let l = "";
        const c = n.parameters[s];
        Array.isArray(c.label) ? l = n.label.substring(c.label[0], c.label[1]) : l = c.label, c.documentation && (l += typeof c.documentation == "string" ? `, ${c.documentation}` : `, ${c.documentation.value}`), n.documentation && (l += typeof n.documentation == "string" ? `, ${n.documentation}` : `, ${n.documentation.value}`), this.announcedLabel !== l && (R8(D(1456, null, l)), this.announcedLabel = l);
      }
      this.editor.layoutContentWidget(this), this.domNodes.scrollbar.scanDomNode();
    }
    renderMarkdownDocs(t) {
      const e = this.renderDisposeables.add(this.markdownRenderer.render(t, {
        asyncRenderCallback: () => {
          this.domNodes?.scrollbar.scanDomNode();
        }
      }));
      return e.element.classList.add("markdown-docs"), e;
    }
    hasDocs(t, e) {
      return !!(e && typeof e.documentation == "string" && Pd(e.documentation).length > 0 || e && typeof e.documentation == "object" && Pd(e.documentation).value.length > 0 || t.documentation && typeof t.documentation == "string" && Pd(t.documentation).length > 0 || t.documentation && typeof t.documentation == "object" && Pd(t.documentation.value).length > 0);
    }
    renderParameters(t, e, n) {
      const [i, r] = this.getParameterLabelOffsets(e, n),
        s = document.createElement("span");
      s.textContent = e.label.substring(0, i);
      const o = document.createElement("span");
      o.textContent = e.label.substring(i, r), o.className = "parameter active";
      const a = document.createElement("span");
      a.textContent = e.label.substring(r), gr(t, s, o, a);
    }
    getParameterLabelOffsets(t, e) {
      const n = t.parameters[e];
      if (n) {
        if (Array.isArray(n.label)) return n.label;
        if (n.label.length) {
          const i = new RegExp(`(\\W|^)${NI(n.label)}(?=\\W|$)`, "g");
          i.test(t.label);
          const r = i.lastIndex - n.label.length;
          return r >= 0 ? [r, i.lastIndex] : [0, 0];
        } else return [0, 0];
      } else return [0, 0];
    }
    next() {
      this.editor.focus(), this.model.next();
    }
    previous() {
      this.editor.focus(), this.model.previous();
    }
    getDomNode() {
      return this.domNodes || this.createParameterHintDOMNodes(), this.domNodes.element;
    }
    getId() {
      return Mqi.ID;
    }
    updateMaxHeight() {
      if (!this.domNodes) return;
      const e = `${Math.max(this.editor.getLayoutInfo().height / 4, 250)}px`;
      this.domNodes.element.style.maxHeight = e;
      const n = this.domNodes.element.getElementsByClassName("phwrapper");
      n.length && (n[0].style.maxHeight = e);
    }
  };
Mqi.ID = "editor.widget.parameterHintsWidget", Mqi = Ae([F(2, Dr), F(3, oc), F(4, Dh)], Mqi), bn("editorHoverWidget.highlightForeground", j7t, D(1457, null));