var ExtHostDocumentContentProvider = _ExtHostDocumentContentProvider,
  ExtHostDocumentSaveParticipant = class {
    constructor(e, a, n, t = {
      timeout: 1500,
      errors: 3
    }) {
      this._logService = e, this._documents = a, this._mainThreadBulkEdits = n, this._thresholds = t, this._callbacks = new LinkedList(), this._badListeners = new WeakMap();
    }
    dispose() {
      this._callbacks.clear();
    }
    getOnWillSaveTextDocumentEvent(e) {
      return (a, n, t) => {
        const r = {
          dispose: this._callbacks.push([a, n, e])
        };
        return Array.isArray(t) && t.push(r), r;
      };
    }
    async $participateInSave(e, a) {
      const n = URI.revive(e);
      let t = !1;
      const s = setTimeout(() => t = !0, this._thresholds.timeout),
        r = [];
      try {
        for (const o of [...this._callbacks]) {
          if (t) break;
          const i = this._documents.getDocument(n),
            l = await this._deliverEventAsyncAndBlameBadListeners(o, {
              document: i,
              reason: TextDocumentSaveReason2.to(a)
            });
          r.push(l);
        }
      } finally {
        clearTimeout(s);
      }
      return r;
    }
    _deliverEventAsyncAndBlameBadListeners([e, a, n], t) {
      const s = this._badListeners.get(e);
      return typeof s == "number" && s > this._thresholds.errors ? Promise.resolve(!1) : this._deliverEventAsync(n, e, a, t).then(() => !0, r => {
        if (this._logService.error(`onWillSaveTextDocument-listener from extension '${n.identifier.value}' threw ERROR`), this._logService.error(r), !(r instanceof Error) || r.message !== "concurrent_edits") {
          const o = this._badListeners.get(e);
          this._badListeners.set(e, o ? o + 1 : 1), typeof o == "number" && o > this._thresholds.errors && this._logService.info(`onWillSaveTextDocument-listener from extension '${n.identifier.value}' will now be IGNORED because of timeouts and/or errors`);
        }
        return !1;
      });
    }
    _deliverEventAsync(e, a, n, t) {
      const s = [],
        r = Date.now(),
        {
          document: o,
          reason: i
        } = t,
        {
          version: l
        } = o,
        m = Object.freeze({
          document: o,
          reason: i,
          waitUntil(d) {
            if (Object.isFrozen(s)) throw illegalState("waitUntil can not be called async");
            s.push(Promise.resolve(d));
          }
        });
      try {
        a.apply(n, [m]);
      } catch (d) {
        return Promise.reject(d);
      }
      return Object.freeze(s), new Promise((d, c) => {
        const u = setTimeout(() => c(new Error("timeout")), this._thresholds.timeout);
        return Promise.all(s).then(_ => {
          this._logService.debug(`onWillSaveTextDocument-listener from extension '${e.identifier.value}' finished after ${Date.now() - r}ms`), clearTimeout(u), d(_);
        }).catch(_ => {
          clearTimeout(u), c(_);
        });
      }).then(d => {
        const c = {
          edits: []
        };
        for (const u of d) if (Array.isArray(u) && u.every(_ => _ instanceof TextEdit)) for (const {
          newText: _,
          newEol: T,
          range: v
        } of u) c.edits.push({
          resource: o.uri,
          versionId: void 0,
          textEdit: {
            range: v && Range3.from(v),
            text: _,
            eol: T && EndOfLine2.from(T)
          }
        });
        if (c.edits.length !== 0) return l === o.version ? this._mainThreadBulkEdits.$tryApplyWorkspaceEdit(new SerializableObjectWithBuffers(c)) : Promise.reject(new Error("concurrent_edits"));
      });
    }
  },
  ExtHostDocuments = class {
    constructor(e, a) {
      this._onDidAddDocument = new Emitter(), this._onDidRemoveDocument = new Emitter(), this._onDidChangeDocument = new Emitter(), this._onDidSaveDocument = new Emitter(), this.onDidAddDocument = this._onDidAddDocument.event, this.onDidRemoveDocument = this._onDidRemoveDocument.event, this.onDidChangeDocument = this._onDidChangeDocument.event, this.onDidSaveDocument = this._onDidSaveDocument.event, this._toDispose = new DisposableStore(), this._documentLoader = new Map(), this._proxy = e.getProxy(MainContext.MainThreadDocuments), this._documentsAndEditors = a, this._documentsAndEditors.onDidRemoveDocuments(n => {
        for (const t of n) this._onDidRemoveDocument.fire(t.document);
      }, void 0, this._toDispose), this._documentsAndEditors.onDidAddDocuments(n => {
        for (const t of n) this._onDidAddDocument.fire(t.document);
      }, void 0, this._toDispose);
    }
    dispose() {
      this._toDispose.dispose();
    }
    getAllDocumentData() {
      return [...this._documentsAndEditors.allDocuments()];
    }
    getDocumentData(e) {
      if (!e) return;
      const a = this._documentsAndEditors.getDocument(e);
      if (a) return a;
    }
    getDocument(e) {
      const a = this.getDocumentData(e);
      if (!a?.document) throw new Error(`Unable to retrieve document from URI '${e}'`);
      return a.document;
    }
    ensureDocumentData(e, a) {
      const n = this._documentsAndEditors.getDocument(e);
      if (n && (!a?.encoding || n.document.encoding === a.encoding)) return Promise.resolve(n);
      let t = this._documentLoader.get(e.toString());
      return t ? a?.encoding && (t = t.then(s => s.document.encoding !== a.encoding ? this.ensureDocumentData(e, a) : s)) : (t = this._proxy.$tryOpenDocument(e, a).then(s => {
        this._documentLoader.delete(e.toString());
        const r = URI.revive(s);
        return assertIsDefined(this._documentsAndEditors.getDocument(r));
      }, s => (this._documentLoader.delete(e.toString()), Promise.reject(s))), this._documentLoader.set(e.toString(), t)), t;
    }
    createDocumentData(e) {
      return this._proxy.$tryCreateDocument(e).then(a => URI.revive(a));
    }
    $acceptModelLanguageChanged(e, a) {
      const n = URI.revive(e),
        t = this._documentsAndEditors.getDocument(n);
      if (!t) throw new Error("unknown document");
      this._onDidRemoveDocument.fire(t.document), t._acceptLanguageId(a), this._onDidAddDocument.fire(t.document);
    }
    $acceptModelSaved(e) {
      const a = URI.revive(e),
        n = this._documentsAndEditors.getDocument(a);
      if (!n) throw new Error("unknown document");
      this.$acceptDirtyStateChanged(e, !1), this._onDidSaveDocument.fire(n.document);
    }
    $acceptDirtyStateChanged(e, a) {
      const n = URI.revive(e),
        t = this._documentsAndEditors.getDocument(n);
      if (!t) throw new Error("unknown document");
      t._acceptIsDirty(a), this._onDidChangeDocument.fire({
        document: t.document,
        contentChanges: [],
        reason: void 0
      });
    }
    $acceptEncodingChanged(e, a) {
      const n = URI.revive(e),
        t = this._documentsAndEditors.getDocument(n);
      if (!t) throw new Error("unknown document");
      t._acceptEncoding(a), this._onDidChangeDocument.fire({
        document: t.document,
        contentChanges: [],
        reason: void 0
      });
    }
    $acceptModelChanged(e, a, n) {
      const t = URI.revive(e),
        s = this._documentsAndEditors.getDocument(t);
      if (!s) throw new Error("unknown document");
      s._acceptIsDirty(n), s.onEvents(a);
      let r;
      a.isUndoing ? r = TextDocumentChangeReason.Undo : a.isRedoing && (r = TextDocumentChangeReason.Redo), this._onDidChangeDocument.fire(deepFreeze({
        document: s.document,
        contentChanges: a.changes.map(o => ({
          range: Range3.to(o.range),
          rangeOffset: o.rangeOffset,
          rangeLength: o.rangeLength,
          text: o.text
        })),
        reason: r
      }));
    }
    setWordDefinitionFor(e, a) {
      setWordDefinitionFor(e, a);
    }
  },
  ExtHostEmbeddings = class extends Disposable {
    constructor() {
      super(...arguments), this._provider = new Map(), this._providerByModel = new Map(), this._onDidChange = this._register(new Emitter()), this.onDidChange = this._onDidChange.event, this._acceptedModels = new Set(), this._handlePool = 0;
    }
    registerEmbeddingsProvider(e, a, n) {
      if (this._providerByModel.has(a)) throw new Error("An embeddings provider for this model is already registered");
      const t = this._handlePool++;
      return this._provider.set(t, {
        id: a,
        provider: n
      }), this._providerByModel.set(a, n), this._onDidChange.fire(), toDisposable(() => {
        this._provider.delete(t), this._providerByModel.delete(a), this._onDidChange.fire();
      });
    }
    async computeEmbeddings(e, a, n) {
      n ??= CancellationToken.None;
      let t = !1;
      typeof a == "string" && (a = [a], t = !0);
      const s = this._providerByModel.get(e);
      if (!s) throw new Error(`No embeddings provider registered with id: ${e}`);
      const r = (await s.provideEmbeddings(a, n)) ?? [];
      if (r.length !== a.length) throw new Error();
      if (t) {
        if (r.length !== 1) throw new Error();
        return r[0];
      }
      return r;
    }
    async $provideEmbeddings(e, a, n) {
      const t = this._provider.get(e);
      if (!t) return [];
      const s = await t.provider.provideEmbeddings(a, n);
      return s || [];
    }
    get embeddingsModels() {
      return Array.from(new Set([...this._acceptedModels, ...this._providerByModel.keys()]));
    }
    $acceptEmbeddingModels(e) {
      this._acceptedModels = new Set(e), this._onDidChange.fire();
    }
  },
  ExtHostAiEmbeddingVector = class {
    constructor(e) {
      this._AiEmbeddingVectorProviders = new Map(), this._nextHandle = 0, this._proxy = e.getProxy(MainContext.MainThreadAiEmbeddingVector);
    }
    async $provideAiEmbeddingVector(e, a, n) {
      if (this._AiEmbeddingVectorProviders.size === 0) throw new Error("No embedding vector providers registered");
      const t = this._AiEmbeddingVectorProviders.get(e);
      if (!t) throw new Error("Embedding vector provider not found");
      const s = await t.provideEmbeddingVector(a, n);
      if (!s) throw new Error("Embedding vector provider returned undefined");
      return s;
    }
    registerEmbeddingVectorProvider(e, a, n) {
      const t = this._nextHandle;
      return this._nextHandle++, this._AiEmbeddingVectorProviders.set(t, n), this._proxy.$registerAiEmbeddingVectorProvider(a, t), new Disposable2(() => {
        this._proxy.$unregisterAiEmbeddingVectorProvider(t), this._AiEmbeddingVectorProviders.delete(t);
      });
    }
  },
  Uint8Matrix = class {
    constructor(e, a, n) {
      const t = new Uint8Array(e * a);
      for (let s = 0, r = e * a; s < r; s++) t[s] = n;
      this._data = t, this.rows = e, this.cols = a;
    }
    get(e, a) {
      return this._data[e * this.cols + a];
    }
    set(e, a, n) {
      this._data[e * this.cols + a] = n;
    }
  },
  StateMachine = class {
    constructor(e) {
      let a = 0,
        n = 0;
      for (let s = 0, r = e.length; s < r; s++) {
        const [o, i, l] = e[s];
        i > a && (a = i), o > n && (n = o), l > n && (n = l);
      }
      a++, n++;
      const t = new Uint8Matrix(n, a, 0);
      for (let s = 0, r = e.length; s < r; s++) {
        const [o, i, l] = e[s];
        t.set(o, i, l);
      }
      this._states = t, this._maxCharCode = a;
    }
    nextState(e, a) {
      return a < 0 || a >= this._maxCharCode ? 0 : this._states.get(e, a);
    }
  },
  _stateMachine = null;
function getStateMachine() {
  return _stateMachine === null && (_stateMachine = new StateMachine([[1, CharCode.h, 2], [1, CharCode.H, 2], [1, CharCode.f, 6], [1, CharCode.F, 6], [2, CharCode.t, 3], [2, CharCode.T, 3], [3, CharCode.t, 4], [3, CharCode.T, 4], [4, CharCode.p, 5], [4, CharCode.P, 5], [5, CharCode.s, 9], [5, CharCode.S, 9], [5, CharCode.Colon, 10], [6, CharCode.i, 7], [6, CharCode.I, 7], [7, CharCode.l, 8], [7, CharCode.L, 8], [8, CharCode.e, 9], [8, CharCode.E, 9], [9, CharCode.Colon, 10], [10, CharCode.Slash, 11], [11, CharCode.Slash, 12]])), _stateMachine;
}
var _classifier = null;
function getClassifier() {
  if (_classifier === null) {
    _classifier = new CharacterClassifier(0);
    const e = ` 	<>'"\u3001\u3002\uFF61\uFF64\uFF0C\uFF0E\uFF1A\uFF1B\u2018\u3008\u300C\u300E\u3014\uFF08\uFF3B\uFF5B\uFF62\uFF63\uFF5D\uFF3D\uFF09\u3015\u300F\u300D\u3009\u2019\uFF40\uFF5E\u2026`;
    for (let n = 0; n < e.length; n++) _classifier.set(e.charCodeAt(n), 1);
    const a = ".,;:";
    for (let n = 0; n < a.length; n++) _classifier.set(a.charCodeAt(n), 2);
  }
  return _classifier;
}
var LinkComputer = class St {
    static _createLink(a, n, t, s, r) {
      let o = r - 1;
      do {
        const i = n.charCodeAt(o);
        if (a.get(i) !== 2) break;
        o--;
      } while (o > s);
      if (s > 0) {
        const i = n.charCodeAt(s - 1),
          l = n.charCodeAt(o);
        (i === CharCode.OpenParen && l === CharCode.CloseParen || i === CharCode.OpenSquareBracket && l === CharCode.CloseSquareBracket || i === CharCode.OpenCurlyBrace && l === CharCode.CloseCurlyBrace) && o--;
      }
      return {
        range: {
          startLineNumber: t,
          startColumn: s + 1,
          endLineNumber: t,
          endColumn: o + 2
        },
        url: n.substring(s, o + 1)
      };
    }
    static computeLinks(a, n = getStateMachine()) {
      const t = getClassifier(),
        s = [];
      for (let r = 1, o = a.getLineCount(); r <= o; r++) {
        const i = a.getLineContent(r),
          l = i.length;
        let m = 0,
          d = 0,
          c = 0,
          u = 1,
          _ = !1,
          T = !1,
          v = !1,
          g = !1;
        for (; m < l;) {
          let h = !1;
          const S = i.charCodeAt(m);
          if (u === 13) {
            let y;
            switch (S) {
              case CharCode.OpenParen:
                _ = !0, y = 0;
                break;
              case CharCode.CloseParen:
                y = _ ? 0 : 1;
                break;
              case CharCode.OpenSquareBracket:
                v = !0, T = !0, y = 0;
                break;
              case CharCode.CloseSquareBracket:
                v = !1, y = T ? 0 : 1;
                break;
              case CharCode.OpenCurlyBrace:
                g = !0, y = 0;
                break;
              case CharCode.CloseCurlyBrace:
                y = g ? 0 : 1;
                break;
              case CharCode.SingleQuote:
              case CharCode.DoubleQuote:
              case CharCode.BackTick:
                c === S ? y = 1 : c === CharCode.SingleQuote || c === CharCode.DoubleQuote || c === CharCode.BackTick ? y = 0 : y = 1;
                break;
              case CharCode.Asterisk:
                y = c === CharCode.Asterisk ? 1 : 0;
                break;
              case CharCode.Pipe:
                y = c === CharCode.Pipe ? 1 : 0;
                break;
              case CharCode.Space:
                y = v ? 0 : 1;
                break;
              default:
                y = t.get(S);
            }
            y === 1 && (s.push(St._createLink(t, i, r, d, m)), h = !0);
          } else if (u === 12) {
            let y;
            S === CharCode.OpenSquareBracket ? (T = !0, y = 0) : y = t.get(S), y === 1 ? h = !0 : u = 13;
          } else u = n.nextState(u, S), u === 0 && (h = !0);
          h && (u = 1, _ = !1, T = !1, g = !1, d = m + 1, c = S), m++;
        }
        u === 13 && s.push(St._createLink(t, i, r, d, l));
      }
      return s;
    }
  },
  FsLinkProvider = class {
    constructor() {
      this._schemes = [];
    }
    add(e) {
      this._stateMachine = void 0, this._schemes.push(e);
    }
    delete(e) {
      const a = this._schemes.indexOf(e);
      a >= 0 && (this._schemes.splice(a, 1), this._stateMachine = void 0);
    }
    _initStateMachine() {
      if (!this._stateMachine) {
        const e = this._schemes.sort(),
          a = [];
        let n,
          t,
          s = 14,
          r = 14;
        for (const o of e) {
          let i = n ? commonPrefixLength(n, o) : 0;
          for (i === 0 ? t = 1 : t = r; i < o.length; i++) i + 1 === o.length ? (s = r, r = 9) : r += 1, a.push([t, o.toUpperCase().charCodeAt(i), r]), a.push([t, o.toLowerCase().charCodeAt(i), r]), t = r;
          n = o, r = s;
        }
        a.push([9, CharCode.Colon, 10]), a.push([10, CharCode.Slash, 12]), this._stateMachine = new StateMachine(a);
      }
    }
    provideDocumentLinks(e) {
      this._initStateMachine();
      const a = [],
        n = LinkComputer.computeLinks({
          getLineContent(t) {
            return e.lineAt(t - 1).text;
          },
          getLineCount() {
            return e.lineCount;
          }
        }, this._stateMachine);
      for (const t of n) {
        const s = DocumentLink2.to(t);
        s.target && a.push(s);
      }
      return a;
    }
  },
  ExtHostFileSystem = class yt extends Disposable {
    constructor(a, n) {
      super(), this._extHostLanguageFeatures = n, this._linkProvider = new FsLinkProvider(), this._fsProvider = new Map(), this._registeredSchemes = new Set(), this._watches = new DisposableMap(), this._linkProviderRegistration = this._register(new MutableDisposable()), this._handlePool = 0, this._proxy = a.getProxy(MainContext.MainThreadFileSystem);
    }
    dispose() {
      this._watches.dispose(), super.dispose();
    }
    registerFileSystemProvider(a, n, t, s = {}) {
      if (yt._validateFileSystemProvider(t), this._registeredSchemes.has(n)) throw new Error(`a provider for the scheme '${n}' is already registered`);
      this._linkProviderRegistration.value || (this._linkProviderRegistration.value = this._extHostLanguageFeatures.registerDocumentLinkProvider(a, "*", this._linkProvider));
      const r = this._handlePool++;
      this._linkProvider.add(n), this._registeredSchemes.add(n), this._fsProvider.set(r, t);
      let o = FileSystemProviderCapabilities.FileReadWrite;
      s.isCaseSensitive && (o += FileSystemProviderCapabilities.PathCaseSensitive), s.isReadonly && (o += FileSystemProviderCapabilities.Readonly), typeof t.copy == "function" && (o += FileSystemProviderCapabilities.FileFolderCopy), typeof t.open == "function" && typeof t.close == "function" && typeof t.read == "function" && typeof t.write == "function" && (checkProposedApiEnabled(a, "fsChunks"), o += FileSystemProviderCapabilities.FileOpenReadWriteClose);
      let i;
      s.isReadonly && isMarkdownString(s.isReadonly) && s.isReadonly.value !== "" && (i = {
        value: s.isReadonly.value,
        isTrusted: s.isReadonly.isTrusted,
        supportThemeIcons: s.isReadonly.supportThemeIcons,
        supportHtml: s.isReadonly.supportHtml,
        baseUri: s.isReadonly.baseUri,
        uris: s.isReadonly.uris
      }), this._proxy.$registerFileSystemProvider(r, n, o, i).catch(m => {
        console.error(`FAILED to register filesystem provider of ${a.identifier.value}-extension for the scheme ${n}`), console.error(m);
      });
      const l = t.onDidChangeFile(m => {
        const d = [];
        for (const c of m) {
          const {
            uri: u,
            type: _
          } = c;
          if (u.scheme !== n) continue;
          let T;
          switch (_) {
            case FileChangeType2.Changed:
              T = FileChangeType.UPDATED;
              break;
            case FileChangeType2.Created:
              T = FileChangeType.ADDED;
              break;
            case FileChangeType2.Deleted:
              T = FileChangeType.DELETED;
              break;
            default:
              throw new Error("Unknown FileChangeType");
          }
          d.push({
            resource: u,
            type: T
          });
        }
        this._proxy.$onFileSystemChange(r, d);
      });
      return toDisposable(() => {
        l.dispose(), this._linkProvider.delete(n), this._registeredSchemes.delete(n), this._fsProvider.delete(r), this._proxy.$unregisterProvider(r);
      });
    }
    static _validateFileSystemProvider(a) {
      if (!a) throw new Error("MISSING provider");
      if (typeof a.watch != "function") throw new Error("Provider does NOT implement watch");
      if (typeof a.stat != "function") throw new Error("Provider does NOT implement stat");
      if (typeof a.readDirectory != "function") throw new Error("Provider does NOT implement readDirectory");
      if (typeof a.createDirectory != "function") throw new Error("Provider does NOT implement createDirectory");
      if (typeof a.readFile != "function") throw new Error("Provider does NOT implement readFile");
      if (typeof a.writeFile != "function") throw new Error("Provider does NOT implement writeFile");
      if (typeof a.delete != "function") throw new Error("Provider does NOT implement delete");
      if (typeof a.rename != "function") throw new Error("Provider does NOT implement rename");
    }
    static _asIStat(a) {
      const {
        type: n,
        ctime: t,
        mtime: s,
        size: r,
        permissions: o
      } = a;
      return {
        type: n,
        ctime: t,
        mtime: s,
        size: r,
        permissions: o
      };
    }
    $stat(a, n) {
      return Promise.resolve(this._getFsProvider(a).stat(URI.revive(n))).then(t => yt._asIStat(t));
    }
    $readdir(a, n) {
      return Promise.resolve(this._getFsProvider(a).readDirectory(URI.revive(n)));
    }
    $readFile(a, n) {
      return Promise.resolve(this._getFsProvider(a).readFile(URI.revive(n))).then(t => VSBuffer.wrap(t));
    }
    $writeFile(a, n, t, s) {
      return Promise.resolve(this._getFsProvider(a).writeFile(URI.revive(n), t.buffer, s));
    }
    $delete(a, n, t) {
      return Promise.resolve(this._getFsProvider(a).delete(URI.revive(n), t));
    }
    $rename(a, n, t, s) {
      return Promise.resolve(this._getFsProvider(a).rename(URI.revive(n), URI.revive(t), s));
    }
    $copy(a, n, t, s) {
      const r = this._getFsProvider(a);
      if (!r.copy) throw new Error('FileSystemProvider does not implement "copy"');
      return Promise.resolve(r.copy(URI.revive(n), URI.revive(t), s));
    }
    $mkdir(a, n) {
      return Promise.resolve(this._getFsProvider(a).createDirectory(URI.revive(n)));
    }
    $watch(a, n, t, s) {
      const r = this._getFsProvider(a).watch(URI.revive(t), s);
      this._watches.set(n, r);
    }
    $unwatch(a, n) {
      this._watches.deleteAndDispose(n);
    }
    $open(a, n, t) {
      const s = this._getFsProvider(a);
      if (!s.open) throw new Error('FileSystemProvider does not implement "open"');
      return Promise.resolve(s.open(URI.revive(n), t));
    }
    $close(a, n) {
      const t = this._getFsProvider(a);
      if (!t.close) throw new Error('FileSystemProvider does not implement "close"');
      return Promise.resolve(t.close(n));
    }
    $read(a, n, t, s) {
      const r = this._getFsProvider(a);
      if (!r.read) throw new Error('FileSystemProvider does not implement "read"');
      const o = VSBuffer.alloc(s);
      return Promise.resolve(r.read(n, t, o.buffer, 0, s)).then(i => o.slice(0, i));
    }
    $write(a, n, t, s) {
      const r = this._getFsProvider(a);
      if (!r.write) throw new Error('FileSystemProvider does not implement "write"');
      return Promise.resolve(r.write(n, t, s.buffer, 0, s.byteLength));
    }
    _getFsProvider(a) {
      const n = this._fsProvider.get(a);
      if (!n) {
        const t = new Error();
        throw t.name = "ENOPRO", t.message = "no provider", t;
      }
      return n;
    }
  },
  _AbstractWatcherClient = class As extends Disposable {
    constructor(a, n, t, s) {
      super(), this.onFileChanges = a, this.onLogMessage = n, this.verboseLogging = t, this.options = s, this.watcherDisposables = this._register(new MutableDisposable()), this.requests = void 0, this.restartCounter = 0;
    }
    init() {
      const a = new DisposableStore();
      this.watcherDisposables.value = a, this.watcher = this.createWatcher(a), this.watcher.setVerboseLogging(this.verboseLogging), a.add(this.watcher.onDidChangeFile(n => this.onFileChanges(n))), a.add(this.watcher.onDidLogMessage(n => this.onLogMessage(n))), a.add(this.watcher.onDidError(n => this.onError(n.error, n.request)));
    }
    onError(a, n) {
      this._store.isDisposed || (this.canRestart(a, n) ? this.restartCounter < As.MAX_RESTARTS && this.requests ? (this.error(`restarting watcher after unexpected error: ${a}`), this.restart(this.requests)) : this.error(`gave up attempting to restart watcher after unexpected error: ${a}`) : this.error(a));
    }
    canRestart(a, n) {
      return !(!this.options.restartOnError || n || a.indexOf("No space left on device") !== -1 || a.indexOf("EMFILE") !== -1);
    }
    restart(a) {
      this.restartCounter++, this.init(), this.watch(a);
    }
    async watch(a) {
      this.requests = a, await this.watcher?.watch(a);
    }
    async setVerboseLogging(a) {
      this.verboseLogging = a, await this.watcher?.setVerboseLogging(a);
    }
    error(a) {
      this.onLogMessage({
        type: "error",
        message: `[File Watcher (${this.options.type})] ${a}`
      });
    }
    trace(a) {
      this.onLogMessage({
        type: "trace",
        message: `[File Watcher (${this.options.type})] ${a}`
      });
    }
    dispose() {
      return this.watcher = void 0, super.dispose();
    }
  };
_AbstractWatcherClient.MAX_RESTARTS = 5;
function normalizeWatcherPattern(e, a) {
  return typeof a == "string" && !a.startsWith(GLOBSTAR) && !isAbsolute(a) ? {
    base: e,
    pattern: a
  } : a;
}
var SegmentTrieNode = class {
  constructor() {
    this.watchers = [], this.children = new Map();
  }
};
function normalizeWatcherPath(e, a) {
  const n = e.replace(/\\/g, "/");
  return a ? n.toLowerCase() : n;
}
function splitWatcherPath(e) {
  return e.split("/").filter(a => a.length > 0);
}
function normalizeWatcherBasePath(e) {
  return e.replace(/\/+$/g, "");
}
function relativePathFromBase(e, a) {
  if (a.length === 0) return e.replace(/^\/+/, "");
  if (e.length === a.length) return "";
  let n = a.length;
  for (; e.charAt(n) === "/";) n++;
  return e.slice(n);
}
var ExtHostFileWatcherRouter = class {
    constructor() {
      this._relativeRootCaseSensitive = new SegmentTrieNode(), this._relativeRootCaseInsensitive = new SegmentTrieNode(), this._stringWatchers = [];
    }
    registerRelative(e, a, n, t) {
      const s = normalizeWatcherBasePath(e),
        r = {
          ...n,
          normalizedBasePath: s,
          matchAll: a === "**",
          matchRelative: parse4(a, {
            ignoreCase: !1
          }),
          useLowerCasePaths: t
        };
      let i = t ? this._relativeRootCaseInsensitive : this._relativeRootCaseSensitive;
      for (const l of splitWatcherPath(s)) {
        let m = i.children.get(l);
        m || (m = new SegmentTrieNode(), i.children.set(l, m)), i = m;
      }
      return i.watchers.push(r), {
        dispose: () => {
          const l = i.watchers.indexOf(r);
          l >= 0 && i.watchers.splice(l, 1);
        }
      };
    }
    registerString(e, a, n) {
      const t = {
        ...a,
        matchPath: parse4(e, {
          ignoreCase: !1
        }),
        useLowerCasePaths: n
      };
      return this._stringWatchers.push(t), {
        dispose: () => {
          const s = this._stringWatchers.indexOf(t);
          s >= 0 && this._stringWatchers.splice(s, 1);
        }
      };
    }
    dispatch(e) {
      const a = e.session;
      this._dispatchBatch(a, e.created, "added", n => n.ignoreCreateEvents, (n, t) => n.onDidCreate.fire(t)), this._dispatchBatch(a, e.changed, "updated", n => n.ignoreChangeEvents, (n, t) => n.onDidChange.fire(t)), this._dispatchBatch(a, e.deleted, "deleted", n => n.ignoreDeleteEvents, (n, t) => n.onDidDelete.fire(t));
    }
    _dispatchBatch(e, a, n, t, s) {
      const r = new Map(),
        o = new Map(),
        i = new Map(),
        l = new Map();
      for (const m of a) {
        for (const d of this._findRelativeCandidates(m)) {
          if (t(d) || !this._acceptsSession(e, d.session)) continue;
          const c = normalizeWatcherPath(m.uri.fsPath, d.useLowerCasePaths);
          this._matchesRelative(d, c) ? (s(d, m.uri), r.set(d, (r.get(d) ?? 0) + 1), d.recordRecording(d.watcherId, !0)) : (o.set(d, (o.get(d) ?? 0) + 1), d.recordRecording(d.watcherId, !1));
        }
        for (const d of this._stringWatchers) {
          if (t(d) || !this._acceptsSession(e, d.session)) continue;
          const c = d.useLowerCasePaths ? m.lowerCaseFsPath : m.uri.fsPath;
          (!d.excludeOutOfWorkspaceEvents || !!d.getWorkspaceFolder(m.uri)) && d.matchPath(c) ? (s(d, m.uri), i.set(d, (i.get(d) ?? 0) + 1), d.recordRecording(d.watcherId, !0)) : (l.set(d, (l.get(d) ?? 0) + 1), d.recordRecording(d.watcherId, !1));
        }
      }
      this._flushMetrics(r, o, n), this._flushMetrics(i, l, n);
    }
    _flushMetrics(e, a, n) {
      for (const [t, s] of e) t.recordMetric(t.extensionBucket, n, "consumed", s);
      for (const [t, s] of a) t.recordMetric(t.extensionBucket, n, "filtered", s);
    }
    _acceptsSession(e, a) {
      return typeof e != "number" || e === a;
    }
    _findRelativeCandidates(e) {
      const a = [];
      return this._collectRelativeCandidates(this._relativeRootCaseSensitive, normalizeWatcherPath(e.uri.fsPath, !1), a), this._collectRelativeCandidates(this._relativeRootCaseInsensitive, normalizeWatcherPath(e.uri.fsPath, !0), a), a;
    }
    _collectRelativeCandidates(e, a, n) {
      let t = e;
      n.push(...t.watchers);
      for (const s of splitWatcherPath(a)) {
        const r = t.children.get(s);
        if (!r) break;
        t = r, n.push(...t.watchers);
      }
    }
    _matchesRelative(e, a) {
      return e.matchAll ? !0 : e.matchRelative(relativePathFromBase(a, e.normalizedBasePath));
    }
  },
  FILE_WATCHER_METRICS_FLAG = "file_watcher_metrics",
  FILE_WATCHER_METRICS_CONFIG = "file_watcher_metrics_config",
  THIRD_PARTY_EXTENSION_BUCKET = "third_party",
  DEFAULT_FILE_WATCHER_METRIC_FLUSH_DELAY_MS = 3e4,
  FILE_WATCHER_METRIC_MAX_PENDING_KEYS = 100,
  FILE_WATCHER_DISPATCH_MAX_SAMPLES_PER_FLUSH = 100;
function getWatcherMetricExtensionBucket(e) {
  return e.isBuiltin || e.isUserBuiltin ? e.identifier.value.toLowerCase() : THIRD_PARTY_EXTENSION_BUCKET;
}
function getWatcherMetricKey(e, a, n) {
  return `${e}|${a}|${n}`;
}
function reservoirSampleDispatchDuration(e, a) {
  if (e.observed += 1, e.samples.length < FILE_WATCHER_DISPATCH_MAX_SAMPLES_PER_FLUSH) {
    e.samples.push(a);
    return;
  }
  const n = Math.floor(Math.random() * e.observed);
  n < FILE_WATCHER_DISPATCH_MAX_SAMPLES_PER_FLUSH && (e.samples[n] = a);
}
function getWatcherMetricFlushDelayMs(e) {
  const a = e?.flush_delay_ms;
  return typeof a == "number" && Number.isFinite(a) && a > 0 ? a : DEFAULT_FILE_WATCHER_METRIC_FLUSH_DELAY_MS;
}