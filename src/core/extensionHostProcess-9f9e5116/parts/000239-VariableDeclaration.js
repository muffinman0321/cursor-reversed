var Mde = class Gv {
  constructor(n, a, r, s, o, i, l) {
    this._textDocumentsAndEditors = r, this._textDocuments = s, this._extHostFileSystem = o, this._extHostSearch = i, this._logService = l, this._notebookStatusBarItemProviders = new Map(), this._documents = new Ua(), this._editors = new Map(), this._onDidChangeActiveNotebookEditor = new w(), this.onDidChangeActiveNotebookEditor = this._onDidChangeActiveNotebookEditor.event, this._visibleNotebookEditors = [], this._onDidOpenNotebookDocument = new w(), this.onDidOpenNotebookDocument = this._onDidOpenNotebookDocument.event, this._onDidCloseNotebookDocument = new w(), this.onDidCloseNotebookDocument = this._onDidCloseNotebookDocument.event, this._onDidChangeVisibleNotebookEditors = new w(), this.onDidChangeVisibleNotebookEditors = this._onDidChangeVisibleNotebookEditors.event, this._statusBarCache = new hs("NotebookCellStatusBarCache"), this._handlePool = 0, this._notebookSerializer = new Map(), this._notebookProxy = n.getProxy(Te.MainThreadNotebook), this._notebookDocumentsProxy = n.getProxy(Te.MainThreadNotebookDocuments), this._notebookEditorsProxy = n.getProxy(Te.MainThreadNotebookEditors), this._commandsConverter = a.converter, a.registerArgumentProcessor({
      processArgument: m => {
        if (m && m.$mid === Vn.NotebookCellActionContext) {
          const d = m.notebookEditor?.notebookUri,
            u = m.cell.handle,
            _ = this._documents.get(d)?.getCell(u);
          if (_) return _.apiCell;
        }
        if (m && m.$mid === Vn.NotebookActionContext) {
          const d = m.uri,
            u = this._documents.get(d);
          if (u) return u.apiNotebook;
        }
        return m;
      }
    }), Gv._registerApiCommands(a);
  }
  get activeNotebookEditor() {
    return this._activeNotebookEditor?.apiEditor;
  }
  get visibleNotebookEditors() {
    return this._visibleNotebookEditors.map(n => n.apiEditor);
  }
  getEditorById(n) {
    const a = this._editors.get(n);
    if (!a) throw new Error(`unknown text editor: ${n}. known editors: ${[...this._editors.keys()]} `);
    return a;
  }
  getIdByEditor(n) {
    for (const [a, r] of this._editors) if (r.apiEditor === n) return a;
  }
  get notebookDocuments() {
    return [...this._documents.values()];
  }
  getNotebookDocument(n, a) {
    const r = this._documents.get(n);
    if (!r && !a) throw new Error(`NO notebook document for '${n}'`);
    return r;
  }
  static _convertNotebookRegistrationData(n, a) {
    if (!a) return;
    const r = a.filenamePattern.map(s => mR.from(s)).filter(s => s !== void 0);
    if (a.filenamePattern && !r) {
      console.warn(`Notebook content provider view options file name pattern is invalid ${a.filenamePattern}`);
      return;
    }
    return {
      extension: n.identifier,
      providerDisplayName: n.displayName || n.name,
      displayName: a.displayName,
      filenamePattern: r,
      priority: a.exclusive ? Nde.exclusive : void 0
    };
  }
  registerNotebookCellStatusBarItemProvider(n, a, r) {
    const s = Gv._notebookStatusBarItemProviderHandlePool++,
      o = typeof r.onDidChangeCellStatusBarItems == "function" ? Gv._notebookStatusBarItemProviderHandlePool++ : void 0;
    this._notebookStatusBarItemProviders.set(s, r), this._notebookProxy.$registerNotebookCellStatusBarItemProvider(s, o, a);
    let i;
    return o !== void 0 && (i = r.onDidChangeCellStatusBarItems(l => this._notebookProxy.$emitCellStatusBarEvent(o))), new Xe(() => {
      this._notebookStatusBarItemProviders.delete(s), this._notebookProxy.$unregisterNotebookCellStatusBarItemProvider(s, o), i?.dispose();
    });
  }
  async createNotebookDocument(n) {
    const a = await this._notebookDocumentsProxy.$tryCreateNotebook({
      viewType: n.viewType,
      content: n.content && Li.from(n.content)
    });
    return A.revive(a);
  }
  async openNotebookDocument(n) {
    const a = this._documents.get(n);
    if (a) return a.apiNotebook;
    const r = await this._notebookDocumentsProxy.$tryOpenNotebook(n),
      s = this._documents.get(A.revive(r));
    return Oc(s?.apiNotebook);
  }
  async showNotebookDocument(n, a) {
    let r;
    typeof a == "object" ? r = {
      position: Ma.from(a.viewColumn),
      preserveFocus: a.preserveFocus,
      selections: a.selections && a.selections.map(Hs.from),
      pinned: typeof a.preview == "boolean" ? !a.preview : void 0,
      label: typeof a.asRepl == "string" ? a.asRepl : typeof a.asRepl == "object" ? a.asRepl.label : void 0
    } : r = {
      preserveFocus: !1,
      pinned: !0
    };
    const s = a?.asRepl ? "repl" : n.notebookType,
      o = await this._notebookEditorsProxy.$tryShowNotebookDocument(n.uri, s, r),
      i = o && this._editors.get(o)?.apiEditor;
    if (i) return i;
    throw o ? new Error(`Could NOT open editor for "${n.uri.toString()}" because another editor opened in the meantime.`) : new Error(`Could NOT open editor for "${n.uri.toString()}".`);
  }
  async $provideNotebookCellStatusBarItems(n, a, r, s) {
    const o = this._notebookStatusBarItemProviders.get(n),
      i = A.revive(a),
      l = this._documents.get(i);
    if (!l || !o) return;
    const m = l.getCellFromIndex(r);
    if (!m) return;
    const d = await o.provideCellStatusBarItems(m.apiCell, s);
    if (!d) return;
    const u = new ke(),
      p = this._statusBarCache.add([u]),
      g = (Array.isArray(d) ? d : [d]).map(v => mP.from(v, this._commandsConverter, u));
    return {
      cacheId: p,
      items: g
    };
  }
  $releaseNotebookCellStatusBarItems(n) {
    this._statusBarCache.get(n, 0)?.dispose(), this._statusBarCache.delete(n);
  }
  registerNotebookSerializer(n, a, r, s, o) {
    if (fh(a)) throw new Error("viewType cannot be empty or just whitespace");
    const i = this._handlePool++;
    return this._notebookSerializer.set(i, {
      viewType: a,
      serializer: r,
      options: s
    }), this._notebookProxy.$registerNotebookSerializer(i, {
      id: n.identifier,
      location: n.extensionLocation
    }, a, dP.from(s), Gv._convertNotebookRegistrationData(n, o)), de(() => {
      this._notebookSerializer.delete(i), this._notebookProxy.$unregisterNotebookSerializer(i);
    });
  }
  async $dataToNotebook(n, a, r) {
    const s = this._notebookSerializer.get(n);
    if (!s) throw new Error("NO serializer found");
    const o = await s.serializer.deserializeNotebook(a.buffer, r);
    return new Aa(Li.from(o));
  }
  async $notebookToData(n, a, r) {
    const s = this._notebookSerializer.get(n);
    if (!s) throw new Error("NO serializer found");
    const o = await s.serializer.serializeNotebook(Li.to(a.value), r);
    return $.wrap(o);
  }
  async $saveNotebook(n, a, r, s, o) {
    const i = A.revive(a),
      l = this._notebookSerializer.get(n);
    if (this.trace(`enter saveNotebook(versionId: ${r}, ${i.toString()})`), !l) throw new Error("NO serializer found");
    const m = this._documents.get(i);
    if (!m) throw new Error("Document NOT found");
    if (m.versionId !== r) throw new Error("Document version mismatch");
    if (!this._extHostFileSystem.value.isWritableFileSystem(i.scheme)) throw new QM(h(2924, null, this._resourceForError(i)), ZM.FILE_PERMISSION_DENIED);
    const d = {
      metadata: a5(m.apiNotebook.metadata, v => !(l.options?.transientDocumentMetadata ?? {})[v]),
      cells: []
    };
    for (const v of m.apiNotebook.getCells()) {
      const R = new GE(v.kind, v.document.getText(), v.document.languageId, v.mime, l.options?.transientOutputs ? [] : [...v.outputs], v.metadata, v.executionSummary);
      R.metadata = a5(v.metadata, E => !(l.options?.transientCellMetadata ?? {})[E]), d.cells.push(R);
    }
    if (await this._validateWriteFile(i, s), o.isCancellationRequested) throw new Error("canceled");
    const u = await l.serializer.serializeNotebook(d, o);
    if (o.isCancellationRequested) throw new Error("canceled");
    this.trace(`serialized versionId: ${r} ${i.toString()}`), await this._extHostFileSystem.value.writeFile(i, u), this.trace(`Finished write versionId: ${r} ${i.toString()}`);
    const p = this._extHostFileSystem.getFileSystemProviderExtUri(i.scheme),
      _ = await this._extHostFileSystem.value.stat(i),
      g = {
        name: p.basename(i),
        isFile: (_.type & cr.File) !== 0,
        isDirectory: (_.type & cr.Directory) !== 0,
        isSymbolicLink: (_.type & cr.SymbolicLink) !== 0,
        mtime: _.mtime,
        ctime: _.ctime,
        size: _.size,
        readonly: !!((_.permissions ?? 0) & em.Readonly) || !this._extHostFileSystem.value.isWritableFileSystem(i.scheme),
        locked: !!((_.permissions ?? 0) & em.Locked),
        etag: Q8({
          mtime: _.mtime,
          size: _.size
        }),
        children: void 0
      };
    return this.trace(`exit saveNotebook(versionId: ${r}, ${i.toString()})`), g;
  }
  async $searchInNotebooks(n, a, r, s, o) {
    const i = this._notebookSerializer.get(n)?.serializer;
    if (!i) return {
      limitHit: !1,
      results: []
    };
    const l = new kB();
    await (async (_, g, v) => {
      await Promise.all(_.map(async R => await Promise.all(R.filenamePatterns.map(E => {
        const S = {
          _reason: v._reason,
          folderQueries: v.folderQueries,
          includePattern: v.includePattern,
          excludePattern: v.excludePattern,
          maxResults: v.maxResults,
          type: 1,
          filePattern: E
        };
        return this._extHostSearch.doInternalFileSearchWithCustomCallback(S, g, C => {
          C.forEach(I => {
            l.has(I) || s.some(N => R.isFromSettings && !N.isFromSettings ? !1 : N.filenamePatterns.some(U => Klt(U, I))) || l.add(I);
          });
        }).catch(C => {
          if (C.code === "ENOENT") return console.warn("Could not find notebook search results, ignoring notebook results."), {
            limitHit: !1,
            messages: []
          };
          throw C;
        });
      }))));
    })(r, o, a);
    const d = new Ua();
    let u = !1;
    const p = Array.from(l).map(async _ => {
      const g = [];
      try {
        if (o.isCancellationRequested) return;
        if (a.maxResults && [...d.values()].reduce((S, C) => S + C.cellResults.length, 0) > a.maxResults) {
          u = !0;
          return;
        }
        const v = [],
          R = this._documents.get(_);
        if (R) R.apiNotebook.getCells().forEach(C => v.push({
          input: C.document.getText(),
          outputs: C.outputs.flatMap(I => I.items.map(M => M.data.toString()))
        }));else {
          const S = await this._extHostFileSystem.value.readFile(_),
            C = $.fromString(S.toString()),
            I = await i.deserializeNotebook(C.buffer, o);
          if (o.isCancellationRequested) return;
          Li.from(I).cells.forEach(N => v.push({
            input: N.source,
            outputs: N.outputs.flatMap(U => U.items.map(B => B.valueBytes.toString()))
          }));
        }
        if (o.isCancellationRequested) return;
        v.forEach((S, C) => {
          const I = a.contentPattern.pattern,
            M = new Glt(S.input, void 0, S.outputs),
            N = M.findInInputs(I),
            U = M.findInOutputs(I),
            B = U.flatMap(q => Ade(q.matches, q.textBuffer)).map((q, H) => (q.webviewIndex = H, q));
          if (N.length > 0 || U.length > 0) {
            const q = {
              index: C,
              contentResults: Ade(N, M.inputTextBuffer),
              webviewResults: B
            };
            g.push(q);
          }
        });
        const E = {
          resource: _,
          cellResults: g
        };
        d.set(_, E);
        return;
      } catch {
        return;
      }
    });
    return await Promise.all(p), {
      limitHit: u,
      results: [...d.values()]
    };
  }
  async _validateWriteFile(n, a) {
    const r = await this._extHostFileSystem.value.stat(n);
    if (typeof a?.mtime == "number" && typeof a.etag == "string" && a.etag !== KIe && typeof r.mtime == "number" && typeof r.size == "number" && a.mtime < r.mtime && a.etag !== Q8({
      mtime: a.mtime,
      size: r.size
    })) throw new QM(h(2925, null), ZM.FILE_MODIFIED_SINCE, a);
  }
  _resourceForError(n) {
    return n.scheme === ue.file ? n.fsPath : n.toString();
  }
  _createExtHostEditor(n, a, r) {
    if (this._editors.has(a)) throw new Error(`editor with id ALREADY EXSIST: ${a}`);
    const s = new GG(a, this._notebookEditorsProxy, n, r.visibleRanges.map(Hs.to), r.selections.map(Hs.to), typeof r.viewColumn == "number" ? Ma.to(r.viewColumn) : void 0, r.viewType);
    this._editors.set(a, s);
  }
  $acceptDocumentAndEditorsDelta(n) {
    if (n.value.removedDocuments) for (const r of n.value.removedDocuments) {
      const s = A.revive(r),
        o = this._documents.get(s);
      o && (o.dispose(), this._documents.delete(s), this._textDocumentsAndEditors.acceptDocumentsAndEditorsDelta({
        removedDocuments: o.apiNotebook.getCells().map(i => i.document.uri)
      }), this._onDidCloseNotebookDocument.fire(o.apiNotebook));
      for (const i of this._editors.values()) i.notebookData.uri.toString() === s.toString() && this._editors.delete(i.id);
    }
    if (n.value.addedDocuments) {
      const r = [];
      for (const s of n.value.addedDocuments) {
        const o = A.revive(s.uri);
        if (this._documents.has(o)) throw new Error(`adding EXISTING notebook ${o} `);
        const i = new Clt(this._notebookDocumentsProxy, this._textDocumentsAndEditors, this._textDocuments, o, s);
        r.push(...s.cells.map(l => LG.asModelAddData(l))), this._documents.get(o)?.dispose(), this._documents.set(o, i), this._textDocumentsAndEditors.acceptDocumentsAndEditorsDelta({
          addedDocuments: r
        }), this._onDidOpenNotebookDocument.fire(i.apiNotebook);
      }
    }
    if (n.value.addedEditors) for (const r of n.value.addedEditors) {
      if (this._editors.has(r.id)) return;
      const s = A.revive(r.documentUri),
        o = this._documents.get(s);
      o && this._createExtHostEditor(o, r.id, r);
    }
    const a = [];
    if (n.value.removedEditors) for (const r of n.value.removedEditors) {
      const s = this._editors.get(r);
      s && (this._editors.delete(r), this._activeNotebookEditor?.id === s.id && (this._activeNotebookEditor = void 0), a.push(s));
    }
    if (n.value.visibleEditors) {
      this._visibleNotebookEditors = n.value.visibleEditors.map(s => this._editors.get(s)).filter(s => !!s);
      const r = new Set();
      this._visibleNotebookEditors.forEach(s => r.add(s.id));
      for (const s of this._editors.values()) {
        const o = r.has(s.id);
        s._acceptVisibility(o);
      }
      this._visibleNotebookEditors = [...this._editors.values()].map(s => s).filter(s => s.visible), this._onDidChangeVisibleNotebookEditors.fire(this.visibleNotebookEditors);
    }
    n.value.newActiveEditor === null ? this._activeNotebookEditor = void 0 : n.value.newActiveEditor && (this._editors.get(n.value.newActiveEditor) || console.error(`FAILED to find active notebook editor ${n.value.newActiveEditor}`), this._activeNotebookEditor = this._editors.get(n.value.newActiveEditor)), n.value.newActiveEditor !== void 0 && this._onDidChangeActiveNotebookEditor.fire(this._activeNotebookEditor?.apiEditor);
  }
  static _registerApiCommands(n) {
    const a = le.String.with("notebookType", "A notebook type"),
      r = new Fe("vscode.executeDataToNotebook", "_executeDataToNotebook", "Invoke notebook serializer", [a, new le("data", "Bytes to convert to data", o => o instanceof Uint8Array, o => $.wrap(o))], new Ge("Notebook Data", o => Li.to(o.value))),
      s = new Fe("vscode.executeNotebookToData", "_executeNotebookToData", "Invoke notebook serializer", [a, new le("NotebookData", "Notebook data to convert to bytes", o => !0, o => new Aa(Li.from(o)))], new Ge("Bytes", o => o.buffer));
    n.registerApiCommand(r), n.registerApiCommand(s);
  }
  trace(n) {
    this._logService.trace(`[Extension Host Notebook] ${n}`);
  }
};
Mde._notebookStatusBarItemProviderHandlePool = 0;
var $lt = Mde;
T();
var zlt = class {
  constructor(e, n, a, r = {
    timeout: 1500,
    errors: 3
  }) {
    this._logService = e, this._notebooksAndEditors = n, this._mainThreadBulkEdits = a, this._thresholds = r, this._onWillSaveNotebookDocumentEvent = new gh();
  }
  dispose() {}
  getOnWillSaveNotebookDocumentEvent(e) {
    return (n, a, r) => {
      const s = function (i) {
        n.call(a, i);
      };
      return s.extension = e, this._onWillSaveNotebookDocumentEvent.event(s, void 0, r);
    };
  }
  async $participateInSave(e, n, a) {
    const r = A.revive(e),
      s = this._notebooksAndEditors.getNotebookDocument(r);
    if (!s) throw new Error("Unable to resolve notebook document");
    const o = [];
    if (await this._onWillSaveNotebookDocumentEvent.fireAsync({
      notebook: s.apiNotebook,
      reason: oR.to(n)
    }, a, async (l, m) => {
      const d = Date.now(),
        u = await await Promise.resolve(l);
      Date.now() - d > this._thresholds.timeout && this._logService.warn("onWillSaveNotebookDocument-listener from extension", m.extension.identifier), !a.isCancellationRequested && u && (u instanceof sm ? o.push(u) : this._logService.warn("onWillSaveNotebookDocument-listener from extension", m.extension.identifier, "ignored due to invalid data"));
    }), a.isCancellationRequested) return !1;
    if (o.length === 0) return !0;
    const i = {
      edits: []
    };
    for (const l of o) {
      const {
        edits: m
      } = Xt.from(l);
      i.edits = i.edits.concat(m);
    }
    return this._mainThreadBulkEdits.$tryApplyWorkspaceEdit(new Aa(i));
  }
};
T();
var Ylt = class {
  constructor(e) {
    this._notebooksAndEditors = e, this._onDidSaveNotebookDocument = new w(), this.onDidSaveNotebookDocument = this._onDidSaveNotebookDocument.event, this._onDidChangeNotebookDocument = new w(), this.onDidChangeNotebookDocument = this._onDidChangeNotebookDocument.event;
  }
  $acceptModelChanged(e, n, a, r) {
    const o = this._notebooksAndEditors.getNotebookDocument(A.revive(e)).acceptModelChanged(n.value, a, r);
    this._onDidChangeNotebookDocument.fire(o);
  }
  $acceptDirtyStateChanged(e, n) {
    this._notebooksAndEditors.getNotebookDocument(A.revive(e)).acceptDirty(n);
  }
  $acceptModelSaved(e) {
    const n = this._notebooksAndEditors.getNotebookDocument(A.revive(e));
    this._onDidSaveNotebookDocument.fire(n.apiNotebook);
  }
};
T();
var YG = class {
  constructor(e, n) {
    this._logService = e, this._notebooksAndEditors = n, this._onDidChangeNotebookEditorSelection = new w(), this._onDidChangeNotebookEditorVisibleRanges = new w(), this.onDidChangeNotebookEditorSelection = this._onDidChangeNotebookEditorSelection.event, this.onDidChangeNotebookEditorVisibleRanges = this._onDidChangeNotebookEditorVisibleRanges.event;
  }
  $acceptEditorPropertiesChanged(e, n) {
    this._logService.debug("ExtHostNotebook#$acceptEditorPropertiesChanged", e, n);
    const a = this._notebooksAndEditors.getEditorById(e);
    n.visibleRanges && a._acceptVisibleRanges(n.visibleRanges.ranges.map(Hs.to)), n.selections && a._acceptSelections(n.selections.selections.map(Hs.to)), n.visibleRanges && this._onDidChangeNotebookEditorVisibleRanges.fire({
      notebookEditor: a.apiEditor,
      visibleRanges: a.apiEditor.visibleRanges
    }), n.selections && this._onDidChangeNotebookEditorSelection.fire(Object.freeze({
      notebookEditor: a.apiEditor,
      selections: a.apiEditor.selections
    }));
  }
  $acceptEditorViewColumns(e) {
    for (const n in e) this._notebooksAndEditors.getEditorById(n)._acceptViewColumn(Ma.to(e[n]));
  }
};
YG = J([L(0, en)], YG), T(), T();
var rk = (e => (e[e.Output = 1] = "Output", e[e.OutputItems = 2] = "OutputItems", e[e.ExecutionState = 3] = "ExecutionState", e))(rk || {}),
  pEt = _e("INotebookExecutionService");
T();
var jlt = 100,
  _Et = _e("INotebookKernelService"),
  TEt = _e("INotebookKernelHistoryService"),
  jG = class {
    constructor(e, n, a, r, s) {
      this._initData = n, this._extHostNotebook = a, this._commands = r, this._logService = s, this._activeExecutions = new Ua(), this._activeNotebookExecutions = new Ua(), this._kernelDetectionTask = new Map(), this._kernelDetectionTaskHandlePool = 0, this._kernelSourceActionProviders = new Map(), this._kernelSourceActionProviderHandlePool = 0, this._kernelData = new Map(), this._handlePool = 0, this._onDidChangeCellExecutionState = new w(), this.onDidChangeNotebookCellExecutionState = this._onDidChangeCellExecutionState.event, this.id = 0, this.variableStore = {}, this._proxy = e.getProxy(Te.MainThreadNotebookKernels);
      const o = new Fe("notebook.selectKernel", "_notebook.selectKernel", "Trigger kernel picker for specified notebook editor widget", [new le("options", "Select kernel options", l => !0, l => {
          if (l && "notebookEditor" in l && "id" in l) {
            const m = this._extHostNotebook.getIdByEditor(l.notebookEditor);
            return {
              id: l.id,
              extension: l.extension,
              notebookEditorId: m
            };
          } else if (l && "notebookEditor" in l) {
            const m = this._extHostNotebook.getIdByEditor(l.notebookEditor);
            if (m === void 0) throw new Error(`Cannot invoke 'notebook.selectKernel' for unrecognized notebook editor ${l.notebookEditor.notebook.uri.toString()}`);
            return {
              notebookEditorId: m
            };
          }
          return l;
        })], Ge.Void),
        i = new Fe("vscode.executeNotebookVariableProvider", "_executeNotebookVariableProvider", "Execute notebook variable provider", [le.Uri], new Ge("A promise that resolves to an array of variables", (l, m) => l.map(d => ({
          variable: {
            name: d.name,
            value: d.value,
            expression: d.expression,
            type: d.type,
            language: d.language
          },
          hasNamedChildren: d.hasNamedChildren,
          indexedChildrenCount: d.indexedChildrenCount
        }))));
      this._commands.registerApiCommand(o), this._commands.registerApiCommand(i);
    }
    createNotebookController(e, n, a, r, s, o) {
      for (const M of this._kernelData.values()) if (M.controller.id === n && Dn.equals(e.identifier, M.extensionId)) throw new Error(`notebook controller with id '${n}' ALREADY exist`);
      const i = this._handlePool++,
        l = this;
      this._logService.trace(`NotebookController[${i}], CREATED by ${e.identifier.value}, ${n}`);
      const m = () => console.warn(`NO execute handler from notebook controller '${_.id}' of extension: '${e.identifier}'`);
      let d = !1;
      const u = new w(),
        p = new w(),
        _ = {
          id: fI(e.identifier, n),
          notebookType: a,
          extensionId: e.identifier,
          extensionLocation: e.extensionLocation,
          label: r || e.identifier.value,
          preloads: o ? o.map(cR.from) : []
        };
      let g = s ?? m,
        v,
        R;
      this._proxy.$addKernel(i, _).catch(M => {
        console.log(M), d = !0;
      });
      let E = 0;
      const S = () => {
          if (d) return;
          const M = ++E;
          Promise.resolve().then(() => {
            M === E && this._proxy.$updateKernel(i, _);
          });
        },
        C = new Ua(),
        I = {
          get id() {
            return n;
          },
          get notebookType() {
            return _.notebookType;
          },
          onDidChangeSelectedNotebooks: u.event,
          get label() {
            return _.label;
          },
          set label(M) {
            _.label = M ?? e.displayName ?? e.name, S();
          },
          get detail() {
            return _.detail ?? "";
          },
          set detail(M) {
            _.detail = M, S();
          },
          get description() {
            return _.description ?? "";
          },
          set description(M) {
            _.description = M, S();
          },
          get supportedLanguages() {
            return _.supportedLanguages;
          },
          set supportedLanguages(M) {
            _.supportedLanguages = M, S();
          },
          get supportsExecutionOrder() {
            return _.supportsExecutionOrder ?? !1;
          },
          set supportsExecutionOrder(M) {
            _.supportsExecutionOrder = M, S();
          },
          get rendererScripts() {
            return _.preloads ? _.preloads.map(cR.to) : [];
          },
          get executeHandler() {
            return g;
          },
          set executeHandler(M) {
            g = M ?? m;
          },
          get interruptHandler() {
            return v;
          },
          set interruptHandler(M) {
            v = M, _.supportsInterrupt = !!M, S();
          },
          set variableProvider(M) {
            Q(e, "notebookVariableProvider"), R = M, _.hasVariableProvider = !!M, M?.onDidChangeVariables(N => l._proxy.$variablesUpdated(N.uri)), S();
          },
          get variableProvider() {
            return R;
          },
          createNotebookCellExecution(M) {
            if (d) throw new Error("notebook controller is DISPOSED");
            if (!C.has(M.notebook.uri)) throw l._logService.trace(`NotebookController[${i}] NOT associated to notebook, associated to THESE notebooks:`, Array.from(C.keys()).map(N => N.toString())), new Error(`notebook controller is NOT associated to notebook: ${M.notebook.uri.toString()}`);
            return l._createNotebookCellExecution(M, fI(e.identifier, this.id));
          },
          createNotebookExecution(M) {
            if (Q(e, "notebookExecution"), d) throw new Error("notebook controller is DISPOSED");
            if (!C.has(M.uri)) throw l._logService.trace(`NotebookController[${i}] NOT associated to notebook, associated to THESE notebooks:`, Array.from(C.keys()).map(N => N.toString())), new Error(`notebook controller is NOT associated to notebook: ${M.uri.toString()}`);
            return l._createNotebookExecution(M, fI(e.identifier, this.id));
          },
          dispose: () => {
            d || (this._logService.trace(`NotebookController[${i}], DISPOSED`), d = !0, this._kernelData.delete(i), u.dispose(), p.dispose(), this._proxy.$removeKernel(i));
          },
          updateNotebookAffinity(M, N) {
            N === BE.Hidden && Q(e, "notebookControllerAffinityHidden"), l._proxy.$updateNotebookPriority(i, M.uri, N);
          },
          onDidReceiveMessage: p.event,
          postMessage(M, N) {
            return Q(e, "notebookMessaging"), l._proxy.$postMessage(i, N && l._extHostNotebook.getIdByEditor(N), M);
          },
          asWebviewUri(M) {
            return Q(e, "notebookMessaging"), HT(M, l._initData.remote);
          }
        };
      return this._kernelData.set(i, {
        extensionId: e.identifier,
        controller: I,
        onDidReceiveMessage: p,
        onDidChangeSelection: u,
        associatedNotebooks: C
      }), I;
    }
    getIdByController(e) {
      for (const [n, a] of this._kernelData) if (a.controller === e) return fI(a.extensionId, e.id);
      return null;
    }
    createNotebookControllerDetectionTask(e, n) {
      const a = this._kernelDetectionTaskHandlePool++,
        r = this;
      this._logService.trace(`NotebookControllerDetectionTask[${a}], CREATED by ${e.identifier.value}`), this._proxy.$addKernelDetectionTask(a, n);
      const s = {
        dispose: () => {
          this._kernelDetectionTask.delete(a), r._proxy.$removeKernelDetectionTask(a);
        }
      };
      return this._kernelDetectionTask.set(a, s), s;
    }
    registerKernelSourceActionProvider(e, n, a) {
      const r = this._kernelSourceActionProviderHandlePool++,
        s = typeof a.onDidChangeNotebookKernelSourceActions == "function" ? r : void 0,
        o = this;
      this._kernelSourceActionProviders.set(r, a), this._logService.trace(`NotebookKernelSourceActionProvider[${r}], CREATED by ${e.identifier.value}`), this._proxy.$addKernelSourceActionProvider(r, r, n);
      let i;
      return s !== void 0 && (i = a.onDidChangeNotebookKernelSourceActions(l => this._proxy.$emitNotebookKernelSourceActionsChangeEvent(s))), {
        dispose: () => {
          this._kernelSourceActionProviders.delete(r), o._proxy.$removeKernelSourceActionProvider(r, r), i?.dispose();
        }
      };
    }
    async $provideKernelSourceActions(e, n) {
      const a = this._kernelSourceActionProviders.get(e);
      if (a) {
        const r = new ke();
        return ((await a.provideNotebookKernelSourceActions(n)) ?? []).map(o => cP.from(o, this._commands.converter, r));
      }
      return [];
    }
    $acceptNotebookAssociation(e, n, a) {
      const r = this._kernelData.get(e);
      if (r) {
        const s = this._extHostNotebook.getNotebookDocument(A.revive(n));
        a ? r.associatedNotebooks.set(s.uri, !0) : r.associatedNotebooks.delete(s.uri), this._logService.trace(`NotebookController[${e}] ASSOCIATE notebook`, s.uri.toString(), a), r.onDidChangeSelection.fire({
          selected: a,
          notebook: s.apiNotebook
        });
      }
    }
    async $executeCells(e, n, a) {
      const r = this._kernelData.get(e);
      if (!r) return;
      const s = this._extHostNotebook.getNotebookDocument(A.revive(n)),
        o = [];
      for (const i of a) {
        const l = s.getCell(i);
        l && o.push(l.apiCell);
      }
      try {
        this._logService.trace(`NotebookController[${e}] EXECUTE cells`, s.uri.toString(), o.length), await r.controller.executeHandler.call(r.controller, o, s.apiNotebook, r.controller);
      } catch (i) {
        this._logService.error(`NotebookController[${e}] execute cells FAILED`, i), console.error(i);
      }
    }
    async $cancelCells(e, n, a) {
      const r = this._kernelData.get(e);
      if (!r) return;
      const s = this._extHostNotebook.getNotebookDocument(A.revive(n));
      if (r.controller.interruptHandler) await r.controller.interruptHandler.call(r.controller, s.apiNotebook);else for (const o of a) {
        const i = s.getCell(o);
        i && this._activeExecutions.get(i.uri)?.cancel();
      }
      if (r.controller.interruptHandler) {
        const o = this._activeNotebookExecutions.get(s.uri);
        this._activeNotebookExecutions.delete(s.uri), a.length && Array.isArray(o) && o.length && o.forEach(i => i.dispose());
      }
    }
    async $provideVariables(e, n, a, r, s, o, i) {
      const l = this._kernelData.get(e);
      if (!l) return;
      const m = this._extHostNotebook.getNotebookDocument(A.revive(a)),
        d = l.controller.variableProvider;
      if (!d) return;
      let u;
      if (r !== void 0) {
        if (u = this.variableStore[r], !u) return;
      } else this.variableStore = {};
      const p = s === "named" ? FE.Named : FE.Indexed,
        _ = d.provideVariables(m.apiNotebook, u, p, o, i);
      let g = 0;
      for await (const v of _) {
        if (i.isCancellationRequested) return;
        const R = {
          id: this.id++,
          name: v.variable.name,
          value: v.variable.value,
          type: v.variable.type,
          interfaces: v.variable.interfaces,
          language: v.variable.language,
          expression: v.variable.expression,
          hasNamedChildren: v.hasNamedChildren,
          indexedChildrenCount: v.indexedChildrenCount,
          extensionId: l.extensionId.value
        };
        if (this.variableStore[R.id] = v.variable, this._proxy.$receiveVariable(n, R), g++ >= jlt) return;
      }
    }
    $acceptKernelMessageFromRenderer(e, n, a) {
      const r = this._kernelData.get(e);
      if (!r) return;
      const s = this._extHostNotebook.getEditorById(n);
      r.onDidReceiveMessage.fire(Object.freeze({
        editor: s.apiEditor,
        message: a
      }));
    }
    $cellExecutionChanged(e, n, a) {
      const s = this._extHostNotebook.getNotebookDocument(A.revive(e)).getCell(n);
      if (s) {
        const o = a ? lP.to(a) : P_.Idle;
        o !== void 0 && this._onDidChangeCellExecutionState.fire({
          cell: s.apiCell,
          state: o
        });
      }
    }
    _createNotebookCellExecution(e, n) {
      if (e.index < 0) throw new Error("CANNOT execute cell that has been REMOVED from notebook");
      const r = this._extHostNotebook.getNotebookDocument(e.notebook.uri).getCellFromApiCell(e);
      if (!r) throw new Error("invalid cell");
      if (this._activeExecutions.has(r.uri)) throw new Error(`duplicate execution for ${r.uri}`);
      const s = new Xlt(n, r, this._proxy);
      this._activeExecutions.set(r.uri, s);
      const o = s.onDidChangeState(() => {
        s.state === 2 && (s.dispose(), o.dispose(), this._activeExecutions.delete(r.uri));
      });
      return s.asApiObject();
    }
    _createNotebookExecution(e, n) {
      const a = this._extHostNotebook.getNotebookDocument(e.uri),
        r = e.getCells().find(i => {
          const l = a.getCellFromApiCell(i);
          return l && this._activeExecutions.has(l.uri);
        });
      if (r) throw new Error(`duplicate cell execution for ${r.document.uri}`);
      if (this._activeNotebookExecutions.has(a.uri)) throw new Error(`duplicate notebook execution for ${a.uri}`);
      const s = new Qlt(n, a, this._proxy),
        o = s.onDidChangeState(() => {
          s.state === 2 && (s.dispose(), o.dispose(), this._activeNotebookExecutions.delete(a.uri));
        });
      return this._activeNotebookExecutions.set(a.uri, [s, o]), s.asApiObject();
    }
  };
jG = J([L(4, en)], jG);