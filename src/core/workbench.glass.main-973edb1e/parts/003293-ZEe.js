function ZEe(t) {
  return typeof t == "object" && t !== null && typeof t.id == "function" && t.id().startsWith(sfb);
}
function ABc(t) {
  return ZEe(t) && t.resource instanceof st;
}
function Nzs(t) {
  return ABc(t) && typeof t.createAndConfigureFileMatch == "function";
}
function RBc(t) {
  return ZEe(t) && typeof t.createAndConfigureFileMatch == "function";
}
function JEe(t) {
  return typeof t == "object" && t !== null && typeof t.id == "function" && t.id().startsWith(ofb);
}
function l3t(t) {
  return typeof t == "object" && t !== null && typeof t.id == "function" && t.id().startsWith(xBc);
}
function lfb(t) {
  const e = [],
    n = [];
  return t.forEach(i => {
    JEe(i) ? n.push(i) : e.push(i);
  }), n.concat(e.map(i => i.allDownstreamFileMatches()).flat());
}
E(), qt(), Ve(), Ep(), kt(), E(), kt();
var Lzs = Qn("INotebookEditorWidgetService");
E(), qt(), Ve(), hu(), cve(), kt(), zp(), E(), kt();
var Grn = Qn("replaceService");
E(), Ve(), Sn(), AC(), Ep();
var Qqi = class {
  constructor(t) {
    this._modelService = t, this._decorationId = null, this._model = null, this._modelDisposables = new Pt();
  }
  removeHighlightRange() {
    if (this._model && this._decorationId) {
      const t = this._decorationId;
      this._model.changeDecorations(e => {
        e.removeDecoration(t);
      });
    }
    this._decorationId = null;
  }
  highlightRange(t, e, n = 0) {
    let i;
    st.isUri(t) ? i = this._modelService.getModel(t) : i = t, i && this.doHighlightRange(i, e);
  }
  doHighlightRange(t, e) {
    this.removeHighlightRange(), t.changeDecorations(n => {
      this._decorationId = n.addDecoration(e, Qqi._RANGE_HIGHLIGHT_DECORATION);
    }), this.setModel(t);
  }
  setModel(t) {
    this._model !== t && (this.clearModelListeners(), this._model = t, this._modelDisposables.add(this._model.onDidChangeDecorations(e => {
      this.clearModelListeners(), this.removeHighlightRange(), this._model = null;
    })), this._modelDisposables.add(this._model.onWillDispose(() => {
      this.clearModelListeners(), this.removeHighlightRange(), this._model = null;
    })));
  }
  clearModelListeners() {
    this._modelDisposables.clear();
  }
  dispose() {
    this._model && (this.removeHighlightRange(), this._model = null), this._modelDisposables.dispose();
  }
};
Qqi._RANGE_HIGHLIGHT_DECORATION = eg.register({
  description: "search-range-highlight",
  stickiness: 1,
  className: "rangeHighlight",
  isWholeLine: !0
}), Qqi = Ae([F(0, ld)], Qqi), E(), qt(), cP(), Ve(), hu(), cve(), kt(), Xf(), zp(), oN(), E(), oN(), Js();
function cfb(t) {
  return "cellResults" in t;
}
var PBc = "rawCell#";
function YSE(t, e) {
  let n = -1;
  const i = [];
  let r = [];
  return t.forEach(o => {
    o.range.startLineNumber !== n && r.length > 0 && (i.push([...r]), r = []), r.push(o), n = o.range.endLineNumber;
  }), r.length > 0 && i.push([...r]), i.map(o => {
    const a = [],
      l = o[0].range.startLineNumber,
      c = o[o.length - 1].range.endLineNumber;
    for (let u = l; u <= c; u++) a.push(e.getLineContent(u));
    return new Ols(a.join(`
`) + `
`, o.map(u => new zt(u.range.startLineNumber - 1, u.range.startColumn - 1, u.range.endLineNumber - 1, u.range.endColumn - 1)));
  });
}
E(), ho(), Xn(), fo(), Ve(), Jw(), Ep(), Xf(), oN(), E(), Js(), oN();
function XSE(t, e, n) {
  const i = t[0].range.startLineNumber,
    r = t[t.length - 1].range.endLineNumber,
    s = [];
  for (let o = i; o <= r; o++) s.push(e.getLineContent(o));
  return new Ols(s.join(`
`) + `
`, t.map(o => new zt(o.range.startLineNumber - 1, o.range.startColumn - 1, o.range.endLineNumber - 1, o.range.endColumn - 1)), n);
}
function ufb(t, e, n) {
  let i = -1;
  const r = [];
  let s = [];
  return t.forEach(o => {
    o.range.startLineNumber !== i && (s = [], r.push(s)), s.push(o), i = o.range.endLineNumber;
  }), r.map(o => XSE(o, e, n));
}
function MBc(t, e, n) {
  const i = [];
  let r = -1;
  for (let s = 0; s < t.length; s++) {
    const {
      start: o,
      end: a
    } = dfb(t[s]);
    if (typeof n.surroundingContext == "number" && n.surroundingContext > 0) {
      const u = Math.max(r + 1, o - n.surroundingContext);
      for (let d = u; d < o; d++) i.push({
        text: e.getLineContent(d + 1),
        lineNumber: d + 1
      });
    }
    i.push(t[s]);
    const l = t[s + 1],
      c = l ? dfb(l).start : Number.MAX_VALUE;
    if (typeof n.surroundingContext == "number" && n.surroundingContext > 0) {
      const u = Math.min(c - 1, a + n.surroundingContext, e.getLineCount() - 1);
      for (let d = a + 1; d <= u; d++) i.push({
        text: e.getLineContent(d + 1),
        lineNumber: d + 1
      });
    }
    r = a;
  }
  return i;
}
function dfb(t) {
  const e = t.rangeLocations.map(r => r.source),
    n = e[0].startLineNumber,
    i = e[e.length - 1].endLineNumber;
  return {
    start: n,
    end: i
  };
}
E(), Ve(), KQp(), Ip(), Llt();
var hfb = class extends at {
  constructor(t, e) {
    super(), this._notebookEditor = t, this.ownerID = e, this._allMatchesDecorations = [], this._currentMatchCellDecorations = [], this._allMatchesCellDecorations = [], this._currentMatchDecorations = null;
  }
  get currentMatchDecorations() {
    return this._currentMatchDecorations;
  }
  clearDecorations() {
    this.clearCurrentFindMatchDecoration(), this.setAllFindMatchesDecorations([]);
  }
  async highlightCurrentFindMatchDecorationInCell(t, e) {
    return this.clearCurrentFindMatchDecoration(), this._notebookEditor.changeModelDecorations(n => {
      const i = xXr._CURRENT_FIND_MATCH_DECORATION,
        r = [{
          range: e,
          options: i
        }],
        s = {
          ownerId: t.handle,
          decorations: r
        };
      this._currentMatchDecorations = {
        kind: "input",
        decorations: n.deltaDecorations(this._currentMatchDecorations?.kind === "input" ? this._currentMatchDecorations.decorations : [], [s])
      };
    }), this._currentMatchCellDecorations = this._notebookEditor.deltaCellDecorations(this._currentMatchCellDecorations, [{
      handle: t.handle,
      options: {
        overviewRuler: {
          color: Fai,
          modelRanges: [e],
          includeOutput: !1,
          position: DPi.Center
        }
      }
    }]), null;
  }
  async highlightCurrentFindMatchDecorationInWebview(t, e) {
    this.clearCurrentFindMatchDecoration();
    const n = await this._notebookEditor.findHighlightCurrent(e, this.ownerID);
    return this._currentMatchDecorations = {
      kind: "output",
      index: e
    }, this._currentMatchCellDecorations = this._notebookEditor.deltaCellDecorations(this._currentMatchCellDecorations, [{
      handle: t.handle,
      options: {
        overviewRuler: {
          color: Fai,
          modelRanges: [],
          includeOutput: !0,
          position: DPi.Center
        }
      }
    }]), n;
  }
  clearCurrentFindMatchDecoration() {
    this._currentMatchDecorations?.kind === "input" ? this._notebookEditor.changeModelDecorations(t => {
      t.deltaDecorations(this._currentMatchDecorations?.kind === "input" ? this._currentMatchDecorations.decorations : [], []), this._currentMatchDecorations = null;
    }) : this._currentMatchDecorations?.kind === "output" && this._notebookEditor.findUnHighlightCurrent(this._currentMatchDecorations.index, this.ownerID), this._currentMatchCellDecorations = this._notebookEditor.deltaCellDecorations(this._currentMatchCellDecorations, []);
  }
  setAllFindMatchesDecorations(t) {
    this._notebookEditor.changeModelDecorations(e => {
      const n = xXr._FIND_MATCH_DECORATION,
        i = t.map(r => {
          const s = new Array(r.contentMatches.length);
          for (let o = 0; o < r.contentMatches.length; o++) s[o] = {
            range: r.contentMatches[o].range,
            options: n
          };
          return {
            ownerId: r.cell.handle,
            decorations: s
          };
        });
      this._allMatchesDecorations = e.deltaDecorations(this._allMatchesDecorations, i);
    }), this._allMatchesCellDecorations = this._notebookEditor.deltaCellDecorations(this._allMatchesCellDecorations, t.map(e => ({
      ownerId: e.cell.handle,
      handle: e.cell.handle,
      options: {
        overviewRuler: {
          color: fnt,
          modelRanges: e.contentMatches.map(n => n.range),
          includeOutput: e.webviewMatches.length > 0,
          position: DPi.Center
        }
      }
    })));
  }
  stopWebviewFind() {
    this._notebookEditor.findStop(this.ownerID);
  }
  dispose() {
    this.clearDecorations(), super.dispose();
  }
};
E(), p4(), Xn(), Ve(), Js(), hQo(), ur(), Llt(), oU();
var QSE = class {
    get length() {
      return this._contentMatches.length + this._webviewMatches.length;
    }
    get contentMatches() {
      return this._contentMatches;
    }
    get webviewMatches() {
      return this._webviewMatches;
    }
    constructor(t, e, n, i) {
      this.cell = t, this.index = e, this._contentMatches = n, this._webviewMatches = i;
    }
    getMatch(t) {
      if (t >= this.length) throw new Error("NotebookCellFindMatch: index out of range");
      return t < this._contentMatches.length ? this._contentMatches[t] : this._webviewMatches[t - this._contentMatches.length];
    }
  },
  pfb = class extends at {
    constructor(t, e, n) {
      super(), this._notebookEditor = t, this._state = e, this._configurationService = n, this._findMatches = [], this._findMatchesStarts = null, this._currentMatch = -1, this._computePromise = null, this._modelDisposable = this._register(new Pt()), this._throttledDelayer = new OI(20), this._computePromise = null, this._register(e.onFindReplaceStateChange(i => {
        this._updateCellStates(i), (i.searchString || i.isRegex || i.matchCase || i.searchScope || i.wholeWord || i.isRevealed && this._state.isRevealed || i.filters || i.isReplaceRevealed) && this.research(), i.isRevealed && !this._state.isRevealed && this.clear();
      })), this._register(this._notebookEditor.onDidChangeModel(i => {
        this._registerModelListener(i);
      })), this._register(this._notebookEditor.onDidChangeCellState(i => {
        i.cell.cellKind === Ipe.Markup && i.source.editStateChanged && this.research();
      })), this._notebookEditor.hasModel() && this._registerModelListener(this._notebookEditor.textModel), this._findMatchDecorationModel = new hfb(this._notebookEditor, this._notebookEditor.getId());
    }
    get findMatches() {
      return this._findMatches;
    }
    get currentMatch() {
      return this._currentMatch;
    }
    _updateCellStates(t) {
      if (!this._state.filters?.markupInput || !this._state.filters?.markupPreview || !this._state.filters?.findScope) return;
      const e = () => {
        const n = this._notebookEditor.getViewModel();
        if (!n) return;
        const i = this._configurationService.inspect("editor.wordSeparators").value,
          r = {
            regex: this._state.isRegex,
            wholeWord: this._state.wholeWord,
            caseSensitive: this._state.matchCase,
            wordSeparators: i,
            includeMarkupInput: !0,
            includeCodeInput: !1,
            includeMarkupPreview: !1,
            includeOutput: !1,
            findScope: this._state.filters?.findScope
          },
          s = n.find(this._state.searchString, r);
        for (let o = 0; o < n.length; o++) {
          const a = n.cellAt(o);
          if (a && a.cellKind === Ipe.Markup) {
            const c = s.find(d => d.cell.handle === a.handle && d.contentMatches.length > 0) ? pVe.Editing : pVe.Preview,
              u = a.getEditState();
            if (u === pVe.Editing && a.editStateSource !== "find") continue;
            u !== c && a.updateEditState(c, "find");
          }
        }
      };
      if (t.isReplaceRevealed && !this._state.isReplaceRevealed) {
        const n = this._notebookEditor.getViewModel();
        if (!n) return;
        for (let i = 0; i < n.length; i++) {
          const r = n.cellAt(i);
          r && r.cellKind === Ipe.Markup && r.getEditState() === pVe.Editing && r.editStateSource === "find" && r.updateEditState(pVe.Preview, "find");
        }
        return;
      }
      (t.isReplaceRevealed || (t.filters || t.isRevealed || t.searchString || t.replaceString) && this._state.isRevealed && this._state.isReplaceRevealed) && e();
    }
    ensureFindMatches() {
      this._findMatchesStarts || this.set(this._findMatches, !0);
    }
    getCurrentMatch() {
      const t = this._findMatchesStarts.getIndexOf(this._currentMatch),
        e = this._findMatches[t.index].cell,
        n = this._findMatches[t.index].getMatch(t.remainder);
      return {
        cell: e,
        match: n,
        isModelMatch: t.remainder < this._findMatches[t.index].contentMatches.length
      };
    }
    refreshCurrentMatch(t) {
      const e = this.findMatches.findIndex(s => s.cell === t.cell);
      if (e === -1) return;
      const i = this.findMatches[e].contentMatches.findIndex(s => s.range.intersectRanges(t.range) !== null);
      if (i === void 0) return;
      const r = e === 0 ? 0 : this._findMatchesStarts?.getPrefixSum(e - 1) ?? 0;
      this._currentMatch = r + i, this.highlightCurrentFindMatchDecoration(e, i).then(s => {
        this.revealCellRange(e, i, s), this._state.changeMatchInfo(this._currentMatch, this._findMatches.reduce((o, a) => o + a.length, 0), void 0);
      });
    }
    find(t) {
      if (!this.findMatches.length) return;
      if (!this._findMatchesStarts) this.set(this._findMatches, !0), "index" in t && (this._currentMatch = t.index);else {
        const n = this._findMatchesStarts.getTotalSum();
        if ("index" in t) this._currentMatch = t.index;else if (this._currentMatch === -1) this._currentMatch = t.previous ? n - 1 : 0;else {
          const i = (this._currentMatch + (t.previous ? -1 : 1) + n) % n;
          this._currentMatch = i;
        }
      }
      const e = this._findMatchesStarts.getIndexOf(this._currentMatch);
      this.highlightCurrentFindMatchDecoration(e.index, e.remainder).then(n => {
        this.revealCellRange(e.index, e.remainder, n), this._state.changeMatchInfo(this._currentMatch, this._findMatches.reduce((i, r) => i + r.length, 0), void 0);
      });
    }
    revealCellRange(t, e, n) {
      const i = this._findMatches[t];
      if (e >= i.contentMatches.length) this._notebookEditor.focusElement(i.cell), this._notebookEditor.getCellIndex(i.cell) !== void 0 && this._notebookEditor.revealCellOffsetInCenter(i.cell, n ?? 0);else {
        const r = i.getMatch(e);
        i.cell.getEditState() !== pVe.Editing && i.cell.updateEditState(pVe.Editing, "find"), i.cell.isInputCollapsed = !1, this._notebookEditor.focusElement(i.cell), this._notebookEditor.setCellEditorSelection(i.cell, r.range), this._notebookEditor.revealRangeInCenterIfOutsideViewportAsync(i.cell, r.range);
      }
    }
    _registerModelListener(t) {
      this._modelDisposable.clear(), t && this._modelDisposable.add(t.onDidChangeContent(e => {
        e.rawEvents.some(n => n.kind === IP.ChangeCellContent || n.kind === IP.ModelChange) && this.research();
      })), this.research();
    }
    async research() {
      return this._throttledDelayer.trigger(async () => {
        this._state.change({
          isSearching: !0
        }, !1), await this._research(), this._state.change({
          isSearching: !1
        }, !1);
      });
    }
    async _research() {
      if (this._computePromise?.cancel(), !this._state.isRevealed || !this._notebookEditor.hasModel()) {
        this.set([], !1);
        return;
      }
      this._computePromise = XE(o => this._compute(o));
      const t = await this._computePromise;
      if (!t) {
        this.set([], !1);
        return;
      }
      if (t.length === 0) {
        this.set([], !1);
        return;
      }
      const e = o => {
        const a = i$e(t.map(l => l.index), l => l >= o);
        this._updateCurrentMatch(t, this._matchesCountBeforeIndex(t, a));
      };
      if (this._currentMatch === -1) if (this._notebookEditor.getLength() === 0) {
        this.set(t, !1);
        return;
      } else {
        const o = this._notebookEditor.getFocus().start;
        e(o), this.set(t, !1);
        return;
      }
      const n = this._findMatchesStarts.getIndexOf(this._currentMatch),
        i = this._findMatches[n.index].cell,
        r = this._notebookEditor.getCellIndex(i);
      if (r < 0) {
        if (this._notebookEditor.getLength() === 0) {
          this.set(t, !1);
          return;
        }
        e(r);
        return;
      }
      const s = this._notebookEditor.cellAt(r);
      if (s.cellKind === Ipe.Markup && s.getEditState() === pVe.Preview) {
        e(r);
        return;
      }
      if (!this._findMatchDecorationModel.currentMatchDecorations) {
        e(r);
        return;
      }
      if (this._findMatchDecorationModel.currentMatchDecorations.kind === "input") {
        const o = this._findMatchDecorationModel.currentMatchDecorations.decorations.find(l => l.ownerId === s.handle);
        if (!o) {
          e(r);
          return;
        }
        const a = i$e(t, l => l.index >= r) % t.length;
        if (t[a].index > r) {
          this._updateCurrentMatch(t, this._matchesCountBeforeIndex(t, a));
          return;
        } else {
          let l = s.editorAttached && o.decorations[0] ? s.getCellDecorationRange(o.decorations[0]) : null;
          if (l === null && n.remainder < this._findMatches[n.index].contentMatches.length && (l = this._findMatches[n.index].getMatch(n.remainder).range), l !== null) {
            const c = t[a],
              u = i$e(c.contentMatches, d => zt.compareRangesUsingStarts(d.range, l) >= 0);
            this._updateCurrentMatch(t, this._matchesCountBeforeIndex(t, a) + u);
          } else {
            this._updateCurrentMatch(t, this._matchesCountBeforeIndex(t, a));
            return;
          }
        }
      } else {
        const o = i$e(t.map(a => a.index), a => a >= r) % t.length;
        this._updateCurrentMatch(t, this._matchesCountBeforeIndex(t, o));
      }
    }
    set(t, e) {
      if (!t || !t.length) {
        this._findMatches = [], this._findMatchDecorationModel.setAllFindMatchesDecorations([]), this.constructFindMatchesStarts(), this._currentMatch = -1, this._findMatchDecorationModel.clearCurrentFindMatchDecoration(), this._state.changeMatchInfo(this._currentMatch, this._findMatches.reduce((n, i) => n + i.length, 0), void 0);
        return;
      }
      this._findMatches = t, this._findMatchDecorationModel.setAllFindMatchesDecorations(t || []), this.constructFindMatchesStarts(), e && (this._currentMatch = 0, this.highlightCurrentFindMatchDecoration(0, 0)), this._state.changeMatchInfo(this._currentMatch, this._findMatches.reduce((n, i) => n + i.length, 0), void 0);
    }
    async _compute(t) {
      if (!this._notebookEditor.hasModel()) return null;
      let e = null;
      const n = this._state.searchString,
        i = this._configurationService.inspect("editor.wordSeparators").value,
        r = {
          regex: this._state.isRegex,
          wholeWord: this._state.wholeWord,
          caseSensitive: this._state.matchCase,
          wordSeparators: i,
          includeMarkupInput: this._state.filters?.markupInput ?? !0,
          includeCodeInput: this._state.filters?.codeInput ?? !0,
          includeMarkupPreview: !!this._state.filters?.markupPreview,
          includeOutput: !!this._state.filters?.codeOutput,
          findScope: this._state.filters?.findScope
        };
      return e = await this._notebookEditor.find(n, r, t), t.isCancellationRequested ? null : e;
    }
    _updateCurrentMatch(t, e) {
      this._currentMatch = e % t.length, this.set(t, !1);
      const n = this._findMatchesStarts.getIndexOf(this._currentMatch);
      this.highlightCurrentFindMatchDecoration(n.index, n.remainder), this._state.changeMatchInfo(this._currentMatch, this._findMatches.reduce((i, r) => i + r.length, 0), void 0);
    }
    _matchesCountBeforeIndex(t, e) {
      let n = 0;
      for (let i = 0; i < e; i++) n += t[i].length;
      return n;
    }
    constructFindMatchesStarts() {
      if (this._findMatches && this._findMatches.length) {
        const t = new Uint32Array(this._findMatches.length);
        for (let e = 0; e < this._findMatches.length; e++) t[e] = this._findMatches[e].length;
        this._findMatchesStarts = new uQo(t);
      } else this._findMatchesStarts = null;
    }
    async highlightCurrentFindMatchDecoration(t, e) {
      const n = this._findMatches[t].cell,
        i = this._findMatches[t].getMatch(e);
      return e < this._findMatches[t].contentMatches.length ? this._findMatchDecorationModel.highlightCurrentFindMatchDecorationInCell(n, i.range) : this._findMatchDecorationModel.highlightCurrentFindMatchDecorationInWebview(n, i.index);
    }
    clear() {
      this._computePromise?.cancel(), this._throttledDelayer.cancel(), this.set([], !1);
    }
    dispose() {
      this._findMatchDecorationModel.dispose(), super.dispose();
    }
  };
pfb = Ae([F(2, fi)], pfb), oU(), E(), Ve(), Js(), Hnh(), m1t();
var ZSE = class extends at {
  constructor(t, e, n) {
    super(), this._source = t, this._inputTextBuffer = e, this._outputs = n, this._outputTextBuffers = void 0;
  }
  _getFullModelRange(t) {
    const e = t.getLineCount();
    return new zt(1, 1, e, this._getLineMaxColumn(t, e));
  }
  _getLineMaxColumn(t, e) {
    if (e < 1 || e > t.getLineCount()) throw new Error("Illegal value for lineNumber");
    return t.getLineLength(e) + 1;
  }
  get inputTextBuffer() {
    if (!this._inputTextBuffer) {
      const t = new I_n();
      t.acceptChunk(this._source);
      const e = t.finish(!0),
        {
          textBuffer: n,
          disposable: i
        } = e.create(1);
      this._inputTextBuffer = n, this._register(i);
    }
    return this._inputTextBuffer;
  }
  get outputTextBuffers() {
    return this._outputTextBuffers || (this._outputTextBuffers = this._outputs.map(t => {
      const e = new I_n();
      e.acceptChunk(t);
      const n = e.finish(!0),
        {
          textBuffer: i,
          disposable: r
        } = n.create(1);
      return this._register(r), i;
    })), this._outputTextBuffers;
  }
  findInInputs(t) {
    const n = new nRe(t, !1, !1, null).parseSearchRequest();
    if (!n) return [];
    const i = this._getFullModelRange(this.inputTextBuffer);
    return this.inputTextBuffer.findMatchesLineByLine(i, n, !0, 5e3);
  }
  findInOutputs(t) {
    const n = new nRe(t, !1, !1, null).parseSearchRequest();
    return n ? this.outputTextBuffers.map(i => {
      const r = i.findMatchesLineByLine(this._getFullModelRange(i), n, !0, 5e3);
      if (r.length !== 0) return {
        textBuffer: i,
        matches: r
      };
    }).filter(i => !!i) : [];
  }
};
E(), oN(), Js();
function JSE(t) {
  return DBc(t) ? t.cell.id : `${PBc}${t.index}`;
}
function mfb(t) {
  return "cellResults" in t && t.cellResults instanceof Array && t.cellResults.every(DBc);
}
function DBc(t) {
  return "cell" in t;
}
function ekE(t, e) {
  return YSE(t, e.textBuffer);
}
function tkE(t) {
  return t.map(e => e.searchPreviewInfo ? new Ols(e.searchPreviewInfo.line, new zt(0, e.searchPreviewInfo.range.start, 0, e.searchPreviewInfo.range.end), void 0, e.index) : void 0).filter(e => !!e);
}
E(), Xn(), cP(), Ve(), na(), Jw(), AC(), Ep(), Xf(), Ip(), oN(), qt(), E(), uM(), Da(), oN(), Js();
function Ozs(t, e, n) {
  const i = t.previewText.split(`
`);
  return t.rangeLocations.map(r => {
    const s = r.preview;
    return new ffb(e, i, s, r.source, n);
  });
}
var NBc = class rmy {
  constructor(e, n, i, r, s = !1) {
    this._parent = e, this._fullPreviewLines = n, this._isReadonly = s, this._oneLinePreviewText = n[i.startLineNumber];
    const o = i.startLineNumber === i.endLineNumber ? i.endColumn : this._oneLinePreviewText.length;
    this._rangeInPreviewText = new hdl(1, i.startColumn + 1, o + 1), this._range = new zt(r.startLineNumber + 1, r.startColumn + 1, r.endLineNumber + 1, r.endColumn + 1), this._fullPreviewRange = i, this._id = xBc + this._parent.resource.toString() + ">" + this._range + this.getMatchString();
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
    const e = this._oneLinePreviewText.substring(0, this._rangeInPreviewText.startColumn - 1),
      n = mmd(e, 26, "\u2026");
    let i = this.getMatchString(),
      r = this._oneLinePreviewText.substring(this._rangeInPreviewText.endColumn - 1),
      s = rmy.MAX_PREVIEW_CHARS - n.length;
    return i = i.substr(0, s), s -= i.length, r = r.substr(0, s), {
      before: n,
      fullBefore: e,
      inside: i,
      after: r
    };
  }
  get replaceString() {
    const e = this.parent().parent().searchModel;
    if (!e.replacePattern) throw new Error("searchModel.replacePattern must be set before accessing replaceString");
    const n = this.fullMatchText();
    let i = e.replacePattern.getReplaceString(n, e.preserveCase);
    if (i !== null) return i;
    const r = n.replace(/\r\n/g, `
`);
    if (r !== n && (i = e.replacePattern.getReplaceString(r, e.preserveCase), i !== null)) return i;
    const s = this.fullMatchText(!0);
    if (i = e.replacePattern.getReplaceString(s, e.preserveCase), i !== null) return i;
    const o = s.replace(/\r\n/g, `
`);
    return o !== s && (i = e.replacePattern.getReplaceString(o, e.preserveCase), i !== null) ? i : e.replacePattern.pattern;
  }
  fullMatchText(e = !1) {
    let n;
    return e ? n = this._fullPreviewLines : (n = this._fullPreviewLines.slice(this._fullPreviewRange.startLineNumber, this._fullPreviewRange.endLineNumber + 1), n[n.length - 1] = n[n.length - 1].slice(0, this._fullPreviewRange.endColumn), n[0] = n[0].slice(this._fullPreviewRange.startColumn)), n.join(`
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
NBc.MAX_PREVIEW_CHARS = 250, Ae([cl], NBc.prototype, "preview", null);
var ffb = NBc,
  c3t = class extends at {
    constructor(t, e, n, i, r, s, o, a, l) {
      super(), this._query = t, this._previewOptions = e, this._maxResults = n, this._parent = i, this.rawMatch = r, this._closestRoot = s, this.modelService = o, this.replaceService = a, this._onChange = this._register(new Ze()), this.onChange = this._onChange.event, this._onDispose = this._register(new Ze()), this.onDispose = this._onDispose.event, this._model = null, this._modelListener = this._register(new ei()), this._selectedMatch = null, this._modelDecorations = [], this._context = new Map(), this.replaceQ = Promise.resolve(), this._resource = this.rawMatch.resource, this._textMatches = new Map(), this._removedTextMatches = new Set(), this._updateScheduler = new Wu(this.updateMatchesForModel.bind(this), 250), this._name = new A1(() => l.getUriBasenameLabel(this.resource));
    }
    static getDecorationOption(t) {
      return t ? c3t._CURRENT_FIND_MATCH : c3t._FIND_MATCH;
    }
    get context() {
      return new Map(this._context);
    }
    get closestRoot() {
      return this._closestRoot;
    }
    hasReadonlyMatches() {
      return this.matches().some(t => t.isReadonly);
    }
    createMatches() {
      const t = this.modelService.getModel(this._resource);
      t ? (this.bindModel(t), this.updateMatchesForModel()) : this.rawMatch.results && this.rawMatch.results.filter(sRn).forEach(e => {
        Ozs(e, this, !1).forEach(n => this.add(n));
      });
    }
    bindModel(t) {
      this._model = t;
      const e = new Pt();
      this._modelListener.value = e, e.add(this._model.onDidChangeContent(() => {
        this._updateScheduler.schedule();
      })), e.add(this._model.onWillDispose(() => this.onModelWillDispose())), this.updateHighlights();
    }
    onModelWillDispose() {
      this.updateMatchesForModel(), this.unbindModel();
    }
    unbindModel() {
      this._model && (this._updateScheduler.cancel(), this._model.changeDecorations(t => {
        this._modelDecorations = t.deltaDecorations(this._modelDecorations, []);
      }), this._model = null, this._modelListener.clear());
    }
    updateMatchesForModel() {
      if (!this._model) return;
      this._textMatches = new Map();
      const t = this._query.isWordMatch && this._query.wordSeparators ? this._query.wordSeparators : null,
        e = this._model.findMatches(this._query.pattern, this._model.getFullModelRange(), !!this._query.isRegExp, !!this._query.isCaseSensitive, t, !1, this._maxResults ?? oRn);
      this.updateMatches(e, !0, this._model, !1);
    }
    async updatesMatchesForLineAfterReplace(t, e) {
      if (!this._model) return;
      const n = {
        startLineNumber: t,
        startColumn: this._model.getLineMinColumn(t),
        endLineNumber: t,
        endColumn: this._model.getLineMaxColumn(t)
      };
      Array.from(this._textMatches.values()).filter(o => o.range().startLineNumber === t).forEach(o => this._textMatches.delete(o.id()));
      const r = this._query.isWordMatch && this._query.wordSeparators ? this._query.wordSeparators : null,
        s = this._model.findMatches(this._query.pattern, n, !!this._query.isRegExp, !!this._query.isCaseSensitive, r, !1, this._maxResults ?? oRn);
      this.updateMatches(s, e, this._model, !1);
    }
    updateMatches(t, e, n, i) {
      const r = ufb(t, n, this._previewOptions);
      r.forEach(s => {
        Ozs(s, this, i).forEach(o => {
          this._removedTextMatches.has(o.id()) || (this.add(o), this.isMatchSelected(o) && (this._selectedMatch = o));
        });
      }), this.addContext(MBc(r, n, this.parent().parent().query)), this._onChange.fire({
        forceUpdateModel: e
      }), this.updateHighlights();
    }
    updateHighlights() {
      this._model && this._model.changeDecorations(t => {
        const e = this.parent().showHighlights ? this.matches().map(n => ({
          range: n.range(),
          options: c3t.getDecorationOption(this.isMatchSelected(n))
        })) : [];
        this._modelDecorations = t.deltaDecorations(this._modelDecorations, e);
      });
    }
    id() {
      return ofb + this.resource.toString();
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
    remove(t) {
      Array.isArray(t) || (t = [t]);
      for (const e of t) this.removeMatch(e), this._removedTextMatches.add(e.id());
      this._onChange.fire({
        didRemove: !0
      });
    }
    async replace(t) {
      return this.replaceQ = this.replaceQ.finally(async () => {
        await this.replaceService.replace(t), await this.updatesMatchesForLineAfterReplace(t.range().startLineNumber, !1);
      });
    }
    setSelectedMatch(t) {
      t && (!this._textMatches.has(t.id()) || this.isMatchSelected(t)) || (this._selectedMatch = t, this.updateHighlights());
    }
    getSelectedMatch() {
      return this._selectedMatch;
    }
    isMatchSelected(t) {
      return !!this._selectedMatch && this._selectedMatch.id() === t.id();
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
    addContext(t) {
      return t ? t.filter(n => !sRn(n)).forEach(n => this._context.set(n.lineNumber, n.text)) : void 0;
    }
    add(t, e) {
      this._textMatches.set(t.id(), t), e && this._onChange.fire({
        forceUpdateModel: !0
      });
    }
    removeMatch(t) {
      this._textMatches.delete(t.id()), this.isMatchSelected(t) ? (this.setSelectedMatch(null), this._findMatchDecorationModel?.clearCurrentFindMatchDecoration()) : this.updateHighlights();
    }
    async resolveFileStat(t) {
      this._fileStat = await t.stat(this.resource).catch(() => {});
    }
    get fileStat() {
      return this._fileStat;
    }
    set fileStat(t) {
      this._fileStat = t;
    }
    dispose() {
      this.setSelectedMatch(null), this.unbindModel(), this._onDispose.fire(), super.dispose();
    }
    hasOnlyReadOnlyMatches() {
      return this.matches().every(t => t.isReadonly);
    }
  };
c3t._CURRENT_FIND_MATCH = eg.register({
  description: "search-current-find-match",
  stickiness: 1,
  zIndex: 13,
  className: "currentFindMatch",
  inlineClassName: "currentFindMatchInline",
  overviewRuler: {
    color: XAe(fnt),
    position: aO.Center
  },
  minimap: {
    color: XAe(o_n),
    position: 1
  }
}), c3t._FIND_MATCH = eg.register({
  description: "search-find-match",
  stickiness: 1,
  className: "findMatch",
  inlineClassName: "findMatchInline",
  overviewRuler: {
    color: XAe(fnt),
    position: aO.Center
  },
  minimap: {
    color: XAe(o_n),
    position: 1
  }
}), c3t = Ae([F(6, ld), F(7, Grn), F(8, Kp)], c3t), E();
function Fzs(t) {
  return t && typeof t.bindNotebookEditorWidget == "function" && typeof t.updateMatchesForEditorWidget == "function" && typeof t.unbindNotebookEditorWidget == "function" && typeof t.updateNotebookHighlights == "function" && JEe(t);
}
function LBc(t) {
  return typeof t == "object" && t !== null && typeof t.parent == "function" && typeof t.cellParent == "object" && typeof t.isWebviewMatch == "function" && typeof t.cellIndex == "number" && (typeof t.webviewIndex == "number" || t.webviewIndex === void 0) && (typeof t.cell == "object" || t.cell === void 0);
}