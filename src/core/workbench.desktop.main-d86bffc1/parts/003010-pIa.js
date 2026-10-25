async function pIa(e, t) {
  const n = e.get(qt),
    i = e.get(Oc),
    r = e.get(wt),
    s = VA(i),
    o = t?.viewer ?? s?.getControl();
  if (!o) return;
  const a = t?.element ?? o.getFocus()[0],
    c = tIa(o, a ?? void 0, n.getValue("search"));
  let l = o.getFocus()[0];
  if ((!l || l && !PMt(l, c) || xFe(l)) && (l = a), c.length === 0) return;
  let u;
  l && (u = await JNm(o, l, c));
  const h = s?.searchResult;
  h && (await h.batchReplace(c)), await s?.queueRefreshTree(), l && (u || (u = await e2m(o, l)), u && (o.reveal(u), o.setFocus([u], Rve()), o.setSelection([u], Rve()), rC(u) ? !n.getValue().search.useReplacePreview || r.invokeFunction(g => PSk(g, u)) || u instanceof OZn ? s?.open(u, !0) : r.invokeFunction(g => g.get(wxe)).openReplacePreview(u, !0) : uI(u) && s?.open(u, !0))), o.domFocus();
}
function PSk(e, t) {
  if (!rC(t)) return !1;
  const i = e.get(hn).activeEditor?.resource;
  return i ? e.get(xa).extUri.isEqual(i, t.parent().resource) : !1;
}
function LSk(e, t) {
  return rC(e) ? rC(t) ? 0 : -1 : uI(e) ? rC(t) ? 1 : uI(t) ? 0 : -1 : QM(e) ? $me(t) ? -1 : QM(t) ? 0 : 1 : $me(t) ? 0 : 1;
}
async function JNm(e, t, n) {
  const i = e.navigate(t);
  if (QM(t)) for (; i.next() && (!QM(i.current()) || PMt(i.current(), n)););else if (uI(t)) for (; i.next() && (!uI(i.current()) || PMt(i.current(), n));) await e.expand(i.current());else for (; i.next() && (!rC(i.current()) || PMt(i.current(), n));) await e.expand(i.current());
  return i.current();
}
async function e2m(e, t) {
  let n = e.lastVisibleElement ?? null;
  for (; n;) {
    const i = LSk(t, n);
    if (i === -1) {
      if (!(await e.expand(n))) return n;
      n = e.lastVisibleElement;
    } else if (i === 1) {
      const r = e.getParentElement(n);
      if (xFe(r)) break;
      n = r;
    } else return n;
  }
}
I(), ut(), ni(), Hr(), tc();
var Nrn;
Ye((Nrn = class extends vt {
  constructor() {
    super({
      id: Ub.ShowAllSymbolsActionId,
      title: {
        ...De(9428, "Go to Symbol in Workspace..."),
        mnemonicTitle: k(9427, null)
      },
      f1: !0,
      keybinding: {
        weight: 200,
        primary: Me.CtrlCmd | ve.KeyT
      },
      menu: {
        id: Le.MenubarGoMenu,
        group: "3_global_nav",
        order: 2
      }
    });
  }
  async run(e) {
    e.get(Vs).quickAccess.show(Nrn.ALL_SYMBOLS_PREFIX);
  }
}, Nrn.ID = "workbench.action.showAllSymbols", Nrn.LABEL = k(9426, null), Nrn.ALL_SYMBOLS_PREFIX = "#", Nrn)), I(), ut(), ni(), tc(), I(), Lr(), we(), lc(), Ui(), Ar(), ut(), Sn(), nt(), xu(), Em(), Vhe(), SZ(), tc(), di(), Cit(), $i(), Xte(), pT(), Ct(), aEe(), Op(), gn(), Si(), I(), Lr(), ii(), Ct(), we(), Sn(), nt(), Xn(), di(), Ks(), pT(), I(), Ct(), we(), Gl(), nt(), I(), Ct(), we(), lc(), gee(), nt(), ul(), I(), we(), Qt(), Av(), Gl();
var FZn = class {
  constructor(e) {
    this._modelService = e, this._decorationId = null, this._model = null, this._modelDisposables = new We();
  }
  removeHighlightRange() {
    if (this._model && this._decorationId) {
      const e = this._decorationId;
      this._model.changeDecorations(t => {
        t.removeDecoration(e);
      });
    }
    this._decorationId = null;
  }
  highlightRange(e, t, n = 0) {
    let i;
    Ae.isUri(e) ? i = this._modelService.getModel(e) : i = e, i && this.doHighlightRange(i, t);
  }
  doHighlightRange(e, t) {
    this.removeHighlightRange(), e.changeDecorations(n => {
      this._decorationId = n.addDecoration(t, FZn._RANGE_HIGHLIGHT_DECORATION);
    }), this.setModel(e);
  }
  setModel(e) {
    this._model !== e && (this.clearModelListeners(), this._model = e, this._modelDisposables.add(this._model.onDidChangeDecorations(t => {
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
FZn._RANGE_HIGHLIGHT_DECORATION = Zd.register({
  description: "search-range-highlight",
  stickiness: 1,
  className: "rangeHighlight",
  isWholeLine: !0
}), FZn = re([C(0, yc)], FZn), I(), Ct(), zC(), we(), lc(), gee(), nt(), xu(), ul(), pT();
var BZn = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super(), this._resource = e, this._index = n, this._query = i, this._parent = r, this._searchResult = s, this._closestRoot = o, this.replaceService = a, this.instantiationService = c, this.uriIdentityService = u, this._onChange = this._register(new be()), this.onChange = this._onChange.event, this._onDispose = this._register(new be()), this.onDispose = this._onDispose.event, this._replacingAll = !1, this._fileMatches = new $c(), this._folderMatches = new $c(), this._folderMatchesMap = I6.forUris(h => this.uriIdentityService.extUri.ignorePathCasing(h)), this._unDisposedFileMatches = new $c(), this._unDisposedFolderMatches = new $c(), this._name = new zf(() => this.resource ? l.getUriBasenameLabel(this.resource) : ""), this._id = aNm + t;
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
  set replacingAll(e) {
    this._replacingAll = e;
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
  bindModel(e) {
    const t = this._fileMatches.get(e.uri);
    t ? t.bindModel(e) : this.getFolderMatch(e.uri)?.getDownstreamFileMatch(e.uri)?.bindModel(e);
  }
  createIntermediateFolderMatch(e, t, n, i, r) {
    if (this._store.isDisposed) return;
    const s = this._register(this.instantiationService.createInstance(fxr, e, t, n, i, this, this._searchResult, r));
    return this.configureIntermediateMatch(s), this.doAddFolder(s), s;
  }
  configureIntermediateMatch(e) {
    if (this._store.isDisposed) return;
    const t = e.onChange(n => this.onFolderChange(e, n));
    this._register(e.onDispose(() => t.dispose()));
  }
  clear(e = !1) {
    const t = this.allDownstreamFileMatches();
    this.disposeMatches(), this._onChange.fire({
      elements: t,
      removed: !0,
      added: !1,
      clearingAll: e
    });
  }
  remove(e) {
    Array.isArray(e) || (e = [e]);
    const t = uNm(e);
    this.doRemoveFile(t);
  }
  async replace(e) {
    return this.replaceService.replace([e]).then(() => {
      this.doRemoveFile([e], !0, !0, !0);
    });
  }
  replaceAll() {
    const e = this.matches();
    return this.batchReplace(e);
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
  getDownstreamFileMatch(e) {
    const t = this._fileMatches.get(e);
    if (t) return t;
    const i = this.getFolderMatch(e)?.getDownstreamFileMatch(e);
    return i || null;
  }
  allDownstreamFileMatches() {
    let e = [];
    const t = this.folderMatchesIterator();
    for (const n of t) e = e.concat(n.allDownstreamFileMatches());
    return [...this.fileMatchesIterator(), ...e];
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
    return this.allDownstreamFileMatches().reduce((e, t) => e + t.count(), 0);
  }
  get query() {
    return this._query;
  }
  doAddFile(e) {
    this._fileMatches.set(e.resource, e), this._unDisposedFileMatches.has(e.resource) && this._unDisposedFileMatches.delete(e.resource);
  }
  hasOnlyReadOnlyMatches() {
    return Array.from(this._fileMatches.values()).every(e => e.hasOnlyReadOnlyMatches());
  }
  uriHasParent(e, t) {
    return this.uriIdentityService.extUri.isEqualOrParent(t, e) && !this.uriIdentityService.extUri.isEqual(t, e);
  }
  isInParentChain(e) {
    let t = this;
    for (; t instanceof BZn;) {
      if (t.id() === e.id()) return !0;
      t = t.parent();
    }
    return !1;
  }
  getFolderMatch(e) {
    return this._folderMatchesMap.findSubstr(e);
  }
  doAddFolder(e) {
    if (this.resource && !this.uriHasParent(this.resource, e.resource)) throw Error(`${e.resource} does not belong as a child of ${this.resource}`);
    if (this.isInParentChain(e)) throw Error(`${e.resource} is a parent of ${this.resource}`);
    this._folderMatches.set(e.resource, e), this._folderMatchesMap.set(e.resource, e), this._unDisposedFolderMatches.has(e.resource) && this._unDisposedFolderMatches.delete(e.resource);
  }
  async batchReplace(e) {
    const t = uNm(e);
    await this.replaceService.replace(t), this.doRemoveFile(t, !0, !0, !0);
  }
  onFileChange(e, t = !1) {
    let n = !1;
    this._fileMatches.has(e.resource) || (this.doAddFile(e), n = !0), e.count() === 0 && (this.doRemoveFile([e], !1, !1), n = !1, t = !0), this._replacingAll || this._onChange.fire({
      elements: [e],
      added: n,
      removed: t
    });
  }
  onFolderChange(e, t) {
    this._folderMatches.has(e.resource) || this.doAddFolder(e), e.isEmpty() && (this._folderMatches.delete(e.resource), e.dispose()), this._onChange.fire(t);
  }
  doRemoveFile(e, t = !0, n = !0, i = !1) {
    const r = [];
    for (const s of e) if (this._fileMatches.get(s.resource)) {
      if (i && s.hasReadonlyMatches()) continue;
      this._fileMatches.delete(s.resource), t ? s.dispose() : this._unDisposedFileMatches.set(s.resource, s), r.push(s);
    } else {
      const o = this.getFolderMatch(s.resource);
      if (o) o.doRemoveFile([s], t, n);else throw Error(`FileMatch ${s.resource} is not located within FolderMatch ${this.resource}`);
    }
    n && this._onChange.fire({
      elements: r,
      removed: !0
    });
  }
  async bindNotebookEditorWidget(e, t) {
    const n = this._fileMatches.get(t);
    if (RZn(n)) if (n) n.bindNotebookEditorWidget(e), await n.updateMatchesForEditorWidget();else {
      const i = this.folderMatchesIterator();
      for (const r of i) await r.bindNotebookEditorWidget(e, t);
    }
  }
  addFileMatch(e, t, n) {
    if (this._store.isDisposed) return;
    const i = [],
      r = [];
    e.forEach(o => {
      const a = this.getDownstreamFileMatch(o.resource);
      if (a) o.results && o.results.filter(izt).forEach(c => {
        mxr(c, a, !1).forEach(l => a.add(l));
      }), (gNm(o) || mNm(o)) && o.cellResults?.forEach(c => {
        if (RZn(a)) {
          const l = a.getCellMatch(Fyk(c));
          l ? (l.addContentMatches(c.contentResults), l.addWebviewMatches(c.webviewResults)) : a.addCellMatch(c);
        }
      }), r.push(a), o.results && o.results.length > 0 && a.addContext(o.results);else if (xrn(this) || AZn(this)) {
        const c = this.createAndConfigureFileMatch(o, n);
        c && i.push(c);
      }
    });
    const s = [...i, ...r];
    !t && s.length && this._onChange.fire({
      elements: s,
      added: !!i.length
    });
  }
  unbindNotebookEditorWidget(e, t) {
    const n = this._fileMatches.get(t);
    if (RZn(n)) if (n) n.unbindNotebookEditorWidget(e);else {
      const i = this.folderMatchesIterator();
      for (const r of i) r.unbindNotebookEditorWidget(e, t);
    }
  }
  disposeMatches() {
    [...this._fileMatches.values()].forEach(e => e.dispose()), [...this._folderMatches.values()].forEach(e => e.disposeMatches()), [...this._unDisposedFileMatches.values()].forEach(e => e.dispose()), [...this._unDisposedFolderMatches.values()].forEach(e => e.disposeMatches()), this._fileMatches.clear(), this._folderMatches.clear(), this._unDisposedFileMatches.clear(), this._unDisposedFolderMatches.clear();
  }
  dispose() {
    this.disposeMatches(), this._onDispose.fire(), super.dispose();
  }
};
BZn = re([C(7, wxe), C(8, wt), C(9, pc), C(10, xa)], BZn);
var fxr = class extends BZn {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super(e, t, n, i, r, s, o, a, c, l, u), this._normalizedResource = new zf(() => this.uriIdentityService.extUri.removeTrailingPathSeparator(this.uriIdentityService.extUri.normalizePath(this.resource)));
  }
  get resource() {
    return this._resource;
  }
  get normalizedResource() {
    return this._normalizedResource.value;
  }
};
fxr = re([C(7, wxe), C(8, wt), C(9, pc), C(10, xa)], fxr);
var mIa = class extends fxr {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(e, t, n, i, r, r.parent(), null, s, o, a, c);
  }
  normalizedUriParent(e) {
    return this.uriIdentityService.extUri.normalizePath(this.uriIdentityService.extUri.dirname(e));
  }
  uriEquals(e, t) {
    return this.uriIdentityService.extUri.isEqual(e, t);
  }
  createFileMatch(e, t, n, i, r, s, o) {
    const a = this.instantiationService.createInstance(gxr, e, t, n, i, r, s, o);
    a.createMatches(), i.doAddFile(a);
    const c = a.onChange(({
      didRemove: l
    }) => i.onFileChange(a, l));
    return this._store.isDisposed ? c.dispose() : this._register(a.onDispose(() => c.dispose())), a;
  }
  createAndConfigureFileMatch(e, t) {
    if (this._store.isDisposed) return;
    if (!this.uriHasParent(this.resource, e.resource)) throw Error(`${e.resource} is not a descendant of ${this.resource}`);
    const n = [];
    let i = this.normalizedUriParent(e.resource);
    for (; !this.uriEquals(this.normalizedResource, i);) {
      n.unshift(i);
      const a = i;
      if (i = this.uriIdentityService.extUri.removeTrailingPathSeparator(this.normalizedUriParent(i)), this.uriEquals(a, i)) throw Error(`${e.resource} is not correctly configured as a child of ${this.normalizedResource}`);
    }
    const r = this.closestRoot ?? this;
    let s = this;
    for (let a = 0; a < n.length; a++) {
      let c = s.getFolderMatch(n[a]);
      if (!c && (c = s.createIntermediateFolderMatch(n[a], n[a].toString(), -1, this._query, r), !c)) return;
      s = c;
    }
    const o = typeof this._query.contentPattern == "string" ? {
      pattern: this._query.contentPattern
    } : this._query.contentPattern;
    return this.createFileMatch(o, this._query.previewOptions, this._query.maxResults, s, e, r, t);
  }
};
mIa = re([C(5, wxe), C(6, wt), C(7, pc), C(8, xa)], mIa);
var gIa = class extends BZn {
  constructor(e, t, n, i, r, s, o, a) {
    super(null, e, t, n, i, i.parent(), null, r, s, o, a);
  }
  createAndConfigureFileMatch(e, t) {
    if (this._store.isDisposed) return;
    const n = typeof this._query.contentPattern == "string" ? {
        pattern: this._query.contentPattern
      } : this._query.contentPattern,
      i = this._register(this.instantiationService.createInstance(gxr, n, this._query.previewOptions, this._query.maxResults, this, e, null, t));
    i.createMatches(), this.doAddFile(i);
    const r = i.onChange(({
      didRemove: s
    }) => this.onFileChange(i, s));
    return this._register(i.onDispose(() => r.dispose())), i;
  }
};
gIa = re([C(4, wxe), C(5, wt), C(6, pc), C(7, xa)], gIa);
var fIa = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._allowOtherResults = e, this._parent = t, this.instantiationService = n, this.uriIdentityService = i, this._onChange = this._register(new be()), this.onChange = this._onChange.event, this._isDirty = !1, this._showHighlights = !1, this._query = null, this.disposePastResults = () => Promise.resolve(), this._folderMatches = [], this._otherFilesMatch = null, this._folderMatchesMap = I6.forUris(r => this.uriIdentityService.extUri.ignorePathCasing(r)), this.resource = null, this.hidden = !1, this._rangeHighlightDecorations = this.instantiationService.createInstance(FZn), this._register(this.onChange(r => {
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
  getFolderMatch(e) {
    const t = this._folderMatchesMap.findSubstr(e);
    return !t && this._allowOtherResults && this._otherFilesMatch ? this._otherFilesMatch : t;
  }
  add(e, t, n = !1) {
    const {
      byFolder: i,
      other: r
    } = this.groupFilesByFolder(e);
    i.forEach(s => {
      if (!s.length) return;
      this.getFolderMatch(s[0].resource)?.addFileMatch(s, n, t);
    }), this._otherFilesMatch?.addFileMatch(r, n, t), this.disposePastResults();
  }
  remove(e, t = !1) {
    Array.isArray(e) || (e = [e]), e.forEach(s => {
      QM(s) && s.clear();
    });
    const n = e.filter(s => uI(s)),
      {
        byFolder: i,
        other: r
      } = this.groupFilesByFolder(n);
    i.forEach(s => {
      s.length && this.getFolderMatch(s[0].resource)?.remove(s);
    }), r.length && this.getFolderMatch(r[0].resource)?.remove(r);
  }
  groupFilesByFolder(e) {
    const t = new $c(),
      n = [];
    return this._folderMatches.forEach(i => t.set(i.resource, [])), e.forEach(i => {
      const r = this.getFolderMatch(i.resource);
      if (!r) return;
      const s = r.resource;
      s ? t.get(s).push(i) : n.push(i);
    }), {
      byFolder: t,
      other: n
    };
  }
  isEmpty() {
    return this.folderMatches().every(e => e.isEmpty());
  }
  findFolderSubstr(e) {
    return this._folderMatchesMap.findSubstr(e);
  }
  clearQuery() {
    const e = this.folderMatches();
    this.disposePastResults = async () => {
      e.forEach(t => t.clear()), e.forEach(t => t.dispose()), this._isDirty = !1;
    }, this.cachedSearchComplete = void 0, this._rangeHighlightDecorations.removeHighlightRange(), this._folderMatchesMap = I6.forUris(t => this.uriIdentityService.extUri.ignorePathCasing(t));
  }
  folderMatches() {
    return this._otherFilesMatch && this._allowOtherResults ? [...this._folderMatches, this._otherFilesMatch] : this._folderMatches;
  }
  disposeMatches() {
    this.folderMatches().forEach(e => e.dispose()), this._folderMatches = [], this._folderMatchesMap = I6.forUris(e => this.uriIdentityService.extUri.ignorePathCasing(e)), this._rangeHighlightDecorations.removeHighlightRange();
  }
  matches() {
    const e = [];
    return this.folderMatches().forEach(t => {
      e.push(t.allDownstreamFileMatches());
    }), [].concat(...e);
  }
  get showHighlights() {
    return this._showHighlights;
  }
  toggleHighlights(e) {
    if (this._showHighlights === e) return;
    this._showHighlights = e;
    let t = null;
    this.matches().forEach(n => {
      n.updateHighlights(), RZn(n) && n.updateNotebookHighlights(), t || (t = n.getSelectedMatch());
    }), this._showHighlights && t ? this._rangeHighlightDecorations.highlightRange(t.parent().resource, t.range()) : this._rangeHighlightDecorations.removeHighlightRange();
  }
  get rangeHighlightDecorations() {
    return this._rangeHighlightDecorations;
  }
  fileCount() {
    return this.folderMatches().reduce((e, t) => e + t.recursiveFileCount(), 0);
  }
  count() {
    return this.matches().reduce((e, t) => e + t.count(), 0);
  }
  clear(e = !0) {
    this.cachedSearchComplete = void 0, this.folderMatches().forEach(t => t.clear(e)), this.disposeMatches(), this._folderMatches = [], this._otherFilesMatch = null;
  }
  async dispose() {
    this._rangeHighlightDecorations.dispose(), this.disposeMatches(), super.dispose(), await this.disposePastResults();
  }
};
fIa = re([C(2, wt), C(3, xa)], fIa);
var vIa = class extends fIa {
  constructor(e, t, n, i) {
    super(!0, e, t, n), this.replaceService = i;
  }
  id() {
    return VEa + Myk;
  }
  replace(e) {
    return this.getFolderMatch(e.resource)?.replace(e) ?? Promise.resolve();
  }
  name() {
    return "Text";
  }
  replaceAll(e) {
    return this.replacingAll = !0, this.replaceService.replace(this.matches(), e).then(() => {
      this.replacingAll = !1, this.clear();
    }, () => {
      this.replacingAll = !1;
    });
  }
  set replacingAll(e) {
    this.folderMatches().forEach(t => {
      t.replacingAll = e;
    });
  }
  get query() {
    return this._query;
  }
  set query(e) {
    this.clearQuery(), e && (this._folderMatches = (e && e.folderQueries || []).map(t => t.folder).map((t, n) => this._createBaseFolderMatch(t, t.toString(), n, e)), this._folderMatches.forEach(t => this._folderMatchesMap.set(t.resource, t)), this._otherFilesMatch = this._createBaseFolderMatch(null, "otherFiles", this._folderMatches.length + 1, e), this._query = e);
  }
  _createBaseFolderMatch(e, t, n, i) {
    let r;
    e ? r = this.createWorkspaceRootWithResourceImpl(e, t, n, i) : r = this.createNoRootWorkspaceImpl(t, n, i);
    const s = r.onChange(o => this._onChange.fire(o));
    return It.once(r.onDispose)(() => s.dispose()), r;
  }
  createWorkspaceRootWithResourceImpl(e, t, n, i) {
    return this.instantiationService.createInstance(mIa, e, t, n, i, this);
  }
  createNoRootWorkspaceImpl(e, t, n) {
    return this.instantiationService.createInstance(gIa, e, t, n, this);
  }
};
vIa = re([C(1, wt), C(2, xa), C(3, wxe)], vIa);
var _Ia = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.searchModel = e, this.instantiationService = t, this.modelService = n, this.notebookEditorService = i, this._onChange = this._register(new _V({
      merge: lNm
    })), this.onChange = this._onChange.event, this._onWillChangeModelListener = this._register(new on()), this._onDidChangeModelListener = this._register(new on()), this._plainTextSearchResult = this._register(this.instantiationService.createInstance(vIa, this)), this._register(this._plainTextSearchResult.onChange(r => this._onChange.fire(r))), this.modelService.getModels().forEach(r => this.onModelAdded(r)), this._register(this.modelService.onModelAdded(r => this.onModelAdded(r))), this._register(this.notebookEditorService.onDidAddNotebookEditor(r => {
      this.onDidAddNotebookEditorWidget(r);
    })), this._id = oNm + Date.now().toString();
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
  async batchReplace(e) {
    try {
      this._onChange.pause(), await Promise.all(e.map(async t => {
        const n = t.parent();
        (QM(n) || uI(n)) && PMt(n, e) || (uI(t) ? await t.parent().replace(t) : rC(t) ? await t.parent().replace(t) : QM(t) && (await t.replaceAll()));
      }));
    } finally {
      this._onChange.resume();
    }
  }
  batchRemove(e) {
    const t = [];
    try {
      this._onChange.pause(), e.forEach(n => {
        PMt(n, t) || ($me(n) ? n.hide() : (!QM(n) || Irn(n)) && ((uI(n) || rC(n) || Irn(n)) && n.parent().remove(n), t.push(n)));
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
  set query(e) {
    this._plainTextSearchResult.query = e;
  }
  onDidAddNotebookEditorWidget(e) {
    this._onWillChangeModelListener.value = e.onWillChangeModel(t => {
      t && this.onNotebookEditorWidgetRemoved(e, t?.uri);
    }), this._onDidChangeModelListener.value = e.onDidAttachViewModel(() => {
      e.hasModel() && this.onNotebookEditorWidgetAdded(e, e.textModel.uri);
    });
  }
  folderMatches() {
    return this._plainTextSearchResult.folderMatches();
  }
  onModelAdded(e) {
    this._plainTextSearchResult.findFolderSubstr(e.uri)?.bindModel(e);
  }
  async onNotebookEditorWidgetAdded(e, t) {
    await this._plainTextSearchResult.findFolderSubstr(t)?.bindNotebookEditorWidget(e, t);
  }
  onNotebookEditorWidgetRemoved(e, t) {
    this._plainTextSearchResult.findFolderSubstr(t)?.unbindNotebookEditorWidget(e, t);
  }
  add(e, t, n = !1) {
    this._plainTextSearchResult.hidden = !1, this._plainTextSearchResult.add(e, t, n);
  }
  clear() {
    this._plainTextSearchResult.clear();
  }
  remove(e) {
    this._plainTextSearchResult.remove(e);
  }
  replace(e) {
    return this._plainTextSearchResult.replace(e);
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
  setCachedSearchComplete(e) {
    this._plainTextSearchResult.cachedSearchComplete = e;
  }
  getCachedSearchComplete() {
    return this._plainTextSearchResult.cachedSearchComplete;
  }
  toggleHighlights(e) {
    this._plainTextSearchResult.toggleHighlights(e);
  }
  getRangeHighlightDecorations() {
    return this._plainTextSearchResult.rangeHighlightDecorations;
  }
  replaceAll(e) {
    return this._plainTextSearchResult.replaceAll(e);
  }
  async dispose() {
    this._plainTextSearchResult?.dispose(), this._onWillChangeModelListener.clear(), this._onDidChangeModelListener.clear(), super.dispose();
  }
};
_Ia = re([C(1, wt), C(2, yc), C(3, LH)], _Ia), ea();
var Orn = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this.searchService = e, this.configurationService = t, this.instantiationService = n, this.logService = i, this.notebookSearchService = r, this.telemService = s, this.contextService = o, this.experimentService = a, this._searchQuery = null, this._replaceActive = !1, this._replaceString = null, this._replacePattern = null, this._preserveCase = !1, this._startStreamDelay = Promise.resolve(), this._resultQueue = [], this._onReplaceTermChanged = this._register(new be()), this.onReplaceTermChanged = this._onReplaceTermChanged.event, this._onSearchResultChanged = this._register(new _V({
      merge: lNm
    })), this.onSearchResultChanged = this._onSearchResultChanged.event, this.currentCancelTokenSource = null, this.searchCancelledForNewSearch = !1, this.location = Ern.PANEL, this._searchResult = this.instantiationService.createInstance(_Ia, this), this._register(this._searchResult.onChange(c => this._onSearchResultChanged.fire(c))), this._id = Dyk + Date.now().toString();
  }
  id() {
    return this._id;
  }
  isReplaceActive() {
    return this._replaceActive;
  }
  set replaceActive(e) {
    this._replaceActive = e;
  }
  get replacePattern() {
    return this._replacePattern;
  }
  get replaceString() {
    return this._replaceString || "";
  }
  set preserveCase(e) {
    this._preserveCase = e;
  }
  get preserveCase() {
    return this._preserveCase;
  }
  set replaceString(e) {
    this._replaceString = e, this._searchQuery && (this._replacePattern = new Oca(e, this._searchQuery.contentPattern)), this._onReplaceTermChanged.fire();
  }
  get searchResult() {
    return this._searchResult;
  }
  doSearch(e, t, n, i, r, s) {
    const o = async g => {
        t.fire(), this.onSearchProgress(g, i, !1), r?.(g);
      },
      a = g => {
        t.fire(), this.onSearchProgress(g, i, !0), r?.(g);
      },
      c = this.currentCancelTokenSource = new So(s),
      l = this.notebookSearchService.notebookSearch(e, c.token, i, o),
      u = this.searchService.textSearchSplitSyncAsync(n, c.token, o, l.openFilesToScan, l.allScannedFiles),
      h = u.syncResults.results;
    return h.forEach(g => {
      g && a(g);
    }), {
      asyncResults: (async () => {
        const g = Date.now(),
          f = await u.asyncResults,
          v = await l.completeData,
          b = Date.now() - g,
          y = {
            results: [...f.results, ...v.results],
            messages: [...f.messages, ...v.messages],
            limitHit: f.limitHit || v.limitHit,
            exit: f.exit,
            stats: f.stats
          };
        return this.logService.trace(`whole search time | ${b}ms`), y;
      })().finally(() => c.dispose(!0)),
      syncResults: h
    };
  }
  search(e, t, n) {
    this.cancelSearch(!0), this._searchQuery = e, this.searchConfig.searchOnType || this.searchResult.clear();
    const i = Date.now().toString();
    this._searchResult.query = this._searchQuery;
    const r = this._register(new be());
    this._replacePattern = new Oca(this.replaceString, this._searchQuery.contentPattern), this._startStreamDelay = new Promise(l => setTimeout(l, this.searchConfig.searchOnType && !e.useIndex ? 150 : 0));
    const s = this.doSearch(e, r, this._searchQuery, i, t, n),
      o = s.asyncResults,
      a = s.syncResults;
    t && a.forEach(l => {
      l && t(l);
    });
    const c = Date.now();
    return {
      asyncResults: o.then(l => (this.onSearchCompleted(l, Date.now() - c, i), l), l => {
        throw this.onSearchError(l, Date.now() - c), l;
      }),
      syncResults: a
    };
  }
  onSearchCompleted(e, t, n) {
    if (!this._searchQuery) throw new Error("onSearchCompleted must be called after a search is started");
    if (this._searchResult.add(this._resultQueue, n), this._resultQueue.length = 0, this.searchResult.setCachedSearchComplete(e), this.experimentService.checkFeatureGate("search_telemetry", {
      disableExposureLog: !1
    }) && this._searchQuery && this._searchQuery._reason === "searchView") {
      const i = this._searchResult.matches(),
        r = [];
      let s = 0;
      const o = 200;
      for (const a of i) {
        const c = a.matches(),
          l = o - s;
        if (l <= 0) break;
        const u = c.slice(0, l).map(h => {
          const p = h.range();
          return {
            lineNumber: p.startLineNumber,
            column: p.startColumn,
            matchText: h.text()
          };
        });
        r.push({
          filePath: this.contextService.asRelativePath(a.resource, !1),
          matchCount: a.count(),
          matches: u
        }), s += u.length;
      }
      this.telemService.recordCppSessionEvent({
        case: "searchEvent",
        query: this._searchQuery.contentPattern.pattern,
        resultCount: this._searchResult.count(),
        fileCount: this._searchResult.fileCount(),
        isRegex: this._searchQuery.contentPattern.isRegExp ?? !1,
        isCaseSensitive: this._searchQuery.contentPattern.isCaseSensitive ?? !1,
        isWholeWord: this._searchQuery.contentPattern.isWordMatch ?? !1,
        filesToInclude: this._searchQuery.includePattern ? Object.keys(this._searchQuery.includePattern).join(",") : void 0,
        filesToExclude: this._searchQuery.excludePattern ? Object.keys(this._searchQuery.excludePattern).join(",") : void 0,
        durationMs: t,
        results: r
      });
    }
    return e;
  }
  onSearchError(e, t) {
    Ia(e) && (this.onSearchCompleted(this.searchCancelledForNewSearch ? {
      exit: 1,
      results: [],
      messages: []
    } : void 0, t, ""), this.searchCancelledForNewSearch = !1);
  }
  onSearchProgress(e, t, n = !0) {
    e.resource && (this._resultQueue.push(e), n ? this._resultQueue.length && (this._searchResult.add(this._resultQueue, t, !0), this._resultQueue.length = 0) : this._startStreamDelay.then(() => {
      this._resultQueue.length && (this._searchResult.add(this._resultQueue, t, !0), this._resultQueue.length = 0);
    }));
  }
  get searchConfig() {
    return this.configurationService.getValue("search");
  }
  cancelSearch(e = !1) {
    return this.currentCancelTokenSource ? (this.searchCancelledForNewSearch = e, this.currentCancelTokenSource.cancel(), !0) : !1;
  }
  dispose() {
    this.cancelSearch(), this.searchResult.dispose(), super.dispose();
  }
};
Orn = re([C(0, AZ), C(1, qt), C(2, wt), C(3, Gn), C(4, pNm), C(5, lZ), C(6, ei), C(7, zr)], Orn);
var bIa = class {
  constructor(e) {
    this.instantiationService = e, this._searchModel = null;
  }
  get searchModel() {
    return this._searchModel || (this._searchModel = this.instantiationService.createInstance(Orn)), this._searchModel;
  }
  set searchModel(e) {
    this._searchModel?.dispose(), this._searchModel = e;
  }
};
bIa = re([C(0, wt)], bIa);