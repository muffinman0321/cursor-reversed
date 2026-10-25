fde._handlePool = 0;
var Elt = fde;
T();
var Rlt = class {
  constructor(e, n, a, r) {
    this._documents = n, this._commands = a, this._uriTransformer = r, this._languageIds = [], this._handlePool = 0, this._ids = new Set(), this._proxy = e.getProxy(Te.MainThreadLanguages);
  }
  $acceptLanguageIds(e) {
    this._languageIds = e;
  }
  async getLanguages() {
    return this._languageIds.slice(0);
  }
  async changeLanguage(e, n) {
    await this._proxy.$changeLanguage(e, n);
    const a = this._documents.getDocumentData(e);
    if (!a) throw new Error(`document '${e.toString()}' NOT found`);
    return a.document;
  }
  async tokenAtPosition(e, n) {
    const a = e.version,
      r = hn.from(n),
      s = await this._proxy.$tokensAtPosition(e.uri, r),
      o = {
        type: pm.Other,
        range: e.getWordRangeAtPosition(n) ?? new Be(n.line, n.character, n.line, n.character)
      };
    if (!s) return o;
    const i = {
      range: se.to(s.range),
      type: $O.to(s.type)
    };
    return !i.range.contains(n) || a !== e.version ? o : i;
  }
  createLanguageStatusItem(e, n, a) {
    const r = this._handlePool++,
      s = this._proxy,
      o = this._ids,
      i = `${e.identifier.value}/${n}`;
    if (o.has(i)) throw new Error(`LanguageStatusItem with id '${n}' ALREADY exists`);
    o.add(i);
    const l = {
      selector: a,
      id: n,
      name: e.displayName ?? e.name,
      severity: k_.Information,
      command: void 0,
      text: "",
      detail: "",
      busy: !1
    };
    let m;
    const d = new ke(),
      u = () => {
        if (m?.dispose(), !o.has(i)) {
          console.warn(`LanguageStatusItem (${n}) from ${e.identifier.value} has been disposed and CANNOT be updated anymore`);
          return;
        }
        m = So(() => {
          d.clear(), this._proxy.$setLanguageStatus(r, {
            id: i,
            name: l.name ?? e.displayName ?? e.name,
            source: e.displayName ?? e.name,
            selector: Id.from(l.selector, this._uriTransformer),
            label: l.text,
            detail: l.detail ?? "",
            severity: l.severity === k_.Error ? na.Error : l.severity === k_.Warning ? na.Warning : na.Info,
            command: l.command && this._commands.toInternal(l.command, d),
            accessibilityInfo: l.accessibilityInformation,
            busy: l.busy
          });
        }, 0);
      },
      p = {
        dispose() {
          d.dispose(), m?.dispose(), s.$removeLanguageStatus(r), o.delete(i);
        },
        get id() {
          return l.id;
        },
        get name() {
          return l.name;
        },
        set name(_) {
          l.name = _, u();
        },
        get selector() {
          return l.selector;
        },
        set selector(_) {
          l.selector = _, u();
        },
        get text() {
          return l.text;
        },
        set text(_) {
          l.text = _, u();
        },
        set text2(_) {
          Q(e, "languageStatusText"), l.text = _, u();
        },
        get text2() {
          return Q(e, "languageStatusText"), l.text;
        },
        get detail() {
          return l.detail;
        },
        set detail(_) {
          l.detail = _, u();
        },
        get severity() {
          return l.severity;
        },
        set severity(_) {
          l.severity = _, u();
        },
        get accessibilityInformation() {
          return l.accessibilityInformation;
        },
        set accessibilityInformation(_) {
          l.accessibilityInformation = _, u();
        },
        get command() {
          return l.command;
        },
        set command(_) {
          l.command = _, u();
        },
        get busy() {
          return l.busy;
        },
        set busy(_) {
          l.busy = _, u();
        }
      };
    return u(), p;
  }
};
T();
function Slt(e) {
  return e && e.title;
}
var UG = class {
  constructor(e, n) {
    this._logService = n, this._proxy = e.getProxy(Te.MainThreadMessageService);
  }
  showMessage(e, n, a, r, s) {
    const o = {
      source: {
        identifier: e.identifier,
        label: e.displayName || e.name
      }
    };
    let i;
    typeof r == "string" || Slt(r) ? i = [r, ...s] : (o.modal = r?.modal, o.useCustom = r?.useCustom, o.detail = r?.detail, i = s), o.useCustom && Q(e, "resolvers");
    const l = [];
    let m = !1;
    for (let d = 0; d < i.length; d++) {
      const u = i[d];
      if (typeof u == "string") l.push({
        title: u,
        handle: d,
        isCloseAffordance: !1
      });else if (typeof u == "object") {
        const {
          title: p,
          isCloseAffordance: _
        } = u;
        l.push({
          title: p,
          isCloseAffordance: !!_,
          handle: d
        }), _ && (m ? this._logService.warn(`[${e.identifier}] Only one message item can have 'isCloseAffordance':`, u) : m = !0);
      } else this._logService.warn(`[${e.identifier}] Invalid message item:`, u);
    }
    return this._proxy.$showMessage(n, a, o, l).then(d => {
      if (typeof d == "number") return i[d];
    });
  }
};
UG = J([L(1, en)], UG), T(), T();
var ylt = 64,
  wG = class {
    constructor(e, n, a, r) {
      this.start = e, this.deletedCount = n, this.deletedItems = a, this.items = r;
    }
    asApiEvent() {
      return {
        range: new Uo(this.start, this.start + this.deletedCount),
        addedCells: this.items.map(e => e.apiCell),
        removedCells: this.deletedItems
      };
    }
  },
  LG = class {
    constructor(e, n, a) {
      this.notebook = e, this._extHostDocument = n, this._cellData = a, this.handle = a.handle, this.uri = A.revive(a.uri), this.cellKind = a.cellKind, this._outputs = a.outputs.map(Gi.to), this._internalMetadata = a.internalMetadata ?? {}, this._metadata = Object.freeze(a.metadata ?? {}), this._previousResult = Object.freeze(Dd.to(a.internalMetadata ?? {}));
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
          n = this._extHostDocument.getDocument(this.uri);
        if (!n) throw new Error(`MISSING extHostDocument for notebook cell: ${this.uri}`);
        const a = {
          get index() {
            return e.notebook.getCellIndex(e);
          },
          notebook: e.notebook.apiNotebook,
          kind: q_.to(this._cellData.cellKind),
          document: n.document,
          get mime() {
            return e._mime;
          },
          set mime(r) {
            e._mime = r;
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
        this._apiCell = Object.freeze(a);
      }
      return this._apiCell;
    }
    setOutputs(e) {
      this._outputs = e.map(Gi.to);
    }
    setOutputItems(e, n, a) {
      const r = a.map(wd.to),
        s = this._outputs.find(o => o.id === e);
      if (s && (n || (s.items.length = 0), s.items.push(...r), s.items.length > 1 && s.items.every(o => hq(o.mime)))) {
        const o = new Map(),
          i = [];
        s.items.forEach(l => {
          let m;
          o.has(l.mime) ? m = o.get(l.mime) : (m = [], o.set(l.mime, m), i.push(l.mime)), m.push(l.data);
        }), s.items.length = 0, i.forEach(l => {
          const m = AAe(o.get(l));
          s.items.push({
            mime: l,
            data: m.data.buffer
          });
        });
      }
    }
    setMetadata(e) {
      this._metadata = Object.freeze(e);
    }
    setInternalMetadata(e) {
      this._internalMetadata = e, this._previousResult = Object.freeze(Dd.to(e));
    }
    setMime(e) {}
    getMemoryEstimate(e) {
      let n = 0;
      for (let a = 0; a < this._outputs.length; a++) {
        if (e?.shouldContinue?.() === !1) return;
        const r = this._outputs[a];
        for (let s = 0; s < r.items.length; s++) {
          if (s % ylt === 0 && e?.shouldContinue?.() === !1) return;
          const o = r.items[s];
          n += o.data.byteLength;
        }
      }
      return n;
    }
  },
  Ede = class tTe {
    constructor(n, a, r, s, o) {
      this._proxy = n, this._textDocumentsAndEditors = a, this._textDocuments = r, this.uri = s, this.handle = tTe._handlePool++, this._cells = [], this._versionId = 0, this._isDirty = !1, this._disposed = !1, this._notebookType = o.viewType, this._metadata = Object.freeze(o.metadata ?? Object.create(null)), this._spliceNotebookCells([[0, 0, o.cells]], !0, void 0), this._versionId = o.versionId;
    }
    dispose() {
      this._disposed = !0;
    }
    get versionId() {
      return this._versionId;
    }
    get apiNotebook() {
      if (!this._notebook) {
        const n = this,
          a = {
            get uri() {
              return n.uri;
            },
            get version() {
              return n._versionId;
            },
            get notebookType() {
              return n._notebookType;
            },
            get isDirty() {
              return n._isDirty;
            },
            get isUntitled() {
              return n.uri.scheme === ue.untitled;
            },
            get isClosed() {
              return n._disposed;
            },
            get metadata() {
              return n._metadata;
            },
            get cellCount() {
              return n._cells.length;
            },
            cellAt(r) {
              return r = n._validateIndex(r), n._cells[r].apiCell;
            },
            getCells(r) {
              return (r ? n._getCells(r) : n._cells).map(o => o.apiCell);
            },
            save() {
              return n._save();
            },
            [Symbol.for("debug.description")]() {
              return `NotebookDocument(${this.uri.toString()})`;
            }
          };
        this._notebook = Object.freeze(a);
      }
      return this._notebook;
    }
    acceptDocumentPropertiesChanged(n) {
      n.metadata && (this._metadata = Object.freeze({
        ...this._metadata,
        ...n.metadata
      }));
    }
    acceptDirty(n) {
      this._isDirty = n;
    }
    acceptModelChanged(n, a, r) {
      this._versionId = n.versionId, this._isDirty = a, this.acceptDocumentPropertiesChanged({
        metadata: r
      });
      const s = {
          notebook: this.apiNotebook,
          metadata: r,
          cellChanges: [],
          contentChanges: []
        },
        o = [];
      for (const l of n.rawEvents) l.kind === Us.ModelChange ? this._spliceNotebookCells(l.changes, !1, s.contentChanges) : l.kind === Us.Move ? this._moveCells(l.index, l.length, l.newIdx, s.contentChanges) : l.kind === Us.Output ? (this._setCellOutputs(l.index, l.outputs), o.push({
        cell: this._cells[l.index].apiCell,
        outputs: this._cells[l.index].apiCell.outputs
      })) : l.kind === Us.OutputItem ? (this._setCellOutputItems(l.index, l.outputId, l.append, l.outputItems), o.push({
        cell: this._cells[l.index].apiCell,
        outputs: this._cells[l.index].apiCell.outputs
      })) : l.kind === Us.ChangeCellLanguage ? (this._changeCellLanguage(l.index, l.language), o.push({
        cell: this._cells[l.index].apiCell,
        document: this._cells[l.index].apiCell.document
      })) : l.kind === Us.ChangeCellContent ? o.push({
        cell: this._cells[l.index].apiCell,
        document: this._cells[l.index].apiCell.document
      }) : l.kind === Us.ChangeCellMime ? this._changeCellMime(l.index, l.mime) : l.kind === Us.ChangeCellMetadata ? (this._changeCellMetadata(l.index, l.metadata), o.push({
        cell: this._cells[l.index].apiCell,
        metadata: this._cells[l.index].apiCell.metadata
      })) : l.kind === Us.ChangeCellInternalMetadata && (this._changeCellInternalMetadata(l.index, l.internalMetadata), o.push({
        cell: this._cells[l.index].apiCell,
        executionSummary: this._cells[l.index].apiCell.executionSummary
      }));
      const i = new Map();
      for (let l = 0; l < o.length; l++) {
        const m = o[l],
          d = i.get(m.cell);
        if (d === void 0) {
          const u = s.cellChanges.push({
            document: void 0,
            executionSummary: void 0,
            metadata: void 0,
            outputs: void 0,
            ...m
          });
          i.set(m.cell, u - 1);
        } else s.cellChanges[d] = {
          ...s.cellChanges[d],
          ...m
        };
      }
      return Object.freeze(s), Object.freeze(s.cellChanges), Object.freeze(s.contentChanges), s;
    }
    _validateIndex(n) {
      return n = n | 0, n < 0 ? 0 : n >= this._cells.length ? this._cells.length - 1 : n;
    }
    _validateRange(n) {
      let a = n.start | 0,
        r = n.end | 0;
      return a < 0 && (a = 0), r > this._cells.length && (r = this._cells.length), n.with({
        start: a,
        end: r
      });
    }
    _getCells(n) {
      n = this._validateRange(n);
      const a = [];
      for (let r = n.start; r < n.end; r++) a.push(this._cells[r]);
      return a;
    }
    async _save() {
      return this._disposed ? Promise.reject(new Error("Notebook has been closed")) : this._proxy.$trySaveNotebook(this.uri);
    }
    getMemoryEstimate(n) {
      let a = 0;
      for (const r of this._cells) {
        if (n?.shouldContinue?.() === !1) return;
        const s = r.getMemoryEstimate(n);
        if (s === void 0) return;
        a += s;
      }
      return a;
    }
    _spliceNotebookCells(n, a, r) {
      if (this._disposed) return;
      const s = [],
        o = [],
        i = [];
      if (n.reverse().forEach(l => {
        const d = l[2].map(_ => {
            const g = new LG(this, this._textDocumentsAndEditors, _);
            return a || o.push(LG.asModelAddData(_)), g;
          }),
          u = new wG(l[0], l[1], [], d),
          p = this._cells.splice(l[0], l[1], ...d);
        for (const _ of p) i.push(_.uri), u.deletedItems.push(_.apiCell);
        s.push(u);
      }), this._textDocumentsAndEditors.acceptDocumentsAndEditorsDelta({
        addedDocuments: o,
        removedDocuments: i
      }), r) for (const l of s) r.push(l.asApiEvent());
    }
    _moveCells(n, a, r, s) {
      const o = this._cells.splice(n, a);
      this._cells.splice(r, 0, ...o);
      const i = [new wG(n, a, o.map(l => l.apiCell), []), new wG(r, 0, [], o)];
      for (const l of i) s.push(l.asApiEvent());
    }
    _setCellOutputs(n, a) {
      this._cells[n].setOutputs(a);
    }
    _setCellOutputItems(n, a, r, s) {
      this._cells[n].setOutputItems(a, r, s);
    }
    _changeCellLanguage(n, a) {
      const r = this._cells[n];
      r.apiCell.document.languageId !== a && this._textDocuments.$acceptModelLanguageChanged(r.uri, a);
    }
    _changeCellMime(n, a) {
      const r = this._cells[n];
      r.apiCell.mime = a;
    }
    _changeCellMetadata(n, a) {
      this._cells[n].setMetadata(a);
    }
    _changeCellInternalMetadata(n, a) {
      this._cells[n].setInternalMetadata(a);
    }
    getCellFromApiCell(n) {
      return this._cells.find(a => a.apiCell === n);
    }
    getCellFromIndex(n) {
      return this._cells[n];
    }
    getCell(n) {
      return this._cells.find(a => a.handle === n);
    }
    getCellIndex(n) {
      return this._cells.indexOf(n);
    }
  };
Ede._handlePool = 0;
var Clt = Ede;
T();
var Rde = class rTe {
  constructor(n, a, r, s, o, i, l) {
    this.id = n, this._proxy = a, this.notebookData = r, this._visibleRanges = s, this._selections = o, this._viewColumn = i, this.viewType = l, this._visible = !1;
  }
  get apiEditor() {
    if (!this._editor) {
      const n = this;
      this._editor = {
        get notebook() {
          return n.notebookData.apiNotebook;
        },
        get selection() {
          return n._selections[0];
        },
        set selection(a) {
          this.selections = [a];
        },
        get selections() {
          return n._selections;
        },
        set selections(a) {
          if (!Array.isArray(a) || !a.every(Uo.isNotebookRange)) throw Ze("selections");
          n._selections = a, n._trySetSelections(a);
        },
        get visibleRanges() {
          return n._visibleRanges;
        },
        revealRange(a, r) {
          n._proxy.$tryRevealRange(n.id, Hs.from(a), r ?? wO.Default);
        },
        get viewColumn() {
          return n._viewColumn;
        },
        get replOptions() {
          if (n.viewType === "repl") return {
            appendIndex: this.notebook.cellCount - 1
          };
        },
        [Symbol.for("debug.description")]() {
          return `NotebookEditor(${this.notebook.uri.toString()})`;
        }
      }, rTe.apiEditorsToExtHost.set(this._editor, this);
    }
    return this._editor;
  }
  get visible() {
    return this._visible;
  }
  _acceptVisibility(n) {
    this._visible = n;
  }
  _acceptVisibleRanges(n) {
    this._visibleRanges = n;
  }
  _acceptSelections(n) {
    this._selections = n;
  }
  _trySetSelections(n) {
    this._proxy.$trySetSelections(this.id, n.map(Hs.from));
  }
  _acceptViewColumn(n) {
    this._viewColumn = n;
  }
};
Rde.apiEditorsToExtHost = new WeakMap();
var GG = Rde;
T(), T(), T(), T();
var xG = class {
    constructor(e, n) {
      this.piece = e, this.color = n, this.size_left = 0, this.lf_left = 0, this.parent = this, this.left = this, this.right = this;
    }
    next() {
      if (this.right !== Oe) return BG(this.right);
      let e = this;
      for (; e.parent !== Oe && e.parent.left !== e;) e = e.parent;
      return e.parent === Oe ? Oe : e.parent;
    }
    prev() {
      if (this.left !== Oe) return Sde(this.left);
      let e = this;
      for (; e.parent !== Oe && e.parent.right !== e;) e = e.parent;
      return e.parent === Oe ? Oe : e.parent;
    }
    detach() {
      this.parent = null, this.left = null, this.right = null;
    }
  },
  Oe = new xG(null, 0);
Oe.parent = Oe, Oe.left = Oe, Oe.right = Oe, Oe.color = 0;
function BG(e) {
  for (; e.left !== Oe;) e = e.left;
  return e;
}
function Sde(e) {
  for (; e.right !== Oe;) e = e.right;
  return e;
}
function FG(e) {
  return e === Oe ? 0 : e.size_left + e.piece.length + FG(e.right);
}
function qG(e) {
  return e === Oe ? 0 : e.lf_left + e.piece.lineFeedCnt + qG(e.right);
}
function HG() {
  Oe.parent = Oe;
}
function ek(e, n) {
  const a = n.right;
  a.size_left += n.size_left + (n.piece ? n.piece.length : 0), a.lf_left += n.lf_left + (n.piece ? n.piece.lineFeedCnt : 0), n.right = a.left, a.left !== Oe && (a.left.parent = n), a.parent = n.parent, n.parent === Oe ? e.root = a : n.parent.left === n ? n.parent.left = a : n.parent.right = a, a.left = n, n.parent = a;
}
function nk(e, n) {
  const a = n.left;
  n.left = a.right, a.right !== Oe && (a.right.parent = n), a.parent = n.parent, n.size_left -= a.size_left + (a.piece ? a.piece.length : 0), n.lf_left -= a.lf_left + (a.piece ? a.piece.lineFeedCnt : 0), n.parent === Oe ? e.root = a : n === n.parent.right ? n.parent.right = a : n.parent.left = a, a.right = n, n.parent = a;
}
function kI(e, n) {
  let a, r;
  if (n.left === Oe ? (r = n, a = r.right) : n.right === Oe ? (r = n, a = r.left) : (r = BG(n.right), a = r.right), r === e.root) {
    e.root = a, a.color = 0, n.detach(), HG(), e.root.parent = Oe;
    return;
  }
  const s = r.color === 1;
  if (r === r.parent.left ? r.parent.left = a : r.parent.right = a, r === n ? (a.parent = r.parent, ak(e, a)) : (r.parent === n ? a.parent = r : a.parent = r.parent, ak(e, a), r.left = n.left, r.right = n.right, r.parent = n.parent, r.color = n.color, n === e.root ? e.root = r : n === n.parent.left ? n.parent.left = r : n.parent.right = r, r.left !== Oe && (r.left.parent = r), r.right !== Oe && (r.right.parent = r), r.size_left = n.size_left, r.lf_left = n.lf_left, ak(e, r)), n.detach(), a.parent.left === a) {
    const i = FG(a),
      l = qG(a);
    if (i !== a.parent.size_left || l !== a.parent.lf_left) {
      const m = i - a.parent.size_left,
        d = l - a.parent.lf_left;
      a.parent.size_left = i, a.parent.lf_left = l, Qo(e, a.parent, m, d);
    }
  }
  if (ak(e, a.parent), s) {
    HG();
    return;
  }
  let o;
  for (; a !== e.root && a.color === 0;) a === a.parent.left ? (o = a.parent.right, o.color === 1 && (o.color = 0, a.parent.color = 1, ek(e, a.parent), o = a.parent.right), o.left.color === 0 && o.right.color === 0 ? (o.color = 1, a = a.parent) : (o.right.color === 0 && (o.left.color = 0, o.color = 1, nk(e, o), o = a.parent.right), o.color = a.parent.color, a.parent.color = 0, o.right.color = 0, ek(e, a.parent), a = e.root)) : (o = a.parent.left, o.color === 1 && (o.color = 0, a.parent.color = 1, nk(e, a.parent), o = a.parent.left), o.left.color === 0 && o.right.color === 0 ? (o.color = 1, a = a.parent) : (o.left.color === 0 && (o.right.color = 0, o.color = 1, ek(e, o), o = a.parent.left), o.color = a.parent.color, a.parent.color = 0, o.left.color = 0, nk(e, a.parent), a = e.root));
  a.color = 0, HG();
}
function yde(e, n) {
  for (ak(e, n); n !== e.root && n.parent.color === 1;) if (n.parent === n.parent.parent.left) {
    const a = n.parent.parent.right;
    a.color === 1 ? (n.parent.color = 0, a.color = 0, n.parent.parent.color = 1, n = n.parent.parent) : (n === n.parent.right && (n = n.parent, ek(e, n)), n.parent.color = 0, n.parent.parent.color = 1, nk(e, n.parent.parent));
  } else {
    const a = n.parent.parent.left;
    a.color === 1 ? (n.parent.color = 0, a.color = 0, n.parent.parent.color = 1, n = n.parent.parent) : (n === n.parent.left && (n = n.parent, nk(e, n)), n.parent.color = 0, n.parent.parent.color = 1, ek(e, n.parent.parent));
  }
  e.root.color = 0;
}
function Qo(e, n, a, r) {
  for (; n !== e.root && n !== Oe;) n.parent.left === n && (n.parent.size_left += a, n.parent.lf_left += r), n = n.parent;
}
function ak(e, n) {
  let a = 0,
    r = 0;
  if (n !== e.root) {
    for (; n !== e.root && n === n.parent.right;) n = n.parent;
    if (n !== e.root) for (n = n.parent, a = FG(n.left) - n.size_left, r = qG(n.left) - n.lf_left, n.size_left += a, n.lf_left += r; n !== e.root && (a !== 0 || r !== 0);) n.parent.left === n && (n.parent.size_left += a, n.parent.lf_left += r), n = n.parent;
  }
}
var Zo = 65535;
function Cde(e) {
  let n;
  return e[e.length - 1] < 65536 ? n = new Uint16Array(e.length) : n = new Uint32Array(e.length), n.set(e, 0), n;
}
var Ilt = class {
  constructor(e, n, a, r, s) {
    this.lineStarts = e, this.cr = n, this.lf = a, this.crlf = r, this.isBasicASCII = s;
  }
};
function ei(e, n = !0) {
  const a = [0];
  let r = 1;
  for (let s = 0, o = e.length; s < o; s++) {
    const i = e.charCodeAt(s);
    i === te.CarriageReturn ? s + 1 < o && e.charCodeAt(s + 1) === te.LineFeed ? (a[r++] = s + 2, s++) : a[r++] = s + 1 : i === te.LineFeed && (a[r++] = s + 1);
  }
  return n ? Cde(a) : a;
}
function Alt(e, n) {
  e.length = 0, e[0] = 0;
  let a = 1,
    r = 0,
    s = 0,
    o = 0,
    i = !0;
  for (let m = 0, d = n.length; m < d; m++) {
    const u = n.charCodeAt(m);
    u === te.CarriageReturn ? m + 1 < d && n.charCodeAt(m + 1) === te.LineFeed ? (o++, e[a++] = m + 2, m++) : (r++, e[a++] = m + 1) : u === te.LineFeed ? (s++, e[a++] = m + 1) : i && u !== te.Tab && (u < 32 || u > 126) && (i = !1);
  }
  const l = new Ilt(Cde(e), r, s, o, i);
  return e.length = 0, l;
}