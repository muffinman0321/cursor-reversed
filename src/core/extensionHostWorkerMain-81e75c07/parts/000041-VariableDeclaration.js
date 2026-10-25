var ExtHostWorkspaceImpl = class vt extends Workspace {
    constructor(a, n, t, s, r, o, i) {
      super(a, t.map(l => new WorkspaceFolder(l)), s, r, i), this._name = n, this._isUntitled = o, this._workspaceFolders = [], this._structure = TernarySearchTree.forUris(i, () => !0), t.forEach(l => {
        this._workspaceFolders.push(l), this._structure.set(l.uri, l);
      });
    }
    static toExtHostWorkspace(a, n, t, s) {
      if (!a) return {
        workspace: null,
        added: [],
        removed: []
      };
      const {
          id: r,
          name: o,
          folders: i,
          configuration: l,
          transient: m,
          isUntitled: d
        } = a,
        c = [],
        u = n;
      n ? i.forEach((g, h) => {
        const S = URI.revive(g.uri),
          y = vt._findFolder(t || n, S, s);
        y ? (y.name = g.name, y.index = g.index, c.push(y)) : c.push({
          uri: S,
          name: g.name,
          index: h
        });
      }) : c.push(...i.map(({
        uri: g,
        name: h,
        index: S
      }) => ({
        uri: URI.revive(g),
        name: h,
        index: S
      }))), c.sort((g, h) => g.index < h.index ? -1 : 1);
      const _ = new vt(r, o, c, !!m, l ? URI.revive(l) : null, !!d, g => ignorePathCasing(g, s)),
        {
          added: T,
          removed: v
        } = delta2(u ? u.workspaceFolders : [], _.workspaceFolders, compareWorkspaceFolderByUri, s);
      return {
        workspace: _,
        added: T,
        removed: v
      };
    }
    static _findFolder(a, n, t) {
      for (let s = 0; s < a.folders.length; s++) {
        const r = a.workspaceFolders[s];
        if (isFolderEqual(r.uri, n, t)) return r;
      }
    }
    get name() {
      return this._name;
    }
    get isUntitled() {
      return this._isUntitled;
    }
    get workspaceFolders() {
      return this._workspaceFolders.slice(0);
    }
    getWorkspaceFolder(a, n) {
      return n && this._structure.get(a) && (a = dirname2(a)), this._structure.findSubstr(a);
    }
    resolveWorkspaceFolder(a) {
      return this._structure.get(a);
    }
  },
  ExtHostWorkspace = class {
    constructor(e, a, n, t, s) {
      this._onDidChangeWorkspace = new Emitter(), this.onDidChangeWorkspace = this._onDidChangeWorkspace.event, this._onDidGrantWorkspaceTrust = new Emitter(), this.onDidGrantWorkspaceTrust = this._onDidGrantWorkspaceTrust.event, this._activeSearchCallbacks = [], this._trusted = !1, this._editSessionIdentityProviderSchemes = new Set(), this._controlProviders = new Map(), this._controlHandlePool = 0, this._providerHandlePool = 0, this._canonicalUriProviders = new Map(), this._logService = t, this._extHostFileSystemInfo = n, this._uriTransformerService = s, this._requestIdProvider = new Counter(), this._barrier = new Barrier(), this._proxy = e.getProxy(MainContext.MainThreadWorkspace), this._messageService = e.getProxy(MainContext.MainThreadMessageService);
      const r = a.workspace;
      this._confirmedWorkspace = r ? new ExtHostWorkspaceImpl(r.id, r.name, [], !!r.transient, r.configuration ? URI.revive(r.configuration) : null, !!r.isUntitled, o => ignorePathCasing(o, n)) : void 0;
    }
    $initializeWorkspace(e, a) {
      this._trusted = a, this.$acceptWorkspaceData(e), this._barrier.open();
    }
    waitForInitializeCall() {
      return this._barrier.wait();
    }
    get workspace() {
      return this._actualWorkspace;
    }
    get name() {
      return this._actualWorkspace ? this._actualWorkspace.name : void 0;
    }
    get workspaceFile() {
      if (this._actualWorkspace && this._actualWorkspace.configuration) return this._actualWorkspace.isUntitled ? URI.from({
        scheme: Schemas.untitled,
        path: basename2(dirname2(this._actualWorkspace.configuration))
      }) : this._actualWorkspace.configuration;
    }
    get _actualWorkspace() {
      return this._unconfirmedWorkspace || this._confirmedWorkspace;
    }
    getWorkspaceFolders() {
      if (this._actualWorkspace) return this._actualWorkspace.workspaceFolders.slice(0);
    }
    async getWorkspaceFolders2() {
      if (await this._barrier.wait(), !!this._actualWorkspace) return this._actualWorkspace.workspaceFolders.slice(0);
    }
    updateWorkspaceFolders(e, a, n, ...t) {
      const s = [];
      if (Array.isArray(t) && t.forEach(m => {
        URI.isUri(m.uri) && !s.some(d => isFolderEqual(d.uri, m.uri, this._extHostFileSystemInfo)) && s.push({
          uri: m.uri,
          name: m.name || basenameOrAuthority(m.uri)
        });
      }), this._unconfirmedWorkspace || [a, n].some(m => typeof m != "number" || m < 0) || n === 0 && s.length === 0) return !1;
      const r = this._actualWorkspace ? this._actualWorkspace.workspaceFolders : [];
      if (a + n > r.length) return !1;
      const o = r.slice(0);
      o.splice(a, n, ...s.map(m => ({
        uri: m.uri,
        name: m.name || basenameOrAuthority(m.uri),
        index: void 0
      })));
      for (let m = 0; m < o.length; m++) {
        const d = o[m];
        if (o.some((c, u) => u !== m && isFolderEqual(d.uri, c.uri, this._extHostFileSystemInfo))) return !1;
      }
      o.forEach((m, d) => m.index = d);
      const {
        added: i,
        removed: l
      } = delta2(r, o, compareWorkspaceFolderByUriAndNameAndIndex, this._extHostFileSystemInfo);
      if (i.length === 0 && l.length === 0) return !1;
      if (this._proxy) {
        const m = e.displayName || e.name;
        this._proxy.$updateWorkspaceFolders(m, a, n, s).then(void 0, d => {
          this._unconfirmedWorkspace = void 0;
          const c = {
            source: {
              identifier: e.identifier,
              label: e.displayName || e.name
            }
          };
          this._messageService.$showMessage(Severity2.Error, localize(2932, null, m, d.toString()), c, []);
        });
      }
      return this.trySetWorkspaceFolders(o), !0;
    }
    getWorkspaceFolder(e, a) {
      if (this._actualWorkspace) return this._actualWorkspace.getWorkspaceFolder(e, a);
    }
    async getWorkspaceFolder2(e, a) {
      if (await this._barrier.wait(), !!this._actualWorkspace) return this._actualWorkspace.getWorkspaceFolder(e, a);
    }
    async resolveWorkspaceFolder(e) {
      if (await this._barrier.wait(), !!this._actualWorkspace) return this._actualWorkspace.resolveWorkspaceFolder(e);
    }
    getPath() {
      if (!this._actualWorkspace) return;
      const {
        folders: e
      } = this._actualWorkspace;
      if (e.length !== 0) return e[0].uri.fsPath;
    }
    getRelativePath(e, a) {
      let n,
        t = "";
      if (typeof e == "string" ? (n = URI.file(e), t = e) : typeof e < "u" && (n = e, t = e.fsPath), !n) return t;
      const s = this.getWorkspaceFolder(n, !0);
      if (!s) return t;
      typeof a > "u" && this._actualWorkspace && (a = this._actualWorkspace.folders.length > 1);
      let r = relativePath(s.uri, n);
      return a && s.name && (r = `${s.name}/${r}`), r;
    }
    trySetWorkspaceFolders(e) {
      this._actualWorkspace && (this._unconfirmedWorkspace = ExtHostWorkspaceImpl.toExtHostWorkspace({
        id: this._actualWorkspace.id,
        name: this._actualWorkspace.name,
        configuration: this._actualWorkspace.configuration,
        folders: e,
        isUntitled: this._actualWorkspace.isUntitled
      }, this._actualWorkspace, void 0, this._extHostFileSystemInfo).workspace || void 0);
    }
    $acceptWorkspaceData(e) {
      const {
        workspace: a,
        added: n,
        removed: t
      } = ExtHostWorkspaceImpl.toExtHostWorkspace(e, this._confirmedWorkspace, this._unconfirmedWorkspace, this._extHostFileSystemInfo);
      this._confirmedWorkspace = a || void 0, this._unconfirmedWorkspace = void 0, this._onDidChangeWorkspace.fire(Object.freeze({
        added: n,
        removed: t
      }));
    }
    registerControlProvider(e, a) {
      if (this._controlProviders.has(e)) throw new Error(`A control provider for the scheme '${e}' is already registered.`);
      this._controlProviders.set(e, a);
      const n = this._uriTransformerService.transformOutgoingScheme(e),
        t = this._controlHandlePool++;
      return this._proxy.$registerControlProvider(t, n), toDisposable(() => {
        this._proxy.$unregisterControlProvider(t), this._controlProviders.delete(e);
      });
    }
    async $controlGetDataframeSummary(e) {
      const a = "vscode-jupyter",
        n = this._controlProviders.get(a);
      if (!n) throw new Error(`No control provider for scheme '${a}' found.`);
      const t = URI.revive(e);
      if (!t) {
        this._logService.warn("Unable to resolve workspace folder");
        return;
      }
      return await n.getDataframeSummary(t);
    }
    async $controlGetFullDiff(e, a) {
      const t = this._controlProviders.get("git");
      if (!t) throw new Error("No control provider for scheme 'git' found.");
      return await t.getFullDiff(e, a);
    }
    async $controlAppendCppTelem(e, a) {
      const n = "cursor-retrieval",
        t = this._controlProviders.get(n);
      if (!t) throw new Error(`No control provider for scheme '${n}' found.`);
      await t.appendCppTelem(e.buffer, a);
    }
    async $controlAppendCppTelemChunk(e, a, n) {
      const t = "cursor-retrieval",
        s = this._controlProviders.get(t);
      if (!s) throw new Error(`No control provider for scheme '${t}' found.`);
      await s.appendCppTelemChunk(e.buffer, a, n);
    }
    async $controlRedact(e) {
      const a = "cursor-retrieval",
        n = this._controlProviders.get(a);
      if (!n) throw new Error(`No control provider for scheme '${a}' found.`);
      return (await n.redact(e)) ?? e;
    }
    async $controlStreamCpp(e, a) {
      const n = "cursor-retrieval",
        t = this._controlProviders.get(n);
      if (!t) throw new Error(`No control provider for scheme '${n}' found.`);
      await t.streamCpp(StreamCppRequest.fromBinary(e.buffer), a);
    }
    async $controlFlushCpp(e) {
      const a = "cursor-retrieval",
        n = this._controlProviders.get(a);
      if (!n) throw new Error(`No control provider for scheme '${a}' found.`);
      const t = await n.flushCpp(e);
      return t === null ? {
        type: "failure",
        reason: "flushCppResponse is null"
      } : t === void 0 ? {
        type: "failure",
        reason: "flushCppResponse is undefined"
      } : t;
    }
    async $controlGetCppReport() {
      const e = "cursor-retrieval",
        a = this._controlProviders.get(e);
      if (!a) throw new Error(`No control provider for scheme '${e}' found.`);
      const n = await a.getCppReport();
      if (n !== null) return n;
    }
    async $controlCancelCpp(e) {
      const a = "cursor-retrieval",
        n = this._controlProviders.get(a);
      if (!n) throw new Error(`No control provider for scheme '${a}' found.`);
      await n.cancelCpp(e);
    }
    findFiles(e, a, n, t, s = CancellationToken.None) {
      this._logService.trace(`extHostWorkspace#findFiles: fileSearch, extension: ${t.value}, entryPoint: findFiles`);
      let r = "",
        o = !0;
      return a === null ? o = !1 : a !== void 0 && (typeof a == "string" ? r = a : r = a.pattern), this._findFilesImpl({
        type: "include",
        value: e
      }, {
        exclude: [r],
        maxResults: n,
        useExcludeSettings: o ? ExcludeSettingOptions.FilesExclude : ExcludeSettingOptions.None,
        useIgnoreFiles: {
          local: !1
        }
      }, s);
    }
    findFiles2(e, a = {}, n, t = CancellationToken.None) {
      return this._logService.trace(`extHostWorkspace#findFiles2New: fileSearch, extension: ${n.value}, entryPoint: findFiles2New`), this._findFilesImpl({
        type: "filePatterns",
        value: e
      }, a, t);
    }
    async _findFilesImpl(e, a, n) {
      if (n.isCancellationRequested) return Promise.resolve([]);
      const t = e.type === "include" ? [e.value] : e.value ?? [];
      if (!Array.isArray(t)) throw console.error("Invalid file pattern provided", t), new Error(`Invalid file pattern provided ${JSON.stringify(t)}`);
      const s = t.map(r => {
        const o = globsToISearchPatternBuilder(a.exclude),
          i = {
            ignoreSymlinks: typeof a.followSymlinks == "boolean" ? !a.followSymlinks : void 0,
            disregardIgnoreFiles: typeof a.useIgnoreFiles?.local == "boolean" ? !a.useIgnoreFiles.local : void 0,
            disregardGlobalIgnoreFiles: typeof a.useIgnoreFiles?.global == "boolean" ? !a.useIgnoreFiles.global : void 0,
            disregardParentIgnoreFiles: typeof a.useIgnoreFiles?.parent == "boolean" ? !a.useIgnoreFiles.parent : void 0,
            disregardExcludeSettings: a.useExcludeSettings !== void 0 && a.useExcludeSettings === ExcludeSettingOptions.None,
            disregardSearchExcludeSettings: a.useExcludeSettings !== void 0 && a.useExcludeSettings !== ExcludeSettingOptions.SearchAndFilesExclude,
            maxResults: a.maxResults,
            excludePattern: o.length > 0 ? o : void 0,
            _reason: "startFileSearch",
            shouldGlobSearch: e.type === "include" ? void 0 : !0
          },
          l = parseSearchExcludeInclude(GlobPattern.from(r)),
          m = l?.folder;
        return e.type === "include" ? i.includePattern = l?.pattern : i.filePattern = l?.pattern, {
          folder: m,
          options: i
        };
      });
      return this._findFilesBase(s, n);
    }
    async _findFilesBase(e, a) {
      const t = (await Promise.all(e?.map(o => this._proxy.$startFileSearch(o.folder ?? null, o.options, a).then(i => Array.isArray(i) ? i.map(l => URI.revive(l)) : [])) ?? [])).flat(),
        s = new ExtUri(o => ignorePathCasing(o, this._extHostFileSystemInfo)),
        r = new Map();
      for (const o of t) {
        const i = s.getComparisonKey(o);
        r.has(i) || r.set(i, o);
      }
      return Array.from(r.values());
    }
    findTextInFiles2(e, a, n, t = CancellationToken.None) {
      this._logService.trace(`extHostWorkspace#findTextInFiles2: textSearch, extension: ${n.value}, entryPoint: findTextInFiles2`);
      const s = c => {
          if (!a) return {
            folder: void 0,
            options: {}
          };
          const u = c ? parseSearchExcludeInclude(GlobPattern.from(c)) : void 0,
            _ = a.exclude ? globsToISearchPatternBuilder(a.exclude) : void 0;
          return {
            options: {
              ignoreSymlinks: typeof a.followSymlinks == "boolean" ? !a.followSymlinks : void 0,
              disregardIgnoreFiles: typeof a.useIgnoreFiles == "boolean" ? !a.useIgnoreFiles : void 0,
              disregardGlobalIgnoreFiles: typeof a.useIgnoreFiles?.global == "boolean" ? !a.useIgnoreFiles?.global : void 0,
              disregardParentIgnoreFiles: typeof a.useIgnoreFiles?.parent == "boolean" ? !a.useIgnoreFiles?.parent : void 0,
              disregardExcludeSettings: a.useExcludeSettings !== void 0 && a.useExcludeSettings === ExcludeSettingOptions.None,
              disregardSearchExcludeSettings: a.useExcludeSettings !== void 0 && a.useExcludeSettings !== ExcludeSettingOptions.SearchAndFilesExclude,
              fileEncoding: a.encoding,
              maxResults: a.maxResults,
              previewOptions: a.previewOptions ? {
                matchLines: a.previewOptions?.numMatchLines ?? 100,
                charsPerLine: a.previewOptions?.charsPerLine ?? 1e4
              } : void 0,
              surroundingContext: a.surroundingContext,
              includePattern: u?.pattern,
              excludePattern: _
            },
            folder: u?.folder
          };
        },
        o = (a?.include?.map(c => s(c)) ?? [s(void 0)]).filter(c => !!c),
        i = new DisposableStore(),
        l = i.add(new Emitter()),
        m = this.findTextInFilesBase(e, o, (c, u) => l.fire({
          result: c,
          uri: u
        }), t);
      return {
        results: new AsyncIterableObject(async c => {
          i.add(l.event(u => {
            const _ = u.result,
              T = u.uri;
            resultIsMatch(_) ? c.emitOne(new TextSearchMatch2(T, _.rangeLocations.map(v => ({
              previewRange: new Range2(v.preview.startLineNumber, v.preview.startColumn, v.preview.endLineNumber, v.preview.endColumn),
              sourceRange: new Range2(v.source.startLineNumber, v.source.startColumn, v.source.endLineNumber, v.source.endColumn)
            })), _.previewText)) : c.emitOne(new TextSearchContext2(T, _.text, _.lineNumber));
          })), await m;
        }),
        complete: m.then(c => (i.dispose(), {
          limitHit: c?.limitHit ?? !1
        }))
      };
    }
    async findTextInFilesBase(e, a, n, t = CancellationToken.None) {
      const s = this._requestIdProvider.getNext();
      let r = !1;
      if (t.onCancellationRequested(o => {
        r = !0;
      }), this._activeSearchCallbacks[s] = o => {
        if (r) return;
        const i = URI.revive(o.resource);
        o.results.forEach(l => {
          const m = revive(l);
          n(m, i);
        });
      }, t.isCancellationRequested) return {};
      try {
        const o = await Promise.all(a?.map(i => this._proxy.$startTextSearch(e, i.folder ?? null, i.options, s, t) || {}) ?? []);
        return delete this._activeSearchCallbacks[s], o.reduce((i, l) => ({
          limitHit: i?.limitHit || (l?.limitHit ?? !1),
          message: [i?.message ?? [], l?.message ?? []].flat()
        }), {}) ?? {
          limitHit: !1
        };
      } catch (o) {
        throw delete this._activeSearchCallbacks[s], o;
      }
    }
    async findTextInFiles(e, a, n, t, s = CancellationToken.None) {
      this._logService.trace(`extHostWorkspace#findTextInFiles: textSearch, extension: ${t.value}, entryPoint: findTextInFiles`);
      const r = typeof a.previewOptions > "u" ? {
          matchLines: 100,
          charsPerLine: 1e4
        } : a.previewOptions,
        o = parseSearchExcludeInclude(GlobPattern.from(a.include)),
        i = typeof a.exclude == "string" ? a.exclude : a.exclude ? a.exclude.pattern : void 0,
        l = {
          ignoreSymlinks: typeof a.followSymlinks == "boolean" ? !a.followSymlinks : void 0,
          disregardIgnoreFiles: typeof a.useIgnoreFiles == "boolean" ? !a.useIgnoreFiles : void 0,
          disregardGlobalIgnoreFiles: typeof a.useGlobalIgnoreFiles == "boolean" ? !a.useGlobalIgnoreFiles : void 0,
          disregardParentIgnoreFiles: typeof a.useParentIgnoreFiles == "boolean" ? !a.useParentIgnoreFiles : void 0,
          disregardExcludeSettings: typeof a.useDefaultExcludes == "boolean" ? !a.useDefaultExcludes : !0,
          disregardSearchExcludeSettings: typeof a.useSearchExclude == "boolean" ? !a.useSearchExclude : !0,
          fileEncoding: a.encoding,
          maxResults: a.maxResults,
          previewOptions: r,
          surroundingContext: a.afterContext,
          includePattern: o?.pattern,
          excludePattern: i ? [{
            pattern: i
          }] : void 0
        },
        m = (d, c) => {
          resultIsMatch(d) ? n({
            uri: c,
            preview: {
              text: d.previewText,
              matches: mapArrayOrNot(d.rangeLocations, u => new Range2(u.preview.startLineNumber, u.preview.startColumn, u.preview.endLineNumber, u.preview.endColumn))
            },
            ranges: mapArrayOrNot(d.rangeLocations, u => new Range2(u.source.startLineNumber, u.source.startColumn, u.source.endLineNumber, u.source.endColumn))
          }) : n({
            uri: c,
            text: d.text,
            lineNumber: d.lineNumber
          });
        };
      return this.findTextInFilesBase(e, [{
        options: l,
        folder: o?.folder
      }], m, s);
    }
    $handleTextSearchResult(e, a) {
      this._activeSearchCallbacks[a]?.(e);
    }
    async save(e) {
      const a = await this._proxy.$save(e, {
        saveAs: !1
      });
      return URI.revive(a);
    }
    async saveAs(e) {
      const a = await this._proxy.$save(e, {
        saveAs: !0
      });
      return URI.revive(a);
    }
    saveAll(e) {
      return this._proxy.$saveAll(e);
    }
    resolveProxy(e) {
      return this._proxy.$resolveProxy(e);
    }
    lookupAuthorization(e) {
      return this._proxy.$lookupAuthorization(e);
    }
    lookupKerberosAuthorization(e) {
      return this._proxy.$lookupKerberosAuthorization(e);
    }
    loadCertificates() {
      return this._proxy.$loadCertificates();
    }
    get trusted() {
      return this._trusted;
    }
    requestWorkspaceTrust(e) {
      return this._proxy.$requestWorkspaceTrust(e);
    }
    $onDidGrantWorkspaceTrust() {
      this._trusted || (this._trusted = !0, this._onDidGrantWorkspaceTrust.fire());
    }
    registerEditSessionIdentityProvider(e, a) {
      if (this._editSessionIdentityProviderSchemes.has(e)) throw new Error(`A provider has already been registered for scheme ${e}`);
      return this._editSessionIdentityProviderSchemes.add(e), toDisposable(() => {
        this._editSessionIdentityProviderSchemes.delete(e);
      });
    }
    getOnWillCreateEditSessionIdentityEvent(e) {
      return Event2.None;
    }
    registerCanonicalUriProvider(e, a) {
      if (this._canonicalUriProviders.has(e)) throw new Error(`A provider has already been registered for scheme ${e}`);
      this._canonicalUriProviders.set(e, a);
      const n = this._uriTransformerService.transformOutgoingScheme(e),
        t = this._providerHandlePool++;
      return this._proxy.$registerCanonicalUriProvider(t, n), toDisposable(() => {
        this._canonicalUriProviders.delete(e), this._proxy.$unregisterCanonicalUriProvider(t);
      });
    }
    async provideCanonicalUri(e, a, n) {
      const t = this._canonicalUriProviders.get(e.scheme);
      if (!t) return;
      const s = await t.provideCanonicalUri?.(URI.revive(e), a, n);
      if (s) return s;
    }
    async $provideCanonicalUri(e, a, n) {
      return this.provideCanonicalUri(URI.revive(e), {
        targetScheme: a
      }, n);
    }
    async decode(e, a) {
      const [n, t] = this.toEncodeDecodeParameters(a),
        s = await this._proxy.$resolveDecoding(n, t),
        r = (await toDecodeStream(bufferToStream(VSBuffer.wrap(e)), {
          ...s,
          acceptTextOnly: !0,
          overwriteEncoding: o => o === null || o === s.preferredEncoding ? Promise.resolve(s.preferredEncoding) : this._proxy.$validateDetectedEncoding(n, o, t)
        })).stream;
      return consumeStream(r, o => o.join(""));
    }
    async encode(e, a) {
      const [n, t] = this.toEncodeDecodeParameters(a),
        {
          encoding: s,
          addBOM: r
        } = await this._proxy.$resolveEncoding(n, t);
      if (s === UTF8 && !r) return VSBuffer.fromString(e).buffer;
      const o = await toEncodeReadable(stringToSnapshot(e), s, {
        addBOM: r
      });
      return readableToBuffer(o).buffer;
    }
    toEncodeDecodeParameters(e) {
      const a = isUriComponents(e?.uri) ? e.uri : void 0,
        n = typeof e?.encoding == "string" ? e.encoding : void 0;
      return [a, n ? {
        encoding: n
      } : void 0];
    }
  };
__decorate([withSpan("findFiles")], ExtHostWorkspace.prototype, "findFiles", null), __decorate([withSpan("findFiles2")], ExtHostWorkspace.prototype, "findFiles2", null), __decorate([withSpan("findTextInFiles2")], ExtHostWorkspace.prototype, "findTextInFiles2", null), __decorate([withSpan("findTextInFilesBase")], ExtHostWorkspace.prototype, "findTextInFilesBase", null), __decorate([withSpan("findTextInFiles")], ExtHostWorkspace.prototype, "findTextInFiles", null), ExtHostWorkspace = __decorate([__param(0, IExtHostRpcService), __param(1, IExtHostInitDataService), __param(2, IExtHostFileSystemInfo), __param(3, ILogService), __param(4, IURITransformerService)], ExtHostWorkspace);
var IExtHostWorkspace = createDecorator("IExtHostWorkspace");
function parseSearchExcludeInclude(e) {
  let a, n;
  if (e) return typeof e == "string" ? a = e : (a = e.pattern, n = URI.revive(e.baseUri)), {
    pattern: a,
    folder: n
  };
}
function globsToISearchPatternBuilder(e) {
  return (e?.map(a => {
    if (typeof a == "string") return a === "" ? void 0 : {
      pattern: a,
      uri: void 0
    };
    {
      const n = parseSearchExcludeInclude(a);
      return n ? {
        pattern: n.pattern,
        uri: n.folder
      } : void 0;
    }
  }) ?? []).filter(a => !!a);
}
var ParseOptions;
(e => {
  e.DEFAULT = {
    allowTrailingComma: !0
  };
})(ParseOptions || (ParseOptions = {}));
function createScanner(e, a = !1) {
  let n = 0;
  const t = e.length;
  let s = "",
    r = 0,
    o = 16,
    i = 0;
  function l(v) {
    let g = 0,
      h = 0;
    for (; g < v;) {
      const S = e.charCodeAt(n);
      if (S >= 48 && S <= 57) h = h * 16 + S - 48;else if (S >= 65 && S <= 70) h = h * 16 + S - 65 + 10;else if (S >= 97 && S <= 102) h = h * 16 + S - 97 + 10;else break;
      n++, g++;
    }
    return g < v && (h = -1), h;
  }
  function m(v) {
    n = v, s = "", r = 0, o = 16, i = 0;
  }
  function d() {
    const v = n;
    if (e.charCodeAt(n) === 48) n++;else for (n++; n < e.length && isDigit(e.charCodeAt(n));) n++;
    if (n < e.length && e.charCodeAt(n) === 46) if (n++, n < e.length && isDigit(e.charCodeAt(n))) for (n++; n < e.length && isDigit(e.charCodeAt(n));) n++;else return i = 3, e.substring(v, n);
    let g = n;
    if (n < e.length && (e.charCodeAt(n) === 69 || e.charCodeAt(n) === 101)) if (n++, (n < e.length && e.charCodeAt(n) === 43 || e.charCodeAt(n) === 45) && n++, n < e.length && isDigit(e.charCodeAt(n))) {
      for (n++; n < e.length && isDigit(e.charCodeAt(n));) n++;
      g = n;
    } else i = 3;
    return e.substring(v, g);
  }
  function c() {
    let v = "",
      g = n;
    for (;;) {
      if (n >= t) {
        v += e.substring(g, n), i = 2;
        break;
      }
      const h = e.charCodeAt(n);
      if (h === 34) {
        v += e.substring(g, n), n++;
        break;
      }
      if (h === 92) {
        if (v += e.substring(g, n), n++, n >= t) {
          i = 2;
          break;
        }
        switch (e.charCodeAt(n++)) {
          case 34:
            v += '"';
            break;
          case 92:
            v += "\\";
            break;
          case 47:
            v += "/";
            break;
          case 98:
            v += "\b";
            break;
          case 102:
            v += "\f";
            break;
          case 110:
            v += `
`;
            break;
          case 114:
            v += "\r";
            break;
          case 116:
            v += "	";
            break;
          case 117:
            {
              const y = l(4);
              y >= 0 ? v += String.fromCharCode(y) : i = 4;
              break;
            }
          default:
            i = 5;
        }
        g = n;
        continue;
      }
      if (h >= 0 && h <= 31) if (isLineBreak(h)) {
        v += e.substring(g, n), i = 2;
        break;
      } else i = 6;
      n++;
    }
    return v;
  }
  function u() {
    if (s = "", i = 0, r = n, n >= t) return r = t, o = 17;
    let v = e.charCodeAt(n);
    if (isWhitespace2(v)) {
      do n++, s += String.fromCharCode(v), v = e.charCodeAt(n); while (isWhitespace2(v));
      return o = 15;
    }
    if (isLineBreak(v)) return n++, s += String.fromCharCode(v), v === 13 && e.charCodeAt(n) === 10 && (n++, s += `
`), o = 14;
    switch (v) {
      case 123:
        return n++, o = 1;
      case 125:
        return n++, o = 2;
      case 91:
        return n++, o = 3;
      case 93:
        return n++, o = 4;
      case 58:
        return n++, o = 6;
      case 44:
        return n++, o = 5;
      case 34:
        return n++, s = c(), o = 10;
      case 47:
        {
          const g = n - 1;
          if (e.charCodeAt(n + 1) === 47) {
            for (n += 2; n < t && !isLineBreak(e.charCodeAt(n));) n++;
            return s = e.substring(g, n), o = 12;
          }
          if (e.charCodeAt(n + 1) === 42) {
            n += 2;
            const h = t - 1;
            let S = !1;
            for (; n < h;) {
              if (e.charCodeAt(n) === 42 && e.charCodeAt(n + 1) === 47) {
                n += 2, S = !0;
                break;
              }
              n++;
            }
            return S || (n++, i = 1), s = e.substring(g, n), o = 13;
          }
          return s += String.fromCharCode(v), n++, o = 16;
        }
      case 45:
        if (s += String.fromCharCode(v), n++, n === t || !isDigit(e.charCodeAt(n))) return o = 16;
      case 48:
      case 49:
      case 50:
      case 51:
      case 52:
      case 53:
      case 54:
      case 55:
      case 56:
      case 57:
        return s += d(), o = 11;
      default:
        for (; n < t && _(v);) n++, v = e.charCodeAt(n);
        if (r !== n) {
          switch (s = e.substring(r, n), s) {
            case "true":
              return o = 8;
            case "false":
              return o = 9;
            case "null":
              return o = 7;
          }
          return o = 16;
        }
        return s += String.fromCharCode(v), n++, o = 16;
    }
  }
  function _(v) {
    if (isWhitespace2(v) || isLineBreak(v)) return !1;
    switch (v) {
      case 125:
      case 93:
      case 123:
      case 91:
      case 34:
      case 58:
      case 44:
      case 47:
        return !1;
    }
    return !0;
  }
  function T() {
    let v;
    do v = u(); while (v >= 12 && v <= 15);
    return v;
  }
  return {
    setPosition: m,
    getPosition: () => n,
    scan: a ? T : u,
    getToken: () => o,
    getTokenValue: () => s,
    getTokenOffset: () => r,
    getTokenLength: () => n - r,
    getTokenError: () => i
  };
}
function isWhitespace2(e) {
  return e === 32 || e === 9 || e === 11 || e === 12 || e === 160 || e === 5760 || e >= 8192 && e <= 8203 || e === 8239 || e === 8287 || e === 12288 || e === 65279;
}
function isLineBreak(e) {
  return e === 10 || e === 13 || e === 8232 || e === 8233;
}
function isDigit(e) {
  return e >= 48 && e <= 57;
}
function visit2(e, a, n = ParseOptions.DEFAULT) {
  const t = createScanner(e, !1);
  function s(G) {
    return G ? () => G(t.getTokenOffset(), t.getTokenLength()) : () => !0;
  }
  function r(G) {
    return G ? x => G(x, t.getTokenOffset(), t.getTokenLength()) : () => !0;
  }
  const o = s(a.onObjectBegin),
    i = r(a.onObjectProperty),
    l = s(a.onObjectEnd),
    m = s(a.onArrayBegin),
    d = s(a.onArrayEnd),
    c = r(a.onLiteralValue),
    u = r(a.onSeparator),
    _ = s(a.onComment),
    T = r(a.onError),
    v = n && n.disallowComments,
    g = n && n.allowTrailingComma;
  function h() {
    for (;;) {
      const G = t.scan();
      switch (t.getTokenError()) {
        case 4:
          S(14);
          break;
        case 5:
          S(15);
          break;
        case 3:
          S(13);
          break;
        case 1:
          v || S(11);
          break;
        case 2:
          S(12);
          break;
        case 6:
          S(16);
          break;
      }
      switch (G) {
        case 12:
        case 13:
          v ? S(10) : _();
          break;
        case 16:
          S(1);
          break;
        case 15:
        case 14:
          break;
        default:
          return G;
      }
    }
  }
  function S(G, x = [], F = []) {
    if (T(G), x.length + F.length > 0) {
      let V = t.getToken();
      for (; V !== 17;) {
        if (x.indexOf(V) !== -1) {
          h();
          break;
        } else if (F.indexOf(V) !== -1) break;
        V = h();
      }
    }
  }
  function y(G) {
    const x = t.getTokenValue();
    return G ? c(x) : i(x), h(), !0;
  }
  function A() {
    switch (t.getToken()) {
      case 11:
        {
          let G = 0;
          try {
            G = JSON.parse(t.getTokenValue()), typeof G != "number" && (S(2), G = 0);
          } catch {
            S(2);
          }
          c(G);
          break;
        }
      case 7:
        c(null);
        break;
      case 8:
        c(!0);
        break;
      case 9:
        c(!1);
        break;
      default:
        return !1;
    }
    return h(), !0;
  }
  function C() {
    return t.getToken() !== 10 ? (S(3, [], [2, 5]), !1) : (y(!1), t.getToken() === 6 ? (u(":"), h(), U() || S(4, [], [2, 5])) : S(5, [], [2, 5]), !0);
  }
  function M() {
    o(), h();
    let G = !1;
    for (; t.getToken() !== 2 && t.getToken() !== 17;) {
      if (t.getToken() === 5) {
        if (G || S(4, [], []), u(","), h(), t.getToken() === 2 && g) break;
      } else G && S(6, [], []);
      C() || S(4, [], [2, 5]), G = !0;
    }
    return l(), t.getToken() !== 2 ? S(7, [2], []) : h(), !0;
  }
  function b() {
    m(), h();
    let G = !1;
    for (; t.getToken() !== 4 && t.getToken() !== 17;) {
      if (t.getToken() === 5) {
        if (G || S(4, [], []), u(","), h(), t.getToken() === 4 && g) break;
      } else G && S(6, [], []);
      U() || S(4, [], [4, 5]), G = !0;
    }
    return d(), t.getToken() !== 4 ? S(8, [4], []) : h(), !0;
  }
  function U() {
    switch (t.getToken()) {
      case 3:
        return b();
      case 1:
        return M();
      case 10:
        return y(!0);
      default:
        return A();
    }
  }
  return h(), t.getToken() === 17 ? n.allowEmptyContent ? !0 : (S(4, [], []), !1) : U() ? (t.getToken() !== 17 && S(9, [], []), !0) : (S(4, [], []), !1);
}
var IConfigurationService = createDecorator("configurationService");
function toValuesTree(e, a) {
  const n = Object.create(null);
  for (const t in e) addToValueTree(n, t, e[t], a);
  return n;
}
function addToValueTree(e, a, n, t) {
  const s = a.split("."),
    r = s.pop();
  let o = e;
  for (let i = 0; i < s.length; i++) {
    const l = s[i];
    let m = o[l];
    switch (typeof m) {
      case "undefined":
        m = o[l] = Object.create(null);
        break;
      case "object":
        if (m === null) {
          t(`Ignoring ${a} as ${s.slice(0, i + 1).join(".")} is null`);
          return;
        }
        break;
      default:
        t(`Ignoring ${a} as ${s.slice(0, i + 1).join(".")} is ${JSON.stringify(m)}`);
        return;
    }
    o = m;
  }
  if (typeof o == "object" && o !== null) try {
    o[r] = n;
  } catch {
    t(`Ignoring ${a} as ${s.join(".")} is ${JSON.stringify(o)}`);
  } else t(`Ignoring ${a} as ${s.join(".")} is ${JSON.stringify(o)}`);
}
function removeFromValueTree(e, a) {
  const n = a.split(".");
  doRemoveFromValueTree(e, n);
}
function doRemoveFromValueTree(e, a) {
  if (!e) return;
  const n = a.shift();
  if (a.length === 0) {
    delete e[n];
    return;
  }
  if (Object.keys(e).indexOf(n) !== -1) {
    const t = e[n];
    typeof t == "object" && !Array.isArray(t) && (doRemoveFromValueTree(t, a), Object.keys(t).length === 0 && delete e[n]);
  }
}
function getConfigurationValue(e, a, n) {
  function t(o, i) {
    let l = o;
    for (const m of i) {
      if (typeof l != "object" || l === null) return;
      l = l[m];
    }
    return l;
  }
  const s = a.split("."),
    r = t(e, s);
  return typeof r > "u" ? n : r;
}
function getLanguageTagSettingPlainKey(e) {
  return e.replace(/[\[\]]/g, "");
}
function getCompressedContent(e) {
  let a = !1;
  const n = new Map(),
    t = new Map();
  if (traverseNodes(e, d => {
    if (e === d) return !0;
    const c = JSON.stringify(d);
    if (c.length < 30) return !0;
    const u = n.get(c);
    if (!u) {
      const _ = {
        schemas: [d]
      };
      return n.set(c, _), t.set(d, _), !0;
    }
    return u.schemas.push(d), t.set(d, u), a = !0, !1;
  }), n.clear(), !a) return JSON.stringify(e);
  let r = "$defs";
  for (; e.hasOwnProperty(r);) r += "_";
  const o = [];
  function i(d) {
    return JSON.stringify(d, (c, u) => {
      if (u !== d) {
        const _ = t.get(u);
        if (_ && _.schemas.length > 1) return _.id || (_.id = `_${o.length}`, o.push(_.schemas[0])), {
          $ref: `#/${r}/${_.id}`
        };
      }
      return u;
    });
  }
  const l = i(e),
    m = [];
  for (let d = 0; d < o.length; d++) m.push(`"_${d}":${i(o[d])}`);
  return m.length ? `${l.substring(0, l.length - 1)},"${r}":{${m.join(",")}}}` : l;
}
function isObject2(e) {
  return typeof e == "object" && e !== null;
}