var ui = class extends A {
  constructor(e, r, n, o, s, a, c) {
    super();
    this.client = e;
    this.description = r;
    this.commandManager = n;
    this.telemetryReporter = o;
    this.typingsStatus = s;
    this.fileConfigurationManager = a;
    this.onCompletionAccepted = c;
    let l = {
        languageId: this.description.languageIds[0]
      },
      d = this._register(new br("validate.enabled", !0, {
        scope: l,
        fallbackSection: this.id,
        fallbackSubSectionNameOverride: "validate.enable"
      }));
    this.updateValidate(d.getValue()), this._register(d.onDidChange(u => this.updateValidate(u)));
    let p = this._register(new br("suggestionActions.enabled", !0, {
      scope: l,
      fallbackSection: this.id
    }));
    this.updateSuggestionDiagnostics(p.getValue()), this._register(p.onDidChange(u => this.updateSuggestionDiagnostics(u))), e.onReady(() => this.registerProviders());
  }
  get documentSelector() {
    let e = [],
      r = [];
    for (let n of this.description.languageIds) {
      r.push({
        language: n
      });
      for (let o of Jn()) e.push({
        language: n,
        scheme: o
      });
    }
    return {
      semantic: e,
      syntax: r
    };
  }
  async registerProviders() {
    let e = this.documentSelector,
      r = new ro();
    await Promise.all([Promise.resolve().then(() => (yp(), vp)).then(n => this._register(n.register(e, this.client))), Promise.resolve().then(() => (Rp(), wp)).then(n => this._register(n.register(e, this.description, this.client, r))), Promise.resolve().then(() => (Ip(), kp)).then(n => this._register(n.register(e, this.description, this.client, r))), Promise.resolve().then(() => (Op(), Mp)).then(n => this._register(n.register(e, this.description, this.client, this.typingsStatus, this.fileConfigurationManager, this.commandManager, this.telemetryReporter, this.onCompletionAccepted))), Promise.resolve().then(() => (Vp(), qp)).then(n => this._register(n.register(e, this.description, this.client, this.fileConfigurationManager))), Promise.resolve().then(() => (Wp(), Up)).then(n => this._register(n.register(e, this.client))), Promise.resolve().then(() => (Bp(), $p)).then(n => this._register(n.register(e, this.client))), Promise.resolve().then(() => (Gp(), zp)).then(n => this._register(n.register(e, this.client))), Promise.resolve().then(() => (Xp(), Jp)).then(n => this._register(n.register(e, this.client, r))), Promise.resolve().then(() => (Yp(), Qp)).then(n => this._register(n.register(this.client, this.commandManager))), Promise.resolve().then(() => (bu(), Su)).then(n => this._register(n.register(e, this.client, this.fileConfigurationManager, this.client.diagnosticsManager))), Promise.resolve().then(() => (Tu(), Cu)).then(n => this._register(n.register(e, this.client))), Promise.resolve().then(() => (xu(), Pu)).then(n => this._register(n.register(e, this.description, this.client, this.fileConfigurationManager))), Promise.resolve().then(() => (Ru(), wu)).then(n => this._register(n.register(e, this.client, this.fileConfigurationManager))), Promise.resolve().then(() => (Eu(), Iu)).then(n => this._register(n.register(e, this.client))), Promise.resolve().then(() => (Au(), Du)).then(n => this._register(n.register(e, this.description, this.client, this.fileConfigurationManager, this.telemetryReporter))), Promise.resolve().then(() => (Lu(), Fu)).then(n => this._register(n.register(e, this.description, this.client, this.fileConfigurationManager))), Promise.resolve().then(() => (Ou(), Mu)).then(n => this._register(n.register(e, this.client))), Promise.resolve().then(() => (qu(), Nu)).then(n => this._register(n.register(e, this.client, this.commandManager, this.fileConfigurationManager, this.telemetryReporter))), Promise.resolve().then(() => (Uu(), ju)).then(n => this._register(n.register(e, this.client, this.fileConfigurationManager, this.commandManager, this.client.diagnosticsManager, this.telemetryReporter))), Promise.resolve().then(() => (Qu(), Xu)).then(n => this._register(n.register(e, this.client, r, this.fileConfigurationManager, this.commandManager, this.telemetryReporter))), Promise.resolve().then(() => (ef(), Zu)).then(n => this._register(n.register(e, this.client))), Promise.resolve().then(() => (rf(), tf)).then(n => this._register(n.register(e, this.description, this.client, this.fileConfigurationManager))), Promise.resolve().then(() => (sf(), of)).then(n => this._register(n.register(e, this.client))), Promise.resolve().then(() => (lf(), cf)).then(n => this._register(n.register(e, this.client))), Promise.resolve().then(() => (pf(), df)).then(n => this._register(n.register(e, this.client))), Promise.resolve().then(() => (ff(), uf)).then(n => this._register(n.register(this.client, this.commandManager))), Promise.resolve().then(() => (mf(), gf)).then(n => this._register(n.register(e, this.description, this.client))), Promise.resolve().then(() => (yf(), vf)).then(n => this._register(n.register(e, this.client)))]);
  }
  handlesUri(e) {
    let r = (0, Jo.extname)(e.path).slice(1).toLowerCase();
    return this.description.standardFileExtensions.includes(r) || this.handlesConfigFile(e);
  }
  handlesDocument(e) {
    return this.description.languageIds.includes(e.languageId) || this.handlesConfigFile(e.uri);
  }
  handlesConfigFile(e) {
    let r = (0, Jo.basename)(e.fsPath);
    return !!r && !!this.description.configFilePattern && this.description.configFilePattern.test(r);
  }
  get id() {
    return this.description.id;
  }
  get diagnosticSource() {
    return this.description.diagnosticSource;
  }
  updateValidate(e) {
    this.client.diagnosticsManager.setValidate(this._diagnosticLanguage, e);
  }
  updateSuggestionDiagnostics(e) {
    this.client.diagnosticsManager.setEnableSuggestions(this._diagnosticLanguage, e);
  }
  reInitialize() {
    this.client.diagnosticsManager.reInitialize();
  }
  triggerAllDiagnostics() {
    this.client.bufferSyncSupport.requestAllDiagnostics();
  }
  diagnosticsReceived(e, r, n, o) {
    e !== 0 && !this.client.hasCapabilityForResource(r, 2) || e === 1 && je() && (!cr() || !up() || this.client.configuration.webProjectWideIntellisenseSuppressSemanticErrors || !this.client.configuration.webProjectWideIntellisenseEnabled) || e === 1 && r.scheme === oi.notebookCell || this.client.diagnosticsManager.updateDiagnostics(r, this._diagnosticLanguage, e, n, o);
  }
  configFileDiagnosticsReceived(e, r) {
    this.client.diagnosticsManager.configFileDiagnosticsReceived(e, r);
  }
  get _diagnosticLanguage() {
    return this.description.diagnosticLanguage;
  }
};
var hr = v(require("vscode"));
ve();
le();
var Xo = class i extends A {
  constructor(e) {
    super();
    this.context = e;
    this._logLevel = this._register(new br("tsserver.log", "off", {
      fallbackSection: "typescript"
    })), this._register(this._logLevel.onDidChange(() => {
      this.context.globalState.update(i.logLevelChangedStorageKey, new Date());
    })), this.shouldNotifyExtendedLogging() && this.notifyExtendedLogging();
  }
  static {
    this.logLevelChangedStorageKey = "typescript.tsserver.logLevelChanged";
  }
  static {
    this.doNotPromptLogLevelStorageKey = "typescript.tsserver.doNotPromptLogLevel";
  }
  get logLevel() {
    return Rt.fromString(this._logLevel.getValue());
  }
  get lastLogLevelChange() {
    let e = this.context.globalState.get(i.logLevelChangedStorageKey);
    if (e) {
      let r = new Date(e);
      if (r instanceof Date && !isNaN(r.valueOf())) return r;
    }
  }
  get doNotPrompt() {
    return this.context.globalState.get(i.doNotPromptLogLevelStorageKey) || !1;
  }
  shouldNotifyExtendedLogging() {
    let e = this.lastLogLevelChange ? new Date(this.lastLogLevelChange).valueOf() : 0,
      r = new Date(e + 864e5 * 7);
    return !this.doNotPrompt && this.logLevel !== 0 && r.valueOf() < Date.now();
  }
  notifyExtendedLogging() {
    let e;
    (o => (o[o.DisableLogging = 0] = "DisableLogging", o[o.DoNotShowAgain = 1] = "DoNotShowAgain"))(e ||= {}), hr.window.showInformationMessage(hr.l10n.t("TS Server logging is currently enabled which may impact performance."), {
      title: hr.l10n.t("Disable logging"),
      choice: 0
    }, {
      title: hr.l10n.t("Don't show again"),
      choice: 1
    }).then(r => {
      if (r) {
        if (r.choice === 0) return hr.workspace.getConfiguration().update(`${Ke}.tsserver.log`, "off", !0);
        if (r.choice === 1) return this.context.globalState.update(i.doNotPromptLogLevelStorageKey, !0);
      }
    });
  }
};
Oa();
Je();
te();
var dg = v(require("path")),
  pg = v(ig()),
  T = v(require("vscode"));
yt();
eo();
var es = class {
  constructor(t, e) {
    this.reporter = t;
    this.clientVersionDelegate = e;
  }
  logTelemetry(t, e = {}) {
    let r = this.reporter;
    r && (e.version = this.clientVersionDelegate(), r.postEventObj(t, e));
  }
  logTraceEvent(t, e, r) {
    let n = {
      point: t,
      traceId: e
    };
    r && (n.data = r), this.logTelemetry("typeScriptExtension.trace", n);
  }
};
var an = v(require("vscode"));
le();
var cn = class extends A {
  constructor(e, r = !1) {
    super();
    this.logger = e;
    this.forceLogging = r;
  }
  traceRequest(e, r, n, o) {
    (this.logger.logLevel === an.LogLevel.Trace || this.forceLogging) && this.trace(e, `Sending request: ${r.command} (${r.seq}). Response expected: ${n ? "yes" : "no"}. Current queue length: ${o}`, r.arguments);
  }
  traceResponse(e, r, n) {
    (this.logger.logLevel === an.LogLevel.Trace || this.forceLogging) && this.trace(e, `Response received: ${r.command} (${r.request_seq}). Request took ${Date.now() - n.queuingStartTime} ms. Success: ${r.success} ${r.success ? "" : ". Message: " + r.message}`, r.body);
  }
  traceRequestCompleted(e, r, n, o) {
    (this.logger.logLevel === an.LogLevel.Trace || this.forceLogging) && this.trace(e, `Async response received: ${r} (${n}). Request took ${Date.now() - o.queuingStartTime} ms.`);
  }
  traceEvent(e, r) {
    this.logger.logLevel === an.LogLevel.Trace && this.trace(e, `Event received: ${r.event} (${r.seq}).`, r.body);
  }
  trace(e, r, n) {
    this.logger[this.forceLogging ? "info" : "trace"](`<${e}> ${r}`, ...(n ? [JSON.stringify(n, null, 4)] : []));
  }
};
Qr();
xe();
var ce = v(require("vscode"));
yt();
lt();
te();
ae();
dt();
ve();
ci();
Ut();
le();
Zn();
xe();
function ng(i) {
  switch (i) {
    case kr:
      return "TS";
    case Wt:
      return "TSX";
    case tr:
      return "JS";
    case rr:
      return "JSX";
  }
}
var yc = class {
    constructor(t, e) {
      this.args = t;
      this.scriptKind = e;
      this.type = 0;
    }
  },
  Sc = class {
    constructor(t, e) {
      this.args = t;
      this.scriptKind = e;
      this.type = 1;
    }
  },
  bc = class {
    constructor(t) {
      this.args = t;
      this.type = 2;
    }
  },
  Cc = class {
    constructor(t, e, r) {
      this.client = t;
      this._pending = new Ge(e, {
        onCaseInsensitiveFileSystem: r
      });
    }
    open(t, e) {
      this.updatePending(t, new Sc(e, e.scriptKindName));
    }
    close(t, e, r) {
      return this.updatePending(t, new yc(e, r));
    }
    change(t, e, r) {
      r.length && this.updatePending(t, new bc({
        fileName: e,
        textChanges: r.map(n => ({
          newText: n.text,
          start: N.toLocation(n.range.start),
          end: N.toLocation(n.range.end)
        })).reverse()
      }));
    }
    reset() {
      this._pending.clear();
    }
    beforeCommand(t) {
      t !== "updateOpen" && this.flush();
    }
    flush() {
      if (this._pending.size > 0) {
        let t = [],
          e = [],
          r = [];
        for (let n of this._pending.values()) switch (n.type) {
          case 2:
            r.push(n.args);
            break;
          case 1:
            e.push(n.args);
            break;
          case 0:
            t.push(n.args);
            break;
        }
        this.client.execute("updateOpen", {
          changedFiles: r,
          closedFiles: t,
          openFiles: e
        }, Te, {
          nonRecoverable: !0
        }), this._pending.clear();
      }
    }
    updatePending(t, e) {
      switch (e.type) {
        case 0:
          {
            let r = this._pending.get(t);
            switch (r?.type) {
              case 1:
                if (r.scriptKind === e.scriptKind) return this._pending.delete(t), !1;
            }
            break;
          }
      }
      return this._pending.has(t) && this.flush(), this._pending.set(t, e), !0;
    }
  },
  Tc = class {
    constructor(t, e, r, n) {
      this.document = t;
      this.filepath = e;
      this.client = r;
      this.synchronizer = n;
      this.state = 0;
    }
    open() {
      let t = {
          file: this.filepath,
          fileContent: this.document.getText(),
          projectRootPath: this.getProjectRootPath(this.document.uri)
        },
        e = ng(this.document.languageId);
      e && (t.scriptKindName = e);
      let r = this.client.pluginManager.plugins.filter(n => n.languages.indexOf(this.document.languageId) >= 0);
      r.length && (t.plugins = r.map(n => n.name)), this.synchronizer.open(this.resource, t), this.state = 1;
    }
    getProjectRootPath(t) {
      let e = this.client.getWorkspaceRootForResource(t);
      if (!e && ce.workspace.workspaceFolders) {
        for (let r of Array.from(ce.workspace.workspaceFolders).sort((n, o) => n.uri.path.length - o.uri.path.length)) if (r.uri.scheme === t.scheme && r.uri.authority === t.authority) {
          e = r.uri;
          break;
        }
      }
      if (e) {
        let r = this.client.toTsFilePath(e);
        return r?.startsWith(hi) ? void 0 : r;
      }
      return Ui(t, gp, ii) ? "/" : void 0;
    }
    get resource() {
      return this.document.uri;
    }
    get lineCount() {
      return this.document.lineCount;
    }
    get languageId() {
      return this.document.languageId;
    }
    close() {
      return this.state !== 1 ? (this.state = 2, !1) : (this.state = 2, this.synchronizer.close(this.resource, this.filepath, ng(this.document.languageId)));
    }
    onContentChanged(t) {
      this.state !== 1 && console.error(`Unexpected buffer state: ${this.state}`), this.synchronizer.change(this.resource, this.filepath, t);
    }
  },
  Pc = class extends Ge {
    getForPath(t) {
      return this.get(ce.Uri.file(t));
    }
    get allBuffers() {
      return this.values();
    }
  },
  xc = class extends Ge {
    getOrderedFileSet() {
      let t = Array.from(this.entries()).sort((r, n) => r.value - n.value).map(r => r.resource),
        e = new Ge(this._normalizePath, this.config);
      for (let r of t) e.set(r, void 0);
      return e;
    }
  },
  wc = class i {
    constructor(t, e, r) {
      this.client = t;
      this.files = e;
      this._done = !1;
      this._token = new ce.CancellationTokenSource();
      if (!this.isErrorReportingEnabled()) {
        this._done = !0, ur(r);
        return;
      }
      let n = this.client.apiVersion.gte(_.v440),
        o = Array.from(e.entries()).filter(a => n || t.hasCapabilityForResource(a.resource, 2)),
        s = ke(o.map(a => t.toTsFilePath(a.resource)));
      if (!s.length) this._done = !0, ur(r);else {
        let a;
        if (this.areProjectDiagnosticsEnabled()) a = t.executeAsync("geterrForProject", {
          delay: 0,
          file: s[0]
        }, this._token.token);else {
          let c;
          this.areRegionDiagnosticsEnabled() ? c = ke(o.map(l => {
            let d = t.toTsFilePath(l.resource),
              p = l.value;
            return d && p ? M.toFileRangesRequestArgs(d, p) : d;
          })) : c = s, a = t.executeAsync("geterr", {
            delay: 0,
            files: c
          }, this._token.token);
        }
        a.finally(() => {
          this._done || (this._done = !0, r());
        });
      }
    }
    static executeGetErrRequest(t, e, r) {
      return new i(t, e, r);
    }
    isErrorReportingEnabled() {
      return this.client.apiVersion.gte(_.v440) ? !0 : this.client.capabilities.has(2);
    }
    areProjectDiagnosticsEnabled() {
      return this.client.configuration.enableProjectDiagnostics && this.client.capabilities.has(2);
    }
    areRegionDiagnosticsEnabled() {
      return this.client.apiVersion.gte(_.v560);
    }
    cancel() {
      this._done || this._token.cancel(), this._token.dispose();
    }
  },
  Rc = class extends A {
    constructor(e, r) {
      super();
      this._onDidChange = this._register(new ce.EventEmitter());
      this.onDidChange = this._onDidChange.event;
      this._tabResources = new Ge(e, r);
      for (let n of ce.window.tabGroups.all) for (let o of n.tabs) this.add(o);
      this._register(ce.window.tabGroups.onDidChangeTabs(n => {
        let o = n.closed.flatMap(a => this.delete(a)),
          s = n.opened.flatMap(a => this.add(a));
        (o.length || s.length) && this._onDidChange.fire({
          closed: o,
          opened: s
        });
      }));
    }
    has(e) {
      if (e.scheme === fa) {
        let n = ce.workspace.notebookDocuments.find(o => o.getCells().some(s => s.document.uri.toString() === e.toString()));
        return !!n && this.has(n.uri);
      }
      let r = this._tabResources.get(e);
      return !!r && r.tabs.size > 0;
    }
    add(e) {
      let r = [];
      for (let n of this.getResourcesForTab(e)) {
        let o = this._tabResources.get(n);
        o ? o.tabs.add(e) : (this._tabResources.set(n, {
          tabs: new Set([e])
        }), r.push(n));
      }
      return r;
    }
    delete(e) {
      let r = [];
      for (let n of this.getResourcesForTab(e)) {
        let o = this._tabResources.get(n);
        o && (o.tabs.delete(e), o.tabs.size === 0 && (this._tabResources.delete(n), r.push(n)));
      }
      return r;
    }
    getResourcesForTab(e) {
      return e.input instanceof ce.TabInputText ? [e.input.uri] : e.input instanceof ce.TabInputTextDiff ? [e.input.original, e.input.modified] : e.input instanceof ce.TabInputNotebook ? [e.input.uri] : [];
    }
  },
  ln = class extends A {
    constructor(e, r, n) {
      super();
      this.listening = !1;
      this._onDelete = this._register(new ce.EventEmitter());
      this.onDelete = this._onDelete.event;
      this._onWillChange = this._register(new ce.EventEmitter());
      this.onWillChange = this._onWillChange.event;
      this.client = e, this.modeIds = new Set(r), this._validate = this._register(new gt("validate.enabled", !0, {
        fallbackSubSectionNameOverride: "validate.enable"
      })), this.diagnosticDelayer = new ai(300);
      let o = s => this.client.toTsFilePath(s);
      this.syncedBuffers = new Pc(o, {
        onCaseInsensitiveFileSystem: n
      }), this.pendingDiagnostics = new xc(o, {
        onCaseInsensitiveFileSystem: n
      }), this.synchronizer = new Cc(e, o, n), this._tabResources = this._register(new Rc(o, {
        onCaseInsensitiveFileSystem: n
      })), this._register(this._tabResources.onDidChange(s => {
        if (!this.client.configuration.enableProjectDiagnostics) {
          for (let a of s.closed) this.syncedBuffers.get(a) && (this.pendingDiagnostics.delete(a), this.pendingGetErr?.files.delete(a));
          for (let a of s.opened) {
            let c = this.syncedBuffers.get(a);
            c && this.requestDiagnostic(c);
          }
        }
      })), this._register(this._validate.onDidChange(() => this.requestAllDiagnostics()));
    }
    listen() {
      this.listening || (this.listening = !0, ce.workspace.onDidOpenTextDocument(this.openTextDocument, this, this._disposables), ce.workspace.onDidCloseTextDocument(this.onDidCloseTextDocument, this, this._disposables), ce.workspace.onDidChangeTextDocument(this.onDidChangeTextDocument, this, this._disposables), ce.window.onDidChangeVisibleTextEditors(e => {
        for (let {
          document: r
        } of e) {
          let n = this.syncedBuffers.get(r.uri);
          n && this.requestDiagnostic(n);
        }
      }, this, this._disposables), ce.workspace.textDocuments.forEach(this.openTextDocument, this));
    }
    handles(e) {
      return this.syncedBuffers.has(e);
    }
    ensureHasBuffer(e) {
      if (this.syncedBuffers.has(e)) return !0;
      let r = ce.workspace.textDocuments.find(n => n.uri.toString() === e.toString());
      return r ? this.openTextDocument(r) : !1;
    }
    toVsCodeResource(e) {
      let r = this.client.toTsFilePath(e);
      for (let n of this.syncedBuffers.allBuffers) if (n.filepath === r) return n.resource;
      return e;
    }
    toResource(e) {
      let r = this.syncedBuffers.getForPath(e);
      return r ? r.resource : ce.Uri.file(e);
    }
    reset() {
      this.pendingGetErr?.cancel(), this.pendingDiagnostics.clear(), this.synchronizer.reset();
    }
    reinitialize() {
      this.reset();
      for (let e of this.syncedBuffers.allBuffers) e.open();
    }
    openTextDocument(e) {
      if (!this.modeIds.has(e.languageId)) return !1;
      let r = e.uri,
        n = this.client.toTsFilePath(r);
      if (!n) return !1;
      if (this.syncedBuffers.has(r)) return !0;
      let o = new Tc(e, n, this.client, this.synchronizer);
      return this.syncedBuffers.set(r, o), o.open(), this.requestDiagnostic(o), !0;
    }
    closeResource(e) {
      let r = this.syncedBuffers.get(e);
      if (!r) return;
      this.pendingDiagnostics.delete(e), this.pendingGetErr?.files.delete(e), this.syncedBuffers.delete(e);
      let n = r.close();
      this._onDelete.fire(e), n && this.requestAllDiagnostics();
    }
    interruptGetErr(e) {
      if (!this.pendingGetErr || this.client.configuration.enableProjectDiagnostics) return e();
      this.pendingGetErr.cancel(), this.pendingGetErr = void 0;
      let r = e();
      return this.triggerDiagnostics(), r;
    }
    beforeCommand(e) {
      this.synchronizer.beforeCommand(e);
    }
    lineCount(e) {
      return this.syncedBuffers.get(e)?.lineCount;
    }
    onDidCloseTextDocument(e) {
      this.closeResource(e.uri);
    }
    onDidChangeTextDocument(e) {
      let r = this.syncedBuffers.get(e.document.uri);
      if (!r) return;
      this._onWillChange.fire(r.resource), r.onContentChanged(e.contentChanges), !this.requestDiagnostic(r) && this.pendingGetErr && (this.pendingGetErr.cancel(), this.pendingGetErr = void 0, this.triggerDiagnostics());
    }
    requestAllDiagnostics() {
      for (let e of this.syncedBuffers.allBuffers) this.shouldValidate(e) && this.pendingDiagnostics.set(e.resource, Date.now());
      this.triggerDiagnostics();
    }
    getErr(e) {
      let r = e.filter(n => this.handles(n));
      if (r.length) {
        for (let n of r) this.pendingDiagnostics.set(n, Date.now());
        this.triggerDiagnostics();
      }
    }
    triggerDiagnostics(e = 200) {
      this.diagnosticDelayer.trigger(() => {
        this.sendPendingDiagnostics();
      }, e);
    }
    requestDiagnostic(e) {
      if (!this.shouldValidate(e)) return !1;
      this.pendingDiagnostics.set(e.resource, Date.now());
      let r = Math.min(Math.max(Math.ceil(e.lineCount / 20), 300), 800);
      return this.triggerDiagnostics(r), !0;
    }
    hasPendingDiagnostics(e) {
      return this.pendingDiagnostics.has(e);
    }
    sendPendingDiagnostics() {
      let e = this.pendingDiagnostics.getOrderedFileSet();
      if (this.pendingGetErr) {
        this.pendingGetErr.cancel();
        for (let {
          resource: r
        } of this.pendingGetErr.files.entries()) this.syncedBuffers.get(r) && e.set(r, void 0);
        this.pendingGetErr = void 0;
      }
      for (let r of this.syncedBuffers.values()) {
        let o = ce.window.visibleTextEditors.filter(s => s.document.uri.toString() === r.resource.toString()).flatMap(s => s.visibleRanges);
        e.set(r.resource, o.length ? o : void 0);
      }
      for (let {
        resource: r
      } of e.entries()) {
        let n = this.syncedBuffers.get(r);
        n && !this.shouldValidate(n) && e.delete(r);
      }
      if (e.size) {
        let r = this.pendingGetErr = wc.executeGetErrRequest(this.client, e, () => {
          this.pendingGetErr === r && (this.pendingGetErr = void 0);
        });
      }
      this.pendingDiagnostics.clear();
    }
    shouldValidate(e) {
      return Ui(e.resource, ii) || !this.client.configuration.enableProjectDiagnostics && !this._tabResources.has(e.resource) ? !1 : this._validate.getValue(e.document);
    }
  };
var nt = v(require("vscode"));
ci();
le();
var og = "typescript.useWorkspaceNode",
  sg = "typescript.lastKnownWorkspaceNode",
  ts = class extends A {
    constructor(e, r) {
      super();
      this.configuration = e;
      this.workspaceState = r;
      this._onDidPickNewVersion = this._register(new nt.EventEmitter());
      this.onDidPickNewVersion = this._onDidPickNewVersion.event;
      if (this._currentVersion = this.configuration.globalNodePath || void 0, nt.workspace.isTrusted) {
        let n = this.configuration.localNodePath;
        if (n) {
          let o = this.canUseWorkspaceNode(n);
          o === void 0 ? ur(() => {
            this.promptAndSetWorkspaceNode();
          }) : o && (this._currentVersion = n);
        }
      } else this._disposables.push(nt.workspace.onDidGrantWorkspaceTrust(() => {
        let n = this.configuration.localNodePath;
        if (n) {
          let o = this.canUseWorkspaceNode(n);
          o === void 0 ? ur(() => {
            this.promptAndSetWorkspaceNode();
          }) : o && this.updateActiveVersion(n);
        }
      }));
    }
    get currentVersion() {
      return this._currentVersion;
    }
    async resetWorkspaceNodeChoice() {
      await this.promptAndSetWorkspaceNode({
        force: !0
      });
    }
    async updateConfiguration(e) {
      let r = this.configuration;
      this.configuration = e, (r.globalNodePath !== e.globalNodePath || r.localNodePath !== e.localNodePath) && (await this.computeNewVersion());
    }
    async computeNewVersion() {
      let e = this.configuration.globalNodePath || void 0,
        r = this.configuration.localNodePath;
      if (nt.workspace.isTrusted && r) {
        let n = this.canUseWorkspaceNode(r);
        n === void 0 ? e = (await this.promptUseWorkspaceNode()) || e : n && (e = r);
      }
      this.updateActiveVersion(e);
    }
    async promptUseWorkspaceNode({
      force: e
    } = {}) {
      let r = this.configuration.localNodePath;
      if (r === null) throw new Error("Could not prompt to use workspace Node installation because no workspace Node installation is specified");
      let n = nt.l10n.t("Yes"),
        o = nt.l10n.t("No"),
        s = nt.l10n.t("Not now"),
        a = await nt.window.showInformationMessage(nt.l10n.t("This workspace wants to use the Node installation at '{0}' to run TS Server. Would you like to use it?", r), {
          modal: e
        }, n, o, s),
        c;
      switch (a) {
        case n:
          await this.setUseWorkspaceNodeState(!0, r), c = r;
          break;
        case o:
          await this.setUseWorkspaceNodeState(!1, r);
          break;
        case s:
          await this.setUseWorkspaceNodeState(void 0, r);
          break;
      }
      return c;
    }
    async promptAndSetWorkspaceNode({
      force: e
    } = {}) {
      let r = await this.promptUseWorkspaceNode({
        force: e
      });
      r !== void 0 && this.updateActiveVersion(r);
    }
    updateActiveVersion(e) {
      let r = this.currentVersion;
      this._currentVersion = e, r !== e && this._onDidPickNewVersion.fire();
    }
    canUseWorkspaceNode(e) {
      if (this.workspaceState.get(sg) === e) return this.workspaceState.get(og);
    }
    async setUseWorkspaceNodeState(e, r) {
      await this.workspaceState.update(sg, r), await this.workspaceState.update(og, e);
    }
  };
var is = v(require("path")),
  ag = v(require("vscode"));
var rs = class {
  constructor(t) {
    this.configuration = t;
  }
  updateConfiguration(t) {
    this.configuration = t;
  }
  getPluginPaths() {
    let t = [];
    for (let e of this.configuration.tsServerPluginPaths) t.push(...this.resolvePluginPath(e));
    return t;
  }
  resolvePluginPath(t) {
    if (is.isAbsolute(t)) return [t];
    let e = or.asAbsoluteWorkspacePath(t);
    return e !== void 0 ? [e] : (ag.workspace.workspaceFolders || []).map(r => is.join(r.uri.fsPath, t));
  }
};
Je();
wa();
var vr = v(require("vscode"));
ae();
ri();
xe();
Bi();
fr();
var ns = class i {
  constructor(t, e, r, n, o, s, a, c, l) {
    this._versionProvider = t;
    this._versionManager = e;
    this._nodeVersionManager = r;
    this._logDirectoryProvider = n;
    this._pluginPathsProvider = o;
    this._logger = s;
    this._telemetryReporter = a;
    this._tracer = c;
    this._factory = l;
  }
  static {
    this.tsServerLogOutputChannel = new Ne(() => vr.window.createOutputChannel(vr.l10n.t("TypeScript Server Log")));
  }
  spawn(t, e, r, n, o, s) {
    let a,
      c = this.getCompositeServerType(t, e, r),
      l = this.shouldUseSeparateDiagnosticsServer(r);
    switch (c) {
      case 1:
      case 2:
        {
          let d = !l && c === 2;
          a = new fo({
            syntax: this.spawnTsServer("syntax", t, r, n, o),
            semantic: this.spawnTsServer("semantic", t, r, n, o)
          }, s, d);
          break;
        }
      case 0:
        {
          a = this.spawnTsServer("main", t, r, n, o);
          break;
        }
      case 3:
        {
          a = this.spawnTsServer("syntax", t, r, n, o);
          break;
        }
    }
    return l ? new uo({
      getErr: this.spawnTsServer("diagnostics", t, r, n, o),
      primary: a
    }, s) : a;
  }
  getCompositeServerType(t, e, r) {
    if (!e.has(2)) return 3;
    switch (r.useSyntaxServer) {
      case 1:
        return 3;
      case 0:
        return 0;
      case 2:
        return t.apiVersion?.gte(_.v400) ? 2 : 1;
    }
  }
  shouldUseSeparateDiagnosticsServer(t) {
    return t.enableProjectDiagnostics;
  }
  spawnTsServer(t, e, r, n, o) {
    let s = e.apiVersion || _.defaultVersion,
      a = o.create(t, this._tracer),
      {
        args: c,
        tsServerLog: l,
        tsServerTraceDirectory: d
      } = this.getTsServerArgs(t, r, e, s, n, a.cancellationPipeName);
    i.isLoggingEnabled(r) && (l?.type === "file" ? this._logger.info(`<${t}> Log file: ${l.uri.fsPath}`) : l?.type === "output" ? this._logger.info(`<${t}> Logging to output`) : this._logger.error(`<${t}> Could not create TS Server log`)), r.enableTsServerTracing && (d ? this._logger.info(`<${t}> Trace directory: ${d.fsPath}`) : this._logger.error(`<${t}> Could not create trace directory`)), this._logger.info(`<${t}> Forking...`);
    let p = this._factory.fork(e, c, t, r, this._versionManager, this._nodeVersionManager, l);
    return this._logger.info(`<${t}> Starting...`), new lo(t, this.kindToServerType(t), p, l, a, e, this._telemetryReporter, this._tracer);
  }
  kindToServerType(t) {
    switch (t) {
      case "syntax":
        return "syntax";
      case "main":
      case "semantic":
      case "diagnostics":
      default:
        return "semantic";
    }
  }
  getTsServerArgs(t, e, r, n, o, s) {
    let a = [],
      c,
      l;
    if (t === "syntax" && (n.gte(_.v401) ? a.push("--serverMode", "partialSemantic") : a.push("--syntaxOnly")), a.push("--useInferredProjectPerProjectRoot"), (e.disableAutomaticTypeAcquisition || t === "syntax" || t === "diagnostics") && a.push("--disableAutomaticTypingAcquisition"), (t === "semantic" || t === "main") && a.push("--enableTelemetry"), s && a.push("--cancellationPipeName", s + "*"), i.isLoggingEnabled(e)) if (je()) a.push("--logVerbosity", Rt.toString(e.tsServerLogLevel)), c = {
      type: "output",
      output: i.tsServerLogOutputChannel.value
    };else {
      let h = this._logDirectoryProvider.getNewLogDirectory();
      if (h) {
        let w = vr.Uri.joinPath(h, "tsserver.log");
        c = {
          type: "file",
          uri: w
        }, a.push("--logVerbosity", Rt.toString(e.tsServerLogLevel)), a.push("--logFile", w.fsPath);
      }
    }
    e.enableTsServerTracing && !je() && (l = this._logDirectoryProvider.getNewLogDirectory(), l && a.push("--traceDirectory", `"${l.fsPath}"`));
    let d = je() ? [] : this._pluginPathsProvider.getPluginPaths();
    if (o.plugins.length) {
      a.push("--globalPlugins", o.plugins.map(w => w.name).join(","));
      let h = r.path === this._versionProvider.defaultVersion.path;
      for (let w of o.plugins) (h || w.enableForWorkspaceTypeScriptVersions) && d.push(je() ? w.uri.toString() : w.uri.fsPath);
    }
    d.length !== 0 && a.push("--pluginProbeLocations", d.join(",")), e.npmLocation && !je() && a.push("--npmLocation", `"${e.npmLocation}"`), a.push("--locale", i.getTsLocale(e)), a.push("--noGetErrOnBackgroundUpdate");
    let p = e.useVsCodeWatcher,
      u = n.isYarnPnp();
    return n.gte(_.v544) && p && !u ? a.push("--canUseWatchEvents") : p ? u && this._logger.info(`<${t}> Falling back to legacy node.js based file watching because of Yarn PnP.`) : this._logger.info(`<${t}> Falling back to legacy node.js based file watching because of user settings.`), a.push("--validateDefaultNpmLocation"), cr() && a.push("--enableProjectWideIntelliSenseOnWeb"), {
      args: a,
      tsServerLog: c,
      tsServerTraceDirectory: l
    };
  }
  static isLoggingEnabled(t) {
    return t.tsServerLogLevel !== 0;
  }
  static getTsLocale(t) {
    return t.locale ? t.locale : vr.env.language;
  }
};
var se = v(require("vscode"));
ve();
ci();
le();