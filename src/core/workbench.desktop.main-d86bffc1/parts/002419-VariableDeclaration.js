var r9p = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E) {
    super(), this._searchService = t, this._contextService = n, this._canonicalUriService = i, this._editorService = r, this._workspaceEditingService = s, this._notificationService = o, this._requestService = a, this._instantiationService = c, this._labelService = l, this._environmentService = u, this._workspaceTrustManagementService = p, this._workspaceTrustRequestService = g, this._textFileService = f, this._aiService = v, this._repositoryService = b, this._telemService = y, this._cppDiffingProviderBridgeService = w, this._cursorAuthenticationService = E, this._activeCancelTokens = Object.create(null), this.registeredControlProviders = this._register(new fo()), this.registeredCanonicalUriProviders = this._register(new fo()), this._queryBuilder = this._instantiationService.createInstance(rz), this._proxy = e.getProxy(og.ExtHostWorkspace);
    const x = this._contextService.getWorkspace();
    x.configuration && !rb && !h.hasProvider(x.configuration) ? this._proxy.$initializeWorkspace(this.getWorkspaceData(x), this.isWorkspaceTrusted()) : this._contextService.getCompleteWorkspace().then(A => this._proxy.$initializeWorkspace(this.getWorkspaceData(A), this.isWorkspaceTrusted())), this._register(this._contextService.onDidChangeWorkspaceFolders(this._onDidChangeWorkspace, this)), this._register(this._contextService.onDidChangeWorkbenchState(this._onDidChangeWorkspace, this)), this._register(this._workspaceTrustManagementService.onDidChangeTrust(this._onDidGrantWorkspaceTrust, this));
  }
  dispose() {
    super.dispose();
    for (const e in this._activeCancelTokens) this._activeCancelTokens[e].cancel();
  }
  $updateWorkspaceFolders(e, t, n, i) {
    const r = i.map(s => ({
      uri: Ae.revive(s.uri),
      name: s.name
    }));
    return this._notificationService.status(this.getStatusMessage(e, r.length, n), {
      hideAfter: 10 * 1e3
    }), this._workspaceEditingService.updateFolders(t, n, r, !0);
  }
  getStatusMessage(e, t, n) {
    let i;
    const r = t > 0,
      s = n > 0;
    return r && !s ? t === 1 ? i = k(2791, null, e) : i = k(2792, null, e, t) : s && !r ? n === 1 ? i = k(2793, null, e) : i = k(2794, null, e, n) : i = k(2795, null, e), i;
  }
  _onDidChangeWorkspace() {
    this._proxy.$acceptWorkspaceData(this.getWorkspaceData(this._contextService.getWorkspace()));
  }
  getWorkspaceData(e) {
    return this._contextService.getWorkbenchState() === 1 ? null : {
      configuration: e.configuration || void 0,
      isUntitled: e.configuration ? VCe(e.configuration, this._environmentService) : !1,
      folders: e.folders,
      id: e.id,
      name: this._labelService.getWorkspaceLabel(e),
      transient: e.transient
    };
  }
  $startFileSearch(e, t, n) {
    const i = Ae.revive(e),
      r = this._contextService.getWorkspace(),
      s = d$(t);
    typeof s.maxResults != "number" && (s.maxResults = v1t);
    const o = this._queryBuilder.file(i ? [i] : r.folders, s);
    return this._searchService.fileSearch(o, n).then(a => a.results.map(c => c.resource), a => Ia(a) ? null : Promise.reject(a));
  }
  $startTextSearch(e, t, n, i, r) {
    const s = Ae.revive(t),
      o = this._contextService.getWorkspace(),
      a = s ? [s] : o.folders.map(h => h.uri),
      c = this._queryBuilder.text(e, a, d$(n));
    c._reason = "startTextSearch";
    const l = h => {
      h.results && this._proxy.$handleTextSearchResult(h, i);
    };
    return this._searchService.textSearch(c, r, l).then(h => ({
      limitHit: h.limitHit
    }), h => Ia(h) ? null : Promise.reject(h));
  }
  $checkExists(e, t, n) {
    return this._instantiationService.invokeFunction(i => YQo(i, e, t, n));
  }
  async $save(e, t) {
    const n = Ae.revive(e),
      i = [...this._editorService.findEditors(n, {
        supportSideBySide: Qd.PRIMARY
      })],
      r = await this._editorService.save(i, {
        reason: 1,
        saveAs: t.saveAs,
        force: !t.saveAs
      });
    return this._saveResultToUris(r).at(0);
  }
  _saveResultToUris(e) {
    return e.success ? id(e.editors.map(t => Cd.getCanonicalUri(t, {
      supportSideBySide: Qd.PRIMARY
    }))) : [];
  }
  $saveAll(e) {
    return this._editorService.saveAll({
      includeUntitled: e
    }).then(t => t.success);
  }
  $resolveProxy(e) {
    return this._requestService.resolveProxy(e);
  }
  $lookupAuthorization(e) {
    return this._requestService.lookupAuthorization(e);
  }
  $lookupKerberosAuthorization(e) {
    return this._requestService.lookupKerberosAuthorization(e);
  }
  $loadCertificates() {
    return this._requestService.loadCertificates();
  }
  $requestWorkspaceTrust(e) {
    return this._workspaceTrustRequestService.requestWorkspaceTrust(e);
  }
  isWorkspaceTrusted() {
    return this._workspaceTrustManagementService.isWorkspaceTrusted();
  }
  _onDidGrantWorkspaceTrust() {
    this._proxy.$onDidGrantWorkspaceTrust();
  }
  $registerControlProvider(e, t) {
    const n = i => this._proxy.$controlGetDataframeSummary(i);
    if (t === "vscode-jupyter") {
      const i = this._aiService.registerControlProvider(t, {
        getDataframeSummary: n
      });
      this.registeredControlProviders.set(e, i);
    } else if (t === "git") {
      const i = async (r, s) => await this._proxy.$controlGetFullDiff(r, s).then(o => o ? {
        changes: o.changes.map(a => ({
          ...a,
          change: {
            ...a.change,
            status: a.change.status
          }
        })),
        fullDiffText: o.fullDiffText
      } : void 0);
      this.registeredControlProviders.set(e, this._repositoryService.registerDiffProvider({
        getFullDiff: i
      }));
    } else if (t === "cursor-retrieval") {
      const i = new We();
      i.add(this._telemService.registerCppTelemProvider({
        appendCppTelem: async s => await this._proxy.$controlAppendCppTelem(s, this._cursorAuthenticationService.privacyMode()),
        appendCppTelemChunk: async (s, o) => await this._proxy.$controlAppendCppTelemChunk(s, o, this._cursorAuthenticationService.privacyMode()),
        redact: async s => await this._proxy.$controlRedact(s)
      }));
      const r = async (s, o) => {
        await this._proxy.$controlStreamCpp(s, o);
      };
      i.add(this._cppDiffingProviderBridgeService.registerDiffingProvider({
        streamCpp: r,
        cancelCpp: this._proxy.$controlCancelCpp,
        flushCpp: this._proxy.$controlFlushCpp,
        getCppReport: this._proxy.$controlGetCppReport
      })), this.registeredControlProviders.set(e, i);
    }
  }
  $unregisterControlProvider(e) {
    this.registeredControlProviders.deleteAndDispose(e);
  }
  $registerCanonicalUriProvider(e, t) {
    const n = this._canonicalUriService.registerCanonicalUriProvider({
      scheme: t,
      provideCanonicalUri: async (i, r, s) => {
        const o = await this._proxy.$provideCanonicalUri(i, r, s);
        return o && Ae.revive(o);
      }
    });
    this.registeredCanonicalUriProviders.set(e, n);
  }
  $unregisterCanonicalUriProvider(e) {
    this.registeredCanonicalUriProviders.deleteAndDispose(e);
  }
  $resolveDecoding(e, t) {
    return this._textFileService.resolveDecoding(Ae.revive(e), t);
  }
  $validateDetectedEncoding(e, t, n) {
    return this._textFileService.validateDetectedEncoding(Ae.revive(e), t, n);
  }
  $resolveEncoding(e, t) {
    return this._textFileService.resolveEncoding(Ae.revive(e), t);
  }
};
r9p = re([Wg(zp.MainThreadWorkspace), C(1, AZ), C(2, ei), C(3, i9p), C(4, hn), C(5, bae), C(6, pi), C(7, Gae), C(8, wt), C(9, pc), C(10, rv), C(11, Mi), C(12, oE), C(13, cz), C(14, tm), C(15, ju), C(16, hH), C(17, lZ), C(18, XQo), C(19, Xs)], r9p), I(), Fo(), Lr(), Ct(), we(), sR(), Ir(), Qt(), wi(), Xn(), I(), dd(), I(), nt();
var dSe = (e => (e[e.Output = 1] = "Output", e[e.OutputItems = 2] = "OutputItems", e[e.ExecutionState = 3] = "ExecutionState", e))(dSe || {}),
  E_r = vn("INotebookExecutionService"),
  jae;
(e => {
  function t(g) {
    return {
      mime: g.mime,
      valueBytes: g.data
    };
  }
  e.toNotebookOutputItemDto = t;
  function n(g) {
    return {
      outputId: g.outputId,
      metadata: g.metadata,
      items: g.outputs.map(t)
    };
  }
  e.toNotebookOutputDto = n;
  function i(g) {
    return {
      cellKind: g.cellKind,
      language: g.language,
      mime: g.mime,
      source: g.source,
      internalMetadata: g.internalMetadata,
      metadata: g.metadata,
      outputs: g.outputs.map(n)
    };
  }
  e.toNotebookCellDataDto = i;
  function r(g) {
    return {
      metadata: g.metadata,
      cells: g.cells.map(i)
    };
  }
  e.toNotebookDataDto = r;
  function s(g) {
    return {
      mime: g.mime,
      data: g.valueBytes
    };
  }
  e.fromNotebookOutputItemDto = s;
  function o(g) {
    return {
      outputId: g.outputId,
      metadata: g.metadata,
      outputs: g.items.map(s)
    };
  }
  e.fromNotebookOutputDto = o;
  function a(g) {
    return {
      cellKind: g.cellKind,
      language: g.language,
      mime: g.mime,
      source: g.source,
      outputs: g.outputs.map(o),
      metadata: g.metadata,
      internalMetadata: g.internalMetadata
    };
  }
  e.fromNotebookCellDataDto = a;
  function c(g) {
    return {
      metadata: g.metadata,
      cells: g.cells.map(a)
    };
  }
  e.fromNotebookDataDto = c;
  function l(g) {
    return {
      handle: g.handle,
      uri: g.uri,
      source: g.textBuffer.getLinesContent(),
      eol: g.textBuffer.getEOL(),
      language: g.language,
      cellKind: g.cellKind,
      outputs: g.outputs.map(n),
      metadata: g.metadata,
      internalMetadata: g.internalMetadata
    };
  }
  e.toNotebookCellDto = l;
  function u(g) {
    return g.editType === dSe.Output ? {
      editType: g.editType,
      cellHandle: g.cellHandle,
      append: g.append,
      outputs: g.outputs.map(o)
    } : g.editType === dSe.OutputItems ? {
      editType: g.editType,
      append: g.append,
      outputId: g.outputId,
      items: g.items.map(s)
    } : g;
  }
  e.fromCellExecuteUpdateDto = u;
  function h(g) {
    return g;
  }
  e.fromCellExecuteCompleteDto = h;
  function p(g) {
    return g.editType === SZi.Replace ? {
      editType: g.editType,
      index: g.index,
      count: g.count,
      cells: g.cells.map(a)
    } : g;
  }
  e.fromCellEditOperationDto = p;
})(jae || (jae = {})), I(), nt();
var I_r = vn("notebookCellStatusBarService");
zw(), f2(), br();
var s9p = class {
  constructor(e, t, n, i) {
    this._notebookService = t, this._cellStatusBarService = n, this._logService = i, this._disposables = new We(), this._notebookSerializer = new Map(), this._notebookCellStatusBarRegistrations = new Map(), this._proxy = e.getProxy(og.ExtHostNotebook);
  }
  dispose() {
    this._disposables.dispose(), Oo(this._notebookSerializer.values()), Oo(this._notebookCellStatusBarRegistrations.values()), this._notebookCellStatusBarRegistrations.clear();
  }
  $registerNotebookSerializer(e, t, n, i, r) {
    const s = new We();
    s.add(this._notebookService.registerNotebookSerializer(n, t, {
      options: i,
      dataToNotebook: async o => {
        const a = new Dk();
        let c;
        if (o.byteLength === 0 && n === "interactive") c = jae.fromNotebookDataDto({
          cells: [],
          metadata: {}
        });else {
          const l = await this._proxy.$dataToNotebook(e, o, ur.None);
          c = jae.fromNotebookDataDto(l.value);
        }
        return this._logService.trace(`[NotebookSerializer] dataToNotebook DONE after ${a.elapsed()}ms`, {
          viewType: n,
          extensionId: t.id.value
        }), c;
      },
      notebookToData: o => {
        const a = new Dk(),
          c = this._proxy.$notebookToData(e, new xne(jae.toNotebookDataDto(o)), ur.None);
        return this._logService.trace(`[NotebookSerializer] notebookToData DONE after ${a.elapsed()}`, {
          viewType: n,
          extensionId: t.id.value
        }), c;
      },
      save: async (o, a, c, l) => ({
        ...(await this._proxy.$saveNotebook(e, o, a, c, l)),
        children: void 0,
        resource: o
      }),
      searchInNotebooks: async (o, a, c) => {
        const l = this._notebookService.getContributedNotebookType(n);
        if (!l) return {
          results: [],
          limitHit: !1
        };
        const h = l.selectors.map(b => (b.include || b).toString());
        if (!h.length) return {
          results: [],
          limitHit: !1
        };
        const p = id([{
            isFromSettings: !1,
            filenamePatterns: h
          }, ...(c.get(n) ?? [])]),
          g = Array.from(c.keys()).flatMap(b => b !== n ? c.get(b) ?? [] : []),
          f = await this._proxy.$searchInNotebooks(e, o, p, g, a);
        return {
          results: f.results.map(b => ({
            resource: Ae.revive(b.resource),
            cellResults: b.cellResults.map(w => d$(w))
          })),
          limitHit: f.limitHit
        };
      }
    })), r && s.add(this._notebookService.registerContributedNotebookType(n, r)), this._notebookSerializer.set(e, s), this._logService.trace("[NotebookSerializer] registered notebook serializer", {
      viewType: n,
      extensionId: t.id.value
    });
  }
  $unregisterNotebookSerializer(e) {
    this._notebookSerializer.get(e)?.dispose(), this._notebookSerializer.delete(e);
  }
  $emitCellStatusBarEvent(e) {
    const t = this._notebookCellStatusBarRegistrations.get(e);
    t instanceof be && t.fire(void 0);
  }
  async $registerNotebookCellStatusBarItemProvider(e, t, n) {
    const i = this,
      r = {
        async provideCellStatusBarItems(o, a, c) {
          const l = await i._proxy.$provideNotebookCellStatusBarItems(e, o, a, c);
          return {
            items: l?.items ?? [],
            dispose() {
              l && i._proxy.$releaseNotebookCellStatusBarItems(l.cacheId);
            }
          };
        },
        viewType: n
      };
    if (typeof t == "number") {
      const o = new be();
      this._notebookCellStatusBarRegistrations.set(t, o), r.onDidChangeStatusBarItems = o.event;
    }
    const s = this._cellStatusBarService.registerCellStatusBarItemProvider(r);
    this._notebookCellStatusBarRegistrations.set(e, s);
  }
  async $unregisterNotebookCellStatusBarItemProvider(e, t) {
    const n = i => {
      this._notebookCellStatusBarRegistrations.get(i) && (this._notebookCellStatusBarRegistrations.get(i)?.dispose(), this._notebookCellStatusBarRegistrations.delete(i));
    };
    n(e), typeof t == "number" && n(t);
  }
};
s9p = re([Wg(zp.MainThreadNotebook), C(1, P_), C(2, I_r), C(3, Gn)], s9p), xi.registerCommand("_executeDataToNotebook", async (e, ...t) => {
  const [n, i] = t;
  Pm(typeof n == "string", "string"), Pm(i instanceof Ai, "VSBuffer");
  const s = await e.get(P_).withNotebookDataProvider(n);
  if (!(s instanceof k7e)) return;
  const o = await s.serializer.dataToNotebook(i);
  return new xne(jae.toNotebookDataDto(o));
}), xi.registerCommand("_executeNotebookToData", async (e, ...t) => {
  const [n, i] = t;
  Pm(typeof n == "string", "string"), Pm(typeof i == "object");
  const s = await e.get(P_).withNotebookDataProvider(n);
  if (!(s instanceof k7e)) return;
  const o = jae.fromNotebookDataDto(i.value);
  return await s.serializer.notebookToData(o);
}), I(), ut(), Qt(), eo(), Ir(), qn(), we(), di(), I(), ut(), Ir(), Ui(), bu(), dn(), I(), ut(), Ir(), bu(), dn(), Ct();
var c4b = {
    type: "object",
    additionalProperties: !1,
    properties: {
      type: {
        type: "string",
        description: k(10172, null)
      },
      required: {
        type: "array",
        items: {
          type: "string"
        }
      },
      properties: {
        type: "object",
        description: k(10173, null),
        additionalProperties: {
          $ref: "http://json-schema.org/draft-07/schema#"
        }
      },
      when: {
        type: "string",
        markdownDescription: k(10174, null),
        default: ""
      }
    }
  },
  ZQo;
(e => {
  function t(n, i, r) {
    if (!n) return;
    const s = ns(n.type) ? n.type : void 0;
    if (!s || s.length === 0) {
      r.error(k(10175, null));
      return;
    }
    const o = [];
    if (Array.isArray(n.required)) for (const a of n.required) ns(a) && o.push(a);
    return {
      extensionId: i.value,
      taskType: s,
      required: o,
      properties: n.properties ? lu(n.properties) : {},
      when: n.when ? he.deserialize(n.when) : void 0
    };
  }
  e.from = t;
})(ZQo || (ZQo = {}));
var l4b = Iw.registerExtensionPoint({
    extensionPoint: "taskDefinitions",
    activationEventsGenerator: (e, t) => {
      for (const n of e) n.type && t.push(`onTaskType:${n.type}`);
    },
    jsonSchema: {
      description: k(10176, null),
      type: "array",
      items: c4b
    }
  }),
  u4b = class {
    constructor() {
      this._onDefinitionsChanged = new be(), this.onDefinitionsChanged = this._onDefinitionsChanged.event, this.taskTypes = Object.create(null), this.readyPromise = new Promise((e, t) => {
        l4b.setHandler((n, i) => {
          this._schema = void 0;
          try {
            for (const r of i.removed) {
              const s = r.value;
              for (const o of s) this.taskTypes && o.type && this.taskTypes[o.type] && delete this.taskTypes[o.type];
            }
            for (const r of i.added) {
              const s = r.value;
              for (const o of s) {
                const a = ZQo.from(o, r.description.identifier, r.collector);
                a && (this.taskTypes[a.taskType] = a);
              }
            }
            (i.removed.length > 0 || i.added.length > 0) && this._onDefinitionsChanged.fire();
          } catch {}
          e(void 0);
        });
      });
    }
    onReady() {
      return this.readyPromise;
    }
    get(e) {
      return this.taskTypes[e];
    }
    all() {
      return Object.keys(this.taskTypes).map(e => this.taskTypes[e]);
    }
    getJsonSchema() {
      if (this._schema === void 0) {
        const e = [];
        for (const t of this.all()) {
          const n = {
            type: "object",
            additionalProperties: !1
          };
          t.required.length > 0 && (n.required = t.required.slice(0)), t.properties !== void 0 ? n.properties = lu(t.properties) : n.properties = Object.create(null), n.properties.type = {
            type: "string",
            enum: [t.taskType]
          }, e.push(n);
        }
        this._schema = {
          oneOf: e
        };
      }
      return this._schema;
    }
  },
  CIe = new u4b();
Si(), hh();
var lWe = "settings",
  x_r = new Mt("taskRunning", !1, k(10177, null)),
  QQo = new Mt("taskTerminalActive", !1, k(10178, null)),
  Mne = De(10181, "Tasks"),
  yot = (e => (e[e.Escape = 1] = "Escape", e[e.Strong = 2] = "Strong", e[e.Weak = 3] = "Weak", e))(yot || {}),
  Sot = "$customized";
(e => {
  function t(n) {
    if (!n) return 2;
    switch (n.toLowerCase()) {
      case "escape":
        return 1;
      case "strong":
        return 2;
      case "weak":
        return 3;
      default:
        return 2;
    }
  }
  e.from = t;
})(yot || (yot = {}));
var jWn;
(e => {
  e.defaults = {
    cwd: "${workspaceFolder}"
  };
})(jWn || (jWn = {}));
var TIe = (e => (e[e.Always = 1] = "Always", e[e.Silent = 2] = "Silent", e[e.Never = 3] = "Never", e))(TIe || {});
(e => {
  function t(n) {
    switch (n.toLowerCase()) {
      case "always":
        return 1;
      case "silent":
        return 2;
      case "never":
        return 3;
      default:
        return 1;
    }
  }
  e.fromString = t;
})(TIe || (TIe = {}));
var kot = (e => (e[e.Never = 1] = "Never", e[e.OnProblem = 2] = "OnProblem", e[e.Always = 3] = "Always", e))(kot || {});
(e => {
  function t(n) {
    switch (n.toLowerCase()) {
      case "always":
        return 3;
      case "never":
        return 1;
      case "onproblem":
        return 2;
      default:
        return 2;
    }
  }
  e.fromString = t;
})(kot || (kot = {}));
var hSe = (e => (e[e.Shared = 1] = "Shared", e[e.Dedicated = 2] = "Dedicated", e[e.New = 3] = "New", e))(hSe || {});
(e => {
  function t(n) {
    switch (n.toLowerCase()) {
      case "shared":
        return 1;
      case "dedicated":
        return 2;
      case "new":
        return 3;
      default:
        return 1;
    }
  }
  e.fromString = t;
})(hSe || (hSe = {}));
var A_r;
(e => {
  e.defaults = {
    echo: !0,
    reveal: 1,
    revealProblems: 1,
    focus: !1,
    panel: 1,
    showReuseMessage: !0,
    clear: !1
  };
})(A_r || (A_r = {}));
var zF = (e => (e[e.Shell = 1] = "Shell", e[e.Process = 2] = "Process", e[e.CustomExecution = 3] = "CustomExecution", e))(zF || {});
(e => {
  function t(i) {
    switch (i.toLowerCase()) {
      case "shell":
        return 1;
      case "process":
        return 2;
      case "customExecution":
        return 3;
      default:
        return 2;
    }
  }
  e.fromString = t;
  function n(i) {
    switch (i) {
      case 1:
        return "shell";
      case 2:
        return "process";
      case 3:
        return "customExecution";
      default:
        return "process";
    }
  }
  e.toString = n;
})(zF || (zF = {}));
var wot;
(e => {
  function t(n) {
    return ns(n) ? n : n.value;
  }
  e.value = t;
})(wot || (wot = {}));
var gP;
(e => {
  e.Clean = {
    _id: "clean",
    isDefault: !1
  }, e.Build = {
    _id: "build",
    isDefault: !1
  }, e.Rebuild = {
    _id: "rebuild",
    isDefault: !1
  }, e.Test = {
    _id: "test",
    isDefault: !1
  };
  function t(i) {
    return i === e.Clean._id || i === e.Build._id || i === e.Rebuild._id || i === e.Test._id;
  }
  e.is = t;
  function n(i) {
    if (i !== void 0) return ns(i) ? t(i) ? {
      _id: i,
      isDefault: !1
    } : void 0 : i;
  }
  e.from = n;
})(gP || (gP = {}));
var MS;
(e => {
  e.Workspace = "workspace", e.Extension = "extension", e.InMemory = "inMemory", e.WorkspaceFile = "workspaceFile", e.User = "user";
  function t(n) {
    switch (n) {
      case e.User:
        return 2;
      case e.WorkspaceFile:
        return 5;
      default:
        return 6;
    }
  }
  e.toConfigurationTarget = t;
})(MS || (MS = {}));
var VWn = (e => (e.parallel = "parallel", e.sequence = "sequence", e))(VWn || {}),
  dxt = (e => (e[e.default = 1] = "default", e[e.folderOpen = 2] = "folderOpen", e))(dxt || {}),
  R_r;
(e => {
  e.defaults = {
    reevaluateOnRerun: !0,
    runOn: 1,
    instanceLimit: 1
  };
})(R_r || (R_r = {}));
var M_r = class {
    constructor(e, t, n, i, r, s) {
      this._label = "", this._id = e, t && (this._label = t), n && (this.type = n), this.runOptions = i, this.configurationProperties = r, this._source = s;
    }
    getDefinition(e) {}
    getMapKey() {
      return this._id;
    }
    getKey() {}
    getCommonTaskId() {
      const e = {
        folder: this.getFolderId(),
        id: this._id
      };
      return JSON.stringify(e);
    }
    clone() {
      return this.fromObject(Object.assign({}, this));
    }
    getWorkspaceFolder() {}
    getWorkspaceFileName() {}
    getTelemetryKind() {
      return "unknown";
    }
    matches(e, t = !1) {
      if (e === void 0) return !1;
      if (ns(e)) return e === this._label || e === this.configurationProperties.identifier || t && e === this._id;
      const n = this.getDefinition(!0);
      return n !== void 0 && n._key === e._key;
    }
    getQualifiedLabel() {
      const e = this.getWorkspaceFolder();
      return e ? `${this._label} (${e.name})` : this._label;
    }
    getTaskExecution() {
      return {
        id: this._id,
        task: this
      };
    }
    addTaskLoadMessages(e) {
      this._taskLoadMessages === void 0 && (this._taskLoadMessages = []), e && (this._taskLoadMessages = this._taskLoadMessages.concat(e));
    }
    get taskLoadMessages() {
      return this._taskLoadMessages;
    }
  },
  VR = class JPr extends M_r {
    constructor(t, n, i, r, s, o, a, c) {
      super(t, i, void 0, a, c, n), this.command = {}, this._source = n, this.hasDefinedMatchers = o, s && (this.command = s);
    }
    clone() {
      return new JPr(this._id, this._source, this._label, this.type, this.command, this.hasDefinedMatchers, this.runOptions, this.configurationProperties);
    }
    customizes() {
      if (this._source && this._source.customizes) return this._source.customizes;
    }
    getDefinition(t = !1) {
      if (t && this._source.customizes !== void 0) return this._source.customizes;
      {
        let n;
        switch (this.command ? this.command.runtime : void 0) {
          case 1:
            n = "shell";
            break;
          case 2:
            n = "process";
            break;
          case 3:
            n = "customExecution";
            break;
          case void 0:
            n = "$composite";
            break;
          default:
            throw new Error("Unexpected task runtime");
        }
        return {
          type: n,
          _key: this._id,
          id: this._id
        };
      }
    }
    static is(t) {
      return t instanceof JPr;
    }
    getMapKey() {
      const t = this._source.config.workspaceFolder;
      return t ? `${t.uri.toString()}|${this._id}|${this.instance}` : `${this._id}|${this.instance}`;
    }
    getFolderId() {
      return this._source.kind === MS.User ? lWe : this._source.config.workspaceFolder?.uri.toString();
    }
    getCommonTaskId() {
      return this._source.customizes ? super.getCommonTaskId() : this.getKey() ?? super.getCommonTaskId();
    }
    getKey() {
      const t = this.getFolderId();
      if (!t) return;
      let n = this.configurationProperties.identifier;
      return this._source.kind !== MS.Workspace && (n += this._source.kind), JSON.stringify({
        type: Sot,
        folder: t,
        id: n
      });
    }
    getWorkspaceFolder() {
      return this._source.config.workspaceFolder;
    }
    getWorkspaceFileName() {
      return this._source.config.workspace && this._source.config.workspace.configuration ? _o(this._source.config.workspace.configuration) : void 0;
    }
    getTelemetryKind() {
      return this._source.customizes ? "workspace>extension" : "workspace";
    }
    fromObject(t) {
      return new JPr(t._id, t._source, t._label, t.type, t.command, t.hasDefinedMatchers, t.runOptions, t.configurationProperties);
    }
  },
  gj = class qQm extends M_r {
    constructor(t, n, i, r, s, o, a) {
      super(t, i, r, o, a, n), this._source = n, this.configures = s;
    }
    static is(t) {
      return t instanceof qQm;
    }
    fromObject(t) {
      return t;
    }
    getDefinition() {
      return this.configures;
    }
    getWorkspaceFileName() {
      return this._source.config.workspace && this._source.config.workspace.configuration ? _o(this._source.config.workspace.configuration) : void 0;
    }
    getWorkspaceFolder() {
      return this._source.config.workspaceFolder;
    }
    getFolderId() {
      return this._source.kind === MS.User ? lWe : this._source.config.workspaceFolder?.uri.toString();
    }
    getKey() {
      const t = this.getFolderId();
      if (!t) return;
      let n = this.configurationProperties.identifier;
      return this._source.kind !== MS.Workspace && (n += this._source.kind), JSON.stringify({
        type: Sot,
        folder: t,
        id: n
      });
    }
  },
  F4 = class eLr extends M_r {
    constructor(t, n, i, r, s, o, a, c, l) {
      super(t, i, r, c, l, n), this.defines = s, this.hasDefinedMatchers = a, this.command = o, this.icon = l.icon, this.hide = l.hide;
    }
    clone() {
      return new eLr(this._id, this._source, this._label, this.type, this.defines, this.command, this.hasDefinedMatchers, this.runOptions, this.configurationProperties);
    }
    getDefinition() {
      return this.defines;
    }
    static is(t) {
      return t instanceof eLr;
    }
    getMapKey() {
      const t = this._source.workspaceFolder;
      return t ? `${this._source.scope.toString()}|${t.uri.toString()}|${this._id}|${this.instance}` : `${this._source.scope.toString()}|${this._id}|${this.instance}`;
    }
    getFolderId() {
      if (this._source.scope === 3 && this._source.workspaceFolder) return this._source.workspaceFolder.uri.toString();
    }
    getKey() {
      const t = {
        type: "contributed",
        scope: this._source.scope,
        id: this._id
      };
      return t.folder = this.getFolderId(), JSON.stringify(t);
    }
    getWorkspaceFolder() {
      return this._source.workspaceFolder;
    }
    getTelemetryKind() {
      return "extension";
    }
    fromObject(t) {
      return new eLr(t._id, t._source, t._label, t.type, t.defines, t.command, t.hasDefinedMatchers, t.runOptions, t.configurationProperties);
    }
  },
  pSe = class tLr extends M_r {
    constructor(t, n, i, r, s, o) {
      super(t, i, r, s, o, n), this._source = n;
    }
    clone() {
      return new tLr(this._id, this._source, this._label, this.type, this.runOptions, this.configurationProperties);
    }
    static is(t) {
      return t instanceof tLr;
    }
    getTelemetryKind() {
      return "composite";
    }
    getMapKey() {
      return `${this._id}|${this.instance}`;
    }
    getFolderId() {}
    fromObject(t) {
      return new tLr(t._id, t._source, t._label, t.type, t.runOptions, t.configurationProperties);
    }
  },
  B4 = (e => (e[e.Process = 1] = "Process", e[e.Terminal = 2] = "Terminal", e))(B4 || {});
(e => {
  e._default = 2;
})(B4 || (B4 = {}));
var Zpe = (e => (e[e.V0_1_0 = 1] = "V0_1_0", e[e.V2_0_0 = 2] = "V2_0_0", e))(Zpe || {}),
  d4b = class {
    constructor(e) {
      this._order = new Map();
      for (let t = 0; t < e.length; t++) this._order.set(e[t].uri.toString(), t);
    }
    compare(e, t) {
      const n = e.getWorkspaceFolder(),
        i = t.getWorkspaceFolder();
      if (n && i) {
        let r = this._order.get(n.uri.toString());
        r = r === void 0 ? 0 : r + 1;
        let s = this._order.get(i.uri.toString());
        return s = s === void 0 ? 0 : s + 1, r === s ? e._label.localeCompare(t._label) : r - s;
      } else return !n && i ? -1 : n && !i ? 1 : 0;
    }
  },
  xw = (e => (e.Changed = "changed", e.ProcessStarted = "processStarted", e.ProcessEnded = "processEnded", e.Terminated = "terminated", e.Start = "start", e.AcquiredInput = "acquiredInput", e.DependsOnStarted = "dependsOnStarted", e.Active = "active", e.Inactive = "inactive", e.End = "end", e.ProblemMatcherStarted = "problemMatcherStarted", e.ProblemMatcherEnded = "problemMatcherEnded", e.ProblemMatcherFoundErrors = "problemMatcherFoundErrors", e))(xw || {}),
  TT;
(e => {
  function t(c) {
    return {
      taskId: c._id,
      taskName: c.configurationProperties.name,
      runType: c.configurationProperties.isBackground ? "background" : "singleRun",
      group: c.configurationProperties.group,
      __task: c
    };
  }
  function n(c, l, u) {
    return {
      ...t(c),
      kind: "start",
      terminalId: l,
      resolvedVariables: u
    };
  }
  e.start = n;
  function i(c, l, u) {
    return {
      ...t(c),
      kind: "processStarted",
      terminalId: l,
      processId: u
    };
  }
  e.processStarted = i;
  function r(c, l, u) {
    return {
      ...t(c),
      kind: "processEnded",
      terminalId: l,
      exitCode: u
    };
  }
  e.processEnded = r;
  function s(c, l, u) {
    return {
      ...t(c),
      kind: "terminated",
      exitReason: u,
      terminalId: l
    };
  }
  e.terminated = s;
  function o(c, l, u) {
    return {
      ...t(l),
      kind: c,
      terminalId: u
    };
  }
  e.general = o;
  function a() {
    return {
      kind: "changed"
    };
  }
  e.changed = a;
})(TT || (TT = {}));
var qWn;
(e => {
  function t(i) {
    const r = Object.keys(i).sort();
    let s = "";
    for (const o of r) {
      let a = i[o];
      a instanceof Object ? a = t(a) : typeof a == "string" && (a = a.replace(/,/g, ",,")), s += o + "," + a + ",";
    }
    return s;
  }
  function n(i) {
    const s = {
      _key: t(i),
      type: i.taskType
    };
    return Object.assign(s, i), s;
  }
  e.create = n;
})(qWn || (qWn = {}));
var uWe;
(e => {
  function t(n, i) {
    const r = CIe.get(n.type);
    if (r === void 0) {
      const c = lu(n);
      return delete c._key, qWn.create(c);
    }
    const s = Object.create(null);
    s.type = r.taskType;
    const o = new Set();
    r.required.forEach(c => o.add(c));
    const a = r.properties;
    for (const c of Object.keys(a)) {
      const l = n[c];
      if (l != null) s[c] = l;else if (o.has(c)) {
        const u = a[c];
        if (u.default !== void 0) s[c] = lu(u.default);else switch (u.type) {
          case "boolean":
            s[c] = !1;
            break;
          case "number":
          case "integer":
            s[c] = 0;
            break;
          case "string":
            s[c] = "";
            break;
          default:
            i.error(k(10179, null, JSON.stringify(n, void 0, 0), c));
            return;
        }
      }
    }
    return qWn.create(s);
  }
  e.createTaskIdentifier = t;
})(uWe || (uWe = {}));
var o9p = Fi("rerun-task", Oe.refresh, k(10180, null)),
  a9p = "workbench.action.tasks.rerunForActiveTerminal";
I(), ut(), nt(), dn();
var c9p = new Mt("customExecutionSupported", !1, k(10182, null)),
  zWn = new Mt("shellExecutionSupported", !1, k(10183, null)),
  l9p = new Mt("taskCommandsRegistered", !1, k(10184, null)),
  D_r = new Mt("processExecutionSupported", !1, k(10185, null)),
  u9p = new Mt("serverlessWebContext", !1, k(10186, null)),
  Q2 = he.or(he.and(zWn, D_r), c9p),
  dOe = vn("taskService");
I();
var dWe = (e => (e.Changed = "changed", e.ProcessStarted = "processStarted", e.ProcessEnded = "processEnded", e.Terminated = "terminated", e.Start = "start", e.AcquiredInput = "acquiredInput", e.DependsOnStarted = "dependsOnStarted", e.Active = "active", e.Inactive = "inactive", e.End = "end", e.ProblemMatcherStarted = "problemMatcherStarted", e.ProblemMatcherEnded = "problemMatcherEnded", e.ProblemMatcherFoundErrors = "problemMatcherFoundErrors", e))(dWe || {});
tj(), ii(), TTt();
var P_r;
(e => {
  function t(n) {
    return {
      id: n.id,
      task: vQ.from(n.task)
    };
  }
  e.from = t;
})(P_r || (P_r = {}));
var JQo;
(e => {
  function t(n) {
    return {
      execution: {
        id: n.execution.id,
        task: vQ.from(n.execution.task)
      }
    };
  }
  e.from = t;
})(JQo || (JQo = {}));
var L_r;
(e => {
  function t(n) {
    return {
      execution: {
        id: n.execution.id,
        task: vQ.from(n.execution.task)
      },
      hasErrors: n.hasErrors
    };
  }
  e.from = t;
})(L_r || (L_r = {}));
var eJo;
(e => {
  function t(n, i) {
    return {
      id: n.id,
      processId: i
    };
  }
  e.from = t;
})(eJo || (eJo = {}));
var tJo;
(e => {
  function t(n, i) {
    return {
      id: n.id,
      exitCode: i
    };
  }
  e.from = t;
})(tJo || (tJo = {}));
var N_r;
(e => {
  function t(i) {
    const r = Object.assign(Object.create(null), i);
    return delete r._key, r;
  }
  e.from = t;
  function n(i, r) {
    let s = uWe.createTaskIdentifier(i, console);
    return s === void 0 && r && (s = {
      _key: zn(),
      type: "$executeOnly"
    }), s;
  }
  e.to = n;
})(N_r || (N_r = {}));
var O_r;
(e => {
  function t(i) {
    if (i != null) return Object.assign(Object.create(null), i);
  }
  e.from = t;
  function n(i) {
    return i == null ? A_r.defaults : Object.assign(Object.create(null), A_r.defaults, i);
  }
  e.to = n;
})(O_r || (O_r = {}));
var F_r;
(e => {
  function t(i) {
    if (i != null) return Object.assign(Object.create(null), i);
  }
  e.from = t;
  function n(i) {
    return i == null ? R_r.defaults : Object.assign(Object.create(null), R_r.defaults, i);
  }
  e.to = n;
})(F_r || (F_r = {}));
var B_r;
(e => {
  function t(i) {
    if (i != null) return {
      cwd: i.cwd,
      env: i.env
    };
  }
  e.from = t;
  function n(i) {
    return i == null ? jWn.defaults : {
      cwd: i.cwd || jWn.defaults.cwd,
      env: i.env
    };
  }
  e.to = n;
})(B_r || (B_r = {}));
var KWn;
(e => {
  function t(r) {
    const s = r;
    return s && !!s.process;
  }
  e.is = t;
  function n(r) {
    const s = ns(r.name) ? r.name : r.name.value,
      o = r.args ? r.args.map(c => ns(c) ? c : c.value) : [],
      a = {
        process: s,
        args: o
      };
    return r.options && (a.options = B_r.from(r.options)), a;
  }
  e.from = n;
  function i(r) {
    const s = {
      runtime: zF.Process,
      name: r.process,
      args: r.args,
      presentation: void 0
    };
    return s.options = B_r.to(r.options), s;
  }
  e.to = i;
})(KWn || (KWn = {}));
var U_r;