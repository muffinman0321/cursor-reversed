var Yb = class D2 extends LMe {
    constructor(n, a, r, s, o, i, l) {
      super(n, r.map(m => new IP(m)), s, o, l), this._name = a, this._isUntitled = i, this._workspaceFolders = [], this._structure = Pi.forUris(l, () => !0), r.forEach(m => {
        this._workspaceFolders.push(m), this._structure.set(m.uri, m);
      });
    }
    static toExtHostWorkspace(n, a, r, s) {
      if (!n) return {
        workspace: null,
        added: [],
        removed: []
      };
      const {
          id: o,
          name: i,
          folders: l,
          configuration: m,
          transient: d,
          isUntitled: u
        } = n,
        p = [],
        _ = a;
      a ? l.forEach((E, S) => {
        const C = A.revive(E.uri),
          I = D2._findFolder(r || a, C, s);
        I ? (I.name = E.name, I.index = E.index, p.push(I)) : p.push({
          uri: C,
          name: E.name,
          index: S
        });
      }) : p.push(...l.map(({
        uri: E,
        name: S,
        index: C
      }) => ({
        uri: A.revive(E),
        name: S,
        index: C
      }))), p.sort((E, S) => E.index < S.index ? -1 : 1);
      const g = new D2(o, i, p, !!d, m ? A.revive(m) : null, !!u, E => US(E, s)),
        {
          added: v,
          removed: R
        } = ZH(_ ? _.workspaceFolders : [], g.workspaceFolders, h0e, s);
      return {
        workspace: g,
        added: v,
        removed: R
      };
    }
    static _findFolder(n, a, r) {
      for (let s = 0; s < n.folders.length; s++) {
        const o = n.workspaceFolders[s];
        if (kT(o.uri, a, r)) return o;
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
    getWorkspaceFolder(n, a) {
      return a && this._structure.get(n) && (n = bh(n)), this._structure.findSubstr(n);
    }
    resolveWorkspaceFolder(n) {
      return this._structure.get(n);
    }
  },
  $i = class {
    constructor(e, n, a, r, s) {
      this._onDidChangeWorkspace = new w(), this.onDidChangeWorkspace = this._onDidChangeWorkspace.event, this._onDidGrantWorkspaceTrust = new w(), this.onDidGrantWorkspaceTrust = this._onDidGrantWorkspaceTrust.event, this._activeSearchCallbacks = [], this._trusted = !1, this._editSessionIdentityProviderSchemes = new Set(), this._controlProviders = new Map(), this._controlHandlePool = 0, this._providerHandlePool = 0, this._canonicalUriProviders = new Map(), this._logService = r, this._extHostFileSystemInfo = a, this._uriTransformerService = s, this._requestIdProvider = new OMe(), this._barrier = new Cr(), this._proxy = e.getProxy(Te.MainThreadWorkspace), this._messageService = e.getProxy(Te.MainThreadMessageService);
      const o = n.workspace;
      this._confirmedWorkspace = o ? new Yb(o.id, o.name, [], !!o.transient, o.configuration ? A.revive(o.configuration) : null, !!o.isUntitled, i => US(i, a)) : void 0;
    }
    $initializeWorkspace(e, n) {
      this._trusted = n, this.$acceptWorkspaceData(e), this._barrier.open();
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
      if (this._actualWorkspace && this._actualWorkspace.configuration) return this._actualWorkspace.isUntitled ? A.from({
        scheme: ue.untitled,
        path: fo(bh(this._actualWorkspace.configuration))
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
    updateWorkspaceFolders(e, n, a, ...r) {
      const s = [];
      if (Array.isArray(r) && r.forEach(d => {
        A.isUri(d.uri) && !s.some(u => kT(u.uri, d.uri, this._extHostFileSystemInfo)) && s.push({
          uri: d.uri,
          name: d.name || lN(d.uri)
        });
      }), this._unconfirmedWorkspace || [n, a].some(d => typeof d != "number" || d < 0) || a === 0 && s.length === 0) return !1;
      const o = this._actualWorkspace ? this._actualWorkspace.workspaceFolders : [];
      if (n + a > o.length) return !1;
      const i = o.slice(0);
      i.splice(n, a, ...s.map(d => ({
        uri: d.uri,
        name: d.name || lN(d.uri),
        index: void 0
      })));
      for (let d = 0; d < i.length; d++) {
        const u = i[d];
        if (i.some((p, _) => _ !== d && kT(u.uri, p.uri, this._extHostFileSystemInfo))) return !1;
      }
      i.forEach((d, u) => d.index = u);
      const {
        added: l,
        removed: m
      } = ZH(o, i, f0e, this._extHostFileSystemInfo);
      if (l.length === 0 && m.length === 0) return !1;
      if (this._proxy) {
        const d = e.displayName || e.name;
        this._proxy.$updateWorkspaceFolders(d, n, a, s).then(void 0, u => {
          this._unconfirmedWorkspace = void 0;
          const p = {
            source: {
              identifier: e.identifier,
              label: e.displayName || e.name
            }
          };
          this._messageService.$showMessage(bMe.Error, h(2932, null, d, u.toString()), p, []);
        });
      }
      return this.trySetWorkspaceFolders(i), !0;
    }
    getWorkspaceFolder(e, n) {
      if (this._actualWorkspace) return this._actualWorkspace.getWorkspaceFolder(e, n);
    }
    async getWorkspaceFolder2(e, n) {
      if (await this._barrier.wait(), !!this._actualWorkspace) return this._actualWorkspace.getWorkspaceFolder(e, n);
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
    getRelativePath(e, n) {
      let a,
        r = "";
      if (typeof e == "string" ? (a = A.file(e), r = e) : typeof e < "u" && (a = e, r = e.fsPath), !a) return r;
      const s = this.getWorkspaceFolder(a, !0);
      if (!s) return r;
      typeof n > "u" && this._actualWorkspace && (n = this._actualWorkspace.folders.length > 1);
      let o = gF(s.uri, a);
      return n && s.name && (o = `${s.name}/${o}`), o;
    }
    trySetWorkspaceFolders(e) {
      this._actualWorkspace && (this._unconfirmedWorkspace = Yb.toExtHostWorkspace({
        id: this._actualWorkspace.id,
        name: this._actualWorkspace.name,
        configuration: this._actualWorkspace.configuration,
        folders: e,
        isUntitled: this._actualWorkspace.isUntitled
      }, this._actualWorkspace, void 0, this._extHostFileSystemInfo).workspace || void 0);
    }
    $acceptWorkspaceData(e) {
      const {
        workspace: n,
        added: a,
        removed: r
      } = Yb.toExtHostWorkspace(e, this._confirmedWorkspace, this._unconfirmedWorkspace, this._extHostFileSystemInfo);
      this._confirmedWorkspace = n || void 0, this._unconfirmedWorkspace = void 0, this._onDidChangeWorkspace.fire(Object.freeze({
        added: a,
        removed: r
      }));
    }
    registerControlProvider(e, n) {
      if (this._controlProviders.has(e)) throw new Error(`A control provider for the scheme '${e}' is already registered.`);
      this._controlProviders.set(e, n);
      const a = this._uriTransformerService.transformOutgoingScheme(e),
        r = this._controlHandlePool++;
      return this._proxy.$registerControlProvider(r, a), de(() => {
        this._proxy.$unregisterControlProvider(r), this._controlProviders.delete(e);
      });
    }
    async $controlGetDataframeSummary(e) {
      const n = "vscode-jupyter",
        a = this._controlProviders.get(n);
      if (!a) throw new Error(`No control provider for scheme '${n}' found.`);
      const r = A.revive(e);
      if (!r) {
        this._logService.warn("Unable to resolve workspace folder");
        return;
      }
      return await a.getDataframeSummary(r);
    }
    async $controlGetFullDiff(e, n) {
      const r = this._controlProviders.get("git");
      if (!r) throw new Error("No control provider for scheme 'git' found.");
      return await r.getFullDiff(e, n);
    }
    async $controlAppendCppTelem(e, n) {
      const a = "cursor-retrieval",
        r = this._controlProviders.get(a);
      if (!r) throw new Error(`No control provider for scheme '${a}' found.`);
      await r.appendCppTelem(e.buffer, n);
    }
    async $controlAppendCppTelemChunk(e, n, a) {
      const r = "cursor-retrieval",
        s = this._controlProviders.get(r);
      if (!s) throw new Error(`No control provider for scheme '${r}' found.`);
      await s.appendCppTelemChunk(e.buffer, n, a);
    }
    async $controlRedact(e) {
      const n = "cursor-retrieval",
        a = this._controlProviders.get(n);
      if (!a) throw new Error(`No control provider for scheme '${n}' found.`);
      return (await a.redact(e)) ?? e;
    }
    async $controlStreamCpp(e, n) {
      const a = "cursor-retrieval",
        r = this._controlProviders.get(a);
      if (!r) throw new Error(`No control provider for scheme '${a}' found.`);
      await r.streamCpp(Ob.fromBinary(e.buffer), n);
    }
    async $controlFlushCpp(e) {
      const n = "cursor-retrieval",
        a = this._controlProviders.get(n);
      if (!a) throw new Error(`No control provider for scheme '${n}' found.`);
      const r = await a.flushCpp(e);
      return r === null ? {
        type: "failure",
        reason: "flushCppResponse is null"
      } : r === void 0 ? {
        type: "failure",
        reason: "flushCppResponse is undefined"
      } : r;
    }
    async $controlGetCppReport() {
      const e = "cursor-retrieval",
        n = this._controlProviders.get(e);
      if (!n) throw new Error(`No control provider for scheme '${e}' found.`);
      const a = await n.getCppReport();
      if (a !== null) return a;
    }
    async $controlCancelCpp(e) {
      const n = "cursor-retrieval",
        a = this._controlProviders.get(n);
      if (!a) throw new Error(`No control provider for scheme '${n}' found.`);
      await a.cancelCpp(e);
    }
    findFiles(e, n, a, r, s = Cn.None) {
      this._logService.trace(`extHostWorkspace#findFiles: fileSearch, extension: ${r.value}, entryPoint: findFiles`);
      let o = "",
        i = !0;
      return n === null ? i = !1 : n !== void 0 && (typeof n == "string" ? o = n : o = n.pattern), this._findFilesImpl({
        type: "include",
        value: e
      }, {
        exclude: [o],
        maxResults: a,
        useExcludeSettings: i ? qi.FilesExclude : qi.None,
        useIgnoreFiles: {
          local: !1
        }
      }, s);
    }
    findFiles2(e, n = {}, a, r = Cn.None) {
      return this._logService.trace(`extHostWorkspace#findFiles2New: fileSearch, extension: ${a.value}, entryPoint: findFiles2New`), this._findFilesImpl({
        type: "filePatterns",
        value: e
      }, n, r);
    }
    async _findFilesImpl(e, n, a) {
      if (a.isCancellationRequested) return Promise.resolve([]);
      const r = e.type === "include" ? [e.value] : e.value ?? [];
      if (!Array.isArray(r)) throw console.error("Invalid file pattern provided", r), new Error(`Invalid file pattern provided ${JSON.stringify(r)}`);
      const s = r.map(o => {
        const i = eV(n.exclude),
          l = {
            ignoreSymlinks: typeof n.followSymlinks == "boolean" ? !n.followSymlinks : void 0,
            disregardIgnoreFiles: typeof n.useIgnoreFiles?.local == "boolean" ? !n.useIgnoreFiles.local : void 0,
            disregardGlobalIgnoreFiles: typeof n.useIgnoreFiles?.global == "boolean" ? !n.useIgnoreFiles.global : void 0,
            disregardParentIgnoreFiles: typeof n.useIgnoreFiles?.parent == "boolean" ? !n.useIgnoreFiles.parent : void 0,
            disregardExcludeSettings: n.useExcludeSettings !== void 0 && n.useExcludeSettings === qi.None,
            disregardSearchExcludeSettings: n.useExcludeSettings !== void 0 && n.useExcludeSettings !== qi.SearchAndFilesExclude,
            maxResults: n.maxResults,
            excludePattern: i.length > 0 ? i : void 0,
            _reason: "startFileSearch",
            shouldGlobSearch: e.type === "include" ? void 0 : !0
          },
          m = wS(Jt.from(o)),
          d = m?.folder;
        return e.type === "include" ? l.includePattern = m?.pattern : l.filePattern = m?.pattern, {
          folder: d,
          options: l
        };
      });
      return this._findFilesBase(s, a);
    }
    async _findFilesBase(e, n) {
      const r = (await Promise.all(e?.map(i => this._proxy.$startFileSearch(i.folder ?? null, i.options, n).then(l => Array.isArray(l) ? l.map(m => A.revive(m)) : [])) ?? [])).flat(),
        s = new Gc(i => US(i, this._extHostFileSystemInfo)),
        o = new Map();
      for (const i of r) {
        const l = s.getComparisonKey(i);
        o.has(l) || o.set(l, i);
      }
      return Array.from(o.values());
    }
    findTextInFiles2(e, n, a, r = Cn.None) {
      this._logService.trace(`extHostWorkspace#findTextInFiles2: textSearch, extension: ${a.value}, entryPoint: findTextInFiles2`);
      const s = p => {
          if (!n) return {
            folder: void 0,
            options: {}
          };
          const _ = p ? wS(Jt.from(p)) : void 0,
            g = n.exclude ? eV(n.exclude) : void 0;
          return {
            options: {
              ignoreSymlinks: typeof n.followSymlinks == "boolean" ? !n.followSymlinks : void 0,
              disregardIgnoreFiles: typeof n.useIgnoreFiles == "boolean" ? !n.useIgnoreFiles : void 0,
              disregardGlobalIgnoreFiles: typeof n.useIgnoreFiles?.global == "boolean" ? !n.useIgnoreFiles?.global : void 0,
              disregardParentIgnoreFiles: typeof n.useIgnoreFiles?.parent == "boolean" ? !n.useIgnoreFiles?.parent : void 0,
              disregardExcludeSettings: n.useExcludeSettings !== void 0 && n.useExcludeSettings === qi.None,
              disregardSearchExcludeSettings: n.useExcludeSettings !== void 0 && n.useExcludeSettings !== qi.SearchAndFilesExclude,
              fileEncoding: n.encoding,
              maxResults: n.maxResults,
              previewOptions: n.previewOptions ? {
                matchLines: n.previewOptions?.numMatchLines ?? 100,
                charsPerLine: n.previewOptions?.charsPerLine ?? 1e4
              } : void 0,
              surroundingContext: n.surroundingContext,
              includePattern: _?.pattern,
              excludePattern: g
            },
            folder: _?.folder
          };
        },
        i = (n?.include?.map(p => s(p)) ?? [s(void 0)]).filter(p => !!p),
        l = new ke(),
        m = l.add(new w()),
        d = this.findTextInFilesBase(e, i, (p, _) => m.fire({
          result: p,
          uri: _
        }), r);
      return {
        results: new cN(async p => {
          l.add(m.event(_ => {
            const g = _.result,
              v = _.uri;
            MP(g) ? p.emitOne(new Lo(v, g.rangeLocations.map(R => ({
              previewRange: new Be(R.preview.startLineNumber, R.preview.startColumn, R.preview.endLineNumber, R.preview.endColumn),
              sourceRange: new Be(R.source.startLineNumber, R.source.startColumn, R.source.endLineNumber, R.source.endColumn)
            })), g.previewText)) : p.emitOne(new kR(v, g.text, g.lineNumber));
          })), await d;
        }),
        complete: d.then(p => (l.dispose(), {
          limitHit: p?.limitHit ?? !1
        }))
      };
    }
    async findTextInFilesBase(e, n, a, r = Cn.None) {
      const s = this._requestIdProvider.getNext();
      let o = !1;
      if (r.onCancellationRequested(i => {
        o = !0;
      }), this._activeSearchCallbacks[s] = i => {
        if (o) return;
        const l = A.revive(i.resource);
        i.results.forEach(m => {
          const d = Qr(m);
          a(d, l);
        });
      }, r.isCancellationRequested) return {};
      try {
        const i = await Promise.all(n?.map(l => this._proxy.$startTextSearch(e, l.folder ?? null, l.options, s, r) || {}) ?? []);
        return delete this._activeSearchCallbacks[s], i.reduce((l, m) => ({
          limitHit: l?.limitHit || (m?.limitHit ?? !1),
          message: [l?.message ?? [], m?.message ?? []].flat()
        }), {}) ?? {
          limitHit: !1
        };
      } catch (i) {
        throw delete this._activeSearchCallbacks[s], i;
      }
    }
    async findTextInFiles(e, n, a, r, s = Cn.None) {
      this._logService.trace(`extHostWorkspace#findTextInFiles: textSearch, extension: ${r.value}, entryPoint: findTextInFiles`);
      const o = typeof n.previewOptions > "u" ? {
          matchLines: 100,
          charsPerLine: 1e4
        } : n.previewOptions,
        i = wS(Jt.from(n.include)),
        l = typeof n.exclude == "string" ? n.exclude : n.exclude ? n.exclude.pattern : void 0,
        m = {
          ignoreSymlinks: typeof n.followSymlinks == "boolean" ? !n.followSymlinks : void 0,
          disregardIgnoreFiles: typeof n.useIgnoreFiles == "boolean" ? !n.useIgnoreFiles : void 0,
          disregardGlobalIgnoreFiles: typeof n.useGlobalIgnoreFiles == "boolean" ? !n.useGlobalIgnoreFiles : void 0,
          disregardParentIgnoreFiles: typeof n.useParentIgnoreFiles == "boolean" ? !n.useParentIgnoreFiles : void 0,
          disregardExcludeSettings: typeof n.useDefaultExcludes == "boolean" ? !n.useDefaultExcludes : !0,
          disregardSearchExcludeSettings: typeof n.useSearchExclude == "boolean" ? !n.useSearchExclude : !0,
          fileEncoding: n.encoding,
          maxResults: n.maxResults,
          previewOptions: o,
          surroundingContext: n.afterContext,
          includePattern: i?.pattern,
          excludePattern: l ? [{
            pattern: l
          }] : void 0
        },
        d = (u, p) => {
          MP(u) ? a({
            uri: p,
            preview: {
              text: u.previewText,
              matches: _h(u.rangeLocations, _ => new Be(_.preview.startLineNumber, _.preview.startColumn, _.preview.endLineNumber, _.preview.endColumn))
            },
            ranges: _h(u.rangeLocations, _ => new Be(_.source.startLineNumber, _.source.startColumn, _.source.endLineNumber, _.source.endColumn))
          }) : a({
            uri: p,
            text: u.text,
            lineNumber: u.lineNumber
          });
        };
      return this.findTextInFilesBase(e, [{
        options: m,
        folder: i?.folder
      }], d, s);
    }
    $handleTextSearchResult(e, n) {
      this._activeSearchCallbacks[n]?.(e);
    }
    async save(e) {
      const n = await this._proxy.$save(e, {
        saveAs: !1
      });
      return A.revive(n);
    }
    async saveAs(e) {
      const n = await this._proxy.$save(e, {
        saveAs: !0
      });
      return A.revive(n);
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
    registerEditSessionIdentityProvider(e, n) {
      if (this._editSessionIdentityProviderSchemes.has(e)) throw new Error(`A provider has already been registered for scheme ${e}`);
      return this._editSessionIdentityProviderSchemes.add(e), de(() => {
        this._editSessionIdentityProviderSchemes.delete(e);
      });
    }
    getOnWillCreateEditSessionIdentityEvent(e) {
      return De.None;
    }
    registerCanonicalUriProvider(e, n) {
      if (this._canonicalUriProviders.has(e)) throw new Error(`A provider has already been registered for scheme ${e}`);
      this._canonicalUriProviders.set(e, n);
      const a = this._uriTransformerService.transformOutgoingScheme(e),
        r = this._providerHandlePool++;
      return this._proxy.$registerCanonicalUriProvider(r, a), de(() => {
        this._canonicalUriProviders.delete(e), this._proxy.$unregisterCanonicalUriProvider(r);
      });
    }
    async provideCanonicalUri(e, n, a) {
      const r = this._canonicalUriProviders.get(e.scheme);
      if (!r) return;
      const s = await r.provideCanonicalUri?.(A.revive(e), n, a);
      if (s) return s;
    }
    async $provideCanonicalUri(e, n, a) {
      return this.provideCanonicalUri(A.revive(e), {
        targetScheme: n
      }, a);
    }
    async decode(e, n) {
      const [a, r] = this.toEncodeDecodeParameters(n),
        s = await this._proxy.$resolveDecoding(a, r),
        o = (await o0e(Hhe($.wrap(e)), {
          ...s,
          acceptTextOnly: !0,
          overwriteEncoding: i => i === null || i === s.preferredEncoding ? Promise.resolve(s.preferredEncoding) : this._proxy.$validateDetectedEncoding(a, i, r)
        })).stream;
      return Nhe(o, i => i.join(""));
    }
    async encode(e, n) {
      const [a, r] = this.toEncodeDecodeParameters(n),
        {
          encoding: s,
          addBOM: o
        } = await this._proxy.$resolveEncoding(a, r);
      if (s === OS && !o) return $.fromString(e).buffer;
      const i = await i0e(v0e(e), s, {
        addBOM: o
      });
      return qhe(i).buffer;
    }
    toEncodeDecodeParameters(e) {
      const n = Zhe(e?.uri) ? e.uri : void 0,
        a = typeof e?.encoding == "string" ? e.encoding : void 0;
      return [n, a ? {
        encoding: a
      } : void 0];
    }
  };
J([TT("findFiles")], $i.prototype, "findFiles", null), J([TT("findFiles2")], $i.prototype, "findFiles2", null), J([TT("findTextInFiles2")], $i.prototype, "findTextInFiles2", null), J([TT("findTextInFilesBase")], $i.prototype, "findTextInFilesBase", null), J([TT("findTextInFiles")], $i.prototype, "findTextInFiles", null), $i = J([L(0, ze), L(1, Ea), L(2, Hd), L(3, en), L(4, W_)], $i);
var _r = _e("IExtHostWorkspace");
function wS(e) {
  let n, a;
  if (e) return typeof e == "string" ? n = e : (n = e.pattern, a = A.revive(e.baseUri)), {
    pattern: n,
    folder: a
  };
}
function eV(e) {
  return (e?.map(n => {
    if (typeof n == "string") return n === "" ? void 0 : {
      pattern: n,
      uri: void 0
    };
    {
      const a = wS(n);
      return a ? {
        pattern: a.pattern,
        uri: a.folder
      } : void 0;
    }
  }) ?? []).filter(n => !!n);
}
T(), T();
var jb;
(e => {
  e.DEFAULT = {
    allowTrailingComma: !0
  };
})(jb || (jb = {}));
function E0e(e, n = !1) {
  let a = 0;
  const r = e.length;
  let s = "",
    o = 0,
    i = 16,
    l = 0;
  function m(R) {
    let E = 0,
      S = 0;
    for (; E < R;) {
      const C = e.charCodeAt(a);
      if (C >= 48 && C <= 57) S = S * 16 + C - 48;else if (C >= 65 && C <= 70) S = S * 16 + C - 65 + 10;else if (C >= 97 && C <= 102) S = S * 16 + C - 97 + 10;else break;
      a++, E++;
    }
    return E < R && (S = -1), S;
  }
  function d(R) {
    a = R, s = "", o = 0, i = 16, l = 0;
  }
  function u() {
    const R = a;
    if (e.charCodeAt(a) === 48) a++;else for (a++; a < e.length && Zd(e.charCodeAt(a));) a++;
    if (a < e.length && e.charCodeAt(a) === 46) if (a++, a < e.length && Zd(e.charCodeAt(a))) for (a++; a < e.length && Zd(e.charCodeAt(a));) a++;else return l = 3, e.substring(R, a);
    let E = a;
    if (a < e.length && (e.charCodeAt(a) === 69 || e.charCodeAt(a) === 101)) if (a++, (a < e.length && e.charCodeAt(a) === 43 || e.charCodeAt(a) === 45) && a++, a < e.length && Zd(e.charCodeAt(a))) {
      for (a++; a < e.length && Zd(e.charCodeAt(a));) a++;
      E = a;
    } else l = 3;
    return e.substring(R, E);
  }
  function p() {
    let R = "",
      E = a;
    for (;;) {
      if (a >= r) {
        R += e.substring(E, a), l = 2;
        break;
      }
      const S = e.charCodeAt(a);
      if (S === 34) {
        R += e.substring(E, a), a++;
        break;
      }
      if (S === 92) {
        if (R += e.substring(E, a), a++, a >= r) {
          l = 2;
          break;
        }
        switch (e.charCodeAt(a++)) {
          case 34:
            R += '"';
            break;
          case 92:
            R += "\\";
            break;
          case 47:
            R += "/";
            break;
          case 98:
            R += "\b";
            break;
          case 102:
            R += "\f";
            break;
          case 110:
            R += `
`;
            break;
          case 114:
            R += "\r";
            break;
          case 116:
            R += "	";
            break;
          case 117:
            {
              const I = m(4);
              I >= 0 ? R += String.fromCharCode(I) : l = 4;
              break;
            }
          default:
            l = 5;
        }
        E = a;
        continue;
      }
      if (S >= 0 && S <= 31) if (LS(S)) {
        R += e.substring(E, a), l = 2;
        break;
      } else l = 6;
      a++;
    }
    return R;
  }
  function _() {
    if (s = "", l = 0, o = a, a >= r) return o = r, i = 17;
    let R = e.charCodeAt(a);
    if (Xb(R)) {
      do a++, s += String.fromCharCode(R), R = e.charCodeAt(a); while (Xb(R));
      return i = 15;
    }
    if (LS(R)) return a++, s += String.fromCharCode(R), R === 13 && e.charCodeAt(a) === 10 && (a++, s += `
`), i = 14;
    switch (R) {
      case 123:
        return a++, i = 1;
      case 125:
        return a++, i = 2;
      case 91:
        return a++, i = 3;
      case 93:
        return a++, i = 4;
      case 58:
        return a++, i = 6;
      case 44:
        return a++, i = 5;
      case 34:
        return a++, s = p(), i = 10;
      case 47:
        {
          const E = a - 1;
          if (e.charCodeAt(a + 1) === 47) {
            for (a += 2; a < r && !LS(e.charCodeAt(a));) a++;
            return s = e.substring(E, a), i = 12;
          }
          if (e.charCodeAt(a + 1) === 42) {
            a += 2;
            const S = r - 1;
            let C = !1;
            for (; a < S;) {
              if (e.charCodeAt(a) === 42 && e.charCodeAt(a + 1) === 47) {
                a += 2, C = !0;
                break;
              }
              a++;
            }
            return C || (a++, l = 1), s = e.substring(E, a), i = 13;
          }
          return s += String.fromCharCode(R), a++, i = 16;
        }
      case 45:
        if (s += String.fromCharCode(R), a++, a === r || !Zd(e.charCodeAt(a))) return i = 16;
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
        return s += u(), i = 11;
      default:
        for (; a < r && g(R);) a++, R = e.charCodeAt(a);
        if (o !== a) {
          switch (s = e.substring(o, a), s) {
            case "true":
              return i = 8;
            case "false":
              return i = 9;
            case "null":
              return i = 7;
          }
          return i = 16;
        }
        return s += String.fromCharCode(R), a++, i = 16;
    }
  }
  function g(R) {
    if (Xb(R) || LS(R)) return !1;
    switch (R) {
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
  function v() {
    let R;
    do R = _(); while (R >= 12 && R <= 15);
    return R;
  }
  return {
    setPosition: d,
    getPosition: () => a,
    scan: n ? v : _,
    getToken: () => i,
    getTokenValue: () => s,
    getTokenOffset: () => o,
    getTokenLength: () => a - o,
    getTokenError: () => l
  };
}
function Xb(e) {
  return e === 32 || e === 9 || e === 11 || e === 12 || e === 160 || e === 5760 || e >= 8192 && e <= 8203 || e === 8239 || e === 8287 || e === 12288 || e === 65279;
}
function LS(e) {
  return e === 10 || e === 13 || e === 8232 || e === 8233;
}
function Zd(e) {
  return e >= 48 && e <= 57;
}
function R0e(e, n, a = jb.DEFAULT) {
  const r = E0e(e, !1);
  function s(H) {
    return H ? () => H(r.getTokenOffset(), r.getTokenLength()) : () => !0;
  }
  function o(H) {
    return H ? W => H(W, r.getTokenOffset(), r.getTokenLength()) : () => !0;
  }
  const i = s(n.onObjectBegin),
    l = o(n.onObjectProperty),
    m = s(n.onObjectEnd),
    d = s(n.onArrayBegin),
    u = s(n.onArrayEnd),
    p = o(n.onLiteralValue),
    _ = o(n.onSeparator),
    g = s(n.onComment),
    v = o(n.onError),
    R = a && a.disallowComments,
    E = a && a.allowTrailingComma;
  function S() {
    for (;;) {
      const H = r.scan();
      switch (r.getTokenError()) {
        case 4:
          C(14);
          break;
        case 5:
          C(15);
          break;
        case 3:
          C(13);
          break;
        case 1:
          R || C(11);
          break;
        case 2:
          C(12);
          break;
        case 6:
          C(16);
          break;
      }
      switch (H) {
        case 12:
        case 13:
          R ? C(10) : g();
          break;
        case 16:
          C(1);
          break;
        case 15:
        case 14:
          break;
        default:
          return H;
      }
    }
  }
  function C(H, W = [], ee = []) {
    if (v(H), W.length + ee.length > 0) {
      let re = r.getToken();
      for (; re !== 17;) {
        if (W.indexOf(re) !== -1) {
          S();
          break;
        } else if (ee.indexOf(re) !== -1) break;
        re = S();
      }
    }
  }
  function I(H) {
    const W = r.getTokenValue();
    return H ? p(W) : l(W), S(), !0;
  }
  function M() {
    switch (r.getToken()) {
      case 11:
        {
          let H = 0;
          try {
            H = JSON.parse(r.getTokenValue()), typeof H != "number" && (C(2), H = 0);
          } catch {
            C(2);
          }
          p(H);
          break;
        }
      case 7:
        p(null);
        break;
      case 8:
        p(!0);
        break;
      case 9:
        p(!1);
        break;
      default:
        return !1;
    }
    return S(), !0;
  }
  function N() {
    return r.getToken() !== 10 ? (C(3, [], [2, 5]), !1) : (I(!1), r.getToken() === 6 ? (_(":"), S(), q() || C(4, [], [2, 5])) : C(5, [], [2, 5]), !0);
  }
  function U() {
    i(), S();
    let H = !1;
    for (; r.getToken() !== 2 && r.getToken() !== 17;) {
      if (r.getToken() === 5) {
        if (H || C(4, [], []), _(","), S(), r.getToken() === 2 && E) break;
      } else H && C(6, [], []);
      N() || C(4, [], [2, 5]), H = !0;
    }
    return m(), r.getToken() !== 2 ? C(7, [2], []) : S(), !0;
  }
  function B() {
    d(), S();
    let H = !1;
    for (; r.getToken() !== 4 && r.getToken() !== 17;) {
      if (r.getToken() === 5) {
        if (H || C(4, [], []), _(","), S(), r.getToken() === 4 && E) break;
      } else H && C(6, [], []);
      q() || C(4, [], [4, 5]), H = !0;
    }
    return u(), r.getToken() !== 4 ? C(8, [4], []) : S(), !0;
  }
  function q() {
    switch (r.getToken()) {
      case 3:
        return B();
      case 1:
        return U();
      case 10:
        return I(!0);
      default:
        return M();
    }
  }
  return S(), r.getToken() === 17 ? a.allowEmptyContent ? !0 : (C(4, [], []), !1) : q() ? (r.getToken() !== 17 && C(9, [], []), !0) : (C(4, [], []), !1);
}
T();
var Fo = _e("configurationService");
function Jb(e, n) {
  const a = Object.create(null);
  for (const r in e) nV(a, r, e[r], n);
  return a;
}
function nV(e, n, a, r) {
  const s = n.split("."),
    o = s.pop();
  let i = e;
  for (let l = 0; l < s.length; l++) {
    const m = s[l];
    let d = i[m];
    switch (typeof d) {
      case "undefined":
        d = i[m] = Object.create(null);
        break;
      case "object":
        if (d === null) {
          r(`Ignoring ${n} as ${s.slice(0, l + 1).join(".")} is null`);
          return;
        }
        break;
      default:
        r(`Ignoring ${n} as ${s.slice(0, l + 1).join(".")} is ${JSON.stringify(d)}`);
        return;
    }
    i = d;
  }
  if (typeof i == "object" && i !== null) try {
    i[o] = a;
  } catch {
    r(`Ignoring ${n} as ${s.join(".")} is ${JSON.stringify(i)}`);
  } else r(`Ignoring ${n} as ${s.join(".")} is ${JSON.stringify(i)}`);
}
function S0e(e, n) {
  const a = n.split(".");
  aV(e, a);
}
function aV(e, n) {
  if (!e) return;
  const a = n.shift();
  if (n.length === 0) {
    delete e[a];
    return;
  }
  if (Object.keys(e).indexOf(a) !== -1) {
    const r = e[a];
    typeof r == "object" && !Array.isArray(r) && (aV(r, n), Object.keys(r).length === 0 && delete e[a]);
  }
}
function GS(e, n, a) {
  function r(i, l) {
    let m = i;
    for (const d of l) {
      if (typeof m != "object" || m === null) return;
      m = m[d];
    }
    return m;
  }
  const s = n.split("."),
    o = r(e, s);
  return typeof o > "u" ? a : o;
}
function y0e(e) {
  return e.replace(/[\[\]]/g, "");
}
T(), T(), T();
function C0e(e) {
  let n = !1;
  const a = new Map(),
    r = new Map();
  if (I0e(e, u => {
    if (e === u) return !0;
    const p = JSON.stringify(u);
    if (p.length < 30) return !0;
    const _ = a.get(p);
    if (!_) {
      const g = {
        schemas: [u]
      };
      return a.set(p, g), r.set(u, g), !0;
    }
    return _.schemas.push(u), r.set(u, _), n = !0, !1;
  }), a.clear(), !n) return JSON.stringify(e);
  let o = "$defs";
  for (; e.hasOwnProperty(o);) o += "_";
  const i = [];
  function l(u) {
    return JSON.stringify(u, (p, _) => {
      if (_ !== u) {
        const g = r.get(_);
        if (g && g.schemas.length > 1) return g.id || (g.id = `_${i.length}`, i.push(g.schemas[0])), {
          $ref: `#/${o}/${g.id}`
        };
      }
      return _;
    });
  }
  const m = l(e),
    d = [];
  for (let u = 0; u < i.length; u++) d.push(`"_${u}":${l(i[u])}`);
  return d.length ? `${m.substring(0, m.length - 1)},"${o}":{${d.join(",")}}}` : m;
}
function eu(e) {
  return typeof e == "object" && e !== null;
}
function I0e(e, n) {
  if (!e || typeof e != "object") return;
  const a = (...m) => {
      for (const d of m) eu(d) && i.push(d);
    },
    r = (...m) => {
      for (const d of m) if (eu(d)) for (const u in d) {
        const p = d[u];
        eu(p) && i.push(p);
      }
    },
    s = (...m) => {
      for (const d of m) if (Array.isArray(d)) for (const u of d) eu(u) && i.push(u);
    },
    o = m => {
      if (Array.isArray(m)) for (const d of m) eu(d) && i.push(d);else eu(m) && i.push(m);
    },
    i = [e];
  let l = i.pop();
  for (; l;) n(l) && (a(l.additionalItems, l.additionalProperties, l.not, l.contains, l.propertyNames, l.if, l.then, l.else, l.unevaluatedItems, l.unevaluatedProperties), r(l.definitions, l.$defs, l.properties, l.patternProperties, l.dependencies, l.dependentSchemas), s(l.anyOf, l.allOf, l.oneOf, l.prefixItems), o(l.items)), l = i.pop();
}
var xS = {
  JSONContribution: "base.contributions.json"
};
function tV(e) {
  return e.length > 0 && e.charAt(e.length - 1) === "#" ? e.substring(0, e.length - 1) : e;
}