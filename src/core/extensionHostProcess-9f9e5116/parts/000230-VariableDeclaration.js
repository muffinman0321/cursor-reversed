var dit = class {
  constructor(e, n, a, r, s, o, i) {
    this.#p = "", this.#r = !1, this.#u = !1, this._onMessageEmitter = new w(), this.onDidReceiveMessage = this._onMessageEmitter.event, this.#n = new w(), this._onDidDispose = this.#n.event, this.#e = e, this.#a = n, this.#m = a, this.#i = r, this.#l = s, this.#d = o, this.#s = Vu(o), this.#o = uit(o), this.#t = i;
  }
  #e;
  #a;
  #t;
  #i;
  #l;
  #d;
  #p;
  #m;
  #r;
  #u;
  #s;
  #o;
  #n;
  dispose() {
    this.#r = !0, this.#n.fire(), this.#n.dispose(), this._onMessageEmitter.dispose();
  }
  asWebviewUri(e) {
    return this.#u = !0, HT(e, this.#i);
  }
  get cspSource() {
    const e = this.#d.extensionLocation;
    if (e.scheme === ue.https || e.scheme === ue.http) {
      let n = e.toString();
      return n.endsWith("/") || (n += "/"), n + " " + Y9;
    }
    return Y9;
  }
  get html() {
    return this.assertNotDisposed(), this.#p;
  }
  set html(e) {
    this.assertNotDisposed(), this.#p !== e && (this.#p = e, this.#o && !this.#u && /(["'])vscode-resource:([^\s'"]+?)(["'])/i.test(e) && (this.#u = !0, this.#t.report("Webview vscode-resource: uris", this.#d, "Please migrate to use the 'webview.asWebviewUri' api instead: https://aka.ms/vscode-webview-use-aswebviewuri")), this.#a.$setHtml(this.#e, this.rewriteOldResourceUrlsIfNeeded(e)));
  }
  get options() {
    return this.assertNotDisposed(), this.#m;
  }
  set options(e) {
    this.assertNotDisposed(), Kt(this.#m, e) || this.#a.$setOptions(this.#e, xce(this.#d, this.#l, e)), this.#m = e;
  }
  async postMessage(e) {
    if (this.#r) return !1;
    const n = lit(e, {
      serializeBuffersForPostMessage: this.#s
    });
    return this.#a.$postMessage(this.#e, n.message, ...n.buffers);
  }
  assertNotDisposed() {
    if (this.#r) throw new Error("Webview is disposed");
  }
  rewriteOldResourceUrlsIfNeeded(e) {
    if (!this.#o) return e;
    const n = this.#d.extensionLocation?.scheme === ue.vscodeRemote,
      a = this.#d.extensionLocation.scheme === ue.vscodeRemote ? this.#d.extensionLocation.authority : void 0;
    return e.replace(/(["'])(?:vscode-resource):(\/\/([^\s\/'"]+?)(?=\/))?([^\s'"]+?)(["'])/gi, (r, s, o, i, l, m) => {
      const d = A.from({
          scheme: i || "file",
          path: decodeURIComponent(l)
        }),
        u = HT(d, {
          isRemote: n,
          authority: a
        }).toString();
      return `${s}${u}${m}`;
    }).replace(/(["'])(?:vscode-webview-resource):(\/\/[^\s\/'"]+\/([^\s\/'"]+?)(?=\/))?([^\s'"]+?)(["'])/gi, (r, s, o, i, l, m) => {
      const d = A.from({
          scheme: i || "file",
          path: decodeURIComponent(l)
        }),
        u = HT(d, {
          isRemote: n,
          authority: a
        }).toString();
      return `${s}${u}${m}`;
    });
  }
};
function Vu(e) {
  try {
    const n = Gce(Lce(e.engines.vscode));
    return !!n && n.majorBase >= 1 && n.minorBase >= 57;
  } catch {
    return !1;
  }
}
function uit(e) {
  try {
    const n = Gce(Lce(e.engines.vscode));
    return n ? n.majorBase < 1 || n.majorBase === 1 && n.minorBase < 60 : !1;
  } catch {
    return !1;
  }
}
var pit = class extends pe {
  constructor(e, n, a, r, s) {
    super(), this.remoteInfo = n, this.workspace = a, this._logService = r, this._deprecationService = s, this._webviews = new Map(), this._webviewProxy = e.getProxy(Te.MainThreadWebviews);
  }
  dispose() {
    super.dispose();
    for (const e of this._webviews.values()) e.dispose();
    this._webviews.clear();
  }
  $onMessage(e, n, a) {
    const r = this.getWebview(e);
    if (r) {
      const {
        message: s
      } = cit(n.toString(), a.value);
      r._onMessageEmitter.fire(s);
    }
  }
  $onMissingCsp(e, n) {
    this._logService.warn(`${n} created a webview without a content security policy: https://aka.ms/vscode-webview-missing-csp`);
  }
  createNewWebview(e, n, a) {
    const r = new dit(e, this._webviewProxy, _it(n), this.remoteInfo, this.workspace, a, this._deprecationService);
    this._webviews.set(e, r);
    const s = r._onDidDispose(() => {
      s.dispose(), this.deleteWebview(e);
    });
    return r;
  }
  deleteWebview(e) {
    this._webviews.delete(e);
  }
  getWebview(e) {
    return this._webviews.get(e);
  }
};
function oI(e) {
  return {
    id: e.identifier,
    location: e.extensionLocation
  };
}
function xce(e, n, a) {
  return {
    enableCommandUris: a.enableCommandUris,
    enableScripts: a.enableScripts,
    enableForms: a.enableForms,
    portMapping: a.portMapping,
    localResourceRoots: a.localResourceRoots || Tit(e, n)
  };
}
function _it(e) {
  return {
    enableCommandUris: e.enableCommandUris,
    enableScripts: e.enableScripts,
    enableForms: e.enableForms,
    portMapping: e.portMapping,
    localResourceRoots: e.localResourceRoots?.map(n => A.from(n))
  };
}
function Tit(e, n) {
  return [...(n?.getWorkspaceFolders() || []).map(a => a.uri), e.extensionLocation];
}
T();
var Bce = class X_e {
  constructor(n) {
    this.id = n, this._data = new Map(), this._idPool = 1;
  }
  add(n) {
    const a = this._idPool++;
    return this._data.set(a, n), this.logDebugInfo(), a;
  }
  get(n, a) {
    return this._data.has(n) ? this._data.get(n)[a] : void 0;
  }
  delete(n) {
    this._data.delete(n), this.logDebugInfo();
  }
  logDebugInfo() {
    X_e.enableDebugLogging && console.log(`${this.id} cache size - ${this._data.size}`);
  }
};
Bce.enableDebugLogging = !1;
var hs = Bce,
  git = class {
    constructor(e, n) {
      this.document = e, this._storagePath = n, this._backupCounter = 1, this._edits = new hs("custom documents");
    }
    addEdit(e) {
      return this._edits.add([e]);
    }
    async undo(e, n) {
      await this.getEdit(e).undo(), n || this.disposeBackup();
    }
    async redo(e, n) {
      await this.getEdit(e).redo(), n || this.disposeBackup();
    }
    disposeEdits(e) {
      for (const n of e) this._edits.delete(n);
    }
    getNewBackupUri() {
      if (!this._storagePath) throw new Error("Backup requires a valid storage path");
      const e = Rit(this.document.uri) + this._backupCounter++;
      return ea(this._storagePath, e);
    }
    updateBackup(e) {
      this._backup?.delete(), this._backup = e;
    }
    disposeBackup() {
      this._backup?.delete(), this._backup = void 0;
    }
    getEdit(e) {
      const n = this._edits.get(e, 0);
      if (!n) throw new Error("No edit found");
      return n;
    }
  },
  kit = class {
    constructor() {
      this._documents = new Map();
    }
    get(e, n) {
      return this._documents.get(this.key(e, n));
    }
    add(e, n, a) {
      const r = this.key(e, n.uri);
      if (this._documents.has(r)) throw new Error(`Document already exists for viewType:${e} resource:${n.uri}`);
      const s = new git(n, a);
      return this._documents.set(r, s), s;
    }
    delete(e, n) {
      const a = this.key(e, n.uri);
      this._documents.delete(a);
    }
    key(e, n) {
      return `${e}@@@${n}`;
    }
  },
  vit = class {
    constructor() {
      this._providers = new Map();
    }
    addTextProvider(e, n, a) {
      return this.add(e, {
        type: 0,
        extension: n,
        provider: a
      });
    }
    addCustomProvider(e, n, a) {
      return this.add(e, {
        type: 1,
        extension: n,
        provider: a
      });
    }
    get(e) {
      return this._providers.get(e);
    }
    add(e, n) {
      if (this._providers.has(e)) throw new Error(`Provider for viewType:${e} already registered`);
      return this._providers.set(e, n), new Xe(() => this._providers.delete(e));
    }
  },
  hit = class {
    constructor(e, n, a, r, s) {
      this._extHostDocuments = n, this._extensionStoragePaths = a, this._extHostWebview = r, this._extHostWebviewPanels = s, this._editorProviders = new vit(), this._documents = new kit(), this._proxy = e.getProxy(Te.MainThreadCustomEditors);
    }
    registerCustomEditorProvider(e, n, a, r) {
      const s = new ke();
      return fit(a) ? (s.add(this._editorProviders.addTextProvider(n, e, a)), this._proxy.$registerTextEditorProvider(oI(e), n, r.webviewOptions || {}, {
        supportsMove: !!a.moveCustomTextEditor
      }, Vu(e))) : (s.add(this._editorProviders.addCustomProvider(n, e, a)), iI(a) && s.add(a.onDidChangeCustomDocument(o => {
        const i = this.getCustomDocumentEntry(n, o.document.uri);
        if (Eit(o)) {
          const l = i.addEdit(o);
          this._proxy.$onDidEdit(o.document.uri, n, l, o.label);
        } else this._proxy.$onContentChange(o.document.uri, n);
      })), this._proxy.$registerCustomEditorProvider(oI(e), n, r.webviewOptions || {}, !!r.supportsMultipleEditorsPerDocument, Vu(e))), Xe.from(s, new Xe(() => {
        this._proxy.$unregisterEditorProvider(n);
      }));
    }
    async $createCustomDocument(e, n, a, r, s) {
      const o = this._editorProviders.get(n);
      if (!o) throw new Error(`No provider found for '${n}'`);
      if (o.type !== 1) throw new Error(`Invalid provide type for '${n}'`);
      const i = A.revive(e),
        l = await o.provider.openCustomDocument(i, {
          backupId: a,
          untitledDocumentData: r?.buffer
        }, s);
      let m;
      return iI(o.provider) && this._extensionStoragePaths && (m = this._extensionStoragePaths.workspaceValue(o.extension) ?? this._extensionStoragePaths.globalValue(o.extension)), this._documents.add(n, l, m), {
        editable: iI(o.provider)
      };
    }
    async $disposeCustomDocument(e, n) {
      const a = this._editorProviders.get(n);
      if (!a) throw new Error(`No provider found for '${n}'`);
      if (a.type !== 1) throw new Error(`Invalid provider type for '${n}'`);
      const r = A.revive(e),
        {
          document: s
        } = this.getCustomDocumentEntry(n, r);
      this._documents.delete(n, s), s.dispose();
    }
    async $resolveCustomEditor(e, n, a, r, s, o) {
      const i = this._editorProviders.get(a);
      if (!i) throw new Error(`No provider found for '${a}'`);
      const l = Ma.to(s),
        m = this._extHostWebview.createNewWebview(n, r.contentOptions, i.extension),
        d = this._extHostWebviewPanels.createNewWebviewPanel(n, a, r.title, l, r.options, m, r.active),
        u = A.revive(e);
      switch (i.type) {
        case 1:
          {
            const {
              document: p
            } = this.getCustomDocumentEntry(a, u);
            return i.provider.resolveCustomEditor(p, d, o);
          }
        case 0:
          {
            const p = this._extHostDocuments.getDocument(u);
            return i.provider.resolveCustomTextEditor(p, d, o);
          }
        default:
          throw new Error("Unknown webview provider type");
      }
    }
    $disposeEdits(e, n, a) {
      this.getCustomDocumentEntry(n, e).disposeEdits(a);
    }
    async $onMoveCustomEditor(e, n, a) {
      const r = this._editorProviders.get(a);
      if (!r) throw new Error(`No provider found for '${a}'`);
      if (!r.provider.moveCustomTextEditor) throw new Error(`Provider does not implement move '${a}'`);
      const s = this._extHostWebviewPanels.getWebviewPanel(e);
      if (!s) throw new Error("No webview found");
      const o = A.revive(n),
        i = this._extHostDocuments.getDocument(o);
      await r.provider.moveCustomTextEditor(i, s, Cn.None);
    }
    async $undo(e, n, a, r) {
      return this.getCustomDocumentEntry(n, e).undo(a, r);
    }
    async $redo(e, n, a, r) {
      return this.getCustomDocumentEntry(n, e).redo(a, r);
    }
    async $revert(e, n, a) {
      const r = this.getCustomDocumentEntry(n, e);
      await this.getCustomEditorProvider(n).revertCustomDocument(r.document, a), r.disposeBackup();
    }
    async $onSave(e, n, a) {
      const r = this.getCustomDocumentEntry(n, e);
      await this.getCustomEditorProvider(n).saveCustomDocument(r.document, a), r.disposeBackup();
    }
    async $onSaveAs(e, n, a, r) {
      const s = this.getCustomDocumentEntry(n, e);
      return this.getCustomEditorProvider(n).saveCustomDocumentAs(s.document, A.revive(a), r);
    }
    async $backup(e, n, a) {
      const r = this.getCustomDocumentEntry(n, e),
        o = await this.getCustomEditorProvider(n).backupCustomDocument(r.document, {
          destination: r.getNewBackupUri()
        }, a);
      return r.updateBackup(o), o.id;
    }
    getCustomDocumentEntry(e, n) {
      const a = this._documents.get(e, A.revive(n));
      if (!a) throw new Error("No custom document found");
      return a;
    }
    getCustomEditorProvider(e) {
      const a = this._editorProviders.get(e)?.provider;
      if (!a || !iI(a)) throw new Error("Custom document is not editable");
      return a;
    }
  };
function iI(e) {
  return !!e.onDidChangeCustomDocument;
}
function fit(e) {
  return typeof e.resolveCustomTextEditor == "function";
}
function Eit(e) {
  return typeof e.undo == "function" && typeof e.redo == "function";
}
function Rit(e) {
  const n = e.scheme === ue.file || e.scheme === ue.untitled ? e.fsPath : e.toString();
  return Mi(n) + "";
}
T();
var Sit = "agent_exec_text_document_api_access_tracking",
  yit = "ext_host_cursor",
  Cit = "CURSOR_EXTENSION_HOST_ROLE",
  Iit = 100,
  Ait = 5,
  Nit = new Set(["window.showTextDocument"]),
  Mit = class {
    constructor(e) {
      if (this._options = e, this._reportedKeys = new Set(), this._isEnabled = !1, this._gateResolved = !1, this._pendingReports = [], !bit(e.extensionHostRole) || e.isExtensionDevelopment) {
        this._gateResolved = !0;
        return;
      }
      e.checkFeatureGate(Sit, {
        disableExposureLog: !0
      }).then(n => this._onGateResolved(n), () => this._onGateResolved(!1));
    }
    shouldSampleTextDocumentsGetter() {
      return this._gateResolved && !this._isEnabled ? !1 : Math.floor(Math.random() * Iit) === 0;
    }
    report(e, n, a) {
      if (Nit.has(n) || this._gateResolved && !this._isEnabled || !this._gateResolved && this._pendingReports.length >= Ait) return;
      const r = {
        api: n,
        extensionId: e.identifier.value,
        stack: Uit(),
        details: a
      };
      if (!this._gateResolved) {
        this._pendingReports.push(r);
        return;
      }
      this._emit(r);
    }
    _onGateResolved(e) {
      this._isEnabled = e, this._gateResolved = !0;
      const n = this._pendingReports;
      if (this._pendingReports = [], !!e) for (const a of n) this._emit(a);
    }
    _emit(e) {
      const n = `${e.api}\0${e.extensionId}\0${e.stack}`;
      this._reportedKeys.has(n) || (this._reportedKeys.add(n), this._options.logStructuredWarn(yit, "Text document API accessed on agent-exec extension host", {
        api: e.api,
        extensionId: e.extensionId,
        role: Dit(this._options.extensionHostRole),
        stack: e.stack,
        ...e.details
      }));
    }
  },
  EG;
function Oit(e) {
  EG = new Mit(e);
}
function Jo(e, n, a) {
  EG?.report(e, n, a);
}
function RG(e, n, a) {
  EG?.shouldSampleTextDocumentsGetter() && Jo(e, n, a);
}
function Pit() {
  switch (globalThis.process?.env?.[Cit]) {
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
function bit(e) {
  return e === 2;
}
function Dit(e) {
  return e === void 0 ? "none" : yot(e);
}
function Uit() {
  const e = new Error("Text document API access").stack;
  if (!e) return "";
  const n = e.split(`
`).slice(1),
    a = [];
  for (const r of n) if (r.includes("extHost.api.impl") || (a.push(wit(r.trim())), a.length >= 12)) break;
  return a.join(`
`);
}
function wit(e) {
  return e.replace(/(?:file:\/\/)?[^\s()]*[\\\/]([^\s()\\\/]+)/g, "$1");
}
T();
var Fce = class J_e {
    constructor(n, a, r, s, o, i, l, m) {
      this._name = n, this._owner = a, this._maxDiagnosticsTotal = r, this._maxDiagnosticsPerFile = s, this._modelVersionIdProvider = o, this._isDisposed = !1, this._maxDiagnosticsTotal = Math.max(s, r), this.#t = new Ua(d => i.getComparisonKey(d)), this.#e = l, this.#a = m;
    }
    #e;
    #a;
    #t;
    dispose() {
      this._isDisposed || (this.#a.fire([...this.#t.keys()]), this.#e?.$clear(this._owner), this.#t.clear(), this._isDisposed = !0);
    }
    get name() {
      return this._checkDisposed(), this._name;
    }
    set(n, a) {
      if (!n) {
        this.clear();
        return;
      }
      this._checkDisposed();
      let r = [];
      if (A.isUri(n)) {
        if (!a) {
          this.delete(n);
          return;
        }
        this.#t.set(n, a.slice()), r = [n];
      } else if (Array.isArray(n)) {
        r = [];
        let i;
        n = [...n].sort(J_e._compareIndexedTuplesByUri);
        for (const l of n) {
          const [m, d] = l;
          if ((!i || m.toString() !== i.toString()) && (i && this.#t.get(i).length === 0 && this.#t.delete(i), i = m, r.push(m), this.#t.set(m, [])), d) this.#t.get(m)?.push(...d);else {
            const u = this.#t.get(m);
            u && (u.length = 0);
          }
        }
      }
      if (this.#a.fire(r), !this.#e) return;
      const s = [];
      let o = 0;
      for (const i of r) {
        let l = [];
        const m = this.#t.get(i);
        if (m) if (m.length > this._maxDiagnosticsPerFile) {
          l = [];
          const d = [_t.Error, _t.Warning, _t.Information, _t.Hint];
          e: for (let u = 0; u < 4; u++) for (const p of m) if (p.severity === d[u] && l.push({
            ...Ad.from(p),
            modelVersionId: this._modelVersionIdProvider(i)
          }) === this._maxDiagnosticsPerFile) break e;
          l.push({
            severity: Yt.Info,
            message: h(2916, null, m.length - this._maxDiagnosticsPerFile),
            startLineNumber: l[l.length - 1].startLineNumber,
            startColumn: l[l.length - 1].startColumn,
            endLineNumber: l[l.length - 1].endLineNumber,
            endColumn: l[l.length - 1].endColumn
          });
        } else l = m.map(d => ({
          ...Ad.from(d),
          modelVersionId: this._modelVersionIdProvider(i)
        }));
        if (s.push([i, l]), o += l.length, o > this._maxDiagnosticsTotal) break;
      }
      this.#e.$changeMany(this._owner, s);
    }
    delete(n) {
      this._checkDisposed(), this.#a.fire([n]), this.#t.delete(n), this.#e?.$changeMany(this._owner, [[n, void 0]]);
    }
    clear() {
      this._checkDisposed(), this.#a.fire([...this.#t.keys()]), this.#t.clear(), this.#e?.$clear(this._owner);
    }
    forEach(n, a) {
      this._checkDisposed();
      for (const [r, s] of this) n.call(a, r, s, this);
    }
    *[Symbol.iterator]() {
      this._checkDisposed();
      for (const n of this.#t.keys()) yield [n, this.get(n)];
    }
    get(n) {
      this._checkDisposed();
      const a = this.#t.get(n);
      return Array.isArray(a) ? Object.freeze(a.slice(0)) : [];
    }
    has(n) {
      return this._checkDisposed(), Array.isArray(this.#t.get(n));
    }
    _checkDisposed() {
      if (this._isDisposed) throw new Error("illegal state - object is disposed");
    }
    static _compareIndexedTuplesByUri(n, a) {
      return n[0].toString() < a[0].toString() ? -1 : n[0].toString() > a[0].toString() ? 1 : 0;
    }
  },
  Fr = class {
    constructor(e, n, a, r) {
      this._logService = n, this._fileSystemInfoService = a, this._extHostDocumentsAndEditors = r, this._collections = new Map(), this._onDidChangeDiagnostics = new Dve({
        merge: s => s.flat(),
        delay: 50
      }), this.onDidChangeDiagnostics = De.map(this._onDidChangeDiagnostics.event, Fr._mapper), this._proxy = e.getProxy(Te.MainThreadDiagnostics);
    }
    static _mapper(e) {
      const n = new Ua();
      for (const a of e) n.set(a, a);
      return {
        uris: Object.freeze(Array.from(n.values()))
      };
    }
    createDiagnosticCollection(e, n) {
      const {
          _collections: a,
          _proxy: r,
          _onDidChangeDiagnostics: s,
          _logService: o,
          _fileSystemInfoService: i,
          _extHostDocumentsAndEditors: l
        } = this,
        m = new class {
          $changeMany(p, _) {
            r.$changeMany(p, _), o.trace("[DiagnosticCollection] change many (extension, owner, uris)", e.value, p, _.length === 0 ? "CLEARING" : _);
          }
          $clear(p) {
            r.$clear(p), o.trace("[DiagnosticCollection] remove all (extension, owner)", e.value, p);
          }
          dispose() {
            r.dispose();
          }
        }();
      let d;
      if (!n) n = "_generated_diagnostic_collection_name_#" + Fr._idPool++, d = n;else if (!a.has(n)) d = n;else {
        this._logService.warn(`DiagnosticCollection with name '${n}' does already exist.`);
        do d = n + Fr._idPool++; while (a.has(d));
      }
      return new class extends Fce {
        constructor() {
          super(n, d, Fr._maxDiagnosticsTotal, Fr._maxDiagnosticsPerFile, p => l.getDocument(p)?.version, i.extUri, m, s), a.set(d, this);
        }
        dispose() {
          super.dispose(), a.delete(d);
        }
      }();
    }
    getDiagnostics(e) {
      if (e) return this._getDiagnostics(e);
      {
        const n = new Map(),
          a = [];
        for (const r of this._collections.values()) r.forEach((s, o) => {
          let i = n.get(s.toString());
          typeof i > "u" && (i = a.length, n.set(s.toString(), i), a.push([s, []])), a[i][1] = a[i][1].concat(...o);
        });
        return a;
      }
    }
    _getDiagnostics(e) {
      let n = [];
      for (const a of this._collections.values()) a.has(e) && (n = n.concat(a.get(e)));
      return n;
    }
    $acceptMarkersChange(e) {
      if (!this._mirrorCollection) {
        const n = "_generated_mirror",
          a = new Fce(n, n, Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER, r => {}, this._fileSystemInfoService.extUri, void 0, this._onDidChangeDiagnostics);
        this._collections.set(n, a), this._mirrorCollection = a;
      }
      for (const [n, a] of e) a.length === 0 ? this._mirrorCollection.delete(A.revive(n)) : this._mirrorCollection.set(A.revive(n), a.map(Ad.to));
    }
  };
Fr._idPool = 0, Fr._maxDiagnosticsPerFile = 1e3, Fr._maxDiagnosticsTotal = 1.1 * Fr._maxDiagnosticsPerFile, Fr = J([L(1, en), L(2, Hd)], Fr), T();
var Lit = class {
  constructor(e) {
    this._proxy = e.getProxy(Te.MainThreadDialogs);
  }
  showOpenDialog(e) {
    return this._proxy.$showOpenDialog(e).then(n => n ? n.map(a => A.revive(a)) : void 0);
  }
  showSaveDialog(e) {
    return this._proxy.$showSaveDialog(e).then(n => n ? A.revive(n) : void 0);
  }
};
T();
var qce = class Q_e {
  constructor(n, a, r) {
    this._documentsAndEditors = a, this._logService = r, this._documentContentProviders = new Map(), this._proxy = n.getProxy(Te.MainThreadDocumentContentProviders);
  }
  registerTextDocumentContentProvider(n, a) {
    if (Object.keys(ue).indexOf(n) >= 0) throw new Error(`scheme '${n}' already registered`);
    const r = Q_e._handlePool++;
    this._documentContentProviders.set(r, a), this._proxy.$registerTextContentProvider(r, n);
    let s;
    if (typeof a.onDidChange == "function") {
      let o;
      s = a.onDidChange(async i => {
        if (i.scheme !== n) {
          this._logService.warn(`Provider for scheme '${n}' is firing event for schema '${i.scheme}' which will be IGNORED`);
          return;
        }
        if (!this._documentsAndEditors.getDocument(i)) return;
        o && (await o);
        const l = this.$provideTextDocumentContent(r, i).then(async m => {
          if (!m && typeof m != "string") return;
          const d = this._documentsAndEditors.getDocument(i);
          if (!d) return;
          const u = zA(m);
          if (!d.equalLines(u)) return this._proxy.$onVirtualDocumentChange(i, m);
        }).catch(On).finally(() => {
          o === l && (o = void 0);
        });
        o = l;
      });
    }
    return new Xe(() => {
      this._documentContentProviders.delete(r) && this._proxy.$unregisterTextContentProvider(r), s && (s.dispose(), s = void 0);
    });
  }
  $provideTextDocumentContent(n, a) {
    const r = this._documentContentProviders.get(n);
    return r ? Promise.resolve(r.provideTextDocumentContent(A.revive(a), Cn.None)) : Promise.reject(new Error(`unsupported uri-scheme: ${a.scheme}`));
  }
};
qce._handlePool = 0;
var Git = qce;
T();
var xit = class {
  constructor(e, n, a, r = {
    timeout: 1500,
    errors: 3
  }) {
    this._logService = e, this._documents = n, this._mainThreadBulkEdits = a, this._thresholds = r, this._callbacks = new yp(), this._badListeners = new WeakMap();
  }
  dispose() {
    this._callbacks.clear();
  }
  getOnWillSaveTextDocumentEvent(e) {
    return (n, a, r) => {
      const o = {
        dispose: this._callbacks.push([n, a, e])
      };
      return Array.isArray(r) && r.push(o), o;
    };
  }
  async $participateInSave(e, n) {
    const a = A.revive(e);
    let r = !1;
    const s = setTimeout(() => r = !0, this._thresholds.timeout),
      o = [];
    try {
      for (const i of [...this._callbacks]) {
        if (r) break;
        const l = this._documents.getDocument(a),
          m = await this._deliverEventAsyncAndBlameBadListeners(i, {
            document: l,
            reason: oR.to(n)
          });
        o.push(m);
      }
    } finally {
      clearTimeout(s);
    }
    return o;
  }
  _deliverEventAsyncAndBlameBadListeners([e, n, a], r) {
    const s = this._badListeners.get(e);
    return typeof s == "number" && s > this._thresholds.errors ? Promise.resolve(!1) : this._deliverEventAsync(a, e, n, r).then(() => !0, o => {
      if (this._logService.error(`onWillSaveTextDocument-listener from extension '${a.identifier.value}' threw ERROR`), this._logService.error(o), !(o instanceof Error) || o.message !== "concurrent_edits") {
        const i = this._badListeners.get(e);
        this._badListeners.set(e, i ? i + 1 : 1), typeof i == "number" && i > this._thresholds.errors && this._logService.info(`onWillSaveTextDocument-listener from extension '${a.identifier.value}' will now be IGNORED because of timeouts and/or errors`);
      }
      return !1;
    });
  }
  _deliverEventAsync(e, n, a, r) {
    const s = [],
      o = Date.now(),
      {
        document: i,
        reason: l
      } = r,
      {
        version: m
      } = i,
      d = Object.freeze({
        document: i,
        reason: l,
        waitUntil(u) {
          if (Object.isFrozen(s)) throw bA("waitUntil can not be called async");
          s.push(Promise.resolve(u));
        }
      });
    try {
      n.apply(a, [d]);
    } catch (u) {
      return Promise.reject(u);
    }
    return Object.freeze(s), new Promise((u, p) => {
      const _ = setTimeout(() => p(new Error("timeout")), this._thresholds.timeout);
      return Promise.all(s).then(g => {
        this._logService.debug(`onWillSaveTextDocument-listener from extension '${e.identifier.value}' finished after ${Date.now() - o}ms`), clearTimeout(_), u(g);
      }).catch(g => {
        clearTimeout(_), p(g);
      });
    }).then(u => {
      const p = {
        edits: []
      };
      for (const _ of u) if (Array.isArray(_) && _.every(g => g instanceof ur)) for (const {
        newText: g,
        newEol: v,
        range: R
      } of _) p.edits.push({
        resource: i.uri,
        versionId: void 0,
        textEdit: {
          range: R && se.from(R),
          text: g,
          eol: v && bd.from(v)
        }
      });
      if (p.edits.length !== 0) return m === i.version ? this._mainThreadBulkEdits.$tryApplyWorkspaceEdit(new Aa(p)) : Promise.reject(new Error("concurrent_edits"));
    });
  }
};
T();
var Bit = class {
  constructor(e, n) {
    this._onDidAddDocument = new w(), this._onDidRemoveDocument = new w(), this._onDidChangeDocument = new w(), this._onDidSaveDocument = new w(), this.onDidAddDocument = this._onDidAddDocument.event, this.onDidRemoveDocument = this._onDidRemoveDocument.event, this.onDidChangeDocument = this._onDidChangeDocument.event, this.onDidSaveDocument = this._onDidSaveDocument.event, this._toDispose = new ke(), this._documentLoader = new Map(), this._proxy = e.getProxy(Te.MainThreadDocuments), this._documentsAndEditors = n, this._documentsAndEditors.onDidRemoveDocuments(a => {
      for (const r of a) this._onDidRemoveDocument.fire(r.document);
    }, void 0, this._toDispose), this._documentsAndEditors.onDidAddDocuments(a => {
      for (const r of a) this._onDidAddDocument.fire(r.document);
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
    const n = this._documentsAndEditors.getDocument(e);
    if (n) return n;
  }
  getDocument(e) {
    const n = this.getDocumentData(e);
    if (!n?.document) throw new Error(`Unable to retrieve document from URI '${e}'`);
    return n.document;
  }
  ensureDocumentData(e, n) {
    const a = this._documentsAndEditors.getDocument(e);
    if (a && (!n?.encoding || a.document.encoding === n.encoding)) return Promise.resolve(a);
    let r = this._documentLoader.get(e.toString());
    return r ? n?.encoding && (r = r.then(s => s.document.encoding !== n.encoding ? this.ensureDocumentData(e, n) : s)) : (r = this._proxy.$tryOpenDocument(e, n).then(s => {
      this._documentLoader.delete(e.toString());
      const o = A.revive(s);
      return Oc(this._documentsAndEditors.getDocument(o));
    }, s => (this._documentLoader.delete(e.toString()), Promise.reject(s))), this._documentLoader.set(e.toString(), r)), r;
  }
  createDocumentData(e) {
    return this._proxy.$tryCreateDocument(e).then(n => A.revive(n));
  }
  $acceptModelLanguageChanged(e, n) {
    const a = A.revive(e),
      r = this._documentsAndEditors.getDocument(a);
    if (!r) throw new Error("unknown document");
    this._onDidRemoveDocument.fire(r.document), r._acceptLanguageId(n), this._onDidAddDocument.fire(r.document);
  }
  $acceptModelSaved(e) {
    const n = A.revive(e),
      a = this._documentsAndEditors.getDocument(n);
    if (!a) throw new Error("unknown document");
    this.$acceptDirtyStateChanged(e, !1), this._onDidSaveDocument.fire(a.document);
  }
  $acceptDirtyStateChanged(e, n) {
    const a = A.revive(e),
      r = this._documentsAndEditors.getDocument(a);
    if (!r) throw new Error("unknown document");
    r._acceptIsDirty(n), this._onDidChangeDocument.fire({
      document: r.document,
      contentChanges: [],
      reason: void 0
    });
  }
  $acceptEncodingChanged(e, n) {
    const a = A.revive(e),
      r = this._documentsAndEditors.getDocument(a);
    if (!r) throw new Error("unknown document");
    r._acceptEncoding(n), this._onDidChangeDocument.fire({
      document: r.document,
      contentChanges: [],
      reason: void 0
    });
  }
  $acceptModelChanged(e, n, a) {
    const r = A.revive(e),
      s = this._documentsAndEditors.getDocument(r);
    if (!s) throw new Error("unknown document");
    s._acceptIsDirty(a), s.onEvents(n);
    let o;
    n.isUndoing ? o = gE.Undo : n.isRedoing && (o = gE.Redo), this._onDidChangeDocument.fire(QF({
      document: s.document,
      contentChanges: n.changes.map(i => ({
        range: se.to(i.range),
        rangeOffset: i.rangeOffset,
        rangeLength: i.rangeLength,
        text: i.text
      })),
      reason: o
    }));
  }
  setWordDefinitionFor(e, n) {
    Pxe(e, n);
  }
};
T();
var Fit = class extends pe {
  constructor() {
    super(...arguments), this._provider = new Map(), this._providerByModel = new Map(), this._onDidChange = this._register(new w()), this.onDidChange = this._onDidChange.event, this._acceptedModels = new Set(), this._handlePool = 0;
  }
  registerEmbeddingsProvider(e, n, a) {
    if (this._providerByModel.has(n)) throw new Error("An embeddings provider for this model is already registered");
    const r = this._handlePool++;
    return this._provider.set(r, {
      id: n,
      provider: a
    }), this._providerByModel.set(n, a), this._onDidChange.fire(), de(() => {
      this._provider.delete(r), this._providerByModel.delete(n), this._onDidChange.fire();
    });
  }
  async computeEmbeddings(e, n, a) {
    a ??= Cn.None;
    let r = !1;
    typeof n == "string" && (n = [n], r = !0);
    const s = this._providerByModel.get(e);
    if (!s) throw new Error(`No embeddings provider registered with id: ${e}`);
    const o = (await s.provideEmbeddings(n, a)) ?? [];
    if (o.length !== n.length) throw new Error();
    if (r) {
      if (o.length !== 1) throw new Error();
      return o[0];
    }
    return o;
  }
  async $provideEmbeddings(e, n, a) {
    const r = this._provider.get(e);
    if (!r) return [];
    const s = await r.provider.provideEmbeddings(n, a);
    return s || [];
  }
  get embeddingsModels() {
    return Array.from(new Set([...this._acceptedModels, ...this._providerByModel.keys()]));
  }
  $acceptEmbeddingModels(e) {
    this._acceptedModels = new Set(e), this._onDidChange.fire();
  }
};
T();
var qit = class {
  constructor(e) {
    this._AiEmbeddingVectorProviders = new Map(), this._nextHandle = 0, this._proxy = e.getProxy(Te.MainThreadAiEmbeddingVector);
  }
  async $provideAiEmbeddingVector(e, n, a) {
    if (this._AiEmbeddingVectorProviders.size === 0) throw new Error("No embedding vector providers registered");
    const r = this._AiEmbeddingVectorProviders.get(e);
    if (!r) throw new Error("Embedding vector provider not found");
    const s = await r.provideEmbeddingVector(n, a);
    if (!s) throw new Error("Embedding vector provider returned undefined");
    return s;
  }
  registerEmbeddingVectorProvider(e, n, a) {
    const r = this._nextHandle;
    return this._nextHandle++, this._AiEmbeddingVectorProviders.set(r, a), this._proxy.$registerAiEmbeddingVectorProvider(n, r), new Xe(() => {
      this._proxy.$unregisterAiEmbeddingVectorProvider(r), this._AiEmbeddingVectorProviders.delete(r);
    });
  }
};
T(), T();
var Hit = class {
    constructor(e, n, a) {
      const r = new Uint8Array(e * n);
      for (let s = 0, o = e * n; s < o; s++) r[s] = a;
      this._data = r, this.rows = e, this.cols = n;
    }
    get(e, n) {
      return this._data[e * this.cols + n];
    }
    set(e, n, a) {
      this._data[e * this.cols + n] = a;
    }
  },
  Hce = class {
    constructor(e) {
      let n = 0,
        a = 0;
      for (let s = 0, o = e.length; s < o; s++) {
        const [i, l, m] = e[s];
        l > n && (n = l), i > a && (a = i), m > a && (a = m);
      }
      n++, a++;
      const r = new Hit(a, n, 0);
      for (let s = 0, o = e.length; s < o; s++) {
        const [i, l, m] = e[s];
        r.set(i, l, m);
      }
      this._states = r, this._maxCharCode = n;
    }
    nextState(e, n) {
      return n < 0 || n >= this._maxCharCode ? 0 : this._states.get(e, n);
    }
  },
  SG = null;
function Vit() {
  return SG === null && (SG = new Hce([[1, te.h, 2], [1, te.H, 2], [1, te.f, 6], [1, te.F, 6], [2, te.t, 3], [2, te.T, 3], [3, te.t, 4], [3, te.T, 4], [4, te.p, 5], [4, te.P, 5], [5, te.s, 9], [5, te.S, 9], [5, te.Colon, 10], [6, te.i, 7], [6, te.I, 7], [7, te.l, 8], [7, te.L, 8], [8, te.e, 9], [8, te.E, 9], [9, te.Colon, 10], [10, te.Slash, 11], [11, te.Slash, 12]])), SG;
}
var zg = null;
function Wit() {
  if (zg === null) {
    zg = new hV(0);
    const e = ` 	<>'"\u3001\u3002\uFF61\uFF64\uFF0C\uFF0E\uFF1A\uFF1B\u2018\u3008\u300C\u300E\u3014\uFF08\uFF3B\uFF5B\uFF62\uFF63\uFF5D\uFF3D\uFF09\u3015\u300F\u300D\u3009\u2019\uFF40\uFF5E\u2026`;
    for (let a = 0; a < e.length; a++) zg.set(e.charCodeAt(a), 1);
    const n = ".,;:";
    for (let a = 0; a < n.length; a++) zg.set(n.charCodeAt(a), 2);
  }
  return zg;
}