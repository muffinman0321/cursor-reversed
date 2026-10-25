var NXS = class {
    constructor(e, t, n, i, r, s) {
      this.textModel = e, this.undoRedoGroup = t, this._pauseableEmitter = n, this._postUndoRedo = i, this.tag = "notebookUndoRedoElement", this._operations = [], this._beginSelectionState = void 0, this._resultSelectionState = void 0, this.type = 1, this._beginSelectionState = r, this._beginAlternativeVersionId = s, this._resultAlternativeVersionId = s;
    }
    get code() {
      return this._operations.length === 1 ? this._operations[0].code : "undoredo.notebooks.stackOperation";
    }
    get label() {
      return this._operations.length === 1 ? this._operations[0].label : "edit";
    }
    get resources() {
      return [this.textModel.uri];
    }
    get isEmpty() {
      return this._operations.length === 0;
    }
    pushEndState(e, t) {
      this._resultAlternativeVersionId = e, this._resultSelectionState = t || this._resultSelectionState;
    }
    pushEditOperation(e, t, n, i) {
      this._operations.length === 0 && (this._beginSelectionState = this._beginSelectionState ?? t), this._operations.push(e), this._resultSelectionState = n, this._resultAlternativeVersionId = i;
    }
    async undo() {
      this._pauseableEmitter.pause();
      try {
        for (let e = this._operations.length - 1; e >= 0; e--) await this._operations[e].undo();
        this._postUndoRedo(this._beginAlternativeVersionId), this._pauseableEmitter.fire({
          rawEvents: [],
          synchronous: void 0,
          versionId: this.textModel.versionId,
          endSelectionState: this._beginSelectionState
        });
      } finally {
        this._pauseableEmitter.resume();
      }
    }
    async redo() {
      this._pauseableEmitter.pause();
      try {
        for (let e = 0; e < this._operations.length; e++) await this._operations[e].redo();
        this._postUndoRedo(this._resultAlternativeVersionId), this._pauseableEmitter.fire({
          rawEvents: [],
          synchronous: void 0,
          versionId: this.textModel.versionId,
          endSelectionState: this._resultSelectionState
        });
      } finally {
        this._pauseableEmitter.resume();
      }
    }
  },
  OXS = class {
    constructor(e, t, n, i) {
      this._textModel = e, this._undoService = t, this._pauseableEmitter = n, this._postUndoRedo = i, this._pendingStackOperation = null, this._isAppending = !1;
    }
    isUndoStackEmpty() {
      return this._pendingStackOperation === null || this._pendingStackOperation.isEmpty;
    }
    pushStackElement(e, t) {
      this._pendingStackOperation && !this._pendingStackOperation.isEmpty && (this._pendingStackOperation.pushEndState(e, t), this._isAppending || this._undoService.pushElement(this._pendingStackOperation, this._pendingStackOperation.undoRedoGroup)), this._isAppending = !1, this._pendingStackOperation = null;
    }
    _getOrCreateEditStackElement(e, t, n) {
      return this._pendingStackOperation ??= new NXS(this._textModel, t, this._pauseableEmitter, this._postUndoRedo, e, n || "");
    }
    appendPreviousOperation() {
      const e = this._undoService.getLastElement(this._textModel.uri);
      return e && e.tag === "notebookUndoRedoElement" ? (this._pendingStackOperation = e, this._isAppending = !0, !0) : !1;
    }
    pushEditOperation(e, t, n, i, r) {
      this._getOrCreateEditStackElement(t, r, i).pushEditOperation(e, t, n, i);
    }
  },
  FXS = class extends _V {
    get isEmpty() {
      return this._eventQueue.isEmpty();
    }
    isDirtyEvent() {
      for (const e of this._eventQueue) for (let t = 0; t < e.rawEvents.length; t++) if (!e.rawEvents[t].transient) return !0;
      return !1;
    }
  },
  eTr = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l) {
      super(), this.viewType = e, this.uri = t, this._undoService = s, this._modelService = o, this._languageService = a, this._languageDetectionService = c, this._notebookExecutionStateService = l, this._isDisposed = !1, this._onWillDispose = this._register(new be()), this._onWillAddRemoveCells = this._register(new be()), this._onDidChangeContent = this._register(new be()), this.onWillDispose = this._onWillDispose.event, this.onWillAddRemoveCells = this._onWillAddRemoveCells.event, this.onDidChangeContent = this._onDidChangeContent.event, this._cellhandlePool = 0, this._cellListeners = new Map(), this._cells = [], this.metadata = {}, this.transientOptions = {
        transientCellMetadata: {},
        transientDocumentMetadata: {},
        transientOutputs: !1,
        cellContentMetadata: {}
      }, this._versionId = 0, this._notebookSpecificAlternativeId = 0, this._alternativeVersionId = "1", this.newCellsFromLastEdit = new Set(), this.transientOptions = r, this.metadata = i, this._initialize(n);
      const u = h => {
        if (h.uri.scheme === ft.vscodeNotebookCell && h instanceof wD) {
          const p = vm.parse(h.uri);
          if (p && xc(p.notebook, this.uri)) {
            const g = this._getCellIndexByHandle(p.handle);
            if (g >= 0) {
              const f = this.cells[g];
              f && (f.textModel = h);
            }
          }
        }
      };
      this._register(o.onModelAdded(h => u(h))), this._pauseableEmitter = this._register(new FXS({
        merge: h => {
          const p = h[0],
            g = p.rawEvents;
          let f = p.versionId,
            v = p.endSelectionState,
            b = p.synchronous;
          for (let y = 1; y < h.length; y++) g.push(...h[y].rawEvents), f = h[y].versionId, v = h[y].endSelectionState !== void 0 ? h[y].endSelectionState : v, b = h[y].synchronous !== void 0 ? h[y].synchronous : b;
          return {
            rawEvents: g,
            versionId: f,
            endSelectionState: v,
            synchronous: b
          };
        }
      })), this._register(this._pauseableEmitter.event(h => {
        h.rawEvents.length && this._onDidChangeContent.fire(h);
      })), this._operationManager = new OXS(this, this._undoService, this._pauseableEmitter, h => {
        this._increaseVersionId(!0), this._overwriteAlternativeVersionId(h);
      });
    }
    get length() {
      return this._cells.length;
    }
    get cells() {
      return this._cells;
    }
    get versionId() {
      return this._versionId;
    }
    get alternativeVersionId() {
      return this._alternativeVersionId;
    }
    get notebookType() {
      return this.viewType;
    }
    setCellCollapseDefault(e) {
      this._defaultCollapseConfig = e;
    }
    _initialize(e, t) {
      this._cells = [], this._versionId = 0, this._notebookSpecificAlternativeId = 0;
      const n = e.map(i => {
        const r = this._cellhandlePool++,
          s = vm.generate(this.uri, r),
          o = this._getDefaultCollapseState(i);
        return new Zya(s, r, i.source, i.language, i.mime, i.cellKind, i.outputs, i.metadata, i.internalMetadata, o, this.transientOptions, this._languageService, this._languageDetectionService);
      });
      for (let i = 0; i < n.length; i++) {
        const r = n[i].onDidChangeContent(s => {
          this._bindCellContentHandler(n[i], s);
        });
        this._cellListeners.set(n[i].handle, r), this._register(n[i]);
      }
      this._cells.splice(0, 0, ...n), this._alternativeVersionId = this._generateAlternativeId(), t && this._pauseableEmitter.fire({
        rawEvents: [{
          kind: xf.Unknown,
          transient: !1
        }],
        versionId: this.versionId,
        synchronous: !0,
        endSelectionState: void 0
      });
    }
    _bindCellContentHandler(e, t) {
      switch (this._increaseVersionId(t === "content" || typeof t == "object" && t.type === "model"), t) {
        case "content":
          this._pauseableEmitter.fire({
            rawEvents: [{
              kind: xf.ChangeCellContent,
              index: this._getCellIndexByHandle(e.handle),
              transient: !1
            }],
            versionId: this.versionId,
            synchronous: !0,
            endSelectionState: void 0
          });
          break;
        case "language":
          this._pauseableEmitter.fire({
            rawEvents: [{
              kind: xf.ChangeCellLanguage,
              index: this._getCellIndexByHandle(e.handle),
              language: e.language,
              transient: !1
            }],
            versionId: this.versionId,
            synchronous: !0,
            endSelectionState: void 0
          });
          break;
        case "mime":
          this._pauseableEmitter.fire({
            rawEvents: [{
              kind: xf.ChangeCellMime,
              index: this._getCellIndexByHandle(e.handle),
              mime: e.mime,
              transient: !1
            }],
            versionId: this.versionId,
            synchronous: !0,
            endSelectionState: void 0
          });
          break;
        default:
          typeof t == "object" && t.type === "model" && this._pauseableEmitter.fire({
            rawEvents: [{
              kind: xf.ChangeCellContent,
              index: this._getCellIndexByHandle(e.handle),
              transient: !1
            }],
            versionId: this.versionId,
            synchronous: !0,
            endSelectionState: void 0
          });
          break;
      }
    }
    _generateAlternativeId() {
      return `${this._notebookSpecificAlternativeId}_` + this.cells.map(e => e.handle + "," + e.alternativeId).join(";");
    }
    dispose() {
      this._isDisposed || (this._isDisposed = !0, this._onWillDispose.fire(), this._undoService.removeElements(this.uri), Oo(this._cellListeners.values()), this._cellListeners.clear(), Oo(this._cells), this._cells = [], super.dispose());
    }
    pushStackElement() {}
    _getCellIndexByHandle(e) {
      return this.cells.findIndex(t => t.handle === e);
    }
    getCellIndexByHandle(e) {
      return this._getCellIndexByHandle(e);
    }
    _getCellIndexWithOutputIdHandleFromEdits(e, t) {
      const n = t.find(i => "outputs" in i && i.outputs.some(r => r.outputId === e));
      if (n) {
        if ("index" in n) return n.index;
        if ("handle" in n) {
          const i = this._getCellIndexByHandle(n.handle);
          return this._assertIndex(i), i;
        }
      }
      return -1;
    }
    _getCellIndexWithOutputIdHandle(e) {
      return this.cells.findIndex(t => !!t.outputs.find(n => n.outputId === e));
    }
    reset(e, t, n) {
      this.transientOptions = n;
      const r = this._notebookExecutionStateService.getCellExecutionsForNotebook(this.uri).filter(o => o.state === R1.Executing).map(o => o.cellHandle),
        s = eTr.computeEdits(this, e, r);
      this.applyEdits([...s, {
        editType: 5,
        metadata: t
      }], !0, void 0, () => {}, void 0, !1);
    }
    createSnapshot(e) {
      const t = e.transientOptions ?? this.transientOptions,
        n = {
          metadata: Bos(this.metadata, r => !t.transientDocumentMetadata[r]),
          cells: []
        };
      let i = 0;
      for (const r of this.cells) {
        const s = {
          cellKind: r.cellKind,
          language: r.language,
          mime: r.mime,
          source: r.getValue(),
          outputs: [],
          internalMetadata: r.internalMetadata
        };
        if (e.context === 2 && e.outputSizeLimit > 0 && (r.outputs.forEach(o => {
          o.outputs.forEach(a => {
            i += a.data.byteLength;
          });
        }), i > e.outputSizeLimit)) throw new Error("Notebook too large to backup");
        s.outputs = t.transientOutputs ? [] : r.outputs, s.metadata = Bos(r.metadata, o => !t.transientCellMetadata[o]), n.cells.push(s);
      }
      return n;
    }
    restoreSnapshot(e, t) {
      this.reset(e.cells, e.metadata, t ?? this.transientOptions);
    }
    static computeEdits(e, t, n = []) {
      const i = [],
        r = a => n.includes(a.handle),
        s = this._commonPrefix(e.cells, e.cells.length, 0, t, t.length, 0, r);
      if (s > 0) for (let a = 0; a < s; a++) i.push({
        editType: 3,
        index: a,
        metadata: t[a].metadata ?? {}
      }, ...this._computeOutputEdit(a, e.cells[a].outputs, t[a].outputs));
      if (e.cells.length === t.length && s === e.cells.length) return i;
      const o = this._commonSuffix(e.cells, e.cells.length - s, s, t, t.length - s, s, r);
      if (o > 0 ? i.push({
        editType: 1,
        index: s,
        count: e.cells.length - s - o,
        cells: t.slice(s, t.length - o)
      }) : s > 0 ? i.push({
        editType: 1,
        index: s,
        count: e.cells.length - s,
        cells: t.slice(s)
      }) : i.push({
        editType: 1,
        index: 0,
        count: e.cells.length,
        cells: t
      }), o > 0) for (let a = o; a > 0; a--) i.push({
        editType: 3,
        index: e.cells.length - a,
        metadata: t[t.length - a].metadata ?? {}
      }, ...this._computeOutputEdit(e.cells.length - a, e.cells[e.cells.length - a].outputs, t[t.length - a].outputs));
      return i;
    }
    static _computeOutputEdit(e, t, n) {
      return t.length !== n.length ? [{
        editType: 2,
        index: e,
        outputs: n,
        append: !1
      }] : t.length === 0 ? [] : n.map((i, r) => ({
        editType: 7,
        outputId: t[r].outputId,
        items: i.outputs,
        append: !1
      }));
    }
    static _commonPrefix(e, t, n, i, r, s, o) {
      const a = Math.min(t, r);
      let c = 0;
      for (let l = 0; l < a && e[n + l].fastEqual(i[s + l], o(e[n + l])); l++) c++;
      return c;
    }
    static _commonSuffix(e, t, n, i, r, s, o) {
      const a = Math.min(t, r);
      let c = 0;
      for (let l = 0; l < a && e[n + t - l - 1].fastEqual(i[s + r - l - 1], o(e[n + t - l - 1])); l++) c++;
      return c;
    }
    isOnlyEditingMetadataOnNewCells(e) {
      for (const t of e) if (t.editType !== 9 && (t.editType !== 3 && t.editType !== 8 || "index" in t && !this.newCellsFromLastEdit.has(this.cells[t.index].handle) || "handle" in t && !this.newCellsFromLastEdit.has(t.handle))) return !1;
      return !0;
    }
    applyEdits(e, t, n, i, r, s) {
      this._pauseableEmitter.pause(), this._operationManager.pushStackElement(this._alternativeVersionId, void 0), s && this.isOnlyEditingMetadataOnNewCells(e) ? this._operationManager.appendPreviousOperation() || (s = !1) : s && this.newCellsFromLastEdit.clear();
      try {
        return this._doApplyEdits(e, t, s, n, r), !0;
      } finally {
        if (!this._pauseableEmitter.isEmpty) {
          const o = i();
          this._increaseVersionId(this._operationManager.isUndoStackEmpty() && !this._pauseableEmitter.isDirtyEvent()), this._operationManager.pushStackElement(this._alternativeVersionId, o), this._pauseableEmitter.fire({
            rawEvents: [],
            versionId: this.versionId,
            synchronous: t,
            endSelectionState: o
          });
        }
        this._pauseableEmitter.resume();
      }
    }
    _doApplyEdits(e, t, n, i, r) {
      const s = e.map((c, l) => {
          let u = -1;
          if ("index" in c) u = c.index;else if ("handle" in c) u = this._getCellIndexByHandle(c.handle), this._assertIndex(u);else if ("outputId" in c) {
            if (u = this._getCellIndexWithOutputIdHandle(c.outputId), this._indexIsInvalid(u) && (u = this._getCellIndexWithOutputIdHandleFromEdits(c.outputId, e.slice(0, l))), this._indexIsInvalid(u)) return null;
          } else if (c.editType !== 5) throw new Error("Invalid cell edit");
          return {
            edit: c,
            cellIndex: u,
            end: c.editType === 5 ? void 0 : c.editType === 1 ? c.index + c.count : u,
            originalIndex: l
          };
        }).filter(Pl),
        a = this._mergeCellEdits(s).sort((c, l) => c.end === void 0 || l.end === void 0 ? -1 : l.end - c.end || l.originalIndex - c.originalIndex).reduce((c, l) => {
          if (!c.length) c.push([l]);else {
            const u = c[c.length - 1],
              h = u[0].cellIndex;
            l.cellIndex === h ? u.push(l) : c.push([l]);
          }
          return c;
        }, []).map(c => {
          const l = [],
            u = [];
          return c.forEach(h => {
            h.edit.editType === 1 ? l.push(h) : u.push(h);
          }), [...u.reverse(), ...l];
        }).flat();
      for (const {
        edit: c,
        cellIndex: l
      } of a) switch (c.editType) {
        case 1:
          this._replaceCells(c.index, c.count, c.cells, t, n, i, r);
          break;
        case 2:
          {
            this._assertIndex(l);
            const u = this._cells[l];
            c.append ? this._spliceNotebookCellOutputs(u, {
              start: u.outputs.length,
              deleteCount: 0,
              newOutputs: c.outputs.map(h => new J1r(h))
            }, !0, n) : this._spliceNotebookCellOutputs2(u, c.outputs, n);
            break;
          }
        case 7:
          {
            this._assertIndex(l);
            const u = this._cells[l];
            c.append ? this._appendNotebookCellOutputItems(u, c.outputId, c.items) : this._replaceNotebookCellOutputItems(u, c.outputId, c.items);
          }
          break;
        case 3:
          this._assertIndex(c.index), this._changeCellMetadata(this._cells[c.index], c.metadata, n, i, r);
          break;
        case 8:
          this._assertIndex(l), this._changeCellMetadataPartial(this._cells[l], c.metadata, n, i, r);
          break;
        case 9:
          this._assertIndex(l), this._changeCellInternalMetadataPartial(this._cells[l], c.internalMetadata);
          break;
        case 4:
          this._assertIndex(c.index), this._changeCellLanguage(this._cells[c.index], c.language, n, i, r);
          break;
        case 5:
          this._updateNotebookCellMetadata(c.metadata, n, i, r);
          break;
        case 6:
          this._moveCellToIdx(c.index, c.length, c.newIdx, t, n, i, void 0, r);
          break;
      }
    }
    _mergeCellEdits(e) {
      const t = [];
      return e.forEach(n => {
        if (t.length) {
          const i = t[t.length - 1];
          i.edit.editType === 2 && i.edit.append && n.edit.editType === 2 && n.edit.append && i.cellIndex === n.cellIndex ? i.edit.outputs = [...i.edit.outputs, ...n.edit.outputs] : i.edit.editType === 2 && !i.edit.append && i.edit.outputs.length === 0 && n.edit.editType === 2 && n.edit.append && i.cellIndex === n.cellIndex ? (i.edit.append = !1, i.edit.outputs = n.edit.outputs) : t.push(n);
        } else t.push(n);
      }), t;
    }
    _getDefaultCollapseState(e) {
      const t = e.cellKind === eu.Code ? this._defaultCollapseConfig?.codeCell : this._defaultCollapseConfig?.markupCell;
      return e.collapseState ?? t ?? void 0;
    }
    _replaceCells(e, t, n, i, r, s, o) {
      if (t === 0 && n.length === 0) return;
      const a = this._cells.slice(0),
        c = new Set();
      a.forEach(g => {
        c.add(g.handle);
      });
      for (let g = e; g < Math.min(e + t, this._cells.length); g++) {
        const f = this._cells[g];
        this._cellListeners.get(f.handle)?.dispose(), this._cellListeners.delete(f.handle);
      }
      const l = n.map(g => {
          const f = this._cellhandlePool++,
            v = vm.generate(this.uri, f),
            b = this._getDefaultCollapseState(g),
            y = new Zya(v, f, g.source, g.language, g.mime, g.cellKind, g.outputs || [], g.metadata, g.internalMetadata, b, this.transientOptions, this._languageService, this._languageDetectionService),
            w = this._modelService.getModel(v);
          w && w instanceof wD && (y.textModel = w, y.language = g.language, y.textModel.setValue(g.source), y.resetTextBuffer(y.textModel.getTextBuffer()));
          const E = y.onDidChangeContent(x => {
            this._bindCellContentHandler(y, x);
          });
          return this.newCellsFromLastEdit.add(y.handle), this._cellListeners.set(y.handle, E), this._register(y), y;
        }),
        u = this._cells.slice(0);
      u.splice(e, t, ...l);
      const h = uSo(this._cells, u, g => c.has(g.handle)).map(g => [g.start, g.deleteCount, g.toInsert]);
      this._onWillAddRemoveCells.fire({
        rawEvent: {
          kind: xf.ModelChange,
          changes: h
        }
      }), this._cells = u;
      const p = h.map(g => {
        const f = a.slice(g[0], g[0] + g[1]);
        return [g[0], f, g[2]];
      });
      r && this._operationManager.pushEditOperation(new DXS(this.uri, p, {
        insertCell: (g, f, v) => {
          this._insertNewCell(g, [f], !0, v);
        },
        deleteCell: (g, f) => {
          this._removeCell(g, 1, !0, f);
        },
        replaceCell: (g, f, v, b) => {
          this._replaceNewCells(g, f, v, !0, b);
        }
      }, void 0, void 0), s, void 0, this._alternativeVersionId, o), this._pauseableEmitter.fire({
        rawEvents: [{
          kind: xf.ModelChange,
          changes: h,
          transient: !1
        }],
        versionId: this.versionId,
        synchronous: i,
        endSelectionState: void 0
      });
    }
    _increaseVersionId(e) {
      this._versionId = this._versionId + 1, e || (this._notebookSpecificAlternativeId = this._versionId), this._alternativeVersionId = this._generateAlternativeId();
    }
    _overwriteAlternativeVersionId(e) {
      this._alternativeVersionId = e, this._notebookSpecificAlternativeId = Number(e.substring(0, e.indexOf("_")));
    }
    _updateNotebookCellMetadata(e, t, n, i) {
      const r = this.metadata,
        s = this._isDocumentMetadataChanged(this.metadata, e);
      if (s && t) {
        const o = this;
        this._operationManager.pushEditOperation(new class {
          constructor() {
            this.type = 0, this.label = "Update Cell Metadata", this.code = "undoredo.textBufferEdit";
          }
          get resource() {
            return o.uri;
          }
          rebase(a, c, l, u) {}
          undo() {
            o._updateNotebookCellMetadata(r, !1, n, i);
          }
          redo() {
            o._updateNotebookCellMetadata(e, !1, n, i);
          }
        }(), n, void 0, this._alternativeVersionId, i);
      }
      this.metadata = e, this._pauseableEmitter.fire({
        rawEvents: [{
          kind: xf.ChangeDocumentMetadata,
          metadata: this.metadata,
          transient: !s
        }],
        versionId: this.versionId,
        synchronous: !0,
        endSelectionState: void 0
      });
    }
    _insertNewCell(e, t, n, i) {
      for (let s = 0; s < t.length; s++) {
        const o = t[s].onDidChangeContent(a => {
          this._bindCellContentHandler(t[s], a);
        });
        this._cellListeners.set(t[s].handle, o);
      }
      const r = [[e, 0, t]];
      this._onWillAddRemoveCells.fire({
        rawEvent: {
          kind: xf.ModelChange,
          changes: r
        }
      }), this._cells.splice(e, 0, ...t), this._pauseableEmitter.fire({
        rawEvents: [{
          kind: xf.ModelChange,
          changes: r,
          transient: !1
        }],
        versionId: this.versionId,
        synchronous: n,
        endSelectionState: i
      });
    }
    _removeCell(e, t, n, i) {
      for (let s = e; s < e + t; s++) {
        const o = this._cells[s];
        this._cellListeners.get(o.handle)?.dispose(), this._cellListeners.delete(o.handle);
      }
      const r = [[e, t, []]];
      this._onWillAddRemoveCells.fire({
        rawEvent: {
          kind: xf.ModelChange,
          changes: r
        }
      }), this._cells.splice(e, t), this._pauseableEmitter.fire({
        rawEvents: [{
          kind: xf.ModelChange,
          changes: r,
          transient: !1
        }],
        versionId: this.versionId,
        synchronous: n,
        endSelectionState: i
      });
    }
    _replaceNewCells(e, t, n, i, r) {
      for (let o = e; o < e + t; o++) {
        const a = this._cells[o];
        this._cellListeners.get(a.handle)?.dispose(), this._cellListeners.delete(a.handle);
      }
      for (let o = 0; o < n.length; o++) {
        const a = n[o].onDidChangeContent(c => {
          this._bindCellContentHandler(n[o], c);
        });
        this._cellListeners.set(n[o].handle, a);
      }
      const s = [[e, t, n]];
      this._onWillAddRemoveCells.fire({
        rawEvent: {
          kind: xf.ModelChange,
          changes: s
        }
      }), this._cells.splice(e, t, ...n), this._pauseableEmitter.fire({
        rawEvents: [{
          kind: xf.ModelChange,
          changes: s,
          transient: !1
        }],
        versionId: this.versionId,
        synchronous: i,
        endSelectionState: r
      });
    }
    _isDocumentMetadataChanged(e, t) {
      const n = new Set([...Object.keys(e || {}), ...Object.keys(t || {})]);
      for (const i of n) if (i === "custom") {
        if (!this._customMetadataEqual(e[i], t[i]) && !this.transientOptions.transientDocumentMetadata[i]) return !0;
      } else if (e[i] !== t[i] && !this.transientOptions.transientDocumentMetadata[i]) return !0;
      return !1;
    }
    _isCellMetadataChanged(e, t) {
      const n = new Set([...Object.keys(e || {}), ...Object.keys(t || {})]);
      for (const i of n) if (e[i] !== t[i] && !this.transientOptions.transientCellMetadata[i]) return !0;
      return !1;
    }
    _customMetadataEqual(e, t) {
      if (!e && !t) return !0;
      if (!e || !t) return !1;
      const n = Object.getOwnPropertyNames(e),
        i = Object.getOwnPropertyNames(t);
      if (n.length !== i.length) return !1;
      for (let r = 0; r < n.length; r++) {
        const s = n[r];
        if (e[s] !== t[s]) return !1;
      }
      return !0;
    }
    _changeCellMetadataPartial(e, t, n, i, r) {
      const s = {
        ...e.metadata
      };
      let o;
      for (o in t) {
        const a = t[o] ?? void 0;
        s[o] = a;
      }
      return this._changeCellMetadata(e, s, n, i, r);
    }
    _changeCellMetadata(e, t, n, i, r) {
      const s = this._isCellMetadataChanged(e.metadata, t);
      if (s && n) {
        const o = this._cells.indexOf(e);
        this._operationManager.pushEditOperation(new PXS(this.uri, o, Object.freeze(e.metadata), Object.freeze(t), {
          updateCellMetadata: (a, c) => {
            const l = this._cells[a];
            l && this._changeCellMetadata(l, c, !1, i, r);
          }
        }), i, void 0, this._alternativeVersionId, r);
      }
      e.metadata = t, this._pauseableEmitter.fire({
        rawEvents: [{
          kind: xf.ChangeCellMetadata,
          index: this._cells.indexOf(e),
          metadata: e.metadata,
          transient: !s
        }],
        versionId: this.versionId,
        synchronous: !0,
        endSelectionState: void 0
      });
    }
    _changeCellInternalMetadataPartial(e, t) {
      const n = {
        ...e.internalMetadata
      };
      let i;
      for (i in t) {
        const r = t[i] ?? void 0;
        n[i] = r;
      }
      e.internalMetadata = n, this._pauseableEmitter.fire({
        rawEvents: [{
          kind: xf.ChangeCellInternalMetadata,
          index: this._cells.indexOf(e),
          internalMetadata: e.internalMetadata,
          transient: !0
        }],
        versionId: this.versionId,
        synchronous: !0,
        endSelectionState: void 0
      });
    }
    _changeCellLanguage(e, t, n, i, r) {
      if (e.language === t) return;
      const s = e.language;
      if (e.language = t, n) {
        const o = this;
        this._operationManager.pushEditOperation(new class {
          constructor() {
            this.type = 0, this.label = "Update Cell Language", this.code = "undoredo.textBufferEdit";
          }
          get resource() {
            return o.uri;
          }
          undo() {
            o._changeCellLanguage(e, s, !1, i, r);
          }
          redo() {
            o._changeCellLanguage(e, t, !1, i, r);
          }
          rebase(a, c, l, u) {}
        }(), i, void 0, this._alternativeVersionId, r);
      }
      this._pauseableEmitter.fire({
        rawEvents: [{
          kind: xf.ChangeCellLanguage,
          index: this._cells.indexOf(e),
          language: t,
          transient: !1
        }],
        versionId: this.versionId,
        synchronous: !0,
        endSelectionState: void 0
      });
    }
    _spliceNotebookCellOutputs2(e, t, n) {
      if (t.length === 0 && e.outputs.length === 0) return;
      if (t.length <= 1) {
        this._spliceNotebookCellOutputs(e, {
          start: 0,
          deleteCount: e.outputs.length,
          newOutputs: t.map(o => new J1r(o))
        }, !1, n);
        return;
      }
      new f9t(new _1m(e.outputs), new _1m(t)).ComputeDiff(!1).changes.map(o => ({
        start: o.originalStart,
        deleteCount: o.originalLength,
        newOutputs: t.slice(o.modifiedStart, o.modifiedStart + o.modifiedLength).map(a => new J1r(a))
      })).reverse().forEach(o => {
        this._spliceNotebookCellOutputs(e, o, !1, n);
      });
    }
    _spliceNotebookCellOutputs(e, t, n, i) {
      e.spliceNotebookCellOutputs(t), this._pauseableEmitter.fire({
        rawEvents: [{
          kind: xf.Output,
          index: this._cells.indexOf(e),
          outputs: e.outputs.map(r => r.asDto()) ?? [],
          append: n,
          transient: this.transientOptions.transientOutputs
        }],
        versionId: this.versionId,
        synchronous: !0,
        endSelectionState: void 0
      });
    }
    _appendNotebookCellOutputItems(e, t, n) {
      e.changeOutputItems(t, !0, n) && this._pauseableEmitter.fire({
        rawEvents: [{
          kind: xf.OutputItem,
          index: this._cells.indexOf(e),
          outputId: t,
          outputItems: n,
          append: !0,
          transient: this.transientOptions.transientOutputs
        }],
        versionId: this.versionId,
        synchronous: !0,
        endSelectionState: void 0
      });
    }
    _replaceNotebookCellOutputItems(e, t, n) {
      e.changeOutputItems(t, !1, n) && this._pauseableEmitter.fire({
        rawEvents: [{
          kind: xf.OutputItem,
          index: this._cells.indexOf(e),
          outputId: t,
          outputItems: n,
          append: !1,
          transient: this.transientOptions.transientOutputs
        }],
        versionId: this.versionId,
        synchronous: !0,
        endSelectionState: void 0
      });
    }
    _moveCellToIdx(e, t, n, i, r, s, o, a) {
      r && this._operationManager.pushEditOperation(new MXS(this.uri, e, t, n, {
        moveCell: (l, u, h, p, g) => {
          this._moveCellToIdx(l, u, h, !0, !1, p, g, a);
        }
      }, s, o), s, o, this._alternativeVersionId, a), this._assertIndex(e), this._assertIndex(n);
      const c = this._cells.splice(e, t);
      return this._cells.splice(n, 0, ...c), this._pauseableEmitter.fire({
        rawEvents: [{
          kind: xf.Move,
          index: e,
          length: t,
          newIdx: n,
          cells: c,
          transient: !1
        }],
        versionId: this.versionId,
        synchronous: i,
        endSelectionState: o
      }), !0;
    }
    _assertIndex(e) {
      if (this._indexIsInvalid(e)) throw new Error(`model index out of range ${e}`);
    }
    _indexIsInvalid(e) {
      return e < 0 || e >= this._cells.length;
    }
    findNextMatch(e, t, n, i, r, s) {
      this._assertIndex(t.cellIndex);
      const a = new Sue(e, n, i, r).parseSearchRequest();
      if (!a) return null;
      let c = t.cellIndex,
        l = t.position,
        u = this._cells.length;
      for (; c < u;) {
        const h = this._cells[c],
          p = s && c === s.cellIndex && l.isBefore(s.position),
          g = new _t(l.lineNumber, l.column, p ? s.position.lineNumber : h.textBuffer.getLineCount(), p ? s.position.column : h.textBuffer.getLineMaxColumn(h.textBuffer.getLineCount())),
          f = h.textBuffer.findMatchesLineByLine(g, a, !1, 1);
        if (f.length > 0) return {
          cell: h,
          match: f[0]
        };
        if (p) break;
        c++, s && c >= this._cells.length && (c = 0, u = s.cellIndex + 1), l = new Yn(1, 1);
      }
      return null;
    }
    findMatches(e, t, n, i) {
      const s = new Sue(e, t, n, i).parseSearchRequest();
      if (!s) return [];
      const o = [];
      for (const a of this._cells) {
        const c = new _t(1, 1, a.textBuffer.getLineCount(), a.textBuffer.getLineMaxColumn(a.textBuffer.getLineCount())),
          l = a.textBuffer.findMatchesLineByLine(c, s, !1, 1e3);
        l.length > 0 && o.push({
          cell: a,
          matches: l
        });
      }
      return o;
    }
  };
eTr = re([C(5, qP), C(6, yc), C(7, gc), C(8, Ape), C(9, ET)], eTr);
var _1m = class {
  constructor(e) {
    this.outputs = e;
  }
  getElements() {
    return this.outputs.map(e => vC(e.outputs.map(t => ({
      mime: t.mime,
      data: t.data
    }))));
  }
};
dd(), ZZ(), aae(), I(), ZD(), Ag(), Ui();
var b1m = class {
    constructor(e) {
      this.value = new Set(e), this.defined = this.value.size > 0;
    }
    matches(e) {
      return e.some(t => this.value.has(t));
    }
  },
  BXS = class {
    constructor(e) {
      this.id = e.id, this.extensionId = e.extension.identifier, this.extensionLocation = e.extension.extensionLocation, this.isBuiltin = e.extension.isBuiltin, typeof e.entrypoint == "string" ? this.entrypoint = {
        extends: void 0,
        path: Zr(this.extensionLocation, e.entrypoint)
      } : this.entrypoint = {
        extends: e.entrypoint.extends,
        path: Zr(this.extensionLocation, e.entrypoint.path)
      }, this.displayName = e.displayName, this.mimeTypes = e.mimeTypes, this.mimeTypeGlobs = this.mimeTypes.map(t => $oe(t)), this.hardDependencies = new b1m(e.dependencies ?? ba.empty()), this.optionalDependencies = new b1m(e.optionalDependencies ?? ba.empty()), this.messaging = e.requiresMessaging ?? "never";
    }
    matchesWithoutKernel(e) {
      return this.matchesMimeTypeOnly(e) ? this.hardDependencies.defined ? 0 : this.optionalDependencies.defined ? 1 : 2 : 3;
    }
    matches(e, t) {
      return this.matchesMimeTypeOnly(e) ? this.hardDependencies.defined ? this.hardDependencies.matches(t) ? 0 : 3 : this.optionalDependencies.matches(t) ? 1 : 2 : 3;
    }
    matchesMimeTypeOnly(e) {
      return this.entrypoint.extends ? !1 : this.mimeTypeGlobs.some(t => t(e)) || this.mimeTypes.some(t => t === e);
    }
  },
  UXS = class {
    constructor(e) {
      this.type = e.type, this.entrypoint = Zr(e.extension.extensionLocation, e.entrypoint), this.extensionLocation = e.extension.extensionLocation, this.localResourceRoots = e.localResourceRoots.map(t => Zr(e.extension.extensionLocation, t));
    }
  };
I(), ZD(), ga(), dd();
var tTr = class PLr {
  get selectors() {
    return this._selectors;
  }
  get options() {
    return this._options;
  }
  constructor(t) {
    this.extension = t.extension, this.id = t.id, this.displayName = t.displayName, this._selectors = t.selectors?.map(n => ({
      include: n.filenamePattern,
      exclude: n.excludeFileNamePattern || ""
    })) || t._selectors || [], this.priority = t.priority, this.providerDisplayName = t.providerDisplayName, this._options = {
      transientCellMetadata: {},
      transientDocumentMetadata: {},
      transientOutputs: !1,
      cellContentMetadata: {}
    };
  }
  update(t) {
    t.selectors && (this._selectors = t.selectors), t.options && (this._options = t.options);
  }
  matches(t) {
    return this.selectors?.some(n => PLr.selectorMatches(n, t));
  }
  static selectorMatches(t, n) {
    if (typeof t == "string" && EF(t.toLowerCase(), du(n.fsPath).toLowerCase()) || Int(t) && EF(t, du(n.fsPath).toLowerCase())) return !0;
    if (!Fhh(t)) return !1;
    const i = t.include,
      r = t.exclude;
    return EF(i, du(n.fsPath).toLowerCase()) ? !(r && EF(r, du(n.fsPath).toLowerCase())) : !1;
  }
  static possibleFileEnding(t) {
    for (const n of t) {
      const i = PLr._possibleFileEnding(n);
      if (i) return i;
    }
  }
  static _possibleFileEnding(t) {
    const n = /^.*(\.[a-zA-Z0-9_-]+)$/;
    let i;
    if (typeof t == "string") i = t;else if (Int(t)) i = t.pattern;else if (t.include) return PLr._possibleFileEnding(t.include);
    if (i) {
      const r = n.exec(i);
      if (r) return r[1];
    }
  }
};
zw(), qx(), mc(), wi(), ul(), iBn(), Fo(), I(), Qt(), jl(), L_(), nt(), rZt(), ZZ(), Dg();
var $XS = "multi-cell-notebook-diff-editor",
  y1m = class ptg extends wme {
    static create(t, n, i, r, s, o) {
      const a = BC.getOrCreate(t, s, void 0, o),
        c = BC.getOrCreate(t, n, void 0, o);
      return t.createInstance(ptg, i, r, a, c, o);
    }
  };
y1m.ID = "workbench.input.multiDiffNotebookInput";