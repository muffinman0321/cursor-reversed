var _ExtHostNotebookController = class kn {
  constructor(a, n, t, s, r, o, i) {
    this._textDocumentsAndEditors = t, this._textDocuments = s, this._extHostFileSystem = r, this._extHostSearch = o, this._logService = i, this._notebookStatusBarItemProviders = new Map(), this._documents = new ResourceMap(), this._editors = new Map(), this._onDidChangeActiveNotebookEditor = new Emitter(), this.onDidChangeActiveNotebookEditor = this._onDidChangeActiveNotebookEditor.event, this._visibleNotebookEditors = [], this._onDidOpenNotebookDocument = new Emitter(), this.onDidOpenNotebookDocument = this._onDidOpenNotebookDocument.event, this._onDidCloseNotebookDocument = new Emitter(), this.onDidCloseNotebookDocument = this._onDidCloseNotebookDocument.event, this._onDidChangeVisibleNotebookEditors = new Emitter(), this.onDidChangeVisibleNotebookEditors = this._onDidChangeVisibleNotebookEditors.event, this._statusBarCache = new Cache2("NotebookCellStatusBarCache"), this._handlePool = 0, this._notebookSerializer = new Map(), this._notebookProxy = a.getProxy(MainContext.MainThreadNotebook), this._notebookDocumentsProxy = a.getProxy(MainContext.MainThreadNotebookDocuments), this._notebookEditorsProxy = a.getProxy(MainContext.MainThreadNotebookEditors), this._commandsConverter = n.converter, n.registerArgumentProcessor({
      processArgument: l => {
        if (l && l.$mid === MarshalledId.NotebookCellActionContext) {
          const m = l.notebookEditor?.notebookUri,
            d = l.cell.handle,
            u = this._documents.get(m)?.getCell(d);
          if (u) return u.apiCell;
        }
        if (l && l.$mid === MarshalledId.NotebookActionContext) {
          const m = l.uri,
            d = this._documents.get(m);
          if (d) return d.apiNotebook;
        }
        return l;
      }
    }), kn._registerApiCommands(n);
  }
  get activeNotebookEditor() {
    return this._activeNotebookEditor?.apiEditor;
  }
  get visibleNotebookEditors() {
    return this._visibleNotebookEditors.map(a => a.apiEditor);
  }
  getEditorById(a) {
    const n = this._editors.get(a);
    if (!n) throw new Error(`unknown text editor: ${a}. known editors: ${[...this._editors.keys()]} `);
    return n;
  }
  getIdByEditor(a) {
    for (const [n, t] of this._editors) if (t.apiEditor === a) return n;
  }
  get notebookDocuments() {
    return [...this._documents.values()];
  }
  getNotebookDocument(a, n) {
    const t = this._documents.get(a);
    if (!t && !n) throw new Error(`NO notebook document for '${a}'`);
    return t;
  }
  static _convertNotebookRegistrationData(a, n) {
    if (!n) return;
    const t = n.filenamePattern.map(s => NotebookExclusiveDocumentPattern.from(s)).filter(s => s !== void 0);
    if (n.filenamePattern && !t) {
      console.warn(`Notebook content provider view options file name pattern is invalid ${n.filenamePattern}`);
      return;
    }
    return {
      extension: a.identifier,
      providerDisplayName: a.displayName || a.name,
      displayName: n.displayName,
      filenamePattern: t,
      priority: n.exclusive ? RegisteredEditorPriority.exclusive : void 0
    };
  }
  registerNotebookCellStatusBarItemProvider(a, n, t) {
    const s = kn._notebookStatusBarItemProviderHandlePool++,
      r = typeof t.onDidChangeCellStatusBarItems == "function" ? kn._notebookStatusBarItemProviderHandlePool++ : void 0;
    this._notebookStatusBarItemProviders.set(s, t), this._notebookProxy.$registerNotebookCellStatusBarItemProvider(s, r, n);
    let o;
    return r !== void 0 && (o = t.onDidChangeCellStatusBarItems(i => this._notebookProxy.$emitCellStatusBarEvent(r))), new Disposable2(() => {
      this._notebookStatusBarItemProviders.delete(s), this._notebookProxy.$unregisterNotebookCellStatusBarItemProvider(s, r), o?.dispose();
    });
  }
  async createNotebookDocument(a) {
    const n = await this._notebookDocumentsProxy.$tryCreateNotebook({
      viewType: a.viewType,
      content: a.content && NotebookData2.from(a.content)
    });
    return URI.revive(n);
  }
  async openNotebookDocument(a) {
    const n = this._documents.get(a);
    if (n) return n.apiNotebook;
    const t = await this._notebookDocumentsProxy.$tryOpenNotebook(a),
      s = this._documents.get(URI.revive(t));
    return assertIsDefined(s?.apiNotebook);
  }
  async showNotebookDocument(a, n) {
    let t;
    typeof n == "object" ? t = {
      position: ViewColumn2.from(n.viewColumn),
      preserveFocus: n.preserveFocus,
      selections: n.selections && n.selections.map(NotebookRange2.from),
      pinned: typeof n.preview == "boolean" ? !n.preview : void 0,
      label: typeof n.asRepl == "string" ? n.asRepl : typeof n.asRepl == "object" ? n.asRepl.label : void 0
    } : t = {
      preserveFocus: !1,
      pinned: !0
    };
    const s = n?.asRepl ? "repl" : a.notebookType,
      r = await this._notebookEditorsProxy.$tryShowNotebookDocument(a.uri, s, t),
      o = r && this._editors.get(r)?.apiEditor;
    if (o) return o;
    throw r ? new Error(`Could NOT open editor for "${a.uri.toString()}" because another editor opened in the meantime.`) : new Error(`Could NOT open editor for "${a.uri.toString()}".`);
  }
  async $provideNotebookCellStatusBarItems(a, n, t, s) {
    const r = this._notebookStatusBarItemProviders.get(a),
      o = URI.revive(n),
      i = this._documents.get(o);
    if (!i || !r) return;
    const l = i.getCellFromIndex(t);
    if (!l) return;
    const m = await r.provideCellStatusBarItems(l.apiCell, s);
    if (!m) return;
    const d = new DisposableStore(),
      c = this._statusBarCache.add([d]),
      _ = (Array.isArray(m) ? m : [m]).map(T => NotebookStatusBarItem.from(T, this._commandsConverter, d));
    return {
      cacheId: c,
      items: _
    };
  }
  $releaseNotebookCellStatusBarItems(a) {
    this._statusBarCache.get(a, 0)?.dispose(), this._statusBarCache.delete(a);
  }
  registerNotebookSerializer(a, n, t, s, r) {
    if (isFalsyOrWhitespace(n)) throw new Error("viewType cannot be empty or just whitespace");
    const o = this._handlePool++;
    return this._notebookSerializer.set(o, {
      viewType: n,
      serializer: t,
      options: s
    }), this._notebookProxy.$registerNotebookSerializer(o, {
      id: a.identifier,
      location: a.extensionLocation
    }, n, NotebookDocumentContentOptions.from(s), kn._convertNotebookRegistrationData(a, r)), toDisposable(() => {
      this._notebookSerializer.delete(o), this._notebookProxy.$unregisterNotebookSerializer(o);
    });
  }
  async $dataToNotebook(a, n, t) {
    const s = this._notebookSerializer.get(a);
    if (!s) throw new Error("NO serializer found");
    const r = await s.serializer.deserializeNotebook(n.buffer, t);
    return new SerializableObjectWithBuffers(NotebookData2.from(r));
  }
  async $notebookToData(a, n, t) {
    const s = this._notebookSerializer.get(a);
    if (!s) throw new Error("NO serializer found");
    const r = await s.serializer.serializeNotebook(NotebookData2.to(n.value), t);
    return VSBuffer.wrap(r);
  }
  async $saveNotebook(a, n, t, s, r) {
    const o = URI.revive(n),
      i = this._notebookSerializer.get(a);
    if (this.trace(`enter saveNotebook(versionId: ${t}, ${o.toString()})`), !i) throw new Error("NO serializer found");
    const l = this._documents.get(o);
    if (!l) throw new Error("Document NOT found");
    if (l.versionId !== t) throw new Error("Document version mismatch");
    if (!this._extHostFileSystem.value.isWritableFileSystem(o.scheme)) throw new FileOperationError(localize(2924, null, this._resourceForError(o)), FileOperationResult.FILE_PERMISSION_DENIED);
    const m = {
      metadata: filter(l.apiNotebook.metadata, T => !(i.options?.transientDocumentMetadata ?? {})[T]),
      cells: []
    };
    for (const T of l.apiNotebook.getCells()) {
      const v = new NotebookCellData(T.kind, T.document.getText(), T.document.languageId, T.mime, i.options?.transientOutputs ? [] : [...T.outputs], T.metadata, T.executionSummary);
      v.metadata = filter(T.metadata, g => !(i.options?.transientCellMetadata ?? {})[g]), m.cells.push(v);
    }
    if (await this._validateWriteFile(o, s), r.isCancellationRequested) throw new Error("canceled");
    const d = await i.serializer.serializeNotebook(m, r);
    if (r.isCancellationRequested) throw new Error("canceled");
    this.trace(`serialized versionId: ${t} ${o.toString()}`), await this._extHostFileSystem.value.writeFile(o, d), this.trace(`Finished write versionId: ${t} ${o.toString()}`);
    const c = this._extHostFileSystem.getFileSystemProviderExtUri(o.scheme),
      u = await this._extHostFileSystem.value.stat(o),
      _ = {
        name: c.basename(o),
        isFile: (u.type & FileType.File) !== 0,
        isDirectory: (u.type & FileType.Directory) !== 0,
        isSymbolicLink: (u.type & FileType.SymbolicLink) !== 0,
        mtime: u.mtime,
        ctime: u.ctime,
        size: u.size,
        readonly: !!((u.permissions ?? 0) & FilePermission.Readonly) || !this._extHostFileSystem.value.isWritableFileSystem(o.scheme),
        locked: !!((u.permissions ?? 0) & FilePermission.Locked),
        etag: etag({
          mtime: u.mtime,
          size: u.size
        }),
        children: void 0
      };
    return this.trace(`exit saveNotebook(versionId: ${t}, ${o.toString()})`), _;
  }
  async $searchInNotebooks(a, n, t, s, r) {
    const o = this._notebookSerializer.get(a)?.serializer;
    if (!o) return {
      limitHit: !1,
      results: []
    };
    const i = new ResourceSet();
    await (async (u, _, T) => {
      await Promise.all(u.map(async v => await Promise.all(v.filenamePatterns.map(g => {
        const h = {
          _reason: T._reason,
          folderQueries: T.folderQueries,
          includePattern: T.includePattern,
          excludePattern: T.excludePattern,
          maxResults: T.maxResults,
          type: 1,
          filePattern: g
        };
        return this._extHostSearch.doInternalFileSearchWithCustomCallback(h, _, S => {
          S.forEach(y => {
            i.has(y) || s.some(C => v.isFromSettings && !C.isFromSettings ? !1 : C.filenamePatterns.some(M => globMatchesResource(M, y))) || i.add(y);
          });
        }).catch(S => {
          if (S.code === "ENOENT") return console.warn("Could not find notebook search results, ignoring notebook results."), {
            limitHit: !1,
            messages: []
          };
          throw S;
        });
      }))));
    })(t, r, n);
    const m = new ResourceMap();
    let d = !1;
    const c = Array.from(i).map(async u => {
      const _ = [];
      try {
        if (r.isCancellationRequested) return;
        if (n.maxResults && [...m.values()].reduce((h, S) => h + S.cellResults.length, 0) > n.maxResults) {
          d = !0;
          return;
        }
        const T = [],
          v = this._documents.get(u);
        if (v) v.apiNotebook.getCells().forEach(S => T.push({
          input: S.document.getText(),
          outputs: S.outputs.flatMap(y => y.items.map(A => A.data.toString()))
        }));else {
          const h = await this._extHostFileSystem.value.readFile(u),
            S = VSBuffer.fromString(h.toString()),
            y = await o.deserializeNotebook(S.buffer, r);
          if (r.isCancellationRequested) return;
          NotebookData2.from(y).cells.forEach(C => T.push({
            input: C.source,
            outputs: C.outputs.flatMap(M => M.items.map(b => b.valueBytes.toString()))
          }));
        }
        if (r.isCancellationRequested) return;
        T.forEach((h, S) => {
          const y = n.contentPattern.pattern,
            A = new CellSearchModel(h.input, void 0, h.outputs),
            C = A.findInInputs(y),
            M = A.findInOutputs(y),
            b = M.flatMap(U => genericCellMatchesToTextSearchMatches(U.matches, U.textBuffer)).map((U, G) => (U.webviewIndex = G, U));
          if (C.length > 0 || M.length > 0) {
            const U = {
              index: S,
              contentResults: genericCellMatchesToTextSearchMatches(C, A.inputTextBuffer),
              webviewResults: b
            };
            _.push(U);
          }
        });
        const g = {
          resource: u,
          cellResults: _
        };
        m.set(u, g);
        return;
      } catch {
        return;
      }
    });
    return await Promise.all(c), {
      limitHit: d,
      results: [...m.values()]
    };
  }
  async _validateWriteFile(a, n) {
    const t = await this._extHostFileSystem.value.stat(a);
    if (typeof n?.mtime == "number" && typeof n.etag == "string" && n.etag !== ETAG_DISABLED && typeof t.mtime == "number" && typeof t.size == "number" && n.mtime < t.mtime && n.etag !== etag({
      mtime: n.mtime,
      size: t.size
    })) throw new FileOperationError(localize(2925, null), FileOperationResult.FILE_MODIFIED_SINCE, n);
  }
  _resourceForError(a) {
    return a.scheme === Schemas.file ? a.fsPath : a.toString();
  }
  _createExtHostEditor(a, n, t) {
    if (this._editors.has(n)) throw new Error(`editor with id ALREADY EXSIST: ${n}`);
    const s = new ExtHostNotebookEditor(n, this._notebookEditorsProxy, a, t.visibleRanges.map(NotebookRange2.to), t.selections.map(NotebookRange2.to), typeof t.viewColumn == "number" ? ViewColumn2.to(t.viewColumn) : void 0, t.viewType);
    this._editors.set(n, s);
  }
  $acceptDocumentAndEditorsDelta(a) {
    if (a.value.removedDocuments) for (const t of a.value.removedDocuments) {
      const s = URI.revive(t),
        r = this._documents.get(s);
      r && (r.dispose(), this._documents.delete(s), this._textDocumentsAndEditors.acceptDocumentsAndEditorsDelta({
        removedDocuments: r.apiNotebook.getCells().map(o => o.document.uri)
      }), this._onDidCloseNotebookDocument.fire(r.apiNotebook));
      for (const o of this._editors.values()) o.notebookData.uri.toString() === s.toString() && this._editors.delete(o.id);
    }
    if (a.value.addedDocuments) {
      const t = [];
      for (const s of a.value.addedDocuments) {
        const r = URI.revive(s.uri);
        if (this._documents.has(r)) throw new Error(`adding EXISTING notebook ${r} `);
        const o = new ExtHostNotebookDocument(this._notebookDocumentsProxy, this._textDocumentsAndEditors, this._textDocuments, r, s);
        t.push(...s.cells.map(i => ExtHostCell.asModelAddData(i))), this._documents.get(r)?.dispose(), this._documents.set(r, o), this._textDocumentsAndEditors.acceptDocumentsAndEditorsDelta({
          addedDocuments: t
        }), this._onDidOpenNotebookDocument.fire(o.apiNotebook);
      }
    }
    if (a.value.addedEditors) for (const t of a.value.addedEditors) {
      if (this._editors.has(t.id)) return;
      const s = URI.revive(t.documentUri),
        r = this._documents.get(s);
      r && this._createExtHostEditor(r, t.id, t);
    }
    const n = [];
    if (a.value.removedEditors) for (const t of a.value.removedEditors) {
      const s = this._editors.get(t);
      s && (this._editors.delete(t), this._activeNotebookEditor?.id === s.id && (this._activeNotebookEditor = void 0), n.push(s));
    }
    if (a.value.visibleEditors) {
      this._visibleNotebookEditors = a.value.visibleEditors.map(s => this._editors.get(s)).filter(s => !!s);
      const t = new Set();
      this._visibleNotebookEditors.forEach(s => t.add(s.id));
      for (const s of this._editors.values()) {
        const r = t.has(s.id);
        s._acceptVisibility(r);
      }
      this._visibleNotebookEditors = [...this._editors.values()].map(s => s).filter(s => s.visible), this._onDidChangeVisibleNotebookEditors.fire(this.visibleNotebookEditors);
    }
    a.value.newActiveEditor === null ? this._activeNotebookEditor = void 0 : a.value.newActiveEditor && (this._editors.get(a.value.newActiveEditor) || console.error(`FAILED to find active notebook editor ${a.value.newActiveEditor}`), this._activeNotebookEditor = this._editors.get(a.value.newActiveEditor)), a.value.newActiveEditor !== void 0 && this._onDidChangeActiveNotebookEditor.fire(this._activeNotebookEditor?.apiEditor);
  }
  static _registerApiCommands(a) {
    const n = ApiCommandArgument.String.with("notebookType", "A notebook type"),
      t = new ApiCommand("vscode.executeDataToNotebook", "_executeDataToNotebook", "Invoke notebook serializer", [n, new ApiCommandArgument("data", "Bytes to convert to data", r => r instanceof Uint8Array, r => VSBuffer.wrap(r))], new ApiCommandResult("Notebook Data", r => NotebookData2.to(r.value))),
      s = new ApiCommand("vscode.executeNotebookToData", "_executeNotebookToData", "Invoke notebook serializer", [n, new ApiCommandArgument("NotebookData", "Notebook data to convert to bytes", r => !0, r => new SerializableObjectWithBuffers(NotebookData2.from(r)))], new ApiCommandResult("Bytes", r => r.buffer));
    a.registerApiCommand(t), a.registerApiCommand(s);
  }
  trace(a) {
    this._logService.trace(`[Extension Host Notebook] ${a}`);
  }
};
_ExtHostNotebookController._notebookStatusBarItemProviderHandlePool = 0;
var ExtHostNotebookController = _ExtHostNotebookController,
  ExtHostNotebookDocumentSaveParticipant = class {
    constructor(e, a, n, t = {
      timeout: 1500,
      errors: 3
    }) {
      this._logService = e, this._notebooksAndEditors = a, this._mainThreadBulkEdits = n, this._thresholds = t, this._onWillSaveNotebookDocumentEvent = new AsyncEmitter();
    }
    dispose() {}
    getOnWillSaveNotebookDocumentEvent(e) {
      return (a, n, t) => {
        const s = function (o) {
          a.call(n, o);
        };
        return s.extension = e, this._onWillSaveNotebookDocumentEvent.event(s, void 0, t);
      };
    }
    async $participateInSave(e, a, n) {
      const t = URI.revive(e),
        s = this._notebooksAndEditors.getNotebookDocument(t);
      if (!s) throw new Error("Unable to resolve notebook document");
      const r = [];
      if (await this._onWillSaveNotebookDocumentEvent.fireAsync({
        notebook: s.apiNotebook,
        reason: TextDocumentSaveReason2.to(a)
      }, n, async (i, l) => {
        const m = Date.now(),
          d = await await Promise.resolve(i);
        Date.now() - m > this._thresholds.timeout && this._logService.warn("onWillSaveNotebookDocument-listener from extension", l.extension.identifier), !n.isCancellationRequested && d && (d instanceof WorkspaceEdit ? r.push(d) : this._logService.warn("onWillSaveNotebookDocument-listener from extension", l.extension.identifier, "ignored due to invalid data"));
      }), n.isCancellationRequested) return !1;
      if (r.length === 0) return !0;
      const o = {
        edits: []
      };
      for (const i of r) {
        const {
          edits: l
        } = WorkspaceEdit2.from(i);
        o.edits = o.edits.concat(l);
      }
      return this._mainThreadBulkEdits.$tryApplyWorkspaceEdit(new SerializableObjectWithBuffers(o));
    }
  },
  ExtHostNotebookDocuments = class {
    constructor(e) {
      this._notebooksAndEditors = e, this._onDidSaveNotebookDocument = new Emitter(), this.onDidSaveNotebookDocument = this._onDidSaveNotebookDocument.event, this._onDidChangeNotebookDocument = new Emitter(), this.onDidChangeNotebookDocument = this._onDidChangeNotebookDocument.event;
    }
    $acceptModelChanged(e, a, n, t) {
      const r = this._notebooksAndEditors.getNotebookDocument(URI.revive(e)).acceptModelChanged(a.value, n, t);
      this._onDidChangeNotebookDocument.fire(r);
    }
    $acceptDirtyStateChanged(e, a) {
      this._notebooksAndEditors.getNotebookDocument(URI.revive(e)).acceptDirty(a);
    }
    $acceptModelSaved(e) {
      const a = this._notebooksAndEditors.getNotebookDocument(URI.revive(e));
      this._onDidSaveNotebookDocument.fire(a.apiNotebook);
    }
  },
  ExtHostNotebookEditors = class {
    constructor(e, a) {
      this._logService = e, this._notebooksAndEditors = a, this._onDidChangeNotebookEditorSelection = new Emitter(), this._onDidChangeNotebookEditorVisibleRanges = new Emitter(), this.onDidChangeNotebookEditorSelection = this._onDidChangeNotebookEditorSelection.event, this.onDidChangeNotebookEditorVisibleRanges = this._onDidChangeNotebookEditorVisibleRanges.event;
    }
    $acceptEditorPropertiesChanged(e, a) {
      this._logService.debug("ExtHostNotebook#$acceptEditorPropertiesChanged", e, a);
      const n = this._notebooksAndEditors.getEditorById(e);
      a.visibleRanges && n._acceptVisibleRanges(a.visibleRanges.ranges.map(NotebookRange2.to)), a.selections && n._acceptSelections(a.selections.selections.map(NotebookRange2.to)), a.visibleRanges && this._onDidChangeNotebookEditorVisibleRanges.fire({
        notebookEditor: n.apiEditor,
        visibleRanges: n.apiEditor.visibleRanges
      }), a.selections && this._onDidChangeNotebookEditorSelection.fire(Object.freeze({
        notebookEditor: n.apiEditor,
        selections: n.apiEditor.selections
      }));
    }
    $acceptEditorViewColumns(e) {
      for (const a in e) this._notebooksAndEditors.getEditorById(a)._acceptViewColumn(ViewColumn2.to(e[a]));
    }
  };
ExtHostNotebookEditors = __decorate([__param(0, ILogService)], ExtHostNotebookEditors);
var CellExecutionUpdateType = (e => (e[e.Output = 1] = "Output", e[e.OutputItems = 2] = "OutputItems", e[e.ExecutionState = 3] = "ExecutionState", e))(CellExecutionUpdateType || {}),
  INotebookExecutionService = createDecorator("INotebookExecutionService"),
  variablePageSize = 100,
  INotebookKernelService = createDecorator("INotebookKernelService"),
  INotebookKernelHistoryService = createDecorator("INotebookKernelHistoryService"),
  ExtHostNotebookKernels = class {
    constructor(e, a, n, t, s) {
      this._initData = a, this._extHostNotebook = n, this._commands = t, this._logService = s, this._activeExecutions = new ResourceMap(), this._activeNotebookExecutions = new ResourceMap(), this._kernelDetectionTask = new Map(), this._kernelDetectionTaskHandlePool = 0, this._kernelSourceActionProviders = new Map(), this._kernelSourceActionProviderHandlePool = 0, this._kernelData = new Map(), this._handlePool = 0, this._onDidChangeCellExecutionState = new Emitter(), this.onDidChangeNotebookCellExecutionState = this._onDidChangeCellExecutionState.event, this.id = 0, this.variableStore = {}, this._proxy = e.getProxy(MainContext.MainThreadNotebookKernels);
      const r = new ApiCommand("notebook.selectKernel", "_notebook.selectKernel", "Trigger kernel picker for specified notebook editor widget", [new ApiCommandArgument("options", "Select kernel options", i => !0, i => {
          if (i && "notebookEditor" in i && "id" in i) {
            const l = this._extHostNotebook.getIdByEditor(i.notebookEditor);
            return {
              id: i.id,
              extension: i.extension,
              notebookEditorId: l
            };
          } else if (i && "notebookEditor" in i) {
            const l = this._extHostNotebook.getIdByEditor(i.notebookEditor);
            if (l === void 0) throw new Error(`Cannot invoke 'notebook.selectKernel' for unrecognized notebook editor ${i.notebookEditor.notebook.uri.toString()}`);
            return {
              notebookEditorId: l
            };
          }
          return i;
        })], ApiCommandResult.Void),
        o = new ApiCommand("vscode.executeNotebookVariableProvider", "_executeNotebookVariableProvider", "Execute notebook variable provider", [ApiCommandArgument.Uri], new ApiCommandResult("A promise that resolves to an array of variables", (i, l) => i.map(m => ({
          variable: {
            name: m.name,
            value: m.value,
            expression: m.expression,
            type: m.type,
            language: m.language
          },
          hasNamedChildren: m.hasNamedChildren,
          indexedChildrenCount: m.indexedChildrenCount
        }))));
      this._commands.registerApiCommand(r), this._commands.registerApiCommand(o);
    }
    createNotebookController(e, a, n, t, s, r) {
      for (const A of this._kernelData.values()) if (A.controller.id === a && ExtensionIdentifier.equals(e.identifier, A.extensionId)) throw new Error(`notebook controller with id '${a}' ALREADY exist`);
      const o = this._handlePool++,
        i = this;
      this._logService.trace(`NotebookController[${o}], CREATED by ${e.identifier.value}, ${a}`);
      const l = () => console.warn(`NO execute handler from notebook controller '${u.id}' of extension: '${e.identifier}'`);
      let m = !1;
      const d = new Emitter(),
        c = new Emitter(),
        u = {
          id: createKernelId(e.identifier, a),
          notebookType: n,
          extensionId: e.identifier,
          extensionLocation: e.extensionLocation,
          label: t || e.identifier.value,
          preloads: r ? r.map(NotebookRendererScript2.from) : []
        };
      let _ = s ?? l,
        T,
        v;
      this._proxy.$addKernel(o, u).catch(A => {
        console.log(A), m = !0;
      });
      let g = 0;
      const h = () => {
          if (m) return;
          const A = ++g;
          Promise.resolve().then(() => {
            A === g && this._proxy.$updateKernel(o, u);
          });
        },
        S = new ResourceMap(),
        y = {
          get id() {
            return a;
          },
          get notebookType() {
            return u.notebookType;
          },
          onDidChangeSelectedNotebooks: d.event,
          get label() {
            return u.label;
          },
          set label(A) {
            u.label = A ?? e.displayName ?? e.name, h();
          },
          get detail() {
            return u.detail ?? "";
          },
          set detail(A) {
            u.detail = A, h();
          },
          get description() {
            return u.description ?? "";
          },
          set description(A) {
            u.description = A, h();
          },
          get supportedLanguages() {
            return u.supportedLanguages;
          },
          set supportedLanguages(A) {
            u.supportedLanguages = A, h();
          },
          get supportsExecutionOrder() {
            return u.supportsExecutionOrder ?? !1;
          },
          set supportsExecutionOrder(A) {
            u.supportsExecutionOrder = A, h();
          },
          get rendererScripts() {
            return u.preloads ? u.preloads.map(NotebookRendererScript2.to) : [];
          },
          get executeHandler() {
            return _;
          },
          set executeHandler(A) {
            _ = A ?? l;
          },
          get interruptHandler() {
            return T;
          },
          set interruptHandler(A) {
            T = A, u.supportsInterrupt = !!A, h();
          },
          set variableProvider(A) {
            checkProposedApiEnabled(e, "notebookVariableProvider"), v = A, u.hasVariableProvider = !!A, A?.onDidChangeVariables(C => i._proxy.$variablesUpdated(C.uri)), h();
          },
          get variableProvider() {
            return v;
          },
          createNotebookCellExecution(A) {
            if (m) throw new Error("notebook controller is DISPOSED");
            if (!S.has(A.notebook.uri)) throw i._logService.trace(`NotebookController[${o}] NOT associated to notebook, associated to THESE notebooks:`, Array.from(S.keys()).map(C => C.toString())), new Error(`notebook controller is NOT associated to notebook: ${A.notebook.uri.toString()}`);
            return i._createNotebookCellExecution(A, createKernelId(e.identifier, this.id));
          },
          createNotebookExecution(A) {
            if (checkProposedApiEnabled(e, "notebookExecution"), m) throw new Error("notebook controller is DISPOSED");
            if (!S.has(A.uri)) throw i._logService.trace(`NotebookController[${o}] NOT associated to notebook, associated to THESE notebooks:`, Array.from(S.keys()).map(C => C.toString())), new Error(`notebook controller is NOT associated to notebook: ${A.uri.toString()}`);
            return i._createNotebookExecution(A, createKernelId(e.identifier, this.id));
          },
          dispose: () => {
            m || (this._logService.trace(`NotebookController[${o}], DISPOSED`), m = !0, this._kernelData.delete(o), d.dispose(), c.dispose(), this._proxy.$removeKernel(o));
          },
          updateNotebookAffinity(A, C) {
            C === NotebookControllerAffinity2.Hidden && checkProposedApiEnabled(e, "notebookControllerAffinityHidden"), i._proxy.$updateNotebookPriority(o, A.uri, C);
          },
          onDidReceiveMessage: c.event,
          postMessage(A, C) {
            return checkProposedApiEnabled(e, "notebookMessaging"), i._proxy.$postMessage(o, C && i._extHostNotebook.getIdByEditor(C), A);
          },
          asWebviewUri(A) {
            return checkProposedApiEnabled(e, "notebookMessaging"), asWebviewUri(A, i._initData.remote);
          }
        };
      return this._kernelData.set(o, {
        extensionId: e.identifier,
        controller: y,
        onDidReceiveMessage: c,
        onDidChangeSelection: d,
        associatedNotebooks: S
      }), y;
    }
    getIdByController(e) {
      for (const [a, n] of this._kernelData) if (n.controller === e) return createKernelId(n.extensionId, e.id);
      return null;
    }
    createNotebookControllerDetectionTask(e, a) {
      const n = this._kernelDetectionTaskHandlePool++,
        t = this;
      this._logService.trace(`NotebookControllerDetectionTask[${n}], CREATED by ${e.identifier.value}`), this._proxy.$addKernelDetectionTask(n, a);
      const s = {
        dispose: () => {
          this._kernelDetectionTask.delete(n), t._proxy.$removeKernelDetectionTask(n);
        }
      };
      return this._kernelDetectionTask.set(n, s), s;
    }
    registerKernelSourceActionProvider(e, a, n) {
      const t = this._kernelSourceActionProviderHandlePool++,
        s = typeof n.onDidChangeNotebookKernelSourceActions == "function" ? t : void 0,
        r = this;
      this._kernelSourceActionProviders.set(t, n), this._logService.trace(`NotebookKernelSourceActionProvider[${t}], CREATED by ${e.identifier.value}`), this._proxy.$addKernelSourceActionProvider(t, t, a);
      let o;
      return s !== void 0 && (o = n.onDidChangeNotebookKernelSourceActions(i => this._proxy.$emitNotebookKernelSourceActionsChangeEvent(s))), {
        dispose: () => {
          this._kernelSourceActionProviders.delete(t), r._proxy.$removeKernelSourceActionProvider(t, t), o?.dispose();
        }
      };
    }
    async $provideKernelSourceActions(e, a) {
      const n = this._kernelSourceActionProviders.get(e);
      if (n) {
        const t = new DisposableStore();
        return ((await n.provideNotebookKernelSourceActions(a)) ?? []).map(r => NotebookKernelSourceAction2.from(r, this._commands.converter, t));
      }
      return [];
    }
    $acceptNotebookAssociation(e, a, n) {
      const t = this._kernelData.get(e);
      if (t) {
        const s = this._extHostNotebook.getNotebookDocument(URI.revive(a));
        n ? t.associatedNotebooks.set(s.uri, !0) : t.associatedNotebooks.delete(s.uri), this._logService.trace(`NotebookController[${e}] ASSOCIATE notebook`, s.uri.toString(), n), t.onDidChangeSelection.fire({
          selected: n,
          notebook: s.apiNotebook
        });
      }
    }
    async $executeCells(e, a, n) {
      const t = this._kernelData.get(e);
      if (!t) return;
      const s = this._extHostNotebook.getNotebookDocument(URI.revive(a)),
        r = [];
      for (const o of n) {
        const i = s.getCell(o);
        i && r.push(i.apiCell);
      }
      try {
        this._logService.trace(`NotebookController[${e}] EXECUTE cells`, s.uri.toString(), r.length), await t.controller.executeHandler.call(t.controller, r, s.apiNotebook, t.controller);
      } catch (o) {
        this._logService.error(`NotebookController[${e}] execute cells FAILED`, o), console.error(o);
      }
    }
    async $cancelCells(e, a, n) {
      const t = this._kernelData.get(e);
      if (!t) return;
      const s = this._extHostNotebook.getNotebookDocument(URI.revive(a));
      if (t.controller.interruptHandler) await t.controller.interruptHandler.call(t.controller, s.apiNotebook);else for (const r of n) {
        const o = s.getCell(r);
        o && this._activeExecutions.get(o.uri)?.cancel();
      }
      if (t.controller.interruptHandler) {
        const r = this._activeNotebookExecutions.get(s.uri);
        this._activeNotebookExecutions.delete(s.uri), n.length && Array.isArray(r) && r.length && r.forEach(o => o.dispose());
      }
    }
    async $provideVariables(e, a, n, t, s, r, o) {
      const i = this._kernelData.get(e);
      if (!i) return;
      const l = this._extHostNotebook.getNotebookDocument(URI.revive(n)),
        m = i.controller.variableProvider;
      if (!m) return;
      let d;
      if (t !== void 0) {
        if (d = this.variableStore[t], !d) return;
      } else this.variableStore = {};
      const c = s === "named" ? NotebookVariablesRequestKind.Named : NotebookVariablesRequestKind.Indexed,
        u = m.provideVariables(l.apiNotebook, d, c, r, o);
      let _ = 0;
      for await (const T of u) {
        if (o.isCancellationRequested) return;
        const v = {
          id: this.id++,
          name: T.variable.name,
          value: T.variable.value,
          type: T.variable.type,
          interfaces: T.variable.interfaces,
          language: T.variable.language,
          expression: T.variable.expression,
          hasNamedChildren: T.hasNamedChildren,
          indexedChildrenCount: T.indexedChildrenCount,
          extensionId: i.extensionId.value
        };
        if (this.variableStore[v.id] = T.variable, this._proxy.$receiveVariable(a, v), _++ >= variablePageSize) return;
      }
    }
    $acceptKernelMessageFromRenderer(e, a, n) {
      const t = this._kernelData.get(e);
      if (!t) return;
      const s = this._extHostNotebook.getEditorById(a);
      t.onDidReceiveMessage.fire(Object.freeze({
        editor: s.apiEditor,
        message: n
      }));
    }
    $cellExecutionChanged(e, a, n) {
      const s = this._extHostNotebook.getNotebookDocument(URI.revive(e)).getCell(a);
      if (s) {
        const r = n ? NotebookCellExecutionState3.to(n) : NotebookCellExecutionState2.Idle;
        r !== void 0 && this._onDidChangeCellExecutionState.fire({
          cell: s.apiCell,
          state: r
        });
      }
    }
    _createNotebookCellExecution(e, a) {
      if (e.index < 0) throw new Error("CANNOT execute cell that has been REMOVED from notebook");
      const t = this._extHostNotebook.getNotebookDocument(e.notebook.uri).getCellFromApiCell(e);
      if (!t) throw new Error("invalid cell");
      if (this._activeExecutions.has(t.uri)) throw new Error(`duplicate execution for ${t.uri}`);
      const s = new NotebookCellExecutionTask(a, t, this._proxy);
      this._activeExecutions.set(t.uri, s);
      const r = s.onDidChangeState(() => {
        s.state === 2 && (s.dispose(), r.dispose(), this._activeExecutions.delete(t.uri));
      });
      return s.asApiObject();
    }
    _createNotebookExecution(e, a) {
      const n = this._extHostNotebook.getNotebookDocument(e.uri),
        t = e.getCells().find(o => {
          const i = n.getCellFromApiCell(o);
          return i && this._activeExecutions.has(i.uri);
        });
      if (t) throw new Error(`duplicate cell execution for ${t.document.uri}`);
      if (this._activeNotebookExecutions.has(n.uri)) throw new Error(`duplicate notebook execution for ${n.uri}`);
      const s = new NotebookExecutionTask(a, n, this._proxy),
        r = s.onDidChangeState(() => {
          s.state === 2 && (s.dispose(), r.dispose(), this._activeNotebookExecutions.delete(n.uri));
        });
      return this._activeNotebookExecutions.set(n.uri, [s, r]), s.asApiObject();
    }
  };
ExtHostNotebookKernels = __decorate([__param(4, ILogService)], ExtHostNotebookKernels);