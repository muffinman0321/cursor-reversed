_ExtHostLanguageFeatures._handlePool = 0;
var ExtHostLanguageFeatures = _ExtHostLanguageFeatures,
  ExtHostLanguages = class {
    constructor(e, a, n, t) {
      this._documents = a, this._commands = n, this._uriTransformer = t, this._languageIds = [], this._handlePool = 0, this._ids = new Set(), this._proxy = e.getProxy(MainContext.MainThreadLanguages);
    }
    $acceptLanguageIds(e) {
      this._languageIds = e;
    }
    async getLanguages() {
      return this._languageIds.slice(0);
    }
    async changeLanguage(e, a) {
      await this._proxy.$changeLanguage(e, a);
      const n = this._documents.getDocumentData(e);
      if (!n) throw new Error(`document '${e.toString()}' NOT found`);
      return n.document;
    }
    async tokenAtPosition(e, a) {
      const n = e.version,
        t = Position3.from(a),
        s = await this._proxy.$tokensAtPosition(e.uri, t),
        r = {
          type: StandardTokenType2.Other,
          range: e.getWordRangeAtPosition(a) ?? new Range2(a.line, a.character, a.line, a.character)
        };
      if (!s) return r;
      const o = {
        range: Range3.to(s.range),
        type: TokenType.to(s.type)
      };
      return !o.range.contains(a) || n !== e.version ? r : o;
    }
    createLanguageStatusItem(e, a, n) {
      const t = this._handlePool++,
        s = this._proxy,
        r = this._ids,
        o = `${e.identifier.value}/${a}`;
      if (r.has(o)) throw new Error(`LanguageStatusItem with id '${a}' ALREADY exists`);
      r.add(o);
      const i = {
        selector: n,
        id: a,
        name: e.displayName ?? e.name,
        severity: LanguageStatusSeverity.Information,
        command: void 0,
        text: "",
        detail: "",
        busy: !1
      };
      let l;
      const m = new DisposableStore(),
        d = () => {
          if (l?.dispose(), !r.has(o)) {
            console.warn(`LanguageStatusItem (${a}) from ${e.identifier.value} has been disposed and CANNOT be updated anymore`);
            return;
          }
          l = disposableTimeout(() => {
            m.clear(), this._proxy.$setLanguageStatus(t, {
              id: o,
              name: i.name ?? e.displayName ?? e.name,
              source: e.displayName ?? e.name,
              selector: DocumentSelector.from(i.selector, this._uriTransformer),
              label: i.text,
              detail: i.detail ?? "",
              severity: i.severity === LanguageStatusSeverity.Error ? severity_default.Error : i.severity === LanguageStatusSeverity.Warning ? severity_default.Warning : severity_default.Info,
              command: i.command && this._commands.toInternal(i.command, m),
              accessibilityInfo: i.accessibilityInformation,
              busy: i.busy
            });
          }, 0);
        },
        c = {
          dispose() {
            m.dispose(), l?.dispose(), s.$removeLanguageStatus(t), r.delete(o);
          },
          get id() {
            return i.id;
          },
          get name() {
            return i.name;
          },
          set name(u) {
            i.name = u, d();
          },
          get selector() {
            return i.selector;
          },
          set selector(u) {
            i.selector = u, d();
          },
          get text() {
            return i.text;
          },
          set text(u) {
            i.text = u, d();
          },
          set text2(u) {
            checkProposedApiEnabled(e, "languageStatusText"), i.text = u, d();
          },
          get text2() {
            return checkProposedApiEnabled(e, "languageStatusText"), i.text;
          },
          get detail() {
            return i.detail;
          },
          set detail(u) {
            i.detail = u, d();
          },
          get severity() {
            return i.severity;
          },
          set severity(u) {
            i.severity = u, d();
          },
          get accessibilityInformation() {
            return i.accessibilityInformation;
          },
          set accessibilityInformation(u) {
            i.accessibilityInformation = u, d();
          },
          get command() {
            return i.command;
          },
          set command(u) {
            i.command = u, d();
          },
          get busy() {
            return i.busy;
          },
          set busy(u) {
            i.busy = u, d();
          }
        };
      return d(), c;
    }
  };
function isMessageItem(e) {
  return e && e.title;
}
var ExtHostMessageService = class {
  constructor(e, a) {
    this._logService = a, this._proxy = e.getProxy(MainContext.MainThreadMessageService);
  }
  showMessage(e, a, n, t, s) {
    const r = {
      source: {
        identifier: e.identifier,
        label: e.displayName || e.name
      }
    };
    let o;
    typeof t == "string" || isMessageItem(t) ? o = [t, ...s] : (r.modal = t?.modal, r.useCustom = t?.useCustom, r.detail = t?.detail, o = s), r.useCustom && checkProposedApiEnabled(e, "resolvers");
    const i = [];
    let l = !1;
    for (let m = 0; m < o.length; m++) {
      const d = o[m];
      if (typeof d == "string") i.push({
        title: d,
        handle: m,
        isCloseAffordance: !1
      });else if (typeof d == "object") {
        const {
          title: c,
          isCloseAffordance: u
        } = d;
        i.push({
          title: c,
          isCloseAffordance: !!u,
          handle: m
        }), u && (l ? this._logService.warn(`[${e.identifier}] Only one message item can have 'isCloseAffordance':`, d) : l = !0);
      } else this._logService.warn(`[${e.identifier}] Invalid message item:`, d);
    }
    return this._proxy.$showMessage(a, n, r, i).then(m => {
      if (typeof m == "number") return o[m];
    });
  }
};
ExtHostMessageService = __decorate([__param(1, ILogService)], ExtHostMessageService);
var NOTEBOOK_OUTPUT_ITEM_MEMORY_ESTIMATE_CHECK_INTERVAL = 64,
  RawContentChangeEvent = class {
    constructor(e, a, n, t) {
      this.start = e, this.deletedCount = a, this.deletedItems = n, this.items = t;
    }
    asApiEvent() {
      return {
        range: new NotebookRange(this.start, this.start + this.deletedCount),
        addedCells: this.items.map(e => e.apiCell),
        removedCells: this.deletedItems
      };
    }
  },
  ExtHostCell = class {
    constructor(e, a, n) {
      this.notebook = e, this._extHostDocument = a, this._cellData = n, this.handle = n.handle, this.uri = URI.revive(n.uri), this.cellKind = n.cellKind, this._outputs = n.outputs.map(NotebookCellOutput2.to), this._internalMetadata = n.internalMetadata ?? {}, this._metadata = Object.freeze(n.metadata ?? {}), this._previousResult = Object.freeze(NotebookCellExecutionSummary.to(n.internalMetadata ?? {}));
    }
    static asModelAddData(e) {
      return {
        EOL: e.eol,
        lines: e.source,
        languageId: e.language,
        uri: e.uri,
        isDirty: !1,
        versionId: 1,
        encoding: "utf8"
      };
    }
    get internalMetadata() {
      return this._internalMetadata;
    }
    get apiCell() {
      if (!this._apiCell) {
        const e = this,
          a = this._extHostDocument.getDocument(this.uri);
        if (!a) throw new Error(`MISSING extHostDocument for notebook cell: ${this.uri}`);
        const n = {
          get index() {
            return e.notebook.getCellIndex(e);
          },
          notebook: e.notebook.apiNotebook,
          kind: NotebookCellKind2.to(this._cellData.cellKind),
          document: a.document,
          get mime() {
            return e._mime;
          },
          set mime(t) {
            e._mime = t;
          },
          get outputs() {
            return e._outputs.slice(0);
          },
          get metadata() {
            return e._metadata;
          },
          get executionSummary() {
            return e._previousResult;
          }
        };
        this._apiCell = Object.freeze(n);
      }
      return this._apiCell;
    }
    setOutputs(e) {
      this._outputs = e.map(NotebookCellOutput2.to);
    }
    setOutputItems(e, a, n) {
      const t = n.map(NotebookCellOutputItem2.to),
        s = this._outputs.find(r => r.id === e);
      if (s && (a || (s.items.length = 0), s.items.push(...t), s.items.length > 1 && s.items.every(r => isTextStreamMime(r.mime)))) {
        const r = new Map(),
          o = [];
        s.items.forEach(i => {
          let l;
          r.has(i.mime) ? l = r.get(i.mime) : (l = [], r.set(i.mime, l), o.push(i.mime)), l.push(i.data);
        }), s.items.length = 0, o.forEach(i => {
          const l = compressOutputItemStreams(r.get(i));
          s.items.push({
            mime: i,
            data: l.data.buffer
          });
        });
      }
    }
    setMetadata(e) {
      this._metadata = Object.freeze(e);
    }
    setInternalMetadata(e) {
      this._internalMetadata = e, this._previousResult = Object.freeze(NotebookCellExecutionSummary.to(e));
    }
    setMime(e) {}
    getMemoryEstimate(e) {
      let a = 0;
      for (let n = 0; n < this._outputs.length; n++) {
        if (e?.shouldContinue?.() === !1) return;
        const t = this._outputs[n];
        for (let s = 0; s < t.items.length; s++) {
          if (s % NOTEBOOK_OUTPUT_ITEM_MEMORY_ESTIMATE_CHECK_INTERVAL === 0 && e?.shouldContinue?.() === !1) return;
          const r = t.items[s];
          a += r.data.byteLength;
        }
      }
      return a;
    }
  },
  _ExtHostNotebookDocument = class Ps {
    constructor(a, n, t, s, r) {
      this._proxy = a, this._textDocumentsAndEditors = n, this._textDocuments = t, this.uri = s, this.handle = Ps._handlePool++, this._cells = [], this._versionId = 0, this._isDirty = !1, this._disposed = !1, this._notebookType = r.viewType, this._metadata = Object.freeze(r.metadata ?? Object.create(null)), this._spliceNotebookCells([[0, 0, r.cells]], !0, void 0), this._versionId = r.versionId;
    }
    dispose() {
      this._disposed = !0;
    }
    get versionId() {
      return this._versionId;
    }
    get apiNotebook() {
      if (!this._notebook) {
        const a = this,
          n = {
            get uri() {
              return a.uri;
            },
            get version() {
              return a._versionId;
            },
            get notebookType() {
              return a._notebookType;
            },
            get isDirty() {
              return a._isDirty;
            },
            get isUntitled() {
              return a.uri.scheme === Schemas.untitled;
            },
            get isClosed() {
              return a._disposed;
            },
            get metadata() {
              return a._metadata;
            },
            get cellCount() {
              return a._cells.length;
            },
            cellAt(t) {
              return t = a._validateIndex(t), a._cells[t].apiCell;
            },
            getCells(t) {
              return (t ? a._getCells(t) : a._cells).map(r => r.apiCell);
            },
            save() {
              return a._save();
            },
            [Symbol.for("debug.description")]() {
              return `NotebookDocument(${this.uri.toString()})`;
            }
          };
        this._notebook = Object.freeze(n);
      }
      return this._notebook;
    }
    acceptDocumentPropertiesChanged(a) {
      a.metadata && (this._metadata = Object.freeze({
        ...this._metadata,
        ...a.metadata
      }));
    }
    acceptDirty(a) {
      this._isDirty = a;
    }
    acceptModelChanged(a, n, t) {
      this._versionId = a.versionId, this._isDirty = n, this.acceptDocumentPropertiesChanged({
        metadata: t
      });
      const s = {
          notebook: this.apiNotebook,
          metadata: t,
          cellChanges: [],
          contentChanges: []
        },
        r = [];
      for (const i of a.rawEvents) i.kind === NotebookCellsChangeType.ModelChange ? this._spliceNotebookCells(i.changes, !1, s.contentChanges) : i.kind === NotebookCellsChangeType.Move ? this._moveCells(i.index, i.length, i.newIdx, s.contentChanges) : i.kind === NotebookCellsChangeType.Output ? (this._setCellOutputs(i.index, i.outputs), r.push({
        cell: this._cells[i.index].apiCell,
        outputs: this._cells[i.index].apiCell.outputs
      })) : i.kind === NotebookCellsChangeType.OutputItem ? (this._setCellOutputItems(i.index, i.outputId, i.append, i.outputItems), r.push({
        cell: this._cells[i.index].apiCell,
        outputs: this._cells[i.index].apiCell.outputs
      })) : i.kind === NotebookCellsChangeType.ChangeCellLanguage ? (this._changeCellLanguage(i.index, i.language), r.push({
        cell: this._cells[i.index].apiCell,
        document: this._cells[i.index].apiCell.document
      })) : i.kind === NotebookCellsChangeType.ChangeCellContent ? r.push({
        cell: this._cells[i.index].apiCell,
        document: this._cells[i.index].apiCell.document
      }) : i.kind === NotebookCellsChangeType.ChangeCellMime ? this._changeCellMime(i.index, i.mime) : i.kind === NotebookCellsChangeType.ChangeCellMetadata ? (this._changeCellMetadata(i.index, i.metadata), r.push({
        cell: this._cells[i.index].apiCell,
        metadata: this._cells[i.index].apiCell.metadata
      })) : i.kind === NotebookCellsChangeType.ChangeCellInternalMetadata && (this._changeCellInternalMetadata(i.index, i.internalMetadata), r.push({
        cell: this._cells[i.index].apiCell,
        executionSummary: this._cells[i.index].apiCell.executionSummary
      }));
      const o = new Map();
      for (let i = 0; i < r.length; i++) {
        const l = r[i],
          m = o.get(l.cell);
        if (m === void 0) {
          const d = s.cellChanges.push({
            document: void 0,
            executionSummary: void 0,
            metadata: void 0,
            outputs: void 0,
            ...l
          });
          o.set(l.cell, d - 1);
        } else s.cellChanges[m] = {
          ...s.cellChanges[m],
          ...l
        };
      }
      return Object.freeze(s), Object.freeze(s.cellChanges), Object.freeze(s.contentChanges), s;
    }
    _validateIndex(a) {
      return a = a | 0, a < 0 ? 0 : a >= this._cells.length ? this._cells.length - 1 : a;
    }
    _validateRange(a) {
      let n = a.start | 0,
        t = a.end | 0;
      return n < 0 && (n = 0), t > this._cells.length && (t = this._cells.length), a.with({
        start: n,
        end: t
      });
    }
    _getCells(a) {
      a = this._validateRange(a);
      const n = [];
      for (let t = a.start; t < a.end; t++) n.push(this._cells[t]);
      return n;
    }
    async _save() {
      return this._disposed ? Promise.reject(new Error("Notebook has been closed")) : this._proxy.$trySaveNotebook(this.uri);
    }
    getMemoryEstimate(a) {
      let n = 0;
      for (const t of this._cells) {
        if (a?.shouldContinue?.() === !1) return;
        const s = t.getMemoryEstimate(a);
        if (s === void 0) return;
        n += s;
      }
      return n;
    }
    _spliceNotebookCells(a, n, t) {
      if (this._disposed) return;
      const s = [],
        r = [],
        o = [];
      if (a.reverse().forEach(i => {
        const m = i[2].map(u => {
            const _ = new ExtHostCell(this, this._textDocumentsAndEditors, u);
            return n || r.push(ExtHostCell.asModelAddData(u)), _;
          }),
          d = new RawContentChangeEvent(i[0], i[1], [], m),
          c = this._cells.splice(i[0], i[1], ...m);
        for (const u of c) o.push(u.uri), d.deletedItems.push(u.apiCell);
        s.push(d);
      }), this._textDocumentsAndEditors.acceptDocumentsAndEditorsDelta({
        addedDocuments: r,
        removedDocuments: o
      }), t) for (const i of s) t.push(i.asApiEvent());
    }
    _moveCells(a, n, t, s) {
      const r = this._cells.splice(a, n);
      this._cells.splice(t, 0, ...r);
      const o = [new RawContentChangeEvent(a, n, r.map(i => i.apiCell), []), new RawContentChangeEvent(t, 0, [], r)];
      for (const i of o) s.push(i.asApiEvent());
    }
    _setCellOutputs(a, n) {
      this._cells[a].setOutputs(n);
    }
    _setCellOutputItems(a, n, t, s) {
      this._cells[a].setOutputItems(n, t, s);
    }
    _changeCellLanguage(a, n) {
      const t = this._cells[a];
      t.apiCell.document.languageId !== n && this._textDocuments.$acceptModelLanguageChanged(t.uri, n);
    }
    _changeCellMime(a, n) {
      const t = this._cells[a];
      t.apiCell.mime = n;
    }
    _changeCellMetadata(a, n) {
      this._cells[a].setMetadata(n);
    }
    _changeCellInternalMetadata(a, n) {
      this._cells[a].setInternalMetadata(n);
    }
    getCellFromApiCell(a) {
      return this._cells.find(n => n.apiCell === a);
    }
    getCellFromIndex(a) {
      return this._cells[a];
    }
    getCell(a) {
      return this._cells.find(n => n.handle === a);
    }
    getCellIndex(a) {
      return this._cells.indexOf(a);
    }
  };
_ExtHostNotebookDocument._handlePool = 0;
var ExtHostNotebookDocument = _ExtHostNotebookDocument,
  _ExtHostNotebookEditor = class bs {
    constructor(a, n, t, s, r, o, i) {
      this.id = a, this._proxy = n, this.notebookData = t, this._visibleRanges = s, this._selections = r, this._viewColumn = o, this.viewType = i, this._visible = !1;
    }
    get apiEditor() {
      if (!this._editor) {
        const a = this;
        this._editor = {
          get notebook() {
            return a.notebookData.apiNotebook;
          },
          get selection() {
            return a._selections[0];
          },
          set selection(n) {
            this.selections = [n];
          },
          get selections() {
            return a._selections;
          },
          set selections(n) {
            if (!Array.isArray(n) || !n.every(NotebookRange.isNotebookRange)) throw illegalArgument("selections");
            a._selections = n, a._trySetSelections(n);
          },
          get visibleRanges() {
            return a._visibleRanges;
          },
          revealRange(n, t) {
            a._proxy.$tryRevealRange(a.id, NotebookRange2.from(n), t ?? NotebookEditorRevealType.Default);
          },
          get viewColumn() {
            return a._viewColumn;
          },
          get replOptions() {
            if (a.viewType === "repl") return {
              appendIndex: this.notebook.cellCount - 1
            };
          },
          [Symbol.for("debug.description")]() {
            return `NotebookEditor(${this.notebook.uri.toString()})`;
          }
        }, bs.apiEditorsToExtHost.set(this._editor, this);
      }
      return this._editor;
    }
    get visible() {
      return this._visible;
    }
    _acceptVisibility(a) {
      this._visible = a;
    }
    _acceptVisibleRanges(a) {
      this._visibleRanges = a;
    }
    _acceptSelections(a) {
      this._selections = a;
    }
    _trySetSelections(a) {
      this._proxy.$trySetSelections(this.id, a.map(NotebookRange2.from));
    }
    _acceptViewColumn(a) {
      this._viewColumn = a;
    }
  };
_ExtHostNotebookEditor.apiEditorsToExtHost = new WeakMap();
var ExtHostNotebookEditor = _ExtHostNotebookEditor,
  TreeNode = class {
    constructor(e, a) {
      this.piece = e, this.color = a, this.size_left = 0, this.lf_left = 0, this.parent = this, this.left = this, this.right = this;
    }
    next() {
      if (this.right !== SENTINEL) return leftest(this.right);
      let e = this;
      for (; e.parent !== SENTINEL && e.parent.left !== e;) e = e.parent;
      return e.parent === SENTINEL ? SENTINEL : e.parent;
    }
    prev() {
      if (this.left !== SENTINEL) return righttest(this.left);
      let e = this;
      for (; e.parent !== SENTINEL && e.parent.right !== e;) e = e.parent;
      return e.parent === SENTINEL ? SENTINEL : e.parent;
    }
    detach() {
      this.parent = null, this.left = null, this.right = null;
    }
  },
  SENTINEL = new TreeNode(null, 0);
SENTINEL.parent = SENTINEL, SENTINEL.left = SENTINEL, SENTINEL.right = SENTINEL, SENTINEL.color = 0;
function leftest(e) {
  for (; e.left !== SENTINEL;) e = e.left;
  return e;
}
function righttest(e) {
  for (; e.right !== SENTINEL;) e = e.right;
  return e;
}
function calculateSize(e) {
  return e === SENTINEL ? 0 : e.size_left + e.piece.length + calculateSize(e.right);
}
function calculateLF(e) {
  return e === SENTINEL ? 0 : e.lf_left + e.piece.lineFeedCnt + calculateLF(e.right);
}
function resetSentinel() {
  SENTINEL.parent = SENTINEL;
}
function leftRotate2(e, a) {
  const n = a.right;
  n.size_left += a.size_left + (a.piece ? a.piece.length : 0), n.lf_left += a.lf_left + (a.piece ? a.piece.lineFeedCnt : 0), a.right = n.left, n.left !== SENTINEL && (n.left.parent = a), n.parent = a.parent, a.parent === SENTINEL ? e.root = n : a.parent.left === a ? a.parent.left = n : a.parent.right = n, n.left = a, a.parent = n;
}
function rightRotate(e, a) {
  const n = a.left;
  a.left = n.right, n.right !== SENTINEL && (n.right.parent = a), n.parent = a.parent, a.size_left -= n.size_left + (n.piece ? n.piece.length : 0), a.lf_left -= n.lf_left + (n.piece ? n.piece.lineFeedCnt : 0), a.parent === SENTINEL ? e.root = n : a === a.parent.right ? a.parent.right = n : a.parent.left = n, n.right = a, a.parent = n;
}
function rbDelete(e, a) {
  let n, t;
  if (a.left === SENTINEL ? (t = a, n = t.right) : a.right === SENTINEL ? (t = a, n = t.left) : (t = leftest(a.right), n = t.right), t === e.root) {
    e.root = n, n.color = 0, a.detach(), resetSentinel(), e.root.parent = SENTINEL;
    return;
  }
  const s = t.color === 1;
  if (t === t.parent.left ? t.parent.left = n : t.parent.right = n, t === a ? (n.parent = t.parent, recomputeTreeMetadata(e, n)) : (t.parent === a ? n.parent = t : n.parent = t.parent, recomputeTreeMetadata(e, n), t.left = a.left, t.right = a.right, t.parent = a.parent, t.color = a.color, a === e.root ? e.root = t : a === a.parent.left ? a.parent.left = t : a.parent.right = t, t.left !== SENTINEL && (t.left.parent = t), t.right !== SENTINEL && (t.right.parent = t), t.size_left = a.size_left, t.lf_left = a.lf_left, recomputeTreeMetadata(e, t)), a.detach(), n.parent.left === n) {
    const o = calculateSize(n),
      i = calculateLF(n);
    if (o !== n.parent.size_left || i !== n.parent.lf_left) {
      const l = o - n.parent.size_left,
        m = i - n.parent.lf_left;
      n.parent.size_left = o, n.parent.lf_left = i, updateTreeMetadata(e, n.parent, l, m);
    }
  }
  if (recomputeTreeMetadata(e, n.parent), s) {
    resetSentinel();
    return;
  }
  let r;
  for (; n !== e.root && n.color === 0;) n === n.parent.left ? (r = n.parent.right, r.color === 1 && (r.color = 0, n.parent.color = 1, leftRotate2(e, n.parent), r = n.parent.right), r.left.color === 0 && r.right.color === 0 ? (r.color = 1, n = n.parent) : (r.right.color === 0 && (r.left.color = 0, r.color = 1, rightRotate(e, r), r = n.parent.right), r.color = n.parent.color, n.parent.color = 0, r.right.color = 0, leftRotate2(e, n.parent), n = e.root)) : (r = n.parent.left, r.color === 1 && (r.color = 0, n.parent.color = 1, rightRotate(e, n.parent), r = n.parent.left), r.left.color === 0 && r.right.color === 0 ? (r.color = 1, n = n.parent) : (r.left.color === 0 && (r.right.color = 0, r.color = 1, leftRotate2(e, r), r = n.parent.left), r.color = n.parent.color, n.parent.color = 0, r.left.color = 0, rightRotate(e, n.parent), n = e.root));
  n.color = 0, resetSentinel();
}
function fixInsert(e, a) {
  for (recomputeTreeMetadata(e, a); a !== e.root && a.parent.color === 1;) if (a.parent === a.parent.parent.left) {
    const n = a.parent.parent.right;
    n.color === 1 ? (a.parent.color = 0, n.color = 0, a.parent.parent.color = 1, a = a.parent.parent) : (a === a.parent.right && (a = a.parent, leftRotate2(e, a)), a.parent.color = 0, a.parent.parent.color = 1, rightRotate(e, a.parent.parent));
  } else {
    const n = a.parent.parent.left;
    n.color === 1 ? (a.parent.color = 0, n.color = 0, a.parent.parent.color = 1, a = a.parent.parent) : (a === a.parent.left && (a = a.parent, rightRotate(e, a)), a.parent.color = 0, a.parent.parent.color = 1, leftRotate2(e, a.parent.parent));
  }
  e.root.color = 0;
}
function updateTreeMetadata(e, a, n, t) {
  for (; a !== e.root && a !== SENTINEL;) a.parent.left === a && (a.parent.size_left += n, a.parent.lf_left += t), a = a.parent;
}
function recomputeTreeMetadata(e, a) {
  let n = 0,
    t = 0;
  if (a !== e.root) {
    for (; a !== e.root && a === a.parent.right;) a = a.parent;
    if (a !== e.root) for (a = a.parent, n = calculateSize(a.left) - a.size_left, t = calculateLF(a.left) - a.lf_left, a.size_left += n, a.lf_left += t; a !== e.root && (n !== 0 || t !== 0);) a.parent.left === a && (a.parent.size_left += n, a.parent.lf_left += t), a = a.parent;
  }
}
var AverageBufferSize = 65535;
function createUintArray(e) {
  let a;
  return e[e.length - 1] < 65536 ? a = new Uint16Array(e.length) : a = new Uint32Array(e.length), a.set(e, 0), a;
}
var LineStarts = class {
  constructor(e, a, n, t, s) {
    this.lineStarts = e, this.cr = a, this.lf = n, this.crlf = t, this.isBasicASCII = s;
  }
};
function createLineStartsFast(e, a = !0) {
  const n = [0];
  let t = 1;
  for (let s = 0, r = e.length; s < r; s++) {
    const o = e.charCodeAt(s);
    o === CharCode.CarriageReturn ? s + 1 < r && e.charCodeAt(s + 1) === CharCode.LineFeed ? (n[t++] = s + 2, s++) : n[t++] = s + 1 : o === CharCode.LineFeed && (n[t++] = s + 1);
  }
  return a ? createUintArray(n) : n;
}
function createLineStarts(e, a) {
  e.length = 0, e[0] = 0;
  let n = 1,
    t = 0,
    s = 0,
    r = 0,
    o = !0;
  for (let l = 0, m = a.length; l < m; l++) {
    const d = a.charCodeAt(l);
    d === CharCode.CarriageReturn ? l + 1 < m && a.charCodeAt(l + 1) === CharCode.LineFeed ? (r++, e[n++] = l + 2, l++) : (t++, e[n++] = l + 1) : d === CharCode.LineFeed ? (s++, e[n++] = l + 1) : o && d !== CharCode.Tab && (d < 32 || d > 126) && (o = !1);
  }
  const i = new LineStarts(createUintArray(e), t, s, r, o);
  return e.length = 0, i;
}