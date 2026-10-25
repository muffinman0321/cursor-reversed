var dka = 0,
  hka = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l) {
      super(), this.viewType = e, this._notebook = t, this._viewContext = n, this._layoutInfo = i, this._options = r, this._instantiationService = s, this._bulkEditService = o, this._undoService = a, this._textModelService = c, this.notebookExecutionStateService = l, this._localStore = this._register(new We()), this._handleToViewCellMapping = new Map(), this._onDidChangeOptions = this._register(new be()), this._viewCells = [], this._onDidChangeViewCells = this._register(new be()), this._lastNotebookEditResource = [], this._onDidChangeSelection = this._register(new be()), this._selectionCollection = this._register(new NJS()), this._decorationsTree = new FJS(), this._decorations = Object.create(null), this._lastDecorationId = 0, this._foldingRanges = null, this._onDidFoldingStateChanged = this._register(new be()), this.onDidFoldingStateChanged = this._onDidFoldingStateChanged.event, this._hiddenRanges = [], this._focused = !0, this._decorationIdToCellMap = new Map(), this._statusBarItemIdToCellMap = new Map(), this._lastOverviewRulerDecorationId = 0, this._overviewRulerDecorations = new Map(), dka++, this.id = "$notebookViewModel" + dka, this._instanceId = Ots(dka);
      const u = (p, g) => {
        const f = p.map(w => [w[0], w[1], w[2].map(E => aEm(this._instantiationService, this, E, this._viewContext))]);
        f.reverse().forEach(w => {
          const E = this._viewCells.splice(w[0], w[1], ...w[2]);
          this._decorationsTree.acceptReplace(w[0], w[1], w[2].length, !0), E.forEach(x => {
            this._handleToViewCellMapping.delete(x.handle), this._localStore.delete(x);
          }), w[2].forEach(x => {
            this._handleToViewCellMapping.set(x.handle, x), this._localStore.add(x);
          });
        });
        const v = this.selectionHandles;
        this._onDidChangeViewCells.fire({
          synchronous: g,
          splices: f
        });
        let b = [];
        if (v.length) {
          const w = v[0],
            E = this._viewCells.indexOf(this.getCellByHandle(w));
          b = [w];
          let x = 0;
          for (let A = 0; A < f.length; A++) {
            const M = f[0];
            if (M[0] + M[1] <= E) {
              x += M[2].length - M[1];
              continue;
            }
            if (M[0] > E) {
              b = [w];
              break;
            }
            if (M[0] + M[1] > E) {
              b = [this._viewCells[M[0] + x].handle];
              break;
            }
          }
        }
        const y = b.map(w => this._viewCells.findIndex(E => E.handle === w));
        this._selectionCollection.setState(bUn([y[0]])[0], bUn(y), !0, "model");
      };
      this._register(this._notebook.onDidChangeContent(p => {
        for (let g = 0; g < p.rawEvents.length; g++) {
          const f = p.rawEvents[g];
          let v = [];
          const b = p.synchronous ?? !0;
          if (f.kind === xf.ModelChange || f.kind === xf.Initialize) {
            v = f.changes, u(v, b);
            continue;
          } else if (f.kind === xf.Move) u([[f.index, f.length, []]], b), u([[f.newIdx, 0, f.cells]], b);else continue;
        }
      })), this._register(this._notebook.onDidChangeContent(p => {
        p.rawEvents.forEach(g => {
          g.kind === xf.ChangeDocumentMetadata && this._viewContext.eventDispatcher.emit([new eJS(this._notebook.metadata)]);
        }), p.endSelectionState && this.updateSelectionsState(p.endSelectionState);
      })), this._register(this._viewContext.eventDispatcher.onDidChangeLayout(p => {
        this._layoutInfo = p.value, this._viewCells.forEach(g => {
          g.cellKind === eu.Markup ? (p.source.width || p.source.fontInfo) && g.layoutChange({
            outerWidth: p.value.width,
            font: p.value.fontInfo
          }) : p.source.width !== void 0 && g.layoutChange({
            outerWidth: p.value.width,
            font: p.value.fontInfo
          });
        });
      })), this._register(this._viewContext.notebookOptions.onDidChangeOptions(p => {
        for (let g = 0; g < this.length; g++) this._viewCells[g].updateOptions(p);
      })), this._register(l.onDidChangeExecution(p => {
        if (p.type !== Wz.cell) return;
        const g = this.getCellByHandle(p.cellHandle);
        g instanceof OQ && g.updateExecutionState(p);
      })), this._register(this._selectionCollection.onDidChangeSelection(p => {
        this._onDidChangeSelection.fire(p);
      }));
      const h = this.isRepl ? this._notebook.cells.length - 1 : this._notebook.cells.length;
      for (let p = 0; p < h; p++) this._viewCells.push(aEm(this._instantiationService, this, this._notebook.cells[p], this._viewContext));
      this._viewCells.forEach(p => {
        this._handleToViewCellMapping.set(p.handle, p);
      });
    }
    get options() {
      return this._options;
    }
    get onDidChangeOptions() {
      return this._onDidChangeOptions.event;
    }
    get viewCells() {
      return this._viewCells;
    }
    get length() {
      return this._viewCells.length;
    }
    get notebookDocument() {
      return this._notebook;
    }
    get uri() {
      return this._notebook.uri;
    }
    get metadata() {
      return this._notebook.metadata;
    }
    get isRepl() {
      return this.viewType === "repl";
    }
    get onDidChangeViewCells() {
      return this._onDidChangeViewCells.event;
    }
    get lastNotebookEditResource() {
      return this._lastNotebookEditResource.length ? this._lastNotebookEditResource[this._lastNotebookEditResource.length - 1] : null;
    }
    get layoutInfo() {
      return this._layoutInfo;
    }
    get onDidChangeSelection() {
      return this._onDidChangeSelection.event;
    }
    get selectionHandles() {
      const e = new Set(),
        t = [];
      return cne(this._selectionCollection.selections).map(n => n < this.length ? this.cellAt(n) : void 0).forEach(n => {
        n && !e.has(n.handle) && t.push(n.handle);
      }), t;
    }
    set selectionHandles(e) {
      const t = e.map(n => this._viewCells.findIndex(i => i.handle === n));
      this._selectionCollection.setSelections(bUn(t), !0, "model");
    }
    get focused() {
      return this._focused;
    }
    updateOptions(e) {
      this._options = {
        ...this._options,
        ...e
      }, this._viewCells.forEach(t => t.updateOptions({
        readonly: this._options.isReadOnly
      })), this._onDidChangeOptions.fire();
    }
    getFocus() {
      return this._selectionCollection.focus;
    }
    getSelections() {
      return this._selectionCollection.selections;
    }
    getMostRecentlyExecutedCell() {
      const e = this.notebookExecutionStateService.getLastCompletedCellForNotebook(this._notebook.uri);
      return e !== void 0 ? this.getCellByHandle(e) : void 0;
    }
    setEditorFocus(e) {
      this._focused = e;
    }
    getCellsBefore(e) {
      const t = this.getCellIndex(e);
      if (t !== -1) return this._viewCells.slice(0, t);
    }
    getCellsAfter(e) {
      const t = this.getCellIndex(e);
      if (t !== -1) return this._viewCells.slice(t + 1);
    }
    validateRange(e) {
      if (!e) return null;
      const t = H_(e.start, 0, this.length),
        n = H_(e.end, 0, this.length);
      return t <= n ? {
        start: t,
        end: n
      } : {
        start: n,
        end: t
      };
    }
    updateSelectionsState(e, t = "model") {
      if (this._focused || t === "model") if (e.kind === s_.Handle) {
        const n = e.primary !== null ? this.getCellIndexByHandle(e.primary) : null,
          i = n !== null ? this.validateRange({
            start: n,
            end: n + 1
          }) : null,
          r = bUn(e.selections.map(s => this.getCellIndexByHandle(s))).map(s => this.validateRange(s)).filter(s => s !== null);
        this._selectionCollection.setState(i, D$e(r), !0, t);
      } else {
        const n = this.validateRange(e.focus),
          i = e.selections.map(r => this.validateRange(r)).filter(r => r !== null);
        this._selectionCollection.setState(n, D$e(i), !0, t);
      }
    }
    getFoldingStartIndex(e) {
      if (!this._foldingRanges) return -1;
      const t = this._foldingRanges.findRange(e + 1);
      return this._foldingRanges.getStartLineNumber(t) - 1;
    }
    getFoldingState(e) {
      if (!this._foldingRanges) return 0;
      const t = this._foldingRanges.findRange(e + 1);
      return this._foldingRanges.getStartLineNumber(t) - 1 !== e ? 0 : this._foldingRanges.isCollapsed(t) ? 2 : 1;
    }
    getFoldedLength(e) {
      if (!this._foldingRanges) return 0;
      const t = this._foldingRanges.findRange(e + 1),
        n = this._foldingRanges.getStartLineNumber(t) - 1;
      return this._foldingRanges.getEndLineNumber(t) - 1 - n;
    }
    updateFoldingRanges(e) {
      this._foldingRanges = e;
      let t = !1;
      const n = [];
      let i = 0,
        r = 0,
        s = Number.MAX_VALUE,
        o = -1;
      for (; i < e.length; i++) {
        if (!e.isCollapsed(i)) continue;
        const a = e.getStartLineNumber(i) + 1,
          c = e.getEndLineNumber(i);
        s <= a && c <= o || (!t && r < this._hiddenRanges.length && this._hiddenRanges[r].start + 1 === a && this._hiddenRanges[r].end + 1 === c ? (n.push(this._hiddenRanges[r]), r++) : (t = !0, n.push({
          start: a - 1,
          end: c - 1
        })), s = a, o = c);
      }
      (t || r < this._hiddenRanges.length) && (this._hiddenRanges = n, this._onDidFoldingStateChanged.fire()), this._viewCells.forEach(a => {
        a.cellKind === eu.Markup && a.triggerFoldingStateChange();
      });
    }
    getHiddenRanges() {
      return this._hiddenRanges;
    }
    getOverviewRulerDecorations() {
      return Array.from(this._overviewRulerDecorations.values());
    }
    getCellByHandle(e) {
      return this._handleToViewCellMapping.get(e);
    }
    getCellIndexByHandle(e) {
      return this._viewCells.findIndex(t => t.handle === e);
    }
    getCellIndex(e) {
      return this._viewCells.indexOf(e);
    }
    cellAt(e) {
      return this._viewCells[e];
    }
    getCellsInRange(e) {
      if (!e) return this._viewCells.slice(0);
      const t = this.validateRange(e);
      if (t) {
        const n = [];
        for (let i = t.start; i < t.end; i++) n.push(this._viewCells[i]);
        return n;
      }
      return [];
    }
    getNearestVisibleCellIndexUpwards(e) {
      for (let t = this._hiddenRanges.length - 1; t >= 0; t--) {
        const n = this._hiddenRanges[t],
          i = n.start - 1,
          r = n.end;
        if (!(i > e)) {
          if (i <= e && r >= e) return e;
          break;
        }
      }
      return e;
    }
    getNextVisibleCellIndex(e) {
      for (let t = 0; t < this._hiddenRanges.length; t++) {
        const n = this._hiddenRanges[t],
          i = n.start - 1,
          r = n.end;
        if (!(r < e)) {
          if (i <= e) return r + 1;
          break;
        }
      }
      return e + 1;
    }
    getPreviousVisibleCellIndex(e) {
      for (let t = this._hiddenRanges.length - 1; t >= 0; t--) {
        const n = this._hiddenRanges[t],
          i = n.start - 1;
        if (n.end < e) return e;
        if (i <= e) return i;
      }
      return e;
    }
    hasCell(e) {
      return this._handleToViewCellMapping.has(e.handle);
    }
    getVersionId() {
      return this._notebook.versionId;
    }
    getAlternativeId() {
      return this._notebook.alternativeVersionId;
    }
    getTrackedRange(e) {
      return this._getDecorationRange(e);
    }
    _getDecorationRange(e) {
      const t = this._decorations[e];
      if (!t) return null;
      const n = this.getVersionId();
      return t.cachedVersionId !== n && this._decorationsTree.resolveNode(t, n), t.range === null ? {
        start: t.cachedAbsoluteStart - 1,
        end: t.cachedAbsoluteEnd - 1
      } : {
        start: t.range.startLineNumber - 1,
        end: t.range.endLineNumber - 1
      };
    }
    setTrackedRange(e, t, n) {
      const i = e ? this._decorations[e] : null;
      return i ? t ? (this._decorationsTree.delete(i), i.reset(this.getVersionId(), t.start, t.end + 1, new _t(t.start + 1, 1, t.end + 1, 1)), i.setOptions(oEm[n]), this._decorationsTree.insert(i), i.id) : (this._decorationsTree.delete(i), delete this._decorations[i.id], null) : t ? this._deltaCellDecorationsImpl(0, [], [{
        range: new _t(t.start + 1, 1, t.end + 1, 1),
        options: oEm[n]
      }])[0] : null;
    }
    _deltaCellDecorationsImpl(e, t, n) {
      const i = this.getVersionId(),
        r = t.length;
      let s = 0;
      const o = n.length;
      let a = 0;
      const c = new Array(o);
      for (; s < r || a < o;) {
        let l = null;
        if (s < r) {
          do l = this._decorations[t[s++]]; while (!l && s < r);
          l && this._decorationsTree.delete(l);
        }
        if (a < o) {
          if (!l) {
            const g = ++this._lastDecorationId,
              f = `${this._instanceId};${g}`;
            l = new $wi(f, 0, 0), this._decorations[f] = l;
          }
          const u = n[a],
            h = u.range,
            p = BJS(u.options);
          l.ownerId = e, l.reset(i, h.startLineNumber, h.endLineNumber, _t.lift(h)), l.setOptions(p), this._decorationsTree.insert(l), c[a] = l.id, a++;
        } else l && delete this._decorations[l.id];
      }
      return c;
    }
    deltaCellDecorations(e, t) {
      e.forEach(i => {
        const r = this._decorationIdToCellMap.get(i);
        r !== void 0 && (this.getCellByHandle(r)?.deltaCellDecorations([i], []), this._decorationIdToCellMap.delete(i)), this._overviewRulerDecorations.has(i) && this._overviewRulerDecorations.delete(i);
      });
      const n = [];
      return t.forEach(i => {
        if (N7_(i)) {
          const s = this.getCellByHandle(i.handle)?.deltaCellDecorations([], [i.options]) || [];
          s.forEach(o => {
            this._decorationIdToCellMap.set(o, i.handle);
          }), n.push(...s);
        } else {
          const r = ++this._lastOverviewRulerDecorationId,
            s = `_overview_${this.id};${r}`;
          this._overviewRulerDecorations.set(s, i), n.push(s);
        }
      }), n;
    }
    deltaCellStatusBarItems(e, t) {
      const n = dFt(e, r => this._statusBarItemIdToCellMap.get(r) ?? -1),
        i = [];
      t.forEach(r => {
        const s = this.getCellByHandle(r.handle),
          o = n[r.handle] ?? [];
        delete n[r.handle], o.forEach(c => this._statusBarItemIdToCellMap.delete(c));
        const a = s?.deltaCellStatusBarItems(o, r.items) || [];
        a.forEach(c => {
          this._statusBarItemIdToCellMap.set(c, r.handle);
        }), i.push(...a);
      });
      for (const r in n) {
        const s = parseInt(r),
          o = n[s];
        this.getCellByHandle(s)?.deltaCellStatusBarItems(o, []), o.forEach(c => this._statusBarItemIdToCellMap.delete(c));
      }
      return i;
    }
    nearestCodeCellIndex(e) {
      const t = pFt(this.viewCells, n => n.cellKind === eu.Code, e - 1);
      if (t > -1) return t;
      {
        const n = this.viewCells.slice(e + 1).findIndex(i => i.cellKind === eu.Code);
        return n > -1 ? e + 1 + n : -1;
      }
    }
    getEditorViewState() {
      const e = {},
        t = {},
        n = {},
        i = {};
      this._viewCells.forEach((s, o) => {
        s.getEditState() === X_.Editing && (e[o] = !0), s.isInputCollapsed && (t[o] = !0), s instanceof OQ && s.isOutputCollapsed && (n[o] = !0), s.lineNumbers !== "inherit" && (i[o] = s.lineNumbers);
      });
      const r = {};
      return this._viewCells.map(s => ({
        handle: s.model.handle,
        state: s.saveEditorViewState()
      })).forEach((s, o) => {
        s.state && (r[o] = s.state);
      }), {
        editingCells: e,
        editorViewStates: r,
        cellLineNumberStates: i,
        collapsedInputCells: t,
        collapsedOutputCells: n
      };
    }
    restoreEditorViewState(e) {
      e && this._viewCells.forEach((t, n) => {
        const i = e.editingCells && e.editingCells[n],
          r = e.editorViewStates && e.editorViewStates[n];
        t.updateEditState(i ? X_.Editing : X_.Preview, "viewState");
        const s = e.cellTotalHeights ? e.cellTotalHeights[n] : void 0;
        t.restoreEditorViewState(r, s), e.collapsedInputCells && e.collapsedInputCells[n] && (t.isInputCollapsed = !0), e.collapsedOutputCells && e.collapsedOutputCells[n] && t instanceof OQ && (t.isOutputCollapsed = !0), e.cellLineNumberStates && e.cellLineNumberStates[n] && (t.lineNumbers = e.cellLineNumberStates[n]);
      });
    }
    changeModelDecorations(e) {
      const t = {
        deltaDecorations: (i, r) => this._deltaModelDecorationsImpl(i, r)
      };
      let n = null;
      try {
        n = e(t);
      } catch (i) {
        Vr(i);
      }
      return t.deltaDecorations = OJS, n;
    }
    _deltaModelDecorationsImpl(e, t) {
      const n = new Map();
      e.forEach(r => {
        const s = r.ownerId;
        if (!n.has(s)) {
          const a = this._viewCells.find(c => c.handle === s);
          a && n.set(s, {
            cell: a,
            oldDecorations: [],
            newDecorations: []
          });
        }
        const o = n.get(s);
        o && (o.oldDecorations = r.decorations);
      }), t.forEach(r => {
        const s = r.ownerId;
        if (!n.has(s)) {
          const a = this._viewCells.find(c => c.handle === s);
          a && n.set(s, {
            cell: a,
            oldDecorations: [],
            newDecorations: []
          });
        }
        const o = n.get(s);
        o && (o.newDecorations = r.decorations);
      });
      const i = [];
      return n.forEach((r, s) => {
        const o = r.cell.deltaModelDecorations(r.oldDecorations, r.newDecorations);
        i.push({
          ownerId: s,
          decorations: o
        });
      }), i;
    }
    find(e, t) {
      const n = [];
      let i = [];
      if (t.findScope && (t.findScope.findScopeType === Pte.Cells || t.findScope.findScopeType === Pte.Text)) {
        const r = t.findScope.selectedCellRanges?.map(o => this.validateRange(o)).filter(o => !!o) ?? [];
        i = cne(r).map(o => this._viewCells[o]);
      } else i = this._viewCells;
      return i.forEach((r, s) => {
        const o = r.startFind(e, t);
        o && n.push(new BTr(o.cell, s, o.contentMatches, []));
      }), n.filter(r => r.cell.cellKind === eu.Code ? t.includeCodeInput : (r.cell.getEditState() === X_.Editing || !t.includeMarkupPreview) && t.includeMarkupInput);
    }
    replaceOne(e, t, n) {
      const i = e;
      return this._lastNotebookEditResource.push(i.uri), i.resolveTextModel().then(() => {
        this._bulkEditService.apply([new zM(e.uri, {
          range: t,
          text: n
        })], {
          quotableLabel: "Notebook Replace"
        });
      });
    }
    async replaceAll(e, t) {
      if (!e.length) return;
      const n = [];
      return this._lastNotebookEditResource.push(e[0].cell.uri), e.forEach(i => {
        i.contentMatches.forEach((r, s) => {
          n.push({
            versionId: void 0,
            textEdit: {
              range: r.range,
              text: t[s]
            },
            resource: i.cell.uri
          });
        });
      }), Promise.all(e.map(i => i.cell.resolveTextModel())).then(async () => {
        this._bulkEditService.apply({
          edits: n
        }, {
          quotableLabel: "Notebook Replace All"
        });
      });
    }
    async _withElement(e, t) {
      const n = this._viewCells.filter(r => e.matchesResource(r.uri)),
        i = await Promise.all(n.map(r => this._textModelService.createModelReference(r.uri)));
      await t(), i.forEach(r => r.dispose());
    }
    async undo() {
      const e = this._undoService.getElements(this.uri),
        t = e.past.length ? e.past[e.past.length - 1] : void 0;
      return t && t instanceof z9e || t instanceof mft ? (await this._withElement(t, async () => {
        await this._undoService.undo(this.uri);
      }), t instanceof z9e ? [t.resource] : t.resources) : (await this._undoService.undo(this.uri), []);
    }
    async redo() {
      const t = this._undoService.getElements(this.uri).future[0];
      return t && t instanceof z9e || t instanceof mft ? (await this._withElement(t, async () => {
        await this._undoService.redo(this.uri);
      }), t instanceof z9e ? [t.resource] : t.resources) : (await this._undoService.redo(this.uri), []);
    }
    equal(e) {
      return this._notebook === e;
    }
    dispose() {
      this._localStore.clear(), this._viewCells.forEach(e => {
        e.dispose();
      }), super.dispose();
    }
  };
hka = re([C(5, wt), C(6, wL), C(7, qP), C(8, wc), C(9, ET)], hka);
function aEm(e, t, n, i) {
  return n.cellKind === eu.Code ? e.createInstance(OQ, t.viewType, n, t.layoutInfo, i) : e.createInstance(FQ, t.viewType, n, t.layoutInfo, t, i);
}
I();
var UJS = class {
  constructor(e, t, n) {
    this.notebookOptions = e, this.eventDispatcher = t, this.getBaseCellEditorOptions = n;
  }
};
I(), Jt(), ow(), kx(), jMe(), zo(), Ct(), we(), A5(), mm(), ni(), Sn(), ka(), nt(), ao(), dd(), $i(), gn(), ID(), yu(), I(), zo();
var pka = 21,
  PYn = 8;
function cEm(e, t, n) {
  return UTr(e, t, n, !1);
}
function $JS(e, t, n) {
  if (e.length === 0) return {
    primaryActions: [],
    secondaryActions: t
  };
  const i = e.filter(a => a.size !== 0).length;
  if (e.map(a => a.size).reduce((a, c) => a + c, 0) + (i - 1) * PYn <= n) return e.forEach(a => {
    a.renderLabel = !0;
  }), UTr(e, t, n, !1);
  if (i * pka + (i - 1) * PYn > n) return e.forEach(a => {
    a.renderLabel = !1;
  }), UTr(e, t, n, !0);
  let s = 0,
    o = -1;
  for (let a = 0; a < e.length; a++) if (s += e[a].size + PYn, e[a].action instanceof Jc) {
    const c = e.slice(a + 1).filter(u => u.size !== 0);
    s + (c.length === 0 ? 0 : c.length * pka + (c.length - 1) * PYn) <= n && (o = a);
  } else continue;
  return o < 0 ? (e.forEach(a => {
    a.renderLabel = !1;
  }), UTr(e, t, n, !0)) : (e.slice(0, o + 1).forEach(a => {
    a.renderLabel = !0;
  }), e.slice(o + 1).forEach(a => {
    a.renderLabel = !1;
  }), {
    primaryActions: e,
    secondaryActions: t
  });
}
function UTr(e, t, n, i) {
  const r = [],
    s = [];
  let o = 0,
    a = !1,
    c = !1;
  if (e.length === 0) return {
    primaryActions: [],
    secondaryActions: t
  };
  for (let l = 0; l < e.length; l++) {
    const u = e[l],
      h = i ? u.size === 0 ? 0 : pka : u.size;
    if (!(u.action instanceof Jc && r.length > 0 && r[r.length - 1].action instanceof Jc) && !(u.action instanceof Jc && !a)) if (o + h <= n && !c) o += PYn + h, r.push(u), h !== 0 && (a = !0), u.action instanceof Jc && (a = !1);else if (c = !0, h === 0) r.push(u);else {
      if (u.action instanceof Jc) continue;
      s.push(u.action);
    }
  }
  for (let l = r.length - 1; l > 0; l--) {
    const u = r[l];
    if (u.size !== 0) {
      u.action instanceof Jc && r.splice(l, 1);
      break;
    }
  }
  if (r.length && r[r.length - 1].action instanceof Jc && r.pop(), s.length !== 0 && s.push(new Jc()), i) {
    const l = r.findIndex(u => u.action.id === "notebook.cell.insertMarkdownCellBelow");
    l !== -1 && r.splice(l, 1);
  }
  return {
    primaryActions: r,
    secondaryActions: [...s, ...t]
  };
}