Ye(class extends vt {
  constructor() {
    super({
      id: Ub.ToggleQueryDetailsActionId,
      title: De(9405, "Toggle Query Details"),
      category: sC,
      keybinding: {
        weight: 200,
        when: he.or(vc.SearchViewFocusedKey, S7),
        primary: Me.CtrlCmd | Me.Shift | ve.KeyJ
      }
    });
  }
  run(t, ...n) {
    const i = t.get(Tn).getContext(mS());
    if (i.getValue(S7.serialize())) t.get(Wn).executeCommand(DNm, n[0]?.show);else if (i.getValue(vc.SearchViewFocusedKey.serialize())) {
      const r = VA(t.get(Oc));
      al(r).toggleQueryDetails(void 0, n[0]?.show);
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.CloseReplaceWidgetActionId,
      title: De(9406, "Close Replace Widget"),
      category: sC,
      keybinding: {
        weight: 200,
        when: he.and(vc.SearchViewVisibleKey, vc.ReplaceInputBoxFocusedKey),
        primary: ve.Escape
      }
    });
  }
  run(t) {
    const n = VA(t.get(Oc));
    return n && (n.searchAndReplaceWidget.toggleReplace(!1), n.searchAndReplaceWidget.focus()), Promise.resolve(null);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.ToggleCaseSensitiveCommandId,
      title: De(9407, "Toggle Case Sensitive"),
      category: sC,
      keybinding: Object.assign({
        weight: 200,
        when: Di ? he.and(vc.SearchViewFocusedKey, vc.FileMatchOrFolderMatchFocusKey.toNegated()) : vc.SearchViewFocusedKey
      }, Jkt)
    });
  }
  async run(t) {
    wSk(t);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.ToggleWholeWordCommandId,
      title: De(9408, "Toggle Whole Word"),
      keybinding: Object.assign({
        weight: 200,
        when: vc.SearchViewFocusedKey
      }, ewt),
      category: sC
    });
  }
  async run(t) {
    return CSk(t);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.ToggleRegexCommandId,
      title: De(9409, "Toggle Regex"),
      keybinding: Object.assign({
        weight: 200,
        when: vc.SearchViewFocusedKey
      }, twt),
      category: sC
    });
  }
  async run(t) {
    return TSk(t);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.TogglePreserveCaseId,
      title: De(9410, "Toggle Preserve Case"),
      keybinding: Object.assign({
        weight: 200,
        when: vc.SearchViewFocusedKey
      }, RWt),
      category: sC
    });
  }
  async run(t) {
    return ESk(t);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.OpenMatch,
      title: De(9411, "Open Match"),
      category: sC,
      keybinding: {
        weight: 200,
        when: he.and(vc.SearchViewVisibleKey, vc.FileMatchOrMatchFocusKey),
        primary: ve.Enter,
        mac: {
          primary: ve.Enter,
          secondary: [Me.CtrlCmd | ve.DownArrow]
        }
      }
    });
  }
  run(t) {
    const n = VA(t.get(Oc));
    if (n) {
      const i = n.getControl(),
        r = n.getControl(),
        s = i.getFocus()[0];
      QM(s) ? r.toggleCollapsed(s) : n.open(i.getFocus()[0], !1, !1, !0);
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.OpenMatchToSide,
      title: De(9412, "Open Match To Side"),
      category: sC,
      keybinding: {
        weight: 200,
        when: he.and(vc.SearchViewVisibleKey, vc.FileMatchOrMatchFocusKey),
        primary: Me.CtrlCmd | ve.Enter,
        mac: {
          primary: Me.WinCtrl | ve.Enter
        }
      }
    });
  }
  run(t) {
    const n = VA(t.get(Oc));
    if (n) {
      const i = n.getControl();
      n.open(i.getFocus()[0], !1, !0, !0);
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.AddCursorsAtSearchResults,
      title: De(9413, "Add Cursors at Search Results"),
      keybinding: {
        weight: 200,
        when: he.and(vc.SearchViewVisibleKey, vc.FileMatchOrMatchFocusKey),
        primary: Me.CtrlCmd | Me.Shift | ve.KeyL
      },
      category: sC
    });
  }
  async run(t) {
    const n = VA(t.get(Oc));
    if (n) {
      const i = n.getControl();
      n.openEditorWithMultiCursor(i.getFocus()[0]);
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.FocusNextInputActionId,
      title: De(9414, "Focus Next Input"),
      category: sC,
      keybinding: {
        weight: 200,
        when: he.or(he.and(S7, vc.InputBoxFocusedKey), he.and(vc.SearchViewVisibleKey, vc.InputBoxFocusedKey)),
        primary: Me.CtrlCmd | ve.DownArrow
      }
    });
  }
  async run(t) {
    t.get(hn).activeEditor?.typeId === OMt && t.get(Wn).executeCommand(xNm), VA(t.get(Oc))?.focusNextInputBox();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.FocusPreviousInputActionId,
      title: De(9415, "Focus Previous Input"),
      category: sC,
      keybinding: {
        weight: 200,
        when: he.or(he.and(S7, vc.InputBoxFocusedKey), he.and(vc.SearchViewVisibleKey, vc.InputBoxFocusedKey, vc.SearchInputBoxFocusedKey.toNegated())),
        primary: Me.CtrlCmd | ve.UpArrow
      }
    });
  }
  async run(t) {
    t.get(hn).activeEditor?.typeId === OMt && t.get(Wn).executeCommand(ANm), VA(t.get(Oc))?.focusPreviousInputBox();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.FocusSearchFromResults,
      title: De(9416, "Focus Search From Results"),
      category: sC,
      keybinding: {
        weight: 200,
        when: he.and(vc.SearchViewVisibleKey, he.or(vc.FirstMatchFocusKey, AE)),
        primary: Me.CtrlCmd | ve.UpArrow
      }
    });
  }
  run(t) {
    VA(t.get(Oc))?.focusPreviousInputBox();
  }
}), Ye((NZn = class extends vt {
  constructor() {
    super({
      id: Ub.ToggleSearchOnTypeActionId,
      title: De(9417, "Toggle Search on Type"),
      category: sC
    });
  }
  async run(e) {
    const t = e.get(qt),
      n = t.getValue(NZn.searchOnTypeKey);
    return t.updateValue(NZn.searchOnTypeKey, !n);
  }
}, NZn.searchOnTypeKey = "search.searchOnType", NZn)), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.FocusSearchListCommandID,
      title: De(9418, "Focus List"),
      category: sC,
      f1: !0
    });
  }
  async run(t) {
    ISk(t);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.FocusNextSearchResultActionId,
      title: De(9419, "Focus Next Search Result"),
      keybinding: [{
        primary: ve.F4,
        weight: 200
      }],
      category: sC,
      f1: !0,
      precondition: he.or(vc.HasSearchResults, S7)
    });
  }
  async run(t) {
    return await xSk(t);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.FocusPreviousSearchResultActionId,
      title: De(9420, "Focus Previous Search Result"),
      keybinding: [{
        primary: Me.Shift | ve.F4,
        weight: 200
      }],
      category: sC,
      f1: !0,
      precondition: he.or(vc.HasSearchResults, S7)
    });
  }
  async run(t) {
    return await ASk(t);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.ReplaceInFilesActionId,
      title: De(9421, "Replace in Files"),
      keybinding: [{
        primary: Me.CtrlCmd | Me.Shift | ve.KeyH,
        weight: 200
      }],
      category: sC,
      f1: !0,
      menu: [{
        id: Le.MenubarEditMenu,
        group: "4_find_global",
        order: 2
      }]
    });
  }
  async run(t) {
    return await RSk(t, !0);
  }
});
function wSk(e) {
  VA(e.get(Oc))?.toggleCaseSensitive();
}
function CSk(e) {
  VA(e.get(Oc))?.toggleWholeWords();
}
function TSk(e) {
  VA(e.get(Oc))?.toggleRegex();
}
function ESk(e) {
  VA(e.get(Oc))?.togglePreserveCase();
}
var ISk = e => {
  const t = e.get(Oc);
  NMt(t).then(n => {
    n?.moveFocusToResults();
  });
};
async function xSk(e) {
  return e.get(hn).activeEditor?.typeId === OMt ? e.get(Wn).executeCommand(RNm) : NMt(e.get(Oc)).then(i => i?.selectNextMatch());
}
async function ASk(e) {
  return e.get(hn).activeEditor?.typeId === OMt ? e.get(Wn).executeCommand(MNm) : NMt(e.get(Oc)).then(i => i?.selectPreviousMatch());
}
async function RSk(e, t) {
  return NMt(e.get(Oc), !1).then(n => {
    if (n) {
      n.searchAndReplaceWidget.toggleReplace(t);
      const r = n.updateTextFromFindWidgetOrSelection({
        allowUnselectedWord: !t
      });
      n.searchAndReplaceWidget.focus(void 0, r, r);
    }
  });
}
I(), ut(), Sn(), nt(), Em(), Op(), $i(), ul(), dn(), ni(), Hr(), br(), I(), br(), gn(), Lr(), we(), Ab(), Gl(), xu(), pT(), I(), rr(), pT();
function MSk(e, t, n) {
  const i = e[0].range.startLineNumber,
    r = e[e.length - 1].range.endLineNumber,
    s = [];
  for (let o = i; o <= r; o++) s.push(t.getLineContent(o));
  return new ttr(s.join(`
`) + `
`, e.map(o => new _t(o.range.startLineNumber - 1, o.range.startColumn - 1, o.range.endLineNumber - 1, o.range.endColumn - 1)), n);
}
function KNm(e, t, n) {
  let i = -1;
  const r = [];
  let s = [];
  return e.forEach(o => {
    o.range.startLineNumber !== i && (s = [], r.push(s)), s.push(o), i = o.range.endLineNumber;
  }), r.map(o => MSk(o, t, n));
}
function dIa(e, t, n) {
  const i = [];
  let r = -1;
  for (let s = 0; s < e.length; s++) {
    const {
      start: o,
      end: a
    } = YNm(e[s]);
    if (typeof n.surroundingContext == "number" && n.surroundingContext > 0) {
      const u = Math.max(r + 1, o - n.surroundingContext);
      for (let h = u; h < o; h++) i.push({
        text: t.getLineContent(h + 1),
        lineNumber: h + 1
      });
    }
    i.push(e[s]);
    const c = e[s + 1],
      l = c ? YNm(c).start : Number.MAX_VALUE;
    if (typeof n.surroundingContext == "number" && n.surroundingContext > 0) {
      const u = Math.min(l - 1, a + n.surroundingContext, t.getLineCount() - 1);
      for (let h = a + 1; h <= u; h++) i.push({
        text: t.getLineContent(h + 1),
        lineNumber: h + 1
      });
    }
    r = a;
  }
  return i;
}
function YNm(e) {
  const t = e.rangeLocations.map(r => r.source),
    n = t[0].startLineNumber,
    i = t[t.length - 1].endLineNumber;
  return {
    start: n,
    end: i
  };
}
dd(), I(), we(), rr(), Rzc(), Y9e();
var DSk = class extends Ee {
  constructor(e, t, n) {
    super(), this._source = e, this._inputTextBuffer = t, this._outputs = n, this._outputTextBuffers = void 0;
  }
  _getFullModelRange(e) {
    const t = e.getLineCount();
    return new _t(1, 1, t, this._getLineMaxColumn(e, t));
  }
  _getLineMaxColumn(e, t) {
    if (t < 1 || t > e.getLineCount()) throw new Error("Illegal value for lineNumber");
    return e.getLineLength(t) + 1;
  }
  get inputTextBuffer() {
    if (!this._inputTextBuffer) {
      const e = new RBt();
      e.acceptChunk(this._source);
      const t = e.finish(!0),
        {
          textBuffer: n,
          disposable: i
        } = t.create(1);
      this._inputTextBuffer = n, this._register(i);
    }
    return this._inputTextBuffer;
  }
  get outputTextBuffers() {
    return this._outputTextBuffers || (this._outputTextBuffers = this._outputs.map(e => {
      const t = new RBt();
      t.acceptChunk(e);
      const n = t.finish(!0),
        {
          textBuffer: i,
          disposable: r
        } = n.create(1);
      return this._register(r), i;
    })), this._outputTextBuffers;
  }
  findInInputs(e) {
    const n = new Sue(e, !1, !1, null).parseSearchRequest();
    if (!n) return [];
    const i = this._getFullModelRange(this.inputTextBuffer);
    return this.inputTextBuffer.findMatchesLineByLine(i, n, !0, 5e3);
  }
  findInOutputs(e) {
    const n = new Sue(e, !1, !1, null).parseSearchRequest();
    return n ? this.outputTextBuffers.map(i => {
      const r = i.findMatchesLineByLine(this._getFullModelRange(i), n, !0, 5e3);
      if (r.length !== 0) return {
        textBuffer: i,
        matches: r
      };
    }).filter(i => !!i) : [];
  }
};
I(), gn(), zC(), we(), Ar(), Ab(), Av(), Gl(), xu(), oc(), pT(), Ct(), I(), dw(), Ls(), pT(), rr();
function mxr(e, t, n) {
  const i = e.previewText.split(`
`);
  return e.rangeLocations.map(r => {
    const s = r.preview;
    return new XNm(t, i, s, r.source, n);
  });
}
var hIa = class lng {
  constructor(t, n, i, r, s = !1) {
    this._parent = t, this._fullPreviewLines = n, this._isReadonly = s, this._oneLinePreviewText = n[i.startLineNumber];
    const o = i.startLineNumber === i.endLineNumber ? i.endColumn : this._oneLinePreviewText.length;
    this._rangeInPreviewText = new GEo(1, i.startColumn + 1, o + 1), this._range = new _t(r.startLineNumber + 1, r.startColumn + 1, r.endLineNumber + 1, r.endColumn + 1), this._fullPreviewRange = i, this._id = qEa + this._parent.resource.toString() + ">" + this._range + this.getMatchString();
  }
  id() {
    return this._id;
  }
  parent() {
    return this._parent;
  }
  text() {
    return this._oneLinePreviewText;
  }
  range() {
    return this._range;
  }
  preview() {
    const t = this._oneLinePreviewText.substring(0, this._rangeInPreviewText.startColumn - 1),
      n = q4g(t, 26, "\u2026");
    let i = this.getMatchString(),
      r = this._oneLinePreviewText.substring(this._rangeInPreviewText.endColumn - 1),
      s = lng.MAX_PREVIEW_CHARS - n.length;
    return i = i.substr(0, s), s -= i.length, r = r.substr(0, s), {
      before: n,
      fullBefore: t,
      inside: i,
      after: r
    };
  }
  get replaceString() {
    const t = this.parent().parent().searchModel;
    if (!t.replacePattern) throw new Error("searchModel.replacePattern must be set before accessing replaceString");
    const n = this.fullMatchText();
    let i = t.replacePattern.getReplaceString(n, t.preserveCase);
    if (i !== null) return i;
    const r = n.replace(/\r\n/g, `
`);
    if (r !== n && (i = t.replacePattern.getReplaceString(r, t.preserveCase), i !== null)) return i;
    const s = this.fullMatchText(!0);
    if (i = t.replacePattern.getReplaceString(s, t.preserveCase), i !== null) return i;
    const o = s.replace(/\r\n/g, `
`);
    return o !== s && (i = t.replacePattern.getReplaceString(o, t.preserveCase), i !== null) ? i : t.replacePattern.pattern;
  }
  fullMatchText(t = !1) {
    let n;
    return t ? n = this._fullPreviewLines : (n = this._fullPreviewLines.slice(this._fullPreviewRange.startLineNumber, this._fullPreviewRange.endLineNumber + 1), n[n.length - 1] = n[n.length - 1].slice(0, this._fullPreviewRange.endColumn), n[0] = n[0].slice(this._fullPreviewRange.startColumn)), n.join(`
`);
  }
  rangeInPreview() {
    return {
      ...this._fullPreviewRange,
      startColumn: this._fullPreviewRange.startColumn + 1,
      endColumn: this._fullPreviewRange.endColumn + 1
    };
  }
  fullPreviewLines() {
    return this._fullPreviewLines.slice(this._fullPreviewRange.startLineNumber, this._fullPreviewRange.endLineNumber + 1);
  }
  getMatchString() {
    return this._oneLinePreviewText.substring(this._rangeInPreviewText.startColumn - 1, this._rangeInPreviewText.endColumn - 1);
  }
  get isReadonly() {
    return this._isReadonly;
  }
};
hIa.MAX_PREVIEW_CHARS = 250, re([Po], hIa.prototype, "preview", null);
var XNm = hIa,
  Bct = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c) {
      super(), this._query = e, this._previewOptions = t, this._maxResults = n, this._parent = i, this.rawMatch = r, this._closestRoot = s, this.modelService = o, this.replaceService = a, this._onChange = this._register(new be()), this.onChange = this._onChange.event, this._onDispose = this._register(new be()), this.onDispose = this._onDispose.event, this._model = null, this._modelListener = this._register(new on()), this._selectedMatch = null, this._modelDecorations = [], this._context = new Map(), this.replaceQ = Promise.resolve(), this._resource = this.rawMatch.resource, this._textMatches = new Map(), this._removedTextMatches = new Set(), this._updateScheduler = new sc(this.updateMatchesForModel.bind(this), 250), this._name = new zf(() => c.getUriBasenameLabel(this.resource));
    }
    static getDecorationOption(e) {
      return e ? Bct._CURRENT_FIND_MATCH : Bct._FIND_MATCH;
    }
    get context() {
      return new Map(this._context);
    }
    get closestRoot() {
      return this._closestRoot;
    }
    hasReadonlyMatches() {
      return this.matches().some(e => e.isReadonly);
    }
    createMatches() {
      const e = this.modelService.getModel(this._resource);
      e ? (this.bindModel(e), this.updateMatchesForModel()) : this.rawMatch.results && this.rawMatch.results.filter(izt).forEach(t => {
        mxr(t, this, !1).forEach(n => this.add(n));
      });
    }
    bindModel(e) {
      this._model = e;
      const t = new We();
      this._modelListener.value = t, t.add(this._model.onDidChangeContent(() => {
        this._updateScheduler.schedule();
      })), t.add(this._model.onWillDispose(() => this.onModelWillDispose())), this.updateHighlights();
    }
    onModelWillDispose() {
      this.updateMatchesForModel(), this.unbindModel();
    }
    unbindModel() {
      this._model && (this._updateScheduler.cancel(), this._model.changeDecorations(e => {
        this._modelDecorations = e.deltaDecorations(this._modelDecorations, []);
      }), this._model = null, this._modelListener.clear());
    }
    updateMatchesForModel() {
      if (!this._model) return;
      this._textMatches = new Map();
      const e = this._query.isWordMatch && this._query.wordSeparators ? this._query.wordSeparators : null,
        t = this._model.findMatches(this._query.pattern, this._model.getFullModelRange(), !!this._query.isRegExp, !!this._query.isCaseSensitive, e, !1, this._maxResults ?? v1t);
      this.updateMatches(t, !0, this._model, !1);
    }
    async updatesMatchesForLineAfterReplace(e, t) {
      if (!this._model) return;
      const n = {
        startLineNumber: e,
        startColumn: this._model.getLineMinColumn(e),
        endLineNumber: e,
        endColumn: this._model.getLineMaxColumn(e)
      };
      Array.from(this._textMatches.values()).filter(o => o.range().startLineNumber === e).forEach(o => this._textMatches.delete(o.id()));
      const r = this._query.isWordMatch && this._query.wordSeparators ? this._query.wordSeparators : null,
        s = this._model.findMatches(this._query.pattern, n, !!this._query.isRegExp, !!this._query.isCaseSensitive, r, !1, this._maxResults ?? v1t);
      this.updateMatches(s, t, this._model, !1);
    }
    updateMatches(e, t, n, i) {
      const r = KNm(e, n, this._previewOptions);
      r.forEach(s => {
        mxr(s, this, i).forEach(o => {
          this._removedTextMatches.has(o.id()) || (this.add(o), this.isMatchSelected(o) && (this._selectedMatch = o));
        });
      }), this.addContext(dIa(r, n, this.parent().parent().query)), this._onChange.fire({
        forceUpdateModel: t
      }), this.updateHighlights();
    }
    updateHighlights() {
      this._model && this._model.changeDecorations(e => {
        const t = this.parent().showHighlights ? this.matches().map(n => ({
          range: n.range(),
          options: Bct.getDecorationOption(this.isMatchSelected(n))
        })) : [];
        this._modelDecorations = e.deltaDecorations(this._modelDecorations, t);
      });
    }
    id() {
      return cNm + this.resource.toString();
    }
    parent() {
      return this._parent;
    }
    get hasChildren() {
      return this._textMatches.size > 0;
    }
    matches() {
      return [...this._textMatches.values()];
    }
    textMatches() {
      return Array.from(this._textMatches.values());
    }
    remove(e) {
      Array.isArray(e) || (e = [e]);
      for (const t of e) this.removeMatch(t), this._removedTextMatches.add(t.id());
      this._onChange.fire({
        didRemove: !0
      });
    }
    async replace(e) {
      return this.replaceQ = this.replaceQ.finally(async () => {
        await this.replaceService.replace(e), await this.updatesMatchesForLineAfterReplace(e.range().startLineNumber, !1);
      });
    }
    setSelectedMatch(e) {
      e && (!this._textMatches.has(e.id()) || this.isMatchSelected(e)) || (this._selectedMatch = e, this.updateHighlights());
    }
    getSelectedMatch() {
      return this._selectedMatch;
    }
    isMatchSelected(e) {
      return !!this._selectedMatch && this._selectedMatch.id() === e.id();
    }
    count() {
      return this.matches().length;
    }
    get resource() {
      return this._resource;
    }
    name() {
      return this._name.value;
    }
    addContext(e) {
      return e ? e.filter(n => !izt(n)).forEach(n => this._context.set(n.lineNumber, n.text)) : void 0;
    }
    add(e, t) {
      this._textMatches.set(e.id(), e), t && this._onChange.fire({
        forceUpdateModel: !0
      });
    }
    removeMatch(e) {
      this._textMatches.delete(e.id()), this.isMatchSelected(e) ? (this.setSelectedMatch(null), this._findMatchDecorationModel?.clearCurrentFindMatchDecoration()) : this.updateHighlights();
    }
    async resolveFileStat(e) {
      this._fileStat = await e.stat(this.resource).catch(() => {});
    }
    get fileStat() {
      return this._fileStat;
    }
    set fileStat(e) {
      this._fileStat = e;
    }
    dispose() {
      this.setSelectedMatch(null), this.unbindModel(), this._onDispose.fire(), super.dispose();
    }
    hasOnlyReadOnlyMatches() {
      return this.matches().every(e => e.isReadonly);
    }
  };
Bct._CURRENT_FIND_MATCH = Zd.register({
  description: "search-current-find-match",
  stickiness: 1,
  zIndex: 13,
  className: "currentFindMatch",
  inlineClassName: "currentFindMatchInline",
  overviewRuler: {
    color: ese(P9e),
    position: ME.Center
  },
  minimap: {
    color: ese(eBt),
    position: 1
  }
}), Bct._FIND_MATCH = Zd.register({
  description: "search-find-match",
  stickiness: 1,
  className: "findMatch",
  inlineClassName: "findMatchInline",
  overviewRuler: {
    color: ese(P9e),
    position: ME.Center
  },
  minimap: {
    color: ese(eBt),
    position: 1
  }
}), Bct = re([C(6, yc), C(7, wxe), C(8, pc)], Bct);
var OZn = class extends XNm {
    constructor(e, t, n, i, r) {
      super(e.parent, t, n, i, !1), this._cellParent = e, this._id = qEa + this._parent.resource.toString() + ">" + this._cellParent.cellIndex + (r ? "_" + r : "") + "_" + this.notebookMatchTypeString() + this._range + this.getMatchString(), this._webviewIndex = r;
    }
    parent() {
      return this._cellParent.parent;
    }
    get cellParent() {
      return this._cellParent;
    }
    notebookMatchTypeString() {
      return this.isWebviewMatch() ? "webview" : "content";
    }
    isWebviewMatch() {
      return this._webviewIndex !== void 0;
    }
    get isReadonly() {
      return super.isReadonly || !this._cellParent.hasCellViewModel() || this.isWebviewMatch();
    }
    get cellIndex() {
      return this._cellParent.cellIndex;
    }
    get webviewIndex() {
      return this._webviewIndex;
    }
    get cell() {
      return this._cellParent.cell;
    }
  },
  ZNm = class {
    constructor(e, t, n) {
      this._parent = e, this._cell = t, this._cellIndex = n, this._contentMatches = new Map(), this._webviewMatches = new Map(), this._context = new Map();
    }
    hasCellViewModel() {
      return !(this._cell instanceof DSk);
    }
    get context() {
      return new Map(this._context);
    }
    matches() {
      return [...this._contentMatches.values(), ...this._webviewMatches.values()];
    }
    get contentMatches() {
      return Array.from(this._contentMatches.values());
    }
    get webviewMatches() {
      return Array.from(this._webviewMatches.values());
    }
    remove(e) {
      Array.isArray(e) || (e = [e]);
      for (const t of e) this._contentMatches.delete(t.id()), this._webviewMatches.delete(t.id());
    }
    clearAllMatches() {
      this._contentMatches.clear(), this._webviewMatches.clear();
    }
    addContentMatches(e) {
      QNm(e, this).forEach(n => {
        this._contentMatches.set(n.id(), n);
      }), this.addContext(e);
    }
    addContext(e) {
      this.cell && this.cell.resolveTextModel().then(t => {
        dIa(e, t, this.parent.parent().query).filter(r => !izt(r)).map(r => ({
          ...r,
          lineNumber: r.lineNumber + 1
        })).forEach(r => {
          this._context.set(r.lineNumber, r.text);
        });
      });
    }
    addWebviewMatches(e) {
      QNm(e, this).forEach(n => {
        this._webviewMatches.set(n.id(), n);
      });
    }
    setCellModel(e) {
      this._cell = e;
    }
    get parent() {
      return this._parent;
    }
    get id() {
      return this._cell?.id ?? `${KEa}${this.cellIndex}`;
    }
    get cellIndex() {
      return this._cellIndex;
    }
    get cell() {
      return this._cell;
    }
  },
  gxr = class extends Bct {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super(e, t, n, i, r, s, a, c, l), this.searchInstanceID = o, this.notebookEditorService = u, this._notebookEditorWidget = null, this._editorWidgetListener = this._register(new on()), this._cellMatches = new Map(), this._notebookUpdateScheduler = new sc(this.updateMatchesForEditorWidget.bind(this), 250);
    }
    get cellContext() {
      const e = new Map();
      return this._cellMatches.forEach(t => {
        e.set(t.id, t.context);
      }), e;
    }
    getCellMatch(e) {
      return this._cellMatches.get(e);
    }
    addCellMatch(e) {
      const t = new ZNm(this, YEa(e) ? e.cell : void 0, e.index);
      this._cellMatches.set(t.id, t), this.addWebviewMatchesToCell(t.id, e.webviewResults), this.addContentMatchesToCell(t.id, e.contentResults);
    }
    addWebviewMatchesToCell(e, t) {
      const n = this.getCellMatch(e);
      n !== void 0 && n.addWebviewMatches(t);
    }
    addContentMatchesToCell(e, t) {
      const n = this.getCellMatch(e);
      n !== void 0 && n.addContentMatches(t);
    }
    revealCellRange(e, t) {
      !this._notebookEditorWidget || !e.cell || (e.webviewIndex !== void 0 ? this._notebookEditorWidget.getCellIndex(e.cell) !== void 0 && this._notebookEditorWidget.revealCellOffsetInCenter(e.cell, t ?? 0) : (e.cell.updateEditState(e.cell.getEditState(), "focusNotebookCell"), this._notebookEditorWidget.setCellEditorSelection(e.cell, e.range()), this._notebookEditorWidget.revealRangeInCenterIfOutsideViewportAsync(e.cell, e.range())));
    }
    bindNotebookEditorWidget(e) {
      this._notebookEditorWidget !== e && (this._notebookEditorWidget = e, this._editorWidgetListener.value = this._notebookEditorWidget.textModel?.onDidChangeContent(t => {
        t.rawEvents.some(n => n.kind === xf.ChangeCellContent || n.kind === xf.ModelChange) && this._notebookUpdateScheduler.schedule();
      }), this._addNotebookHighlights());
    }
    unbindNotebookEditorWidget(e) {
      e && this._notebookEditorWidget !== e || (this._notebookEditorWidget && (this._notebookUpdateScheduler.cancel(), this._editorWidgetListener.clear()), this._removeNotebookHighlights(), this._notebookEditorWidget = null);
    }
    updateNotebookHighlights() {
      this.parent().showHighlights ? (this._addNotebookHighlights(), this.setNotebookFindMatchDecorationsUsingCellMatches(Array.from(this._cellMatches.values()))) : this._removeNotebookHighlights();
    }
    _addNotebookHighlights() {
      this._notebookEditorWidget && (this._findMatchDecorationModel?.stopWebviewFind(), this._findMatchDecorationModel?.dispose(), this._findMatchDecorationModel = new sEm(this._notebookEditorWidget, this.searchInstanceID), this._selectedMatch instanceof OZn && this.highlightCurrentFindMatchDecoration(this._selectedMatch));
    }
    _removeNotebookHighlights() {
      this._findMatchDecorationModel && (this._findMatchDecorationModel?.stopWebviewFind(), this._findMatchDecorationModel?.dispose(), this._findMatchDecorationModel = void 0);
    }
    updateNotebookMatches(e, t) {
      if (!this._notebookEditorWidget) return;
      const n = new Map(this._cellMatches);
      this._notebookEditorWidget.getId() !== this._lastEditorWidgetIdForUpdate && (this._cellMatches.clear(), this._lastEditorWidgetIdForUpdate = this._notebookEditorWidget.getId()), e.forEach(i => {
        let r = this._cellMatches.get(i.cell.id);
        if (this._notebookEditorWidget && !r) {
          const o = this._notebookEditorWidget.getCellIndex(i.cell),
            a = n.get(`${KEa}${o}`);
          a && (a.setCellModel(i.cell), a.clearAllMatches(), r = a);
        }
        r?.clearAllMatches();
        const s = r ?? new ZNm(this, i.cell, i.index);
        s.addContentMatches(fNm(i.contentMatches, i.cell)), s.addWebviewMatches(vNm(i.webviewMatches)), this._cellMatches.set(s.id, s);
      }), this._findMatchDecorationModel?.setAllFindMatchesDecorations(e), this._selectedMatch instanceof OZn && this.highlightCurrentFindMatchDecoration(this._selectedMatch), this._onChange.fire({
        forceUpdateModel: t
      });
    }
    setNotebookFindMatchDecorationsUsingCellMatches(e) {
      if (!this._findMatchDecorationModel) return;
      const t = id(e.map(n => {
        const i = id(n.webviewMatches.map(s => {
          if (s.webviewIndex) return {
            index: s.webviewIndex
          };
        }));
        if (!n.cell) return;
        const r = n.contentMatches.map(s => new kBt(s.range(), [s.text()]));
        return new BTr(n.cell, n.cellIndex, r, i);
      }));
      try {
        this._findMatchDecorationModel.setAllFindMatchesDecorations(t);
      } catch {}
    }
    async updateMatchesForEditorWidget() {
      if (!this._notebookEditorWidget) return;
      this._textMatches = new Map();
      const e = this._query.isWordMatch && this._query.wordSeparators ? this._query.wordSeparators : null,
        t = await this._notebookEditorWidget.find(this._query.pattern, {
          regex: this._query.isRegExp,
          wholeWord: this._query.isWordMatch,
          caseSensitive: this._query.isCaseSensitive,
          wordSeparators: e ?? void 0,
          includeMarkupInput: this._query.notebookInfo?.isInNotebookMarkdownInput,
          includeMarkupPreview: this._query.notebookInfo?.isInNotebookMarkdownPreview,
          includeCodeInput: this._query.notebookInfo?.isInNotebookCellInput,
          includeOutput: this._query.notebookInfo?.isInNotebookCellOutput
        }, ur.None, !1, !0, this.searchInstanceID);
      this.updateNotebookMatches(t, !0);
    }
    async showMatch(e) {
      const t = await this.highlightCurrentFindMatchDecoration(e);
      this.setSelectedMatch(e), this.revealCellRange(e, t);
    }
    async highlightCurrentFindMatchDecoration(e) {
      return !this._findMatchDecorationModel || !e.cell ? null : e.webviewIndex === void 0 ? this._findMatchDecorationModel.highlightCurrentFindMatchDecorationInCell(e.cell, e.range()) : this._findMatchDecorationModel.highlightCurrentFindMatchDecorationInWebview(e.cell, e.webviewIndex);
    }
    matches() {
      const e = Array.from(this._cellMatches.values()).flatMap(t => t.matches());
      return [...super.matches(), ...e];
    }
    removeMatch(e) {
      e instanceof OZn ? (e.cellParent.remove(e), e.cellParent.matches().length === 0 && this._cellMatches.delete(e.cellParent.id), this.isMatchSelected(e) ? (this.setSelectedMatch(null), this._findMatchDecorationModel?.clearCurrentFindMatchDecoration()) : this.updateHighlights(), this.setNotebookFindMatchDecorationsUsingCellMatches(this.cellMatches())) : super.removeMatch(e);
    }
    cellMatches() {
      return Array.from(this._cellMatches.values());
    }
    createMatches() {
      const e = this.modelService.getModel(this._resource);
      if (e) this.bindModel(e), this.updateMatchesForModel();else {
        const t = this.notebookEditorService.retrieveExistingWidgetFromURI(this.resource);
        t?.value && this.bindNotebookEditorWidget(t.value), this.rawMatch.results && this.rawMatch.results.filter(izt).forEach(n => {
          mxr(n, this, !1).forEach(i => this.add(i));
        }), (gNm(this.rawMatch) || mNm(this.rawMatch)) && (this.rawMatch.cellResults?.forEach(n => this.addCellMatch(n)), this.setNotebookFindMatchDecorationsUsingCellMatches(this.cellMatches()), this._onChange.fire({
          forceUpdateModel: !0
        })), this.addContext(this.rawMatch.results);
      }
    }
    get hasChildren() {
      return super.hasChildren || this._cellMatches.size > 0;
    }
    setSelectedMatch(e) {
      if (e) {
        if (!this.isMatchSelected(e) && LMt(e)) {
          this._selectedMatch = e;
          return;
        }
        if (!this._textMatches.has(e.id()) || this.isMatchSelected(e)) return;
      }
      this._selectedMatch = e, this.updateHighlights();
    }
    dispose() {
      this.unbindNotebookEditorWidget(), super.dispose();
    }
  };
gxr = re([C(7, yc), C(8, wxe), C(9, pc), C(10, LH)], gxr);
function QNm(e, t) {
  const n = [];
  return e.forEach(i => {
    const r = i.previewText.split(`
`);
    i.rangeLocations.map(s => {
      const o = s.preview,
        a = new OZn(t, r, o, s.source, i.webviewIndex);
      n.push(a);
    });
  }), n;
}
Ye(class extends vt {
  constructor() {
    super({
      id: Ub.RemoveActionId,
      title: De(9422, "Dismiss"),
      category: sC,
      icon: Wyk,
      keybinding: {
        weight: 200,
        when: he.and(vc.SearchViewVisibleKey, vc.FileMatchOrMatchFocusKey),
        primary: ve.Delete,
        mac: {
          primary: Me.CtrlCmd | ve.Backspace
        }
      },
      menu: [{
        id: Le.SearchContext,
        group: "search",
        order: 2
      }, {
        id: Le.SearchActionMenu,
        group: "inline",
        when: he.or(vc.FileFocusKey, vc.MatchFocusKey, vc.FolderFocusKey),
        order: 2
      }]
    });
  }
  async run(t, n) {
    const i = t.get(Oc),
      r = t.get(qt),
      s = VA(i);
    if (!s) return;
    let o = n?.element,
      a = n?.viewer;
    a || (a = s.getControl()), o || (o = a.getFocus()[0] ?? void 0);
    const c = tIa(a, o, r.getValue("search"));
    let l = a.getFocus()[0] ?? void 0;
    if (c.length === 0) return;
    (!l || xFe(l)) && (l = o);
    let u;
    const h = Jyk(c, l);
    l && h && (u = await JNm(a, l, c));
    const p = s.searchResult;
    p && p.batchRemove(c), await s.queueRefreshTree(), l && h ? (u || (u = await e2m(a, l)), u && !PMt(u, c) && (a.reveal(u), a.setFocus([u], Rve()), a.setSelection([u], Rve()))) : nh(a.getFocus(), a.getSelection()) || a.setSelection(a.getFocus()), a.domFocus();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.ReplaceActionId,
      title: De(9423, "Replace"),
      category: sC,
      keybinding: {
        weight: 200,
        when: he.and(vc.SearchViewVisibleKey, vc.ReplaceActiveKey, vc.MatchFocusKey, vc.IsEditableItemKey),
        primary: Me.Shift | Me.CtrlCmd | ve.Digit1
      },
      icon: QEa,
      menu: [{
        id: Le.SearchContext,
        when: he.and(vc.ReplaceActiveKey, vc.MatchFocusKey, vc.IsEditableItemKey),
        group: "search",
        order: 1
      }, {
        id: Le.SearchActionMenu,
        when: he.and(vc.ReplaceActiveKey, vc.MatchFocusKey, vc.IsEditableItemKey),
        group: "inline",
        order: 1
      }]
    });
  }
  async run(t, n) {
    return pIa(t, n);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.ReplaceAllInFileActionId,
      title: De(9424, "Replace All"),
      category: sC,
      keybinding: {
        weight: 200,
        when: he.and(vc.SearchViewVisibleKey, vc.ReplaceActiveKey, vc.FileFocusKey, vc.IsEditableItemKey),
        primary: Me.Shift | Me.CtrlCmd | ve.Digit1,
        secondary: [Me.CtrlCmd | Me.Shift | ve.Enter]
      },
      icon: QEa,
      menu: [{
        id: Le.SearchContext,
        when: he.and(vc.ReplaceActiveKey, vc.FileFocusKey, vc.IsEditableItemKey),
        group: "search",
        order: 1
      }, {
        id: Le.SearchActionMenu,
        when: he.and(vc.ReplaceActiveKey, vc.FileFocusKey, vc.IsEditableItemKey),
        group: "inline",
        order: 1
      }]
    });
  }
  async run(t, n) {
    return pIa(t, n);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Ub.ReplaceAllInFolderActionId,
      title: De(9425, "Replace All"),
      category: sC,
      keybinding: {
        weight: 200,
        when: he.and(vc.SearchViewVisibleKey, vc.ReplaceActiveKey, vc.FolderFocusKey, vc.IsEditableItemKey),
        primary: Me.Shift | Me.CtrlCmd | ve.Digit1,
        secondary: [Me.CtrlCmd | Me.Shift | ve.Enter]
      },
      icon: QEa,
      menu: [{
        id: Le.SearchContext,
        when: he.and(vc.ReplaceActiveKey, vc.FolderFocusKey, vc.IsEditableItemKey),
        group: "search",
        order: 1
      }, {
        id: Le.SearchActionMenu,
        when: he.and(vc.ReplaceActiveKey, vc.FolderFocusKey, vc.IsEditableItemKey),
        group: "inline",
        order: 1
      }]
    });
  }
  async run(t, n) {
    return pIa(t, n);
  }
});