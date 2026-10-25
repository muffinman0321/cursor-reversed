var ExtHostWebview = class {
  constructor(e, a, n, t, s, r, o) {
    this.#i = "", this.#l = !1, this.#m = !1, this._onMessageEmitter = new Emitter(), this.onDidReceiveMessage = this._onMessageEmitter.event, this.#c = new Emitter(), this._onDidDispose = this.#c.event, this.#e = e, this.#a = a, this.#o = n, this.#t = t, this.#r = s, this.#s = r, this.#d = shouldSerializeBuffersForPostMessage(r), this.#u = shouldTryRewritingOldResourceUris(r), this.#n = o;
  }
  #e;
  #a;
  #n;
  #t;
  #r;
  #s;
  #i;
  #o;
  #l;
  #m;
  #d;
  #u;
  #c;
  dispose() {
    this.#l = !0, this.#c.fire(), this.#c.dispose(), this._onMessageEmitter.dispose();
  }
  asWebviewUri(e) {
    return this.#m = !0, asWebviewUri(e, this.#t);
  }
  get cspSource() {
    const e = this.#s.extensionLocation;
    if (e.scheme === Schemas.https || e.scheme === Schemas.http) {
      let a = e.toString();
      return a.endsWith("/") || (a += "/"), a + " " + webviewGenericCspSource;
    }
    return webviewGenericCspSource;
  }
  get html() {
    return this.assertNotDisposed(), this.#i;
  }
  set html(e) {
    this.assertNotDisposed(), this.#i !== e && (this.#i = e, this.#u && !this.#m && /(["'])vscode-resource:([^\s'"]+?)(["'])/i.test(e) && (this.#m = !0, this.#n.report("Webview vscode-resource: uris", this.#s, "Please migrate to use the 'webview.asWebviewUri' api instead: https://aka.ms/vscode-webview-use-aswebviewuri")), this.#a.$setHtml(this.#e, this.rewriteOldResourceUrlsIfNeeded(e)));
  }
  get options() {
    return this.assertNotDisposed(), this.#o;
  }
  set options(e) {
    this.assertNotDisposed(), equals2(this.#o, e) || this.#a.$setOptions(this.#e, serializeWebviewOptions(this.#s, this.#r, e)), this.#o = e;
  }
  async postMessage(e) {
    if (this.#l) return !1;
    const a = serializeWebviewMessage(e, {
      serializeBuffersForPostMessage: this.#d
    });
    return this.#a.$postMessage(this.#e, a.message, ...a.buffers);
  }
  assertNotDisposed() {
    if (this.#l) throw new Error("Webview is disposed");
  }
  rewriteOldResourceUrlsIfNeeded(e) {
    if (!this.#u) return e;
    const a = this.#s.extensionLocation?.scheme === Schemas.vscodeRemote,
      n = this.#s.extensionLocation.scheme === Schemas.vscodeRemote ? this.#s.extensionLocation.authority : void 0;
    return e.replace(/(["'])(?:vscode-resource):(\/\/([^\s\/'"]+?)(?=\/))?([^\s'"]+?)(["'])/gi, (t, s, r, o, i, l) => {
      const m = URI.from({
          scheme: o || "file",
          path: decodeURIComponent(i)
        }),
        d = asWebviewUri(m, {
          isRemote: a,
          authority: n
        }).toString();
      return `${s}${d}${l}`;
    }).replace(/(["'])(?:vscode-webview-resource):(\/\/[^\s\/'"]+\/([^\s\/'"]+?)(?=\/))?([^\s'"]+?)(["'])/gi, (t, s, r, o, i, l) => {
      const m = URI.from({
          scheme: o || "file",
          path: decodeURIComponent(i)
        }),
        d = asWebviewUri(m, {
          isRemote: a,
          authority: n
        }).toString();
      return `${s}${d}${l}`;
    });
  }
};
function shouldSerializeBuffersForPostMessage(e) {
  try {
    const a = normalizeVersion(parseVersion(e.engines.vscode));
    return !!a && a.majorBase >= 1 && a.minorBase >= 57;
  } catch {
    return !1;
  }
}
function shouldTryRewritingOldResourceUris(e) {
  try {
    const a = normalizeVersion(parseVersion(e.engines.vscode));
    return a ? a.majorBase < 1 || a.majorBase === 1 && a.minorBase < 60 : !1;
  } catch {
    return !1;
  }
}
var ExtHostWebviews = class extends Disposable {
  constructor(e, a, n, t, s) {
    super(), this.remoteInfo = a, this.workspace = n, this._logService = t, this._deprecationService = s, this._webviews = new Map(), this._webviewProxy = e.getProxy(MainContext.MainThreadWebviews);
  }
  dispose() {
    super.dispose();
    for (const e of this._webviews.values()) e.dispose();
    this._webviews.clear();
  }
  $onMessage(e, a, n) {
    const t = this.getWebview(e);
    if (t) {
      const {
        message: s
      } = deserializeWebviewMessage(a.toString(), n.value);
      t._onMessageEmitter.fire(s);
    }
  }
  $onMissingCsp(e, a) {
    this._logService.warn(`${a} created a webview without a content security policy: https://aka.ms/vscode-webview-missing-csp`);
  }
  createNewWebview(e, a, n) {
    const t = new ExtHostWebview(e, this._webviewProxy, reviveOptions(a), this.remoteInfo, this.workspace, n, this._deprecationService);
    this._webviews.set(e, t);
    const s = t._onDidDispose(() => {
      s.dispose(), this.deleteWebview(e);
    });
    return t;
  }
  deleteWebview(e) {
    this._webviews.delete(e);
  }
  getWebview(e) {
    return this._webviews.get(e);
  }
};
function toExtensionData(e) {
  return {
    id: e.identifier,
    location: e.extensionLocation
  };
}
function serializeWebviewOptions(e, a, n) {
  return {
    enableCommandUris: n.enableCommandUris,
    enableScripts: n.enableScripts,
    enableForms: n.enableForms,
    portMapping: n.portMapping,
    localResourceRoots: n.localResourceRoots || getDefaultLocalResourceRoots(e, a)
  };
}
function reviveOptions(e) {
  return {
    enableCommandUris: e.enableCommandUris,
    enableScripts: e.enableScripts,
    enableForms: e.enableForms,
    portMapping: e.portMapping,
    localResourceRoots: e.localResourceRoots?.map(a => URI.from(a))
  };
}
function getDefaultLocalResourceRoots(e, a) {
  return [...(a?.getWorkspaceFolders() || []).map(n => n.uri), e.extensionLocation];
}
var _Cache = class ys {
  constructor(a) {
    this.id = a, this._data = new Map(), this._idPool = 1;
  }
  add(a) {
    const n = this._idPool++;
    return this._data.set(n, a), this.logDebugInfo(), n;
  }
  get(a, n) {
    return this._data.has(a) ? this._data.get(a)[n] : void 0;
  }
  delete(a) {
    this._data.delete(a), this.logDebugInfo();
  }
  logDebugInfo() {
    ys.enableDebugLogging && console.log(`${this.id} cache size - ${this._data.size}`);
  }
};
_Cache.enableDebugLogging = !1;
var Cache2 = _Cache,
  CustomDocumentStoreEntry = class {
    constructor(e, a) {
      this.document = e, this._storagePath = a, this._backupCounter = 1, this._edits = new Cache2("custom documents");
    }
    addEdit(e) {
      return this._edits.add([e]);
    }
    async undo(e, a) {
      await this.getEdit(e).undo(), a || this.disposeBackup();
    }
    async redo(e, a) {
      await this.getEdit(e).redo(), a || this.disposeBackup();
    }
    disposeEdits(e) {
      for (const a of e) this._edits.delete(a);
    }
    getNewBackupUri() {
      if (!this._storagePath) throw new Error("Backup requires a valid storage path");
      const e = hashPath(this.document.uri) + this._backupCounter++;
      return joinPath(this._storagePath, e);
    }
    updateBackup(e) {
      this._backup?.delete(), this._backup = e;
    }
    disposeBackup() {
      this._backup?.delete(), this._backup = void 0;
    }
    getEdit(e) {
      const a = this._edits.get(e, 0);
      if (!a) throw new Error("No edit found");
      return a;
    }
  },
  CustomDocumentStore = class {
    constructor() {
      this._documents = new Map();
    }
    get(e, a) {
      return this._documents.get(this.key(e, a));
    }
    add(e, a, n) {
      const t = this.key(e, a.uri);
      if (this._documents.has(t)) throw new Error(`Document already exists for viewType:${e} resource:${a.uri}`);
      const s = new CustomDocumentStoreEntry(a, n);
      return this._documents.set(t, s), s;
    }
    delete(e, a) {
      const n = this.key(e, a.uri);
      this._documents.delete(n);
    }
    key(e, a) {
      return `${e}@@@${a}`;
    }
  },
  EditorProviderStore = class {
    constructor() {
      this._providers = new Map();
    }
    addTextProvider(e, a, n) {
      return this.add(e, {
        type: 0,
        extension: a,
        provider: n
      });
    }
    addCustomProvider(e, a, n) {
      return this.add(e, {
        type: 1,
        extension: a,
        provider: n
      });
    }
    get(e) {
      return this._providers.get(e);
    }
    add(e, a) {
      if (this._providers.has(e)) throw new Error(`Provider for viewType:${e} already registered`);
      return this._providers.set(e, a), new Disposable2(() => this._providers.delete(e));
    }
  },
  ExtHostCustomEditors = class {
    constructor(e, a, n, t, s) {
      this._extHostDocuments = a, this._extensionStoragePaths = n, this._extHostWebview = t, this._extHostWebviewPanels = s, this._editorProviders = new EditorProviderStore(), this._documents = new CustomDocumentStore(), this._proxy = e.getProxy(MainContext.MainThreadCustomEditors);
    }
    registerCustomEditorProvider(e, a, n, t) {
      const s = new DisposableStore();
      return isCustomTextEditorProvider(n) ? (s.add(this._editorProviders.addTextProvider(a, e, n)), this._proxy.$registerTextEditorProvider(toExtensionData(e), a, t.webviewOptions || {}, {
        supportsMove: !!n.moveCustomTextEditor
      }, shouldSerializeBuffersForPostMessage(e))) : (s.add(this._editorProviders.addCustomProvider(a, e, n)), isCustomEditorProviderWithEditingCapability(n) && s.add(n.onDidChangeCustomDocument(r => {
        const o = this.getCustomDocumentEntry(a, r.document.uri);
        if (isEditEvent(r)) {
          const i = o.addEdit(r);
          this._proxy.$onDidEdit(r.document.uri, a, i, r.label);
        } else this._proxy.$onContentChange(r.document.uri, a);
      })), this._proxy.$registerCustomEditorProvider(toExtensionData(e), a, t.webviewOptions || {}, !!t.supportsMultipleEditorsPerDocument, shouldSerializeBuffersForPostMessage(e))), Disposable2.from(s, new Disposable2(() => {
        this._proxy.$unregisterEditorProvider(a);
      }));
    }
    async $createCustomDocument(e, a, n, t, s) {
      const r = this._editorProviders.get(a);
      if (!r) throw new Error(`No provider found for '${a}'`);
      if (r.type !== 1) throw new Error(`Invalid provide type for '${a}'`);
      const o = URI.revive(e),
        i = await r.provider.openCustomDocument(o, {
          backupId: n,
          untitledDocumentData: t?.buffer
        }, s);
      let l;
      return isCustomEditorProviderWithEditingCapability(r.provider) && this._extensionStoragePaths && (l = this._extensionStoragePaths.workspaceValue(r.extension) ?? this._extensionStoragePaths.globalValue(r.extension)), this._documents.add(a, i, l), {
        editable: isCustomEditorProviderWithEditingCapability(r.provider)
      };
    }
    async $disposeCustomDocument(e, a) {
      const n = this._editorProviders.get(a);
      if (!n) throw new Error(`No provider found for '${a}'`);
      if (n.type !== 1) throw new Error(`Invalid provider type for '${a}'`);
      const t = URI.revive(e),
        {
          document: s
        } = this.getCustomDocumentEntry(a, t);
      this._documents.delete(a, s), s.dispose();
    }
    async $resolveCustomEditor(e, a, n, t, s, r) {
      const o = this._editorProviders.get(n);
      if (!o) throw new Error(`No provider found for '${n}'`);
      const i = ViewColumn2.to(s),
        l = this._extHostWebview.createNewWebview(a, t.contentOptions, o.extension),
        m = this._extHostWebviewPanels.createNewWebviewPanel(a, n, t.title, i, t.options, l, t.active),
        d = URI.revive(e);
      switch (o.type) {
        case 1:
          {
            const {
              document: c
            } = this.getCustomDocumentEntry(n, d);
            return o.provider.resolveCustomEditor(c, m, r);
          }
        case 0:
          {
            const c = this._extHostDocuments.getDocument(d);
            return o.provider.resolveCustomTextEditor(c, m, r);
          }
        default:
          throw new Error("Unknown webview provider type");
      }
    }
    $disposeEdits(e, a, n) {
      this.getCustomDocumentEntry(a, e).disposeEdits(n);
    }
    async $onMoveCustomEditor(e, a, n) {
      const t = this._editorProviders.get(n);
      if (!t) throw new Error(`No provider found for '${n}'`);
      if (!t.provider.moveCustomTextEditor) throw new Error(`Provider does not implement move '${n}'`);
      const s = this._extHostWebviewPanels.getWebviewPanel(e);
      if (!s) throw new Error("No webview found");
      const r = URI.revive(a),
        o = this._extHostDocuments.getDocument(r);
      await t.provider.moveCustomTextEditor(o, s, CancellationToken.None);
    }
    async $undo(e, a, n, t) {
      return this.getCustomDocumentEntry(a, e).undo(n, t);
    }
    async $redo(e, a, n, t) {
      return this.getCustomDocumentEntry(a, e).redo(n, t);
    }
    async $revert(e, a, n) {
      const t = this.getCustomDocumentEntry(a, e);
      await this.getCustomEditorProvider(a).revertCustomDocument(t.document, n), t.disposeBackup();
    }
    async $onSave(e, a, n) {
      const t = this.getCustomDocumentEntry(a, e);
      await this.getCustomEditorProvider(a).saveCustomDocument(t.document, n), t.disposeBackup();
    }
    async $onSaveAs(e, a, n, t) {
      const s = this.getCustomDocumentEntry(a, e);
      return this.getCustomEditorProvider(a).saveCustomDocumentAs(s.document, URI.revive(n), t);
    }
    async $backup(e, a, n) {
      const t = this.getCustomDocumentEntry(a, e),
        r = await this.getCustomEditorProvider(a).backupCustomDocument(t.document, {
          destination: t.getNewBackupUri()
        }, n);
      return t.updateBackup(r), r.id;
    }
    getCustomDocumentEntry(e, a) {
      const n = this._documents.get(e, URI.revive(a));
      if (!n) throw new Error("No custom document found");
      return n;
    }
    getCustomEditorProvider(e) {
      const n = this._editorProviders.get(e)?.provider;
      if (!n || !isCustomEditorProviderWithEditingCapability(n)) throw new Error("Custom document is not editable");
      return n;
    }
  };
function isCustomEditorProviderWithEditingCapability(e) {
  return !!e.onDidChangeCustomDocument;
}
function isCustomTextEditorProvider(e) {
  return typeof e.resolveCustomTextEditor == "function";
}
function isEditEvent(e) {
  return typeof e.undo == "function" && typeof e.redo == "function";
}
function hashPath(e) {
  const a = e.scheme === Schemas.file || e.scheme === Schemas.untitled ? e.fsPath : e.toString();
  return hash(a) + "";
}
var TEXT_DOCUMENT_API_ACCESS_TRACKING_GATE = "agent_exec_text_document_api_access_tracking",
  STRUCTURED_LOG_KEY = "ext_host_cursor",
  CURSOR_EXTENSION_HOST_ROLE_ENV_KEY2 = "CURSOR_EXTENSION_HOST_ROLE",
  TEXT_DOCUMENTS_GETTER_SAMPLE_RATE = 100,
  MAX_PENDING_REPORTS = 5,
  SYNC_INDEPENDENT_APIS = new Set(["window.showTextDocument"]),
  ExtHostTextDocumentApiAccessReporter = class {
    constructor(e) {
      if (this._options = e, this._reportedKeys = new Set(), this._isEnabled = !1, this._gateResolved = !1, this._pendingReports = [], !shouldTrackTextDocumentApiAccessOnRole(e.extensionHostRole) || e.isExtensionDevelopment) {
        this._gateResolved = !0;
        return;
      }
      e.checkFeatureGate(TEXT_DOCUMENT_API_ACCESS_TRACKING_GATE, {
        disableExposureLog: !0
      }).then(a => this._onGateResolved(a), () => this._onGateResolved(!1));
    }
    shouldSampleTextDocumentsGetter() {
      return this._gateResolved && !this._isEnabled ? !1 : Math.floor(Math.random() * TEXT_DOCUMENTS_GETTER_SAMPLE_RATE) === 0;
    }
    report(e, a, n) {
      if (SYNC_INDEPENDENT_APIS.has(a) || this._gateResolved && !this._isEnabled || !this._gateResolved && this._pendingReports.length >= MAX_PENDING_REPORTS) return;
      const t = {
        api: a,
        extensionId: e.identifier.value,
        stack: captureExtensionStack(),
        details: n
      };
      if (!this._gateResolved) {
        this._pendingReports.push(t);
        return;
      }
      this._emit(t);
    }
    _onGateResolved(e) {
      this._isEnabled = e, this._gateResolved = !0;
      const a = this._pendingReports;
      if (this._pendingReports = [], !!e) for (const n of a) this._emit(n);
    }
    _emit(e) {
      const a = `${e.api}\0${e.extensionId}\0${e.stack}`;
      this._reportedKeys.has(a) || (this._reportedKeys.add(a), this._options.logStructuredWarn(STRUCTURED_LOG_KEY, "Text document API accessed on agent-exec extension host", {
        api: e.api,
        extensionId: e.extensionId,
        role: extensionHostRoleToMetricTag(this._options.extensionHostRole),
        stack: e.stack,
        ...e.details
      }));
    }
  },
  reporter;
function configureExtHostTextDocumentApiAccessReporter(e) {
  reporter = new ExtHostTextDocumentApiAccessReporter(e);
}
function reportTextDocumentApiAccess(e, a, n) {
  reporter?.report(e, a, n);
}
function reportSampledTextDocumentApiAccess(e, a, n) {
  reporter?.shouldSampleTextDocumentsGetter() && reportTextDocumentApiAccess(e, a, n);
}
function getExtensionHostRoleFromEnv() {
  switch (globalThis.process?.env?.[CURSOR_EXTENSION_HOST_ROLE_ENV_KEY2]) {
    case "retrieval":
      return 1;
    case "agent-exec":
      return 2;
    case "user":
      return 3;
    case "always-local":
      return 4;
    default:
      return;
  }
}
function shouldTrackTextDocumentApiAccessOnRole(e) {
  return e === 2;
}
function extensionHostRoleToMetricTag(e) {
  return e === void 0 ? "none" : extensionHostRoleToString(e);
}
function captureExtensionStack() {
  const e = new Error("Text document API access").stack;
  if (!e) return "";
  const a = e.split(`
`).slice(1),
    n = [];
  for (const t of a) if (t.includes("extHost.api.impl") || (n.push(redactStackFramePaths(t.trim())), n.length >= 12)) break;
  return n.join(`
`);
}
function redactStackFramePaths(e) {
  return e.replace(/(?:file:\/\/)?[^\s()]*[\\\/]([^\s()\\\/]+)/g, "$1");
}
var DiagnosticCollection = class Cs {
    constructor(a, n, t, s, r, o, i, l) {
      this._name = a, this._owner = n, this._maxDiagnosticsTotal = t, this._maxDiagnosticsPerFile = s, this._modelVersionIdProvider = r, this._isDisposed = !1, this._maxDiagnosticsTotal = Math.max(s, t), this.#n = new ResourceMap(m => o.getComparisonKey(m)), this.#e = i, this.#a = l;
    }
    #e;
    #a;
    #n;
    dispose() {
      this._isDisposed || (this.#a.fire([...this.#n.keys()]), this.#e?.$clear(this._owner), this.#n.clear(), this._isDisposed = !0);
    }
    get name() {
      return this._checkDisposed(), this._name;
    }
    set(a, n) {
      if (!a) {
        this.clear();
        return;
      }
      this._checkDisposed();
      let t = [];
      if (URI.isUri(a)) {
        if (!n) {
          this.delete(a);
          return;
        }
        this.#n.set(a, n.slice()), t = [a];
      } else if (Array.isArray(a)) {
        t = [];
        let o;
        a = [...a].sort(Cs._compareIndexedTuplesByUri);
        for (const i of a) {
          const [l, m] = i;
          if ((!o || l.toString() !== o.toString()) && (o && this.#n.get(o).length === 0 && this.#n.delete(o), o = l, t.push(l), this.#n.set(l, [])), m) this.#n.get(l)?.push(...m);else {
            const d = this.#n.get(l);
            d && (d.length = 0);
          }
        }
      }
      if (this.#a.fire(t), !this.#e) return;
      const s = [];
      let r = 0;
      for (const o of t) {
        let i = [];
        const l = this.#n.get(o);
        if (l) if (l.length > this._maxDiagnosticsPerFile) {
          i = [];
          const m = [DiagnosticSeverity.Error, DiagnosticSeverity.Warning, DiagnosticSeverity.Information, DiagnosticSeverity.Hint];
          e: for (let d = 0; d < 4; d++) for (const c of l) if (c.severity === m[d] && i.push({
            ...Diagnostic2.from(c),
            modelVersionId: this._modelVersionIdProvider(o)
          }) === this._maxDiagnosticsPerFile) break e;
          i.push({
            severity: MarkerSeverity.Info,
            message: localize(2916, null, l.length - this._maxDiagnosticsPerFile),
            startLineNumber: i[i.length - 1].startLineNumber,
            startColumn: i[i.length - 1].startColumn,
            endLineNumber: i[i.length - 1].endLineNumber,
            endColumn: i[i.length - 1].endColumn
          });
        } else i = l.map(m => ({
          ...Diagnostic2.from(m),
          modelVersionId: this._modelVersionIdProvider(o)
        }));
        if (s.push([o, i]), r += i.length, r > this._maxDiagnosticsTotal) break;
      }
      this.#e.$changeMany(this._owner, s);
    }
    delete(a) {
      this._checkDisposed(), this.#a.fire([a]), this.#n.delete(a), this.#e?.$changeMany(this._owner, [[a, void 0]]);
    }
    clear() {
      this._checkDisposed(), this.#a.fire([...this.#n.keys()]), this.#n.clear(), this.#e?.$clear(this._owner);
    }
    forEach(a, n) {
      this._checkDisposed();
      for (const [t, s] of this) a.call(n, t, s, this);
    }
    *[Symbol.iterator]() {
      this._checkDisposed();
      for (const a of this.#n.keys()) yield [a, this.get(a)];
    }
    get(a) {
      this._checkDisposed();
      const n = this.#n.get(a);
      return Array.isArray(n) ? Object.freeze(n.slice(0)) : [];
    }
    has(a) {
      return this._checkDisposed(), Array.isArray(this.#n.get(a));
    }
    _checkDisposed() {
      if (this._isDisposed) throw new Error("illegal state - object is disposed");
    }
    static _compareIndexedTuplesByUri(a, n) {
      return a[0].toString() < n[0].toString() ? -1 : a[0].toString() > n[0].toString() ? 1 : 0;
    }
  },
  ExtHostDiagnostics = class {
    constructor(e, a, n, t) {
      this._logService = a, this._fileSystemInfoService = n, this._extHostDocumentsAndEditors = t, this._collections = new Map(), this._onDidChangeDiagnostics = new DebounceEmitter({
        merge: s => s.flat(),
        delay: 50
      }), this.onDidChangeDiagnostics = Event2.map(this._onDidChangeDiagnostics.event, ExtHostDiagnostics._mapper), this._proxy = e.getProxy(MainContext.MainThreadDiagnostics);
    }
    static _mapper(e) {
      const a = new ResourceMap();
      for (const n of e) a.set(n, n);
      return {
        uris: Object.freeze(Array.from(a.values()))
      };
    }
    createDiagnosticCollection(e, a) {
      const {
          _collections: n,
          _proxy: t,
          _onDidChangeDiagnostics: s,
          _logService: r,
          _fileSystemInfoService: o,
          _extHostDocumentsAndEditors: i
        } = this,
        l = new class {
          $changeMany(c, u) {
            t.$changeMany(c, u), r.trace("[DiagnosticCollection] change many (extension, owner, uris)", e.value, c, u.length === 0 ? "CLEARING" : u);
          }
          $clear(c) {
            t.$clear(c), r.trace("[DiagnosticCollection] remove all (extension, owner)", e.value, c);
          }
          dispose() {
            t.dispose();
          }
        }();
      let m;
      if (!a) a = "_generated_diagnostic_collection_name_#" + ExtHostDiagnostics._idPool++, m = a;else if (!n.has(a)) m = a;else {
        this._logService.warn(`DiagnosticCollection with name '${a}' does already exist.`);
        do m = a + ExtHostDiagnostics._idPool++; while (n.has(m));
      }
      return new class extends DiagnosticCollection {
        constructor() {
          super(a, m, ExtHostDiagnostics._maxDiagnosticsTotal, ExtHostDiagnostics._maxDiagnosticsPerFile, c => i.getDocument(c)?.version, o.extUri, l, s), n.set(m, this);
        }
        dispose() {
          super.dispose(), n.delete(m);
        }
      }();
    }
    getDiagnostics(e) {
      if (e) return this._getDiagnostics(e);
      {
        const a = new Map(),
          n = [];
        for (const t of this._collections.values()) t.forEach((s, r) => {
          let o = a.get(s.toString());
          typeof o > "u" && (o = n.length, a.set(s.toString(), o), n.push([s, []])), n[o][1] = n[o][1].concat(...r);
        });
        return n;
      }
    }
    _getDiagnostics(e) {
      let a = [];
      for (const n of this._collections.values()) n.has(e) && (a = a.concat(n.get(e)));
      return a;
    }
    $acceptMarkersChange(e) {
      if (!this._mirrorCollection) {
        const a = "_generated_mirror",
          n = new DiagnosticCollection(a, a, Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER, t => {}, this._fileSystemInfoService.extUri, void 0, this._onDidChangeDiagnostics);
        this._collections.set(a, n), this._mirrorCollection = n;
      }
      for (const [a, n] of e) n.length === 0 ? this._mirrorCollection.delete(URI.revive(a)) : this._mirrorCollection.set(URI.revive(a), n.map(Diagnostic2.to));
    }
  };
ExtHostDiagnostics._idPool = 0, ExtHostDiagnostics._maxDiagnosticsPerFile = 1e3, ExtHostDiagnostics._maxDiagnosticsTotal = 1.1 * ExtHostDiagnostics._maxDiagnosticsPerFile, ExtHostDiagnostics = __decorate([__param(1, ILogService), __param(2, IExtHostFileSystemInfo)], ExtHostDiagnostics);
var ExtHostDialogs = class {
    constructor(e) {
      this._proxy = e.getProxy(MainContext.MainThreadDialogs);
    }
    showOpenDialog(e) {
      return this._proxy.$showOpenDialog(e).then(a => a ? a.map(n => URI.revive(n)) : void 0);
    }
    showSaveDialog(e) {
      return this._proxy.$showSaveDialog(e).then(a => a ? URI.revive(a) : void 0);
    }
  },
  _ExtHostDocumentContentProvider = class Is {
    constructor(a, n, t) {
      this._documentsAndEditors = n, this._logService = t, this._documentContentProviders = new Map(), this._proxy = a.getProxy(MainContext.MainThreadDocumentContentProviders);
    }
    registerTextDocumentContentProvider(a, n) {
      if (Object.keys(Schemas).indexOf(a) >= 0) throw new Error(`scheme '${a}' already registered`);
      const t = Is._handlePool++;
      this._documentContentProviders.set(t, n), this._proxy.$registerTextContentProvider(t, a);
      let s;
      if (typeof n.onDidChange == "function") {
        let r;
        s = n.onDidChange(async o => {
          if (o.scheme !== a) {
            this._logService.warn(`Provider for scheme '${a}' is firing event for schema '${o.scheme}' which will be IGNORED`);
            return;
          }
          if (!this._documentsAndEditors.getDocument(o)) return;
          r && (await r);
          const i = this.$provideTextDocumentContent(t, o).then(async l => {
            if (!l && typeof l != "string") return;
            const m = this._documentsAndEditors.getDocument(o);
            if (!m) return;
            const d = splitLines(l);
            if (!m.equalLines(d)) return this._proxy.$onVirtualDocumentChange(o, l);
          }).catch(onUnexpectedError).finally(() => {
            r === i && (r = void 0);
          });
          r = i;
        });
      }
      return new Disposable2(() => {
        this._documentContentProviders.delete(t) && this._proxy.$unregisterTextContentProvider(t), s && (s.dispose(), s = void 0);
      });
    }
    $provideTextDocumentContent(a, n) {
      const t = this._documentContentProviders.get(a);
      return t ? Promise.resolve(t.provideTextDocumentContent(URI.revive(n), CancellationToken.None)) : Promise.reject(new Error(`unsupported uri-scheme: ${n.scheme}`));
    }
  };
_ExtHostDocumentContentProvider._handlePool = 0;