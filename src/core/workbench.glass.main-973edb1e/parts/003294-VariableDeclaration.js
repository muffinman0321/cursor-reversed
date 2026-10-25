var Bzs = class extends ffb {
    constructor(t, e, n, i, r) {
      super(t.parent, e, n, i, !1), this._cellParent = t, this._id = xBc + this._parent.resource.toString() + ">" + this._cellParent.cellIndex + (r ? "_" + r : "") + "_" + this.notebookMatchTypeString() + this._range + this.getMatchString(), this._webviewIndex = r;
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
  gfb = class {
    constructor(t, e, n) {
      this._parent = t, this._cell = e, this._cellIndex = n, this._contentMatches = new Map(), this._webviewMatches = new Map(), this._context = new Map();
    }
    hasCellViewModel() {
      return !(this._cell instanceof ZSE);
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
    remove(t) {
      Array.isArray(t) || (t = [t]);
      for (const e of t) this._contentMatches.delete(e.id()), this._webviewMatches.delete(e.id());
    }
    clearAllMatches() {
      this._contentMatches.clear(), this._webviewMatches.clear();
    }
    addContentMatches(t) {
      vfb(t, this).forEach(n => {
        this._contentMatches.set(n.id(), n);
      }), this.addContext(t);
    }
    addContext(t) {
      this.cell && this.cell.resolveTextModel().then(e => {
        MBc(t, e, this.parent.parent().query).filter(r => !sRn(r)).map(r => ({
          ...r,
          lineNumber: r.lineNumber + 1
        })).forEach(r => {
          this._context.set(r.lineNumber, r.text);
        });
      });
    }
    addWebviewMatches(t) {
      vfb(t, this).forEach(n => {
        this._webviewMatches.set(n.id(), n);
      });
    }
    setCellModel(t) {
      this._cell = t;
    }
    get parent() {
      return this._parent;
    }
    get id() {
      return this._cell?.id ?? `${PBc}${this.cellIndex}`;
    }
    get cellIndex() {
      return this._cellIndex;
    }
    get cell() {
      return this._cell;
    }
  },
  Uzs = class extends c3t {
    constructor(t, e, n, i, r, s, o, a, l, c, u) {
      super(t, e, n, i, r, s, a, l, c), this.searchInstanceID = o, this.notebookEditorService = u, this._notebookEditorWidget = null, this._editorWidgetListener = this._register(new ei()), this._cellMatches = new Map(), this._notebookUpdateScheduler = new Wu(this.updateMatchesForEditorWidget.bind(this), 250);
    }
    get cellContext() {
      const t = new Map();
      return this._cellMatches.forEach(e => {
        t.set(e.id, e.context);
      }), t;
    }
    getCellMatch(t) {
      return this._cellMatches.get(t);
    }
    addCellMatch(t) {
      const e = new gfb(this, DBc(t) ? t.cell : void 0, t.index);
      this._cellMatches.set(e.id, e), this.addWebviewMatchesToCell(e.id, t.webviewResults), this.addContentMatchesToCell(e.id, t.contentResults);
    }
    addWebviewMatchesToCell(t, e) {
      const n = this.getCellMatch(t);
      n !== void 0 && n.addWebviewMatches(e);
    }
    addContentMatchesToCell(t, e) {
      const n = this.getCellMatch(t);
      n !== void 0 && n.addContentMatches(e);
    }
    revealCellRange(t, e) {
      !this._notebookEditorWidget || !t.cell || (t.webviewIndex !== void 0 ? this._notebookEditorWidget.getCellIndex(t.cell) !== void 0 && this._notebookEditorWidget.revealCellOffsetInCenter(t.cell, e ?? 0) : (t.cell.updateEditState(t.cell.getEditState(), "focusNotebookCell"), this._notebookEditorWidget.setCellEditorSelection(t.cell, t.range()), this._notebookEditorWidget.revealRangeInCenterIfOutsideViewportAsync(t.cell, t.range())));
    }
    bindNotebookEditorWidget(t) {
      this._notebookEditorWidget !== t && (this._notebookEditorWidget = t, this._editorWidgetListener.value = this._notebookEditorWidget.textModel?.onDidChangeContent(e => {
        e.rawEvents.some(n => n.kind === IP.ChangeCellContent || n.kind === IP.ModelChange) && this._notebookUpdateScheduler.schedule();
      }), this._addNotebookHighlights());
    }
    unbindNotebookEditorWidget(t) {
      t && this._notebookEditorWidget !== t || (this._notebookEditorWidget && (this._notebookUpdateScheduler.cancel(), this._editorWidgetListener.clear()), this._removeNotebookHighlights(), this._notebookEditorWidget = null);
    }
    updateNotebookHighlights() {
      this.parent().showHighlights ? (this._addNotebookHighlights(), this.setNotebookFindMatchDecorationsUsingCellMatches(Array.from(this._cellMatches.values()))) : this._removeNotebookHighlights();
    }
    _addNotebookHighlights() {
      this._notebookEditorWidget && (this._findMatchDecorationModel?.stopWebviewFind(), this._findMatchDecorationModel?.dispose(), this._findMatchDecorationModel = new hfb(this._notebookEditorWidget, this.searchInstanceID), this._selectedMatch instanceof Bzs && this.highlightCurrentFindMatchDecoration(this._selectedMatch));
    }
    _removeNotebookHighlights() {
      this._findMatchDecorationModel && (this._findMatchDecorationModel?.stopWebviewFind(), this._findMatchDecorationModel?.dispose(), this._findMatchDecorationModel = void 0);
    }
    updateNotebookMatches(t, e) {
      if (!this._notebookEditorWidget) return;
      const n = new Map(this._cellMatches);
      this._notebookEditorWidget.getId() !== this._lastEditorWidgetIdForUpdate && (this._cellMatches.clear(), this._lastEditorWidgetIdForUpdate = this._notebookEditorWidget.getId()), t.forEach(i => {
        let r = this._cellMatches.get(i.cell.id);
        if (this._notebookEditorWidget && !r) {
          const o = this._notebookEditorWidget.getCellIndex(i.cell),
            a = n.get(`${PBc}${o}`);
          a && (a.setCellModel(i.cell), a.clearAllMatches(), r = a);
        }
        r?.clearAllMatches();
        const s = r ?? new gfb(this, i.cell, i.index);
        s.addContentMatches(ekE(i.contentMatches, i.cell)), s.addWebviewMatches(tkE(i.webviewMatches)), this._cellMatches.set(s.id, s);
      }), this._findMatchDecorationModel?.setAllFindMatchesDecorations(t), this._selectedMatch instanceof Bzs && this.highlightCurrentFindMatchDecoration(this._selectedMatch), this._onChange.fire({
        forceUpdateModel: e
      });
    }
    setNotebookFindMatchDecorationsUsingCellMatches(t) {
      if (!this._findMatchDecorationModel) return;
      const e = xm(t.map(n => {
        const i = xm(n.webviewMatches.map(s => {
          if (s.webviewIndex) return {
            index: s.webviewIndex
          };
        }));
        if (!n.cell) return;
        const r = n.contentMatches.map(s => new b_n(s.range(), [s.text()]));
        return new QSE(n.cell, n.cellIndex, r, i);
      }));
      try {
        this._findMatchDecorationModel.setAllFindMatchesDecorations(e);
      } catch {}
    }
    async updateMatchesForEditorWidget() {
      if (!this._notebookEditorWidget) return;
      this._textMatches = new Map();
      const t = this._query.isWordMatch && this._query.wordSeparators ? this._query.wordSeparators : null,
        e = await this._notebookEditorWidget.find(this._query.pattern, {
          regex: this._query.isRegExp,
          wholeWord: this._query.isWordMatch,
          caseSensitive: this._query.isCaseSensitive,
          wordSeparators: t ?? void 0,
          includeMarkupInput: this._query.notebookInfo?.isInNotebookMarkdownInput,
          includeMarkupPreview: this._query.notebookInfo?.isInNotebookMarkdownPreview,
          includeCodeInput: this._query.notebookInfo?.isInNotebookCellInput,
          includeOutput: this._query.notebookInfo?.isInNotebookCellOutput
        }, Qs.None, !1, !0, this.searchInstanceID);
      this.updateNotebookMatches(e, !0);
    }
    async showMatch(t) {
      const e = await this.highlightCurrentFindMatchDecoration(t);
      this.setSelectedMatch(t), this.revealCellRange(t, e);
    }
    async highlightCurrentFindMatchDecoration(t) {
      return !this._findMatchDecorationModel || !t.cell ? null : t.webviewIndex === void 0 ? this._findMatchDecorationModel.highlightCurrentFindMatchDecorationInCell(t.cell, t.range()) : this._findMatchDecorationModel.highlightCurrentFindMatchDecorationInWebview(t.cell, t.webviewIndex);
    }
    matches() {
      const t = Array.from(this._cellMatches.values()).flatMap(e => e.matches());
      return [...super.matches(), ...t];
    }
    removeMatch(t) {
      t instanceof Bzs ? (t.cellParent.remove(t), t.cellParent.matches().length === 0 && this._cellMatches.delete(t.cellParent.id), this.isMatchSelected(t) ? (this.setSelectedMatch(null), this._findMatchDecorationModel?.clearCurrentFindMatchDecoration()) : this.updateHighlights(), this.setNotebookFindMatchDecorationsUsingCellMatches(this.cellMatches())) : super.removeMatch(t);
    }
    cellMatches() {
      return Array.from(this._cellMatches.values());
    }
    createMatches() {
      const t = this.modelService.getModel(this._resource);
      if (t) this.bindModel(t), this.updateMatchesForModel();else {
        const e = this.notebookEditorService.retrieveExistingWidgetFromURI(this.resource);
        e?.value && this.bindNotebookEditorWidget(e.value), this.rawMatch.results && this.rawMatch.results.filter(sRn).forEach(n => {
          Ozs(n, this, !1).forEach(i => this.add(i));
        }), (mfb(this.rawMatch) || cfb(this.rawMatch)) && (this.rawMatch.cellResults?.forEach(n => this.addCellMatch(n)), this.setNotebookFindMatchDecorationsUsingCellMatches(this.cellMatches()), this._onChange.fire({
          forceUpdateModel: !0
        })), this.addContext(this.rawMatch.results);
      }
    }
    get hasChildren() {
      return super.hasChildren || this._cellMatches.size > 0;
    }
    setSelectedMatch(t) {
      if (t) {
        if (!this.isMatchSelected(t) && LBc(t)) {
          this._selectedMatch = t;
          return;
        }
        if (!this._textMatches.has(t.id()) || this.isMatchSelected(t)) return;
      }
      this._selectedMatch = t, this.updateHighlights();
    }
    dispose() {
      this.unbindNotebookEditorWidget(), super.dispose();
    }
  };
Uzs = Ae([F(7, ld), F(8, Grn), F(9, Kp), F(10, Lzs)], Uzs);
function vfb(t, e) {
  const n = [];
  return t.forEach(i => {
    const r = i.previewText.split(`
`);
    i.rangeLocations.map(s => {
      const o = s.preview,
        a = new Bzs(e, r, o, s.source, i.webviewIndex);
      n.push(a);
    });
  }), n;
}
var Zqi = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    super(), this._resource = t, this._index = n, this._query = i, this._parent = r, this._searchResult = s, this._closestRoot = o, this.replaceService = a, this.instantiationService = l, this.uriIdentityService = u, this._onChange = this._register(new Ze()), this.onChange = this._onChange.event, this._onDispose = this._register(new Ze()), this.onDispose = this._onDispose.event, this._replacingAll = !1, this._fileMatches = new od(), this._folderMatches = new od(), this._folderMatchesMap = dz.forUris(d => this.uriIdentityService.extUri.ignorePathCasing(d)), this._unDisposedFileMatches = new od(), this._unDisposedFolderMatches = new od(), this._name = new A1(() => this.resource ? c.getUriBasenameLabel(this.resource) : ""), this._id = sfb + e;
  }
  get searchModel() {
    return this._searchResult.searchModel;
  }
  get showHighlights() {
    return this._parent.showHighlights;
  }
  get closestRoot() {
    return this._closestRoot;
  }
  set replacingAll(t) {
    this._replacingAll = t;
  }
  id() {
    return this._id;
  }
  get resource() {
    return this._resource;
  }
  index() {
    return this._index;
  }
  name() {
    return this._name.value;
  }
  parent() {
    return this._parent;
  }
  get hasChildren() {
    return this._fileMatches.size > 0 || this._folderMatches.size > 0;
  }
  bindModel(t) {
    const e = this._fileMatches.get(t.uri);
    e ? e.bindModel(t) : this.getFolderMatch(t.uri)?.getDownstreamFileMatch(t.uri)?.bindModel(t);
  }
  createIntermediateFolderMatch(t, e, n, i, r) {
    if (this._store.isDisposed) return;
    const s = this._register(this.instantiationService.createInstance(jzs, t, e, n, i, this, this._searchResult, r));
    return this.configureIntermediateMatch(s), this.doAddFolder(s), s;
  }
  configureIntermediateMatch(t) {
    if (this._store.isDisposed) return;
    const e = t.onChange(n => this.onFolderChange(t, n));
    this._register(t.onDispose(() => e.dispose()));
  }
  clear(t = !1) {
    const e = this.allDownstreamFileMatches();
    this.disposeMatches(), this._onChange.fire({
      elements: e,
      removed: !0,
      added: !1,
      clearingAll: t
    });
  }
  remove(t) {
    Array.isArray(t) || (t = [t]);
    const e = lfb(t);
    this.doRemoveFile(e);
  }
  async replace(t) {
    return this.replaceService.replace([t]).then(() => {
      this.doRemoveFile([t], !0, !0, !0);
    });
  }
  replaceAll() {
    const t = this.matches();
    return this.batchReplace(t);
  }
  matches() {
    return [...this.fileMatchesIterator(), ...this.folderMatchesIterator()];
  }
  fileMatchesIterator() {
    return this._fileMatches.values();
  }
  folderMatchesIterator() {
    return this._folderMatches.values();
  }
  isEmpty() {
    return this.fileCount() + this.folderCount() === 0;
  }
  getDownstreamFileMatch(t) {
    const e = this._fileMatches.get(t);
    if (e) return e;
    const i = this.getFolderMatch(t)?.getDownstreamFileMatch(t);
    return i || null;
  }
  allDownstreamFileMatches() {
    let t = [];
    const e = this.folderMatchesIterator();
    for (const n of e) t = t.concat(n.allDownstreamFileMatches());
    return [...this.fileMatchesIterator(), ...t];
  }
  fileCount() {
    return this._fileMatches.size;
  }
  folderCount() {
    return this._folderMatches.size;
  }
  count() {
    return this.fileCount() + this.folderCount();
  }
  recursiveFileCount() {
    return this.allDownstreamFileMatches().length;
  }
  recursiveMatchCount() {
    return this.allDownstreamFileMatches().reduce((t, e) => t + e.count(), 0);
  }
  get query() {
    return this._query;
  }
  doAddFile(t) {
    this._fileMatches.set(t.resource, t), this._unDisposedFileMatches.has(t.resource) && this._unDisposedFileMatches.delete(t.resource);
  }
  hasOnlyReadOnlyMatches() {
    return Array.from(this._fileMatches.values()).every(t => t.hasOnlyReadOnlyMatches());
  }
  uriHasParent(t, e) {
    return this.uriIdentityService.extUri.isEqualOrParent(e, t) && !this.uriIdentityService.extUri.isEqual(e, t);
  }
  isInParentChain(t) {
    let e = this;
    for (; e instanceof Zqi;) {
      if (e.id() === t.id()) return !0;
      e = e.parent();
    }
    return !1;
  }
  getFolderMatch(t) {
    return this._folderMatchesMap.findSubstr(t);
  }
  doAddFolder(t) {
    if (this.resource && !this.uriHasParent(this.resource, t.resource)) throw Error(`${t.resource} does not belong as a child of ${this.resource}`);
    if (this.isInParentChain(t)) throw Error(`${t.resource} is a parent of ${this.resource}`);
    this._folderMatches.set(t.resource, t), this._folderMatchesMap.set(t.resource, t), this._unDisposedFolderMatches.has(t.resource) && this._unDisposedFolderMatches.delete(t.resource);
  }
  async batchReplace(t) {
    const e = lfb(t);
    await this.replaceService.replace(e), this.doRemoveFile(e, !0, !0, !0);
  }
  onFileChange(t, e = !1) {
    let n = !1;
    this._fileMatches.has(t.resource) || (this.doAddFile(t), n = !0), t.count() === 0 && (this.doRemoveFile([t], !1, !1), n = !1, e = !0), this._replacingAll || this._onChange.fire({
      elements: [t],
      added: n,
      removed: e
    });
  }
  onFolderChange(t, e) {
    this._folderMatches.has(t.resource) || this.doAddFolder(t), t.isEmpty() && (this._folderMatches.delete(t.resource), t.dispose()), this._onChange.fire(e);
  }
  doRemoveFile(t, e = !0, n = !0, i = !1) {
    const r = [];
    for (const s of t) if (this._fileMatches.get(s.resource)) {
      if (i && s.hasReadonlyMatches()) continue;
      this._fileMatches.delete(s.resource), e ? s.dispose() : this._unDisposedFileMatches.set(s.resource, s), r.push(s);
    } else {
      const o = this.getFolderMatch(s.resource);
      if (o) o.doRemoveFile([s], e, n);else throw Error(`FileMatch ${s.resource} is not located within FolderMatch ${this.resource}`);
    }
    n && this._onChange.fire({
      elements: r,
      removed: !0
    });
  }
  async bindNotebookEditorWidget(t, e) {
    const n = this._fileMatches.get(e);
    if (Fzs(n)) if (n) n.bindNotebookEditorWidget(t), await n.updateMatchesForEditorWidget();else {
      const i = this.folderMatchesIterator();
      for (const r of i) await r.bindNotebookEditorWidget(t, e);
    }
  }
  addFileMatch(t, e, n) {
    if (this._store.isDisposed) return;
    const i = [],
      r = [];
    t.forEach(o => {
      const a = this.getDownstreamFileMatch(o.resource);
      if (a) o.results && o.results.filter(sRn).forEach(l => {
        Ozs(l, a, !1).forEach(c => a.add(c));
      }), (mfb(o) || cfb(o)) && o.cellResults?.forEach(l => {
        if (Fzs(a)) {
          const c = a.getCellMatch(JSE(l));
          c ? (c.addContentMatches(l.contentResults), c.addWebviewMatches(l.webviewResults)) : a.addCellMatch(l);
        }
      }), r.push(a), o.results && o.results.length > 0 && a.addContext(o.results);else if (Nzs(this) || RBc(this)) {
        const l = this.createAndConfigureFileMatch(o, n);
        l && i.push(l);
      }
    });
    const s = [...i, ...r];
    !e && s.length && this._onChange.fire({
      elements: s,
      added: !!i.length
    });
  }
  unbindNotebookEditorWidget(t, e) {
    const n = this._fileMatches.get(e);
    if (Fzs(n)) if (n) n.unbindNotebookEditorWidget(t);else {
      const i = this.folderMatchesIterator();
      for (const r of i) r.unbindNotebookEditorWidget(t, e);
    }
  }
  disposeMatches() {
    [...this._fileMatches.values()].forEach(t => t.dispose()), [...this._folderMatches.values()].forEach(t => t.disposeMatches()), [...this._unDisposedFileMatches.values()].forEach(t => t.dispose()), [...this._unDisposedFolderMatches.values()].forEach(t => t.disposeMatches()), this._fileMatches.clear(), this._folderMatches.clear(), this._unDisposedFileMatches.clear(), this._unDisposedFolderMatches.clear();
  }
  dispose() {
    this.disposeMatches(), this._onDispose.fire(), super.dispose();
  }
};
Zqi = Ae([F(7, Grn), F(8, _n), F(9, Kp), F(10, rh)], Zqi);
var jzs = class extends Zqi {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    super(t, e, n, i, r, s, o, a, l, c, u), this._normalizedResource = new A1(() => this.uriIdentityService.extUri.removeTrailingPathSeparator(this.uriIdentityService.extUri.normalizePath(this.resource)));
  }
  get resource() {
    return this._resource;
  }
  get normalizedResource() {
    return this._normalizedResource.value;
  }
};
jzs = Ae([F(7, Grn), F(8, _n), F(9, Kp), F(10, rh)], jzs);
var OBc = class extends jzs {
  constructor(t, e, n, i, r, s, o, a, l) {
    super(t, e, n, i, r, r.parent(), null, s, o, a, l);
  }
  normalizedUriParent(t) {
    return this.uriIdentityService.extUri.normalizePath(this.uriIdentityService.extUri.dirname(t));
  }
  uriEquals(t, e) {
    return this.uriIdentityService.extUri.isEqual(t, e);
  }
  createFileMatch(t, e, n, i, r, s, o) {
    const a = this.instantiationService.createInstance(Uzs, t, e, n, i, r, s, o);
    a.createMatches(), i.doAddFile(a);
    const l = a.onChange(({
      didRemove: c
    }) => i.onFileChange(a, c));
    return this._store.isDisposed ? l.dispose() : this._register(a.onDispose(() => l.dispose())), a;
  }
  createAndConfigureFileMatch(t, e) {
    if (this._store.isDisposed) return;
    if (!this.uriHasParent(this.resource, t.resource)) throw Error(`${t.resource} is not a descendant of ${this.resource}`);
    const n = [];
    let i = this.normalizedUriParent(t.resource);
    for (; !this.uriEquals(this.normalizedResource, i);) {
      n.unshift(i);
      const a = i;
      if (i = this.uriIdentityService.extUri.removeTrailingPathSeparator(this.normalizedUriParent(i)), this.uriEquals(a, i)) throw Error(`${t.resource} is not correctly configured as a child of ${this.normalizedResource}`);
    }
    const r = this.closestRoot ?? this;
    let s = this;
    for (let a = 0; a < n.length; a++) {
      let l = s.getFolderMatch(n[a]);
      if (!l && (l = s.createIntermediateFolderMatch(n[a], n[a].toString(), -1, this._query, r), !l)) return;
      s = l;
    }
    const o = typeof this._query.contentPattern == "string" ? {
      pattern: this._query.contentPattern
    } : this._query.contentPattern;
    return this.createFileMatch(o, this._query.previewOptions, this._query.maxResults, s, t, r, e);
  }
};
OBc = Ae([F(5, Grn), F(6, _n), F(7, Kp), F(8, rh)], OBc);
var FBc = class extends Zqi {
  constructor(t, e, n, i, r, s, o, a) {
    super(null, t, e, n, i, i.parent(), null, r, s, o, a);
  }
  createAndConfigureFileMatch(t, e) {
    if (this._store.isDisposed) return;
    const n = typeof this._query.contentPattern == "string" ? {
        pattern: this._query.contentPattern
      } : this._query.contentPattern,
      i = this._register(this.instantiationService.createInstance(Uzs, n, this._query.previewOptions, this._query.maxResults, this, t, null, e));
    i.createMatches(), this.doAddFile(i);
    const r = i.onChange(({
      didRemove: s
    }) => this.onFileChange(i, s));
    return this._register(i.onDispose(() => r.dispose())), i;
  }
};
FBc = Ae([F(4, Grn), F(5, _n), F(6, Kp), F(7, rh)], FBc);
var BBc = class extends at {
  constructor(t, e, n, i) {
    super(), this._allowOtherResults = t, this._parent = e, this.instantiationService = n, this.uriIdentityService = i, this._onChange = this._register(new Ze()), this.onChange = this._onChange.event, this._isDirty = !1, this._showHighlights = !1, this._query = null, this.disposePastResults = () => Promise.resolve(), this._folderMatches = [], this._otherFilesMatch = null, this._folderMatchesMap = dz.forUris(r => this.uriIdentityService.extUri.ignorePathCasing(r)), this.resource = null, this.hidden = !1, this._rangeHighlightDecorations = this.instantiationService.createInstance(Qqi), this._register(this.onChange(r => {
      r.removed && (this._isDirty = !this.isEmpty());
    }));
  }
  hide() {
    this.hidden = !0, this.clear();
  }
  parent() {
    return this._parent;
  }
  get hasChildren() {
    return this._folderMatches.length > 0;
  }
  get isDirty() {
    return this._isDirty;
  }
  getFolderMatch(t) {
    const e = this._folderMatchesMap.findSubstr(t);
    return !e && this._allowOtherResults && this._otherFilesMatch ? this._otherFilesMatch : e;
  }
  add(t, e, n = !1) {
    const {
      byFolder: i,
      other: r
    } = this.groupFilesByFolder(t);
    i.forEach(s => {
      if (!s.length) return;
      this.getFolderMatch(s[0].resource)?.addFileMatch(s, n, e);
    }), this._otherFilesMatch?.addFileMatch(r, n, e), this.disposePastResults();
  }
  remove(t, e = !1) {
    Array.isArray(t) || (t = [t]), t.forEach(s => {
      ZEe(s) && s.clear();
    });
    const n = t.filter(s => JEe(s)),
      {
        byFolder: i,
        other: r
      } = this.groupFilesByFolder(n);
    i.forEach(s => {
      s.length && this.getFolderMatch(s[0].resource)?.remove(s);
    }), r.length && this.getFolderMatch(r[0].resource)?.remove(r);
  }
  groupFilesByFolder(t) {
    const e = new od(),
      n = [];
    return this._folderMatches.forEach(i => e.set(i.resource, [])), t.forEach(i => {
      const r = this.getFolderMatch(i.resource);
      if (!r) return;
      const s = r.resource;
      s ? e.get(s).push(i) : n.push(i);
    }), {
      byFolder: e,
      other: n
    };
  }
  isEmpty() {
    return this.folderMatches().every(t => t.isEmpty());
  }
  findFolderSubstr(t) {
    return this._folderMatchesMap.findSubstr(t);
  }
  clearQuery() {
    const t = this.folderMatches();
    this.disposePastResults = async () => {
      t.forEach(e => e.clear()), t.forEach(e => e.dispose()), this._isDirty = !1;
    }, this.cachedSearchComplete = void 0, this._rangeHighlightDecorations.removeHighlightRange(), this._folderMatchesMap = dz.forUris(e => this.uriIdentityService.extUri.ignorePathCasing(e));
  }
  folderMatches() {
    return this._otherFilesMatch && this._allowOtherResults ? [...this._folderMatches, this._otherFilesMatch] : this._folderMatches;
  }
  disposeMatches() {
    this.folderMatches().forEach(t => t.dispose()), this._folderMatches = [], this._folderMatchesMap = dz.forUris(t => this.uriIdentityService.extUri.ignorePathCasing(t)), this._rangeHighlightDecorations.removeHighlightRange();
  }
  matches() {
    const t = [];
    return this.folderMatches().forEach(e => {
      t.push(e.allDownstreamFileMatches());
    }), [].concat(...t);
  }
  get showHighlights() {
    return this._showHighlights;
  }
  toggleHighlights(t) {
    if (this._showHighlights === t) return;
    this._showHighlights = t;
    let e = null;
    this.matches().forEach(n => {
      n.updateHighlights(), Fzs(n) && n.updateNotebookHighlights(), e || (e = n.getSelectedMatch());
    }), this._showHighlights && e ? this._rangeHighlightDecorations.highlightRange(e.parent().resource, e.range()) : this._rangeHighlightDecorations.removeHighlightRange();
  }
  get rangeHighlightDecorations() {
    return this._rangeHighlightDecorations;
  }
  fileCount() {
    return this.folderMatches().reduce((t, e) => t + e.recursiveFileCount(), 0);
  }
  count() {
    return this.matches().reduce((t, e) => t + e.count(), 0);
  }
  clear(t = !0) {
    this.cachedSearchComplete = void 0, this.folderMatches().forEach(e => e.clear(t)), this.disposeMatches(), this._folderMatches = [], this._otherFilesMatch = null;
  }
  async dispose() {
    this._rangeHighlightDecorations.dispose(), this.disposeMatches(), super.dispose(), await this.disposePastResults();
  }
};
BBc = Ae([F(2, _n), F(3, rh)], BBc);
var UBc = class extends BBc {
  constructor(t, e, n, i) {
    super(!0, t, e, n), this.replaceService = i;
  }
  id() {
    return rfb + VSE;
  }
  replace(t) {
    return this.getFolderMatch(t.resource)?.replace(t) ?? Promise.resolve();
  }
  name() {
    return "Text";
  }
  replaceAll(t) {
    return this.replacingAll = !0, this.replaceService.replace(this.matches(), t).then(() => {
      this.replacingAll = !1, this.clear();
    }, () => {
      this.replacingAll = !1;
    });
  }
  set replacingAll(t) {
    this.folderMatches().forEach(e => {
      e.replacingAll = t;
    });
  }
  get query() {
    return this._query;
  }
  set query(t) {
    this.clearQuery(), t && (this._folderMatches = (t && t.folderQueries || []).map(e => e.folder).map((e, n) => this._createBaseFolderMatch(e, e.toString(), n, t)), this._folderMatches.forEach(e => this._folderMatchesMap.set(e.resource, e)), this._otherFilesMatch = this._createBaseFolderMatch(null, "otherFiles", this._folderMatches.length + 1, t), this._query = t);
  }
  _createBaseFolderMatch(t, e, n, i) {
    let r;
    t ? r = this.createWorkspaceRootWithResourceImpl(t, e, n, i) : r = this.createNoRootWorkspaceImpl(e, n, i);
    const s = r.onChange(o => this._onChange.fire(o));
    return sn.once(r.onDispose)(() => s.dispose()), r;
  }
  createWorkspaceRootWithResourceImpl(t, e, n, i) {
    return this.instantiationService.createInstance(OBc, t, e, n, i, this);
  }
  createNoRootWorkspaceImpl(t, e, n) {
    return this.instantiationService.createInstance(FBc, t, e, n, this);
  }
};
UBc = Ae([F(1, _n), F(2, rh), F(3, Grn)], UBc);
var jBc = class extends at {
  constructor(t, e, n, i) {
    super(), this.searchModel = t, this.instantiationService = e, this.modelService = n, this.notebookEditorService = i, this._onChange = this._register(new Lse({
      merge: afb
    })), this.onChange = this._onChange.event, this._onWillChangeModelListener = this._register(new ei()), this._onDidChangeModelListener = this._register(new ei()), this._plainTextSearchResult = this._register(this.instantiationService.createInstance(UBc, this)), this._register(this._plainTextSearchResult.onChange(r => this._onChange.fire(r))), this.modelService.getModels().forEach(r => this.onModelAdded(r)), this._register(this.modelService.onModelAdded(r => this.onModelAdded(r))), this._register(this.notebookEditorService.onDidAddNotebookEditor(r => {
      this.onDidAddNotebookEditorWidget(r);
    })), this._id = ifb + Date.now().toString();
  }
  id() {
    return this._id;
  }
  get plainTextSearchResult() {
    return this._plainTextSearchResult;
  }
  get children() {
    return this.textSearchResults;
  }
  get hasChildren() {
    return !0;
  }
  get textSearchResults() {
    return [this._plainTextSearchResult];
  }
  async batchReplace(t) {
    try {
      this._onChange.pause(), await Promise.all(t.map(async e => {
        const n = e.parent();
        (ZEe(n) || JEe(n)) && efb(n, t) || (JEe(e) ? await e.parent().replace(e) : l3t(e) ? await e.parent().replace(e) : ZEe(e) && (await e.replaceAll()));
      }));
    } finally {
      this._onChange.resume();
    }
  }
  batchRemove(t) {
    const e = [];
    try {
      this._onChange.pause(), t.forEach(n => {
        efb(n, e) || (a3t(n) ? n.hide() : (!ZEe(n) || ABc(n)) && ((JEe(n) || l3t(n) || ABc(n)) && n.parent().remove(n), e.push(n)));
      });
    } finally {
      this._onChange.resume();
    }
  }
  get isDirty() {
    return this._plainTextSearchResult.isDirty;
  }
  get query() {
    return this._plainTextSearchResult.query;
  }
  set query(t) {
    this._plainTextSearchResult.query = t;
  }
  onDidAddNotebookEditorWidget(t) {
    this._onWillChangeModelListener.value = t.onWillChangeModel(e => {
      e && this.onNotebookEditorWidgetRemoved(t, e?.uri);
    }), this._onDidChangeModelListener.value = t.onDidAttachViewModel(() => {
      t.hasModel() && this.onNotebookEditorWidgetAdded(t, t.textModel.uri);
    });
  }
  folderMatches() {
    return this._plainTextSearchResult.folderMatches();
  }
  onModelAdded(t) {
    this._plainTextSearchResult.findFolderSubstr(t.uri)?.bindModel(t);
  }
  async onNotebookEditorWidgetAdded(t, e) {
    await this._plainTextSearchResult.findFolderSubstr(e)?.bindNotebookEditorWidget(t, e);
  }
  onNotebookEditorWidgetRemoved(t, e) {
    this._plainTextSearchResult.findFolderSubstr(e)?.unbindNotebookEditorWidget(t, e);
  }
  add(t, e, n = !1) {
    this._plainTextSearchResult.hidden = !1, this._plainTextSearchResult.add(t, e, n);
  }
  clear() {
    this._plainTextSearchResult.clear();
  }
  remove(t) {
    this._plainTextSearchResult.remove(t);
  }
  replace(t) {
    return this._plainTextSearchResult.replace(t);
  }
  matches() {
    return this._plainTextSearchResult.matches();
  }
  isEmpty() {
    return this._plainTextSearchResult.isEmpty();
  }
  fileCount() {
    return this._plainTextSearchResult.fileCount();
  }
  count() {
    return this._plainTextSearchResult.count();
  }
  setCachedSearchComplete(t) {
    this._plainTextSearchResult.cachedSearchComplete = t;
  }
  getCachedSearchComplete() {
    return this._plainTextSearchResult.cachedSearchComplete;
  }
  toggleHighlights(t) {
    this._plainTextSearchResult.toggleHighlights(t);
  }
  getRangeHighlightDecorations() {
    return this._plainTextSearchResult.rangeHighlightDecorations;
  }
  replaceAll(t) {
    return this._plainTextSearchResult.replaceAll(t);
  }
  async dispose() {
    this._plainTextSearchResult?.dispose(), this._onWillChangeModelListener.clear(), this._onDidChangeModelListener.clear(), super.dispose();
  }
};
jBc = Ae([F(1, _n), F(2, ld), F(3, Lzs)], jBc), Ss();