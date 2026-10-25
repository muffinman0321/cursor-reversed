var sEm = class extends Ee {
  constructor(e, t) {
    super(), this._notebookEditor = e, this.ownerID = t, this._allMatchesDecorations = [], this._currentMatchCellDecorations = [], this._allMatchesCellDecorations = [], this._currentMatchDecorations = null;
  }
  get currentMatchDecorations() {
    return this._currentMatchDecorations;
  }
  clearDecorations() {
    this.clearCurrentFindMatchDecoration(), this.setAllFindMatchesDecorations([]);
  }
  async highlightCurrentFindMatchDecorationInCell(e, t) {
    return this.clearCurrentFindMatchDecoration(), this._notebookEditor.changeModelDecorations(n => {
      const i = AWt._CURRENT_FIND_MATCH_DECORATION,
        r = [{
          range: t,
          options: i
        }],
        s = {
          ownerId: e.handle,
          decorations: r
        };
      this._currentMatchDecorations = {
        kind: "input",
        decorations: n.deltaDecorations(this._currentMatchDecorations?.kind === "input" ? this._currentMatchDecorations.decorations : [], [s])
      };
    }), this._currentMatchCellDecorations = this._notebookEditor.deltaCellDecorations(this._currentMatchCellDecorations, [{
      handle: e.handle,
      options: {
        overviewRuler: {
          color: Bbn,
          modelRanges: [t],
          includeOutput: !1,
          position: W8.Center
        }
      }
    }]), null;
  }
  async highlightCurrentFindMatchDecorationInWebview(e, t) {
    this.clearCurrentFindMatchDecoration();
    const n = await this._notebookEditor.findHighlightCurrent(t, this.ownerID);
    return this._currentMatchDecorations = {
      kind: "output",
      index: t
    }, this._currentMatchCellDecorations = this._notebookEditor.deltaCellDecorations(this._currentMatchCellDecorations, [{
      handle: e.handle,
      options: {
        overviewRuler: {
          color: Bbn,
          modelRanges: [],
          includeOutput: !0,
          position: W8.Center
        }
      }
    }]), n;
  }
  clearCurrentFindMatchDecoration() {
    this._currentMatchDecorations?.kind === "input" ? this._notebookEditor.changeModelDecorations(e => {
      e.deltaDecorations(this._currentMatchDecorations?.kind === "input" ? this._currentMatchDecorations.decorations : [], []), this._currentMatchDecorations = null;
    }) : this._currentMatchDecorations?.kind === "output" && this._notebookEditor.findUnHighlightCurrent(this._currentMatchDecorations.index, this.ownerID), this._currentMatchCellDecorations = this._notebookEditor.deltaCellDecorations(this._currentMatchCellDecorations, []);
  }
  setAllFindMatchesDecorations(e) {
    this._notebookEditor.changeModelDecorations(t => {
      const n = AWt._FIND_MATCH_DECORATION,
        i = e.map(r => {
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
      this._allMatchesDecorations = t.deltaDecorations(this._allMatchesDecorations, i);
    }), this._allMatchesCellDecorations = this._notebookEditor.deltaCellDecorations(this._allMatchesCellDecorations, e.map(t => ({
      ownerId: t.cell.handle,
      handle: t.cell.handle,
      options: {
        overviewRuler: {
          color: P9e,
          modelRanges: t.contentMatches.map(n => n.range),
          includeOutput: t.webviewMatches.length > 0,
          position: W8.Center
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
Kg(), dd();
var BTr = class {
    get length() {
      return this._contentMatches.length + this._webviewMatches.length;
    }
    get contentMatches() {
      return this._contentMatches;
    }
    get webviewMatches() {
      return this._webviewMatches;
    }
    constructor(e, t, n, i) {
      this.cell = e, this.index = t, this._contentMatches = n, this._webviewMatches = i;
    }
    getMatch(e) {
      if (e >= this.length) throw new Error("NotebookCellFindMatch: index out of range");
      return e < this._contentMatches.length ? this._contentMatches[e] : this._webviewMatches[e - this._contentMatches.length];
    }
  },
  uka = class extends Ee {
    constructor(e, t, n) {
      super(), this._notebookEditor = e, this._state = t, this._configurationService = n, this._findMatches = [], this._findMatchesStarts = null, this._currentMatch = -1, this._computePromise = null, this._modelDisposable = this._register(new We()), this._throttledDelayer = new bg(20), this._computePromise = null, this._register(t.onFindReplaceStateChange(i => {
        this._updateCellStates(i), (i.searchString || i.isRegex || i.matchCase || i.searchScope || i.wholeWord || i.isRevealed && this._state.isRevealed || i.filters || i.isReplaceRevealed) && this.research(), i.isRevealed && !this._state.isRevealed && this.clear();
      })), this._register(this._notebookEditor.onDidChangeModel(i => {
        this._registerModelListener(i);
      })), this._register(this._notebookEditor.onDidChangeCellState(i => {
        i.cell.cellKind === eu.Markup && i.source.editStateChanged && this.research();
      })), this._notebookEditor.hasModel() && this._registerModelListener(this._notebookEditor.textModel), this._findMatchDecorationModel = new sEm(this._notebookEditor, this._notebookEditor.getId());
    }
    get findMatches() {
      return this._findMatches;
    }
    get currentMatch() {
      return this._currentMatch;
    }
    _updateCellStates(e) {
      if (!this._state.filters?.markupInput || !this._state.filters?.markupPreview || !this._state.filters?.findScope) return;
      const t = () => {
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
          if (a && a.cellKind === eu.Markup) {
            const l = s.find(h => h.cell.handle === a.handle && h.contentMatches.length > 0) ? X_.Editing : X_.Preview,
              u = a.getEditState();
            if (u === X_.Editing && a.editStateSource !== "find") continue;
            u !== l && a.updateEditState(l, "find");
          }
        }
      };
      if (e.isReplaceRevealed && !this._state.isReplaceRevealed) {
        const n = this._notebookEditor.getViewModel();
        if (!n) return;
        for (let i = 0; i < n.length; i++) {
          const r = n.cellAt(i);
          r && r.cellKind === eu.Markup && r.getEditState() === X_.Editing && r.editStateSource === "find" && r.updateEditState(X_.Preview, "find");
        }
        return;
      }
      (e.isReplaceRevealed || (e.filters || e.isRevealed || e.searchString || e.replaceString) && this._state.isRevealed && this._state.isReplaceRevealed) && t();
    }
    ensureFindMatches() {
      this._findMatchesStarts || this.set(this._findMatches, !0);
    }
    getCurrentMatch() {
      const e = this._findMatchesStarts.getIndexOf(this._currentMatch),
        t = this._findMatches[e.index].cell,
        n = this._findMatches[e.index].getMatch(e.remainder);
      return {
        cell: t,
        match: n,
        isModelMatch: e.remainder < this._findMatches[e.index].contentMatches.length
      };
    }
    refreshCurrentMatch(e) {
      const t = this.findMatches.findIndex(s => s.cell === e.cell);
      if (t === -1) return;
      const i = this.findMatches[t].contentMatches.findIndex(s => s.range.intersectRanges(e.range) !== null);
      if (i === void 0) return;
      const r = t === 0 ? 0 : this._findMatchesStarts?.getPrefixSum(t - 1) ?? 0;
      this._currentMatch = r + i, this.highlightCurrentFindMatchDecoration(t, i).then(s => {
        this.revealCellRange(t, i, s), this._state.changeMatchInfo(this._currentMatch, this._findMatches.reduce((o, a) => o + a.length, 0), void 0);
      });
    }
    find(e) {
      if (!this.findMatches.length) return;
      if (!this._findMatchesStarts) this.set(this._findMatches, !0), "index" in e && (this._currentMatch = e.index);else {
        const n = this._findMatchesStarts.getTotalSum();
        if ("index" in e) this._currentMatch = e.index;else if (this._currentMatch === -1) this._currentMatch = e.previous ? n - 1 : 0;else {
          const i = (this._currentMatch + (e.previous ? -1 : 1) + n) % n;
          this._currentMatch = i;
        }
      }
      const t = this._findMatchesStarts.getIndexOf(this._currentMatch);
      this.highlightCurrentFindMatchDecoration(t.index, t.remainder).then(n => {
        this.revealCellRange(t.index, t.remainder, n), this._state.changeMatchInfo(this._currentMatch, this._findMatches.reduce((i, r) => i + r.length, 0), void 0);
      });
    }
    revealCellRange(e, t, n) {
      const i = this._findMatches[e];
      if (t >= i.contentMatches.length) this._notebookEditor.focusElement(i.cell), this._notebookEditor.getCellIndex(i.cell) !== void 0 && this._notebookEditor.revealCellOffsetInCenter(i.cell, n ?? 0);else {
        const r = i.getMatch(t);
        i.cell.getEditState() !== X_.Editing && i.cell.updateEditState(X_.Editing, "find"), i.cell.isInputCollapsed = !1, this._notebookEditor.focusElement(i.cell), this._notebookEditor.setCellEditorSelection(i.cell, r.range), this._notebookEditor.revealRangeInCenterIfOutsideViewportAsync(i.cell, r.range);
      }
    }
    _registerModelListener(e) {
      this._modelDisposable.clear(), e && this._modelDisposable.add(e.onDidChangeContent(t => {
        t.rawEvents.some(n => n.kind === xf.ChangeCellContent || n.kind === xf.ModelChange) && this.research();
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
      this._computePromise = Vb(o => this._compute(o));
      const e = await this._computePromise;
      if (!e) {
        this.set([], !1);
        return;
      }
      if (e.length === 0) {
        this.set([], !1);
        return;
      }
      const t = o => {
        const a = Lfe(e.map(c => c.index), c => c >= o);
        this._updateCurrentMatch(e, this._matchesCountBeforeIndex(e, a));
      };
      if (this._currentMatch === -1) if (this._notebookEditor.getLength() === 0) {
        this.set(e, !1);
        return;
      } else {
        const o = this._notebookEditor.getFocus().start;
        t(o), this.set(e, !1);
        return;
      }
      const n = this._findMatchesStarts.getIndexOf(this._currentMatch),
        i = this._findMatches[n.index].cell,
        r = this._notebookEditor.getCellIndex(i);
      if (r < 0) {
        if (this._notebookEditor.getLength() === 0) {
          this.set(e, !1);
          return;
        }
        t(r);
        return;
      }
      const s = this._notebookEditor.cellAt(r);
      if (s.cellKind === eu.Markup && s.getEditState() === X_.Preview) {
        t(r);
        return;
      }
      if (!this._findMatchDecorationModel.currentMatchDecorations) {
        t(r);
        return;
      }
      if (this._findMatchDecorationModel.currentMatchDecorations.kind === "input") {
        const o = this._findMatchDecorationModel.currentMatchDecorations.decorations.find(c => c.ownerId === s.handle);
        if (!o) {
          t(r);
          return;
        }
        const a = Lfe(e, c => c.index >= r) % e.length;
        if (e[a].index > r) {
          this._updateCurrentMatch(e, this._matchesCountBeforeIndex(e, a));
          return;
        } else {
          let c = s.editorAttached && o.decorations[0] ? s.getCellDecorationRange(o.decorations[0]) : null;
          if (c === null && n.remainder < this._findMatches[n.index].contentMatches.length && (c = this._findMatches[n.index].getMatch(n.remainder).range), c !== null) {
            const l = e[a],
              u = Lfe(l.contentMatches, h => _t.compareRangesUsingStarts(h.range, c) >= 0);
            this._updateCurrentMatch(e, this._matchesCountBeforeIndex(e, a) + u);
          } else {
            this._updateCurrentMatch(e, this._matchesCountBeforeIndex(e, a));
            return;
          }
        }
      } else {
        const o = Lfe(e.map(a => a.index), a => a >= r) % e.length;
        this._updateCurrentMatch(e, this._matchesCountBeforeIndex(e, o));
      }
    }
    set(e, t) {
      if (!e || !e.length) {
        this._findMatches = [], this._findMatchDecorationModel.setAllFindMatchesDecorations([]), this.constructFindMatchesStarts(), this._currentMatch = -1, this._findMatchDecorationModel.clearCurrentFindMatchDecoration(), this._state.changeMatchInfo(this._currentMatch, this._findMatches.reduce((n, i) => n + i.length, 0), void 0);
        return;
      }
      this._findMatches = e, this._findMatchDecorationModel.setAllFindMatchesDecorations(e || []), this.constructFindMatchesStarts(), t && (this._currentMatch = 0, this.highlightCurrentFindMatchDecoration(0, 0)), this._state.changeMatchInfo(this._currentMatch, this._findMatches.reduce((n, i) => n + i.length, 0), void 0);
    }
    async _compute(e) {
      if (!this._notebookEditor.hasModel()) return null;
      let t = null;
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
      return t = await this._notebookEditor.find(n, r, e), e.isCancellationRequested ? null : t;
    }
    _updateCurrentMatch(e, t) {
      this._currentMatch = t % e.length, this.set(e, !1);
      const n = this._findMatchesStarts.getIndexOf(this._currentMatch);
      this.highlightCurrentFindMatchDecoration(n.index, n.remainder), this._state.changeMatchInfo(this._currentMatch, this._findMatches.reduce((i, r) => i + r.length, 0), void 0);
    }
    _matchesCountBeforeIndex(e, t) {
      let n = 0;
      for (let i = 0; i < t; i++) n += e[i].length;
      return n;
    }
    constructFindMatchesStarts() {
      if (this._findMatches && this._findMatches.length) {
        const e = new Uint32Array(this._findMatches.length);
        for (let t = 0; t < this._findMatches.length; t++) e[t] = this._findMatches[t].length;
        this._findMatchesStarts = new QBt(e);
      } else this._findMatchesStarts = null;
    }
    async highlightCurrentFindMatchDecoration(e, t) {
      const n = this._findMatches[e].cell,
        i = this._findMatches[e].getMatch(t);
      return t < this._findMatches[e].contentMatches.length ? this._findMatchDecorationModel.highlightCurrentFindMatchDecorationInCell(n, i.range) : this._findMatchDecorationModel.highlightCurrentFindMatchDecorationInWebview(n, i.index);
    }
    clear() {
      this._computePromise?.cancel(), this._throttledDelayer.cancel(), this.set([], !1);
    }
    dispose() {
      this._findMatchDecorationModel.dispose(), super.dispose();
    }
  };
uka = re([C(2, qt)], uka), Kg(), I(), Ct(), we();
function LJS(e, t) {
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n].start !== t[n].start || e[n].end !== t[n].end) return !1;
  return !0;
}
var NJS = class extends Ee {
  constructor() {
    super(...arguments), this._onDidChangeSelection = this._register(new be()), this._primary = null, this._selections = [];
  }
  get onDidChangeSelection() {
    return this._onDidChangeSelection.event;
  }
  get selections() {
    return this._selections;
  }
  get focus() {
    return this._primary ?? {
      start: 0,
      end: 0
    };
  }
  setState(e, t, n, i) {
    const r = e !== this._primary || !LJS(this._selections, t);
    this._primary = e, this._selections = t, (r || n) && this._onDidChangeSelection.fire(i);
  }
  setSelections(e, t, n) {
    this.setState(this._primary, e, t, n);
  }
};
dd(), DEe();
var OJS = () => {
    throw new Error("Invalid change accessor");
  },
  FJS = class {
    constructor() {
      this._decorationsTree = new fyn();
    }
    intervalSearch(e, t, n, i, r, s = !1) {
      return this._decorationsTree.intervalSearch(e, t, n, i, r, s);
    }
    search(e, t, n, i, r) {
      return this._decorationsTree.search(e, t, i, r);
    }
    collectNodesFromOwner(e) {
      return this._decorationsTree.collectNodesFromOwner(e);
    }
    collectNodesPostOrder() {
      return this._decorationsTree.collectNodesPostOrder();
    }
    insert(e) {
      this._decorationsTree.insert(e);
    }
    delete(e) {
      this._decorationsTree.delete(e);
    }
    resolveNode(e, t) {
      this._decorationsTree.resolveNode(e, t);
    }
    acceptReplace(e, t, n, i) {
      this._decorationsTree.acceptReplace(e, t, n, i);
    }
  },
  oEm = [Zd.register({
    description: "notebook-view-model-tracked-range-always-grows-when-typing-at-edges",
    stickiness: 0
  }), Zd.register({
    description: "notebook-view-model-tracked-range-never-grows-when-typing-at-edges",
    stickiness: 1
  }), Zd.register({
    description: "notebook-view-model-tracked-range-grows-only-when-typing-before",
    stickiness: 2
  }), Zd.register({
    description: "notebook-view-model-tracked-range-grows-only-when-typing-after",
    stickiness: 3
  })];
function BJS(e) {
  return e instanceof Zd ? e : Zd.createDynamic(e);
}