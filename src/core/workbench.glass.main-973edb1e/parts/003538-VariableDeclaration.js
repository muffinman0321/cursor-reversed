var VpI = class {
    constructor(t, e, n, i, r, s) {
      this.textModel = t, this.undoRedoGroup = e, this._pauseableEmitter = n, this._postUndoRedo = i, this.tag = "notebookUndoRedoElement", this._operations = [], this._beginSelectionState = void 0, this._resultSelectionState = void 0, this.type = 1, this._beginSelectionState = r, this._beginAlternativeVersionId = s, this._resultAlternativeVersionId = s;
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
    pushEndState(t, e) {
      this._resultAlternativeVersionId = t, this._resultSelectionState = e || this._resultSelectionState;
    }
    pushEditOperation(t, e, n, i) {
      this._operations.length === 0 && (this._beginSelectionState = this._beginSelectionState ?? e), this._operations.push(t), this._resultSelectionState = n, this._resultAlternativeVersionId = i;
    }
    async undo() {
      this._pauseableEmitter.pause();
      try {
        for (let t = this._operations.length - 1; t >= 0; t--) await this._operations[t].undo();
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
        for (let t = 0; t < this._operations.length; t++) await this._operations[t].redo();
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
  KpI = class {
    constructor(t, e, n, i) {
      this._textModel = t, this._undoService = e, this._pauseableEmitter = n, this._postUndoRedo = i, this._pendingStackOperation = null, this._isAppending = !1;
    }
    isUndoStackEmpty() {
      return this._pendingStackOperation === null || this._pendingStackOperation.isEmpty;
    }
    pushStackElement(t, e) {
      this._pendingStackOperation && !this._pendingStackOperation.isEmpty && (this._pendingStackOperation.pushEndState(t, e), this._isAppending || this._undoService.pushElement(this._pendingStackOperation, this._pendingStackOperation.undoRedoGroup)), this._isAppending = !1, this._pendingStackOperation = null;
    }
    _getOrCreateEditStackElement(t, e, n) {
      return this._pendingStackOperation ??= new VpI(this._textModel, e, this._pauseableEmitter, this._postUndoRedo, t, n || "");
    }
    appendPreviousOperation() {
      const t = this._undoService.getLastElement(this._textModel.uri);
      return t && t.tag === "notebookUndoRedoElement" ? (this._pendingStackOperation = t, this._isAppending = !0, !0) : !1;
    }
    pushEditOperation(t, e, n, i, r) {
      this._getOrCreateEditStackElement(e, r, i).pushEditOperation(t, e, n, i);
    }
  },
  YpI = class extends Lse {
    get isEmpty() {
      return this._eventQueue.isEmpty();
    }
    isDirtyEvent() {
      for (const t of this._eventQueue) for (let e = 0; e < t.rawEvents.length; e++) if (!t.rawEvents[e].transient) return !0;
      return !1;
    }
  },
  GXs = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c) {
      super(), this.viewType = t, this.uri = e, this._undoService = s, this._modelService = o, this._languageService = a, this._languageDetectionService = l, this._notebookExecutionStateService = c, this._isDisposed = !1, this._onWillDispose = this._register(new Ze()), this._onWillAddRemoveCells = this._register(new Ze()), this._onDidChangeContent = this._register(new Ze()), this.onWillDispose = this._onWillDispose.event, this.onWillAddRemoveCells = this._onWillAddRemoveCells.event, this.onDidChangeContent = this._onDidChangeContent.event, this._cellhandlePool = 0, this._cellListeners = new Map(), this._cells = [], this.metadata = {}, this.transientOptions = {
        transientCellMetadata: {},
        transientDocumentMetadata: {},
        transientOutputs: !1,
        cellContentMetadata: {}
      }, this._versionId = 0, this._notebookSpecificAlternativeId = 0, this._alternativeVersionId = "1", this.newCellsFromLastEdit = new Set(), this.transientOptions = r, this.metadata = i, this._initialize(n);
      const u = d => {
        if (d.uri.scheme === Mt.vscodeNotebookCell && d instanceof sB) {
          const h = RM.parse(d.uri);
          if (h && Xc(h.notebook, this.uri)) {
            const p = this._getCellIndexByHandle(h.handle);
            if (p >= 0) {
              const f = this.cells[p];
              f && (f.textModel = d);
            }
          }
        }
      };
      this._register(o.onModelAdded(d => u(d))), this._pauseableEmitter = this._register(new YpI({
        merge: d => {
          const h = d[0],
            p = h.rawEvents;
          let f = h.versionId,
            g = h.endSelectionState,
            _ = h.synchronous;
          for (let b = 1; b < d.length; b++) p.push(...d[b].rawEvents), f = d[b].versionId, g = d[b].endSelectionState !== void 0 ? d[b].endSelectionState : g, _ = d[b].synchronous !== void 0 ? d[b].synchronous : _;
          return {
            rawEvents: p,
            versionId: f,
            endSelectionState: g,
            synchronous: _
          };
        }
      })), this._register(this._pauseableEmitter.event(d => {
        d.rawEvents.length && this._onDidChangeContent.fire(d);
      })), this._operationManager = new KpI(this, this._undoService, this._pauseableEmitter, d => {
        this._increaseVersionId(!0), this._overwriteAlternativeVersionId(d);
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
    setCellCollapseDefault(t) {
      this._defaultCollapseConfig = t;
    }
    _initialize(t, e) {
      this._cells = [], this._versionId = 0, this._notebookSpecificAlternativeId = 0;
      const n = t.map(i => {
        const r = this._cellhandlePool++,
          s = RM.generate(this.uri, r),
          o = this._getDefaultCollapseState(i);
        return new gMb(s, r, i.source, i.language, i.mime, i.cellKind, i.outputs, i.metadata, i.internalMetadata, o, this.transientOptions, this._languageService, this._languageDetectionService);
      });
      for (let i = 0; i < n.length; i++) {
        const r = n[i].onDidChangeContent(s => {
          this._bindCellContentHandler(n[i], s);
        });
        this._cellListeners.set(n[i].handle, r), this._register(n[i]);
      }
      this._cells.splice(0, 0, ...n), this._alternativeVersionId = this._generateAlternativeId(), e && this._pauseableEmitter.fire({
        rawEvents: [{
          kind: IP.Unknown,
          transient: !1
        }],
        versionId: this.versionId,
        synchronous: !0,
        endSelectionState: void 0
      });
    }
    _bindCellContentHandler(t, e) {
      switch (this._increaseVersionId(e === "content" || typeof e == "object" && e.type === "model"), e) {
        case "content":
          this._pauseableEmitter.fire({
            rawEvents: [{
              kind: IP.ChangeCellContent,
              index: this._getCellIndexByHandle(t.handle),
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
              kind: IP.ChangeCellLanguage,
              index: this._getCellIndexByHandle(t.handle),
              language: t.language,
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
              kind: IP.ChangeCellMime,
              index: this._getCellIndexByHandle(t.handle),
              mime: t.mime,
              transient: !1
            }],
            versionId: this.versionId,
            synchronous: !0,
            endSelectionState: void 0
          });
          break;
        default:
          typeof e == "object" && e.type === "model" && this._pauseableEmitter.fire({
            rawEvents: [{
              kind: IP.ChangeCellContent,
              index: this._getCellIndexByHandle(t.handle),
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
      return `${this._notebookSpecificAlternativeId}_` + this.cells.map(t => t.handle + "," + t.alternativeId).join(";");
    }
    dispose() {
      this._isDisposed || (this._isDisposed = !0, this._onWillDispose.fire(), this._undoService.removeElements(this.uri), Bc(this._cellListeners.values()), this._cellListeners.clear(), Bc(this._cells), this._cells = [], super.dispose());
    }
    pushStackElement() {}
    _getCellIndexByHandle(t) {
      return this.cells.findIndex(e => e.handle === t);
    }
    getCellIndexByHandle(t) {
      return this._getCellIndexByHandle(t);
    }
    _getCellIndexWithOutputIdHandleFromEdits(t, e) {
      const n = e.find(i => "outputs" in i && i.outputs.some(r => r.outputId === t));
      if (n) {
        if ("index" in n) return n.index;
        if ("handle" in n) {
          const i = this._getCellIndexByHandle(n.handle);
          return this._assertIndex(i), i;
        }
      }
      return -1;
    }
    _getCellIndexWithOutputIdHandle(t) {
      return this.cells.findIndex(e => !!e.outputs.find(n => n.outputId === t));
    }
    reset(t, e, n) {
      this.transientOptions = n;
      const r = this._notebookExecutionStateService.getCellExecutionsForNotebook(this.uri).filter(o => o.state === Wqe.Executing).map(o => o.cellHandle),
        s = GXs.computeEdits(this, t, r);
      this.applyEdits([...s, {
        editType: 5,
        metadata: e
      }], !0, void 0, () => {}, void 0, !1);
    }
    createSnapshot(t) {
      const e = t.transientOptions ?? this.transientOptions,
        n = {
          metadata: ceh(this.metadata, r => !e.transientDocumentMetadata[r]),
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
        if (t.context === 2 && t.outputSizeLimit > 0 && (r.outputs.forEach(o => {
          o.outputs.forEach(a => {
            i += a.data.byteLength;
          });
        }), i > t.outputSizeLimit)) throw new Error("Notebook too large to backup");
        s.outputs = e.transientOutputs ? [] : r.outputs, s.metadata = ceh(r.metadata, o => !e.transientCellMetadata[o]), n.cells.push(s);
      }
      return n;
    }
    restoreSnapshot(t, e) {
      this.reset(t.cells, t.metadata, e ?? this.transientOptions);
    }
    static computeEdits(t, e, n = []) {
      const i = [],
        r = a => n.includes(a.handle),
        s = this._commonPrefix(t.cells, t.cells.length, 0, e, e.length, 0, r);
      if (s > 0) for (let a = 0; a < s; a++) i.push({
        editType: 3,
        index: a,
        metadata: e[a].metadata ?? {}
      }, ...this._computeOutputEdit(a, t.cells[a].outputs, e[a].outputs));
      if (t.cells.length === e.length && s === t.cells.length) return i;
      const o = this._commonSuffix(t.cells, t.cells.length - s, s, e, e.length - s, s, r);
      if (o > 0 ? i.push({
        editType: 1,
        index: s,
        count: t.cells.length - s - o,
        cells: e.slice(s, e.length - o)
      }) : s > 0 ? i.push({
        editType: 1,
        index: s,
        count: t.cells.length - s,
        cells: e.slice(s)
      }) : i.push({
        editType: 1,
        index: 0,
        count: t.cells.length,
        cells: e
      }), o > 0) for (let a = o; a > 0; a--) i.push({
        editType: 3,
        index: t.cells.length - a,
        metadata: e[e.length - a].metadata ?? {}
      }, ...this._computeOutputEdit(t.cells.length - a, t.cells[t.cells.length - a].outputs, e[e.length - a].outputs));
      return i;
    }
    static _computeOutputEdit(t, e, n) {
      return e.length !== n.length ? [{
        editType: 2,
        index: t,
        outputs: n,
        append: !1
      }] : e.length === 0 ? [] : n.map((i, r) => ({
        editType: 7,
        outputId: e[r].outputId,
        items: i.outputs,
        append: !1
      }));
    }
    static _commonPrefix(t, e, n, i, r, s, o) {
      const a = Math.min(e, r);
      let l = 0;
      for (let c = 0; c < a && t[n + c].fastEqual(i[s + c], o(t[n + c])); c++) l++;
      return l;
    }
    static _commonSuffix(t, e, n, i, r, s, o) {
      const a = Math.min(e, r);
      let l = 0;
      for (let c = 0; c < a && t[n + e - c - 1].fastEqual(i[s + r - c - 1], o(t[n + e - c - 1])); c++) l++;
      return l;
    }
    isOnlyEditingMetadataOnNewCells(t) {
      for (const e of t) if (e.editType !== 9 && (e.editType !== 3 && e.editType !== 8 || "index" in e && !this.newCellsFromLastEdit.has(this.cells[e.index].handle) || "handle" in e && !this.newCellsFromLastEdit.has(e.handle))) return !1;
      return !0;
    }
    applyEdits(t, e, n, i, r, s) {
      this._pauseableEmitter.pause(), this._operationManager.pushStackElement(this._alternativeVersionId, void 0), s && this.isOnlyEditingMetadataOnNewCells(t) ? this._operationManager.appendPreviousOperation() || (s = !1) : s && this.newCellsFromLastEdit.clear();
      try {
        return this._doApplyEdits(t, e, s, n, r), !0;
      } finally {
        if (!this._pauseableEmitter.isEmpty) {
          const o = i();
          this._increaseVersionId(this._operationManager.isUndoStackEmpty() && !this._pauseableEmitter.isDirtyEvent()), this._operationManager.pushStackElement(this._alternativeVersionId, o), this._pauseableEmitter.fire({
            rawEvents: [],
            versionId: this.versionId,
            synchronous: e,
            endSelectionState: o
          });
        }
        this._pauseableEmitter.resume();
      }
    }
    _doApplyEdits(t, e, n, i, r) {
      const s = t.map((l, c) => {
          let u = -1;
          if ("index" in l) u = l.index;else if ("handle" in l) u = this._getCellIndexByHandle(l.handle), this._assertIndex(u);else if ("outputId" in l) {
            if (u = this._getCellIndexWithOutputIdHandle(l.outputId), this._indexIsInvalid(u) && (u = this._getCellIndexWithOutputIdHandleFromEdits(l.outputId, t.slice(0, c))), this._indexIsInvalid(u)) return null;
          } else if (l.editType !== 5) throw new Error("Invalid cell edit");
          return {
            edit: l,
            cellIndex: u,
            end: l.editType === 5 ? void 0 : l.editType === 1 ? l.index + l.count : u,
            originalIndex: c
          };
        }).filter(Ym),
        a = this._mergeCellEdits(s).sort((l, c) => l.end === void 0 || c.end === void 0 ? -1 : c.end - l.end || c.originalIndex - l.originalIndex).reduce((l, c) => {
          if (!l.length) l.push([c]);else {
            const u = l[l.length - 1],
              d = u[0].cellIndex;
            c.cellIndex === d ? u.push(c) : l.push([c]);
          }
          return l;
        }, []).map(l => {
          const c = [],
            u = [];
          return l.forEach(d => {
            d.edit.editType === 1 ? c.push(d) : u.push(d);
          }), [...u.reverse(), ...c];
        }).flat();
      for (const {
        edit: l,
        cellIndex: c
      } of a) switch (l.editType) {
        case 1:
          this._replaceCells(l.index, l.count, l.cells, e, n, i, r);
          break;
        case 2:
          {
            this._assertIndex(c);
            const u = this._cells[c];
            l.append ? this._spliceNotebookCellOutputs(u, {
              start: u.outputs.length,
              deleteCount: 0,
              newOutputs: l.outputs.map(d => new WXs(d))
            }, !0, n) : this._spliceNotebookCellOutputs2(u, l.outputs, n);
            break;
          }
        case 7:
          {
            this._assertIndex(c);
            const u = this._cells[c];
            l.append ? this._appendNotebookCellOutputItems(u, l.outputId, l.items) : this._replaceNotebookCellOutputItems(u, l.outputId, l.items);
          }
          break;
        case 3:
          this._assertIndex(l.index), this._changeCellMetadata(this._cells[l.index], l.metadata, n, i, r);
          break;
        case 8:
          this._assertIndex(c), this._changeCellMetadataPartial(this._cells[c], l.metadata, n, i, r);
          break;
        case 9:
          this._assertIndex(c), this._changeCellInternalMetadataPartial(this._cells[c], l.internalMetadata);
          break;
        case 4:
          this._assertIndex(l.index), this._changeCellLanguage(this._cells[l.index], l.language, n, i, r);
          break;
        case 5:
          this._updateNotebookCellMetadata(l.metadata, n, i, r);
          break;
        case 6:
          this._moveCellToIdx(l.index, l.length, l.newIdx, e, n, i, void 0, r);
          break;
      }
    }
    _mergeCellEdits(t) {
      const e = [];
      return t.forEach(n => {
        if (e.length) {
          const i = e[e.length - 1];
          i.edit.editType === 2 && i.edit.append && n.edit.editType === 2 && n.edit.append && i.cellIndex === n.cellIndex ? i.edit.outputs = [...i.edit.outputs, ...n.edit.outputs] : i.edit.editType === 2 && !i.edit.append && i.edit.outputs.length === 0 && n.edit.editType === 2 && n.edit.append && i.cellIndex === n.cellIndex ? (i.edit.append = !1, i.edit.outputs = n.edit.outputs) : e.push(n);
        } else e.push(n);
      }), e;
    }
    _getDefaultCollapseState(t) {
      const e = t.cellKind === Ipe.Code ? this._defaultCollapseConfig?.codeCell : this._defaultCollapseConfig?.markupCell;
      return t.collapseState ?? e ?? void 0;
    }
    _replaceCells(t, e, n, i, r, s, o) {
      if (e === 0 && n.length === 0) return;
      const a = this._cells.slice(0),
        l = new Set();
      a.forEach(p => {
        l.add(p.handle);
      });
      for (let p = t; p < Math.min(t + e, this._cells.length); p++) {
        const f = this._cells[p];
        this._cellListeners.get(f.handle)?.dispose(), this._cellListeners.delete(f.handle);
      }
      const c = n.map(p => {
          const f = this._cellhandlePool++,
            g = RM.generate(this.uri, f),
            _ = this._getDefaultCollapseState(p),
            b = new gMb(g, f, p.source, p.language, p.mime, p.cellKind, p.outputs || [], p.metadata, p.internalMetadata, _, this.transientOptions, this._languageService, this._languageDetectionService),
            y = this._modelService.getModel(g);
          y && y instanceof sB && (b.textModel = y, b.language = p.language, b.textModel.setValue(p.source), b.resetTextBuffer(b.textModel.getTextBuffer()));
          const S = b.onDidChangeContent(k => {
            this._bindCellContentHandler(b, k);
          });
          return this.newCellsFromLastEdit.add(b.handle), this._cellListeners.set(b.handle, S), this._register(b), b;
        }),
        u = this._cells.slice(0);
      u.splice(t, e, ...c);
      const d = Z3k(this._cells, u, p => l.has(p.handle)).map(p => [p.start, p.deleteCount, p.toInsert]);
      this._onWillAddRemoveCells.fire({
        rawEvent: {
          kind: IP.ModelChange,
          changes: d
        }
      }), this._cells = u;
      const h = d.map(p => {
        const f = a.slice(p[0], p[0] + p[1]);
        return [p[0], f, p[2]];
      });
      r && this._operationManager.pushEditOperation(new GpI(this.uri, h, {
        insertCell: (p, f, g) => {
          this._insertNewCell(p, [f], !0, g);
        },
        deleteCell: (p, f) => {
          this._removeCell(p, 1, !0, f);
        },
        replaceCell: (p, f, g, _) => {
          this._replaceNewCells(p, f, g, !0, _);
        }
      }, void 0, void 0), s, void 0, this._alternativeVersionId, o), this._pauseableEmitter.fire({
        rawEvents: [{
          kind: IP.ModelChange,
          changes: d,
          transient: !1
        }],
        versionId: this.versionId,
        synchronous: i,
        endSelectionState: void 0
      });
    }
    _increaseVersionId(t) {
      this._versionId = this._versionId + 1, t || (this._notebookSpecificAlternativeId = this._versionId), this._alternativeVersionId = this._generateAlternativeId();
    }
    _overwriteAlternativeVersionId(t) {
      this._alternativeVersionId = t, this._notebookSpecificAlternativeId = Number(t.substring(0, t.indexOf("_")));
    }
    _updateNotebookCellMetadata(t, e, n, i) {
      const r = this.metadata,
        s = this._isDocumentMetadataChanged(this.metadata, t);
      if (s && e) {
        const o = this;
        this._operationManager.pushEditOperation(new class {
          constructor() {
            this.type = 0, this.label = "Update Cell Metadata", this.code = "undoredo.textBufferEdit";
          }
          get resource() {
            return o.uri;
          }
          rebase(a, l, c, u) {}
          undo() {
            o._updateNotebookCellMetadata(r, !1, n, i);
          }
          redo() {
            o._updateNotebookCellMetadata(t, !1, n, i);
          }
        }(), n, void 0, this._alternativeVersionId, i);
      }
      this.metadata = t, this._pauseableEmitter.fire({
        rawEvents: [{
          kind: IP.ChangeDocumentMetadata,
          metadata: this.metadata,
          transient: !s
        }],
        versionId: this.versionId,
        synchronous: !0,
        endSelectionState: void 0
      });
    }
    _insertNewCell(t, e, n, i) {
      for (let s = 0; s < e.length; s++) {
        const o = e[s].onDidChangeContent(a => {
          this._bindCellContentHandler(e[s], a);
        });
        this._cellListeners.set(e[s].handle, o);
      }
      const r = [[t, 0, e]];
      this._onWillAddRemoveCells.fire({
        rawEvent: {
          kind: IP.ModelChange,
          changes: r
        }
      }), this._cells.splice(t, 0, ...e), this._pauseableEmitter.fire({
        rawEvents: [{
          kind: IP.ModelChange,
          changes: r,
          transient: !1
        }],
        versionId: this.versionId,
        synchronous: n,
        endSelectionState: i
      });
    }
    _removeCell(t, e, n, i) {
      for (let s = t; s < t + e; s++) {
        const o = this._cells[s];
        this._cellListeners.get(o.handle)?.dispose(), this._cellListeners.delete(o.handle);
      }
      const r = [[t, e, []]];
      this._onWillAddRemoveCells.fire({
        rawEvent: {
          kind: IP.ModelChange,
          changes: r
        }
      }), this._cells.splice(t, e), this._pauseableEmitter.fire({
        rawEvents: [{
          kind: IP.ModelChange,
          changes: r,
          transient: !1
        }],
        versionId: this.versionId,
        synchronous: n,
        endSelectionState: i
      });
    }
    _replaceNewCells(t, e, n, i, r) {
      for (let o = t; o < t + e; o++) {
        const a = this._cells[o];
        this._cellListeners.get(a.handle)?.dispose(), this._cellListeners.delete(a.handle);
      }
      for (let o = 0; o < n.length; o++) {
        const a = n[o].onDidChangeContent(l => {
          this._bindCellContentHandler(n[o], l);
        });
        this._cellListeners.set(n[o].handle, a);
      }
      const s = [[t, e, n]];
      this._onWillAddRemoveCells.fire({
        rawEvent: {
          kind: IP.ModelChange,
          changes: s
        }
      }), this._cells.splice(t, e, ...n), this._pauseableEmitter.fire({
        rawEvents: [{
          kind: IP.ModelChange,
          changes: s,
          transient: !1
        }],
        versionId: this.versionId,
        synchronous: i,
        endSelectionState: r
      });
    }
    _isDocumentMetadataChanged(t, e) {
      const n = new Set([...Object.keys(t || {}), ...Object.keys(e || {})]);
      for (const i of n) if (i === "custom") {
        if (!this._customMetadataEqual(t[i], e[i]) && !this.transientOptions.transientDocumentMetadata[i]) return !0;
      } else if (t[i] !== e[i] && !this.transientOptions.transientDocumentMetadata[i]) return !0;
      return !1;
    }
    _isCellMetadataChanged(t, e) {
      const n = new Set([...Object.keys(t || {}), ...Object.keys(e || {})]);
      for (const i of n) if (t[i] !== e[i] && !this.transientOptions.transientCellMetadata[i]) return !0;
      return !1;
    }
    _customMetadataEqual(t, e) {
      if (!t && !e) return !0;
      if (!t || !e) return !1;
      const n = Object.getOwnPropertyNames(t),
        i = Object.getOwnPropertyNames(e);
      if (n.length !== i.length) return !1;
      for (let r = 0; r < n.length; r++) {
        const s = n[r];
        if (t[s] !== e[s]) return !1;
      }
      return !0;
    }
    _changeCellMetadataPartial(t, e, n, i, r) {
      const s = {
        ...t.metadata
      };
      let o;
      for (o in e) {
        const a = e[o] ?? void 0;
        s[o] = a;
      }
      return this._changeCellMetadata(t, s, n, i, r);
    }
    _changeCellMetadata(t, e, n, i, r) {
      const s = this._isCellMetadataChanged(t.metadata, e);
      if (s && n) {
        const o = this._cells.indexOf(t);
        this._operationManager.pushEditOperation(new qpI(this.uri, o, Object.freeze(t.metadata), Object.freeze(e), {
          updateCellMetadata: (a, l) => {
            const c = this._cells[a];
            c && this._changeCellMetadata(c, l, !1, i, r);
          }
        }), i, void 0, this._alternativeVersionId, r);
      }
      t.metadata = e, this._pauseableEmitter.fire({
        rawEvents: [{
          kind: IP.ChangeCellMetadata,
          index: this._cells.indexOf(t),
          metadata: t.metadata,
          transient: !s
        }],
        versionId: this.versionId,
        synchronous: !0,
        endSelectionState: void 0
      });
    }
    _changeCellInternalMetadataPartial(t, e) {
      const n = {
        ...t.internalMetadata
      };
      let i;
      for (i in e) {
        const r = e[i] ?? void 0;
        n[i] = r;
      }
      t.internalMetadata = n, this._pauseableEmitter.fire({
        rawEvents: [{
          kind: IP.ChangeCellInternalMetadata,
          index: this._cells.indexOf(t),
          internalMetadata: t.internalMetadata,
          transient: !0
        }],
        versionId: this.versionId,
        synchronous: !0,
        endSelectionState: void 0
      });
    }
    _changeCellLanguage(t, e, n, i, r) {
      if (t.language === e) return;
      const s = t.language;
      if (t.language = e, n) {
        const o = this;
        this._operationManager.pushEditOperation(new class {
          constructor() {
            this.type = 0, this.label = "Update Cell Language", this.code = "undoredo.textBufferEdit";
          }
          get resource() {
            return o.uri;
          }
          undo() {
            o._changeCellLanguage(t, s, !1, i, r);
          }
          redo() {
            o._changeCellLanguage(t, e, !1, i, r);
          }
          rebase(a, l, c, u) {}
        }(), i, void 0, this._alternativeVersionId, r);
      }
      this._pauseableEmitter.fire({
        rawEvents: [{
          kind: IP.ChangeCellLanguage,
          index: this._cells.indexOf(t),
          language: e,
          transient: !1
        }],
        versionId: this.versionId,
        synchronous: !0,
        endSelectionState: void 0
      });
    }
    _spliceNotebookCellOutputs2(t, e, n) {
      if (e.length === 0 && t.outputs.length === 0) return;
      if (e.length <= 1) {
        this._spliceNotebookCellOutputs(t, {
          start: 0,
          deleteCount: t.outputs.length,
          newOutputs: e.map(o => new WXs(o))
        }, !1, n);
        return;
      }
      new Jbn(new vMb(t.outputs), new vMb(e)).ComputeDiff(!1).changes.map(o => ({
        start: o.originalStart,
        deleteCount: o.originalLength,
        newOutputs: e.slice(o.modifiedStart, o.modifiedStart + o.modifiedLength).map(a => new WXs(a))
      })).reverse().forEach(o => {
        this._spliceNotebookCellOutputs(t, o, !1, n);
      });
    }
    _spliceNotebookCellOutputs(t, e, n, i) {
      t.spliceNotebookCellOutputs(e), this._pauseableEmitter.fire({
        rawEvents: [{
          kind: IP.Output,
          index: this._cells.indexOf(t),
          outputs: t.outputs.map(r => r.asDto()) ?? [],
          append: n,
          transient: this.transientOptions.transientOutputs
        }],
        versionId: this.versionId,
        synchronous: !0,
        endSelectionState: void 0
      });
    }
    _appendNotebookCellOutputItems(t, e, n) {
      t.changeOutputItems(e, !0, n) && this._pauseableEmitter.fire({
        rawEvents: [{
          kind: IP.OutputItem,
          index: this._cells.indexOf(t),
          outputId: e,
          outputItems: n,
          append: !0,
          transient: this.transientOptions.transientOutputs
        }],
        versionId: this.versionId,
        synchronous: !0,
        endSelectionState: void 0
      });
    }
    _replaceNotebookCellOutputItems(t, e, n) {
      t.changeOutputItems(e, !1, n) && this._pauseableEmitter.fire({
        rawEvents: [{
          kind: IP.OutputItem,
          index: this._cells.indexOf(t),
          outputId: e,
          outputItems: n,
          append: !1,
          transient: this.transientOptions.transientOutputs
        }],
        versionId: this.versionId,
        synchronous: !0,
        endSelectionState: void 0
      });
    }
    _moveCellToIdx(t, e, n, i, r, s, o, a) {
      r && this._operationManager.pushEditOperation(new WpI(this.uri, t, e, n, {
        moveCell: (c, u, d, h, p) => {
          this._moveCellToIdx(c, u, d, !0, !1, h, p, a);
        }
      }, s, o), s, o, this._alternativeVersionId, a), this._assertIndex(t), this._assertIndex(n);
      const l = this._cells.splice(t, e);
      return this._cells.splice(n, 0, ...l), this._pauseableEmitter.fire({
        rawEvents: [{
          kind: IP.Move,
          index: t,
          length: e,
          newIdx: n,
          cells: l,
          transient: !1
        }],
        versionId: this.versionId,
        synchronous: i,
        endSelectionState: o
      }), !0;
    }
    _assertIndex(t) {
      if (this._indexIsInvalid(t)) throw new Error(`model index out of range ${t}`);
    }
    _indexIsInvalid(t) {
      return t < 0 || t >= this._cells.length;
    }
    findNextMatch(t, e, n, i, r, s) {
      this._assertIndex(e.cellIndex);
      const a = new nRe(t, n, i, r).parseSearchRequest();
      if (!a) return null;
      let l = e.cellIndex,
        c = e.position,
        u = this._cells.length;
      for (; l < u;) {
        const d = this._cells[l],
          h = s && l === s.cellIndex && c.isBefore(s.position),
          p = new zt(c.lineNumber, c.column, h ? s.position.lineNumber : d.textBuffer.getLineCount(), h ? s.position.column : d.textBuffer.getLineMaxColumn(d.textBuffer.getLineCount())),
          f = d.textBuffer.findMatchesLineByLine(p, a, !1, 1);
        if (f.length > 0) return {
          cell: d,
          match: f[0]
        };
        if (h) break;
        l++, s && l >= this._cells.length && (l = 0, u = s.cellIndex + 1), c = new rr(1, 1);
      }
      return null;
    }
    findMatches(t, e, n, i) {
      const s = new nRe(t, e, n, i).parseSearchRequest();
      if (!s) return [];
      const o = [];
      for (const a of this._cells) {
        const l = new zt(1, 1, a.textBuffer.getLineCount(), a.textBuffer.getLineMaxColumn(a.textBuffer.getLineCount())),
          c = a.textBuffer.findMatchesLineByLine(l, s, !1, 1e3);
        c.length > 0 && o.push({
          cell: a,
          matches: c
        });
      }
      return o;
    }
  };
GXs = Ae([F(5, N8), F(6, ld), F(7, Dh), F(8, RVe), F(9, WVc)], GXs);
var vMb = class {
  constructor(t) {
    this.outputs = t;
  }
  getElements() {
    return this.outputs.map(t => sR(t.outputs.map(e => ({
      mime: e.mime,
      data: e.data
    }))));
  }
};
oU(), AIt(), WEt(), E(), WB(), PT(), Rr();
var _Mb = class {
    constructor(t) {
      this.value = new Set(t), this.defined = this.value.size > 0;
    }
    matches(t) {
      return t.some(e => this.value.has(e));
    }
  },
  XpI = class {
    constructor(t) {
      this.id = t.id, this.extensionId = t.extension.identifier, this.extensionLocation = t.extension.extensionLocation, this.isBuiltin = t.extension.isBuiltin, typeof t.entrypoint == "string" ? this.entrypoint = {
        extends: void 0,
        path: js(this.extensionLocation, t.entrypoint)
      } : this.entrypoint = {
        extends: t.entrypoint.extends,
        path: js(this.extensionLocation, t.entrypoint.path)
      }, this.displayName = t.displayName, this.mimeTypes = t.mimeTypes, this.mimeTypeGlobs = this.mimeTypes.map(e => ACe(e)), this.hardDependencies = new _Mb(t.dependencies ?? ip.empty()), this.optionalDependencies = new _Mb(t.optionalDependencies ?? ip.empty()), this.messaging = t.requiresMessaging ?? "never";
    }
    matchesWithoutKernel(t) {
      return this.matchesMimeTypeOnly(t) ? this.hardDependencies.defined ? 0 : this.optionalDependencies.defined ? 1 : 2 : 3;
    }
    matches(t, e) {
      return this.matchesMimeTypeOnly(t) ? this.hardDependencies.defined ? this.hardDependencies.matches(e) ? 0 : 3 : this.optionalDependencies.matches(e) ? 1 : 2 : 3;
    }
    matchesMimeTypeOnly(t) {
      return this.entrypoint.extends ? !1 : this.mimeTypeGlobs.some(e => e(t)) || this.mimeTypes.some(e => e === t);
    }
  },
  QpI = class {
    constructor(t) {
      this.type = t.type, this.entrypoint = js(t.extension.extensionLocation, t.entrypoint), this.extensionLocation = t.extension.extensionLocation, this.localResourceRoots = t.localResourceRoots.map(e => js(t.extension.extensionLocation, e));
    }
  };
E(), WB(), Gl(), oU();
var qXs = class Ioo {
  get selectors() {
    return this._selectors;
  }
  get options() {
    return this._options;
  }
  constructor(e) {
    this.extension = e.extension, this.id = e.id, this.displayName = e.displayName, this._selectors = e.selectors?.map(n => ({
      include: n.filenamePattern,
      exclude: n.excludeFileNamePattern || ""
    })) || e._selectors || [], this.priority = e.priority, this.providerDisplayName = e.providerDisplayName, this._options = {
      transientCellMetadata: {},
      transientDocumentMetadata: {},
      transientOutputs: !1,
      cellContentMetadata: {}
    };
  }
  update(e) {
    e.selectors && (this._selectors = e.selectors), e.options && (this._options = e.options);
  }
  matches(e) {
    return this.selectors?.some(n => Ioo.selectorMatches(n, e));
  }
  static selectorMatches(e, n) {
    if (typeof e == "string" && f$(e.toLowerCase(), Yu(n.fsPath).toLowerCase()) || tVt(e) && f$(e, Yu(n.fsPath).toLowerCase())) return !0;
    if (!J3k(e)) return !1;
    const i = e.include,
      r = e.exclude;
    return f$(i, Yu(n.fsPath).toLowerCase()) ? !(r && f$(r, Yu(n.fsPath).toLowerCase())) : !1;
  }
  static possibleFileEnding(e) {
    for (const n of e) {
      const i = Ioo._possibleFileEnding(n);
      if (i) return i;
    }
  }
  static _possibleFileEnding(e) {
    const n = /^.*(\.[a-zA-Z0-9_-]+)$/;
    let i;
    if (typeof e == "string") i = e;else if (tVt(e)) i = e.pattern;else if (e.include) return Ioo._possibleFileEnding(e.include);
    if (i) {
      const r = n.exec(i);
      if (r) return r[1];
    }
  }
};
Gqe(), LF(), id(), F$(), ds(), zp(), Nrs(), za(), E(), Sn(), Pm(), mT(), kt(), w3i(), AIt(), y_();
var ZpI = "multi-cell-notebook-diff-editor",
  bMb = class Ffy extends omt {
    static create(e, n, i, r, s, o) {
      const a = DG.getOrCreate(e, s, void 0, o),
        l = DG.getOrCreate(e, n, void 0, o);
      return e.createInstance(Ffy, i, r, a, l, o);
    }
  };
bMb.ID = "workbench.input.multiDiffNotebookInput";