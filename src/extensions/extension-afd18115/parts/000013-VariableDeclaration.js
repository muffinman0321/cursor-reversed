var cs = class extends A {
  constructor(e, r, n) {
    super();
    this._client = e;
    this._activeTextEditorManager = n;
    this.openOpenConfigCommandId = "_typescript.openConfig";
    this.createOrOpenConfigCommandId = "_typescript.createOrOpenConfig";
    this._ready = !1;
    this._state = Ur.None;
    r.register({
      id: this.openOpenConfigCommandId,
      execute: async (...[o, s]) => {
        this._state.type === 2 ? await Zs(s, this._client, o, this._state.configFile) : this._state.type === 1 && (await qi(s, this._client, this._state.resource));
      }
    }), r.register({
      id: this.createOrOpenConfigCommandId,
      execute: async (...[o, s]) => {
        await Ni(this._client.apiVersion, s, o, this._client.configuration);
      }
    }), n.onDidChangeActiveJsTsEditor(this.updateStatus, this, this._disposables), this._client.onReady(() => {
      this._ready = !0, this.updateStatus();
    });
  }
  dispose() {
    super.dispose(), this._statusItem?.dispose();
  }
  async updateStatus() {
    let e = this._activeTextEditorManager.activeJsTsEditor?.document;
    if (!e || !wt(e)) {
      this.updateState(Ur.None);
      return;
    }
    if (!this._client.hasCapabilityForResource(e.uri, 2)) {
      this.updateState(Ur.SyntaxOnly);
      return;
    }
    let r = this._client.toOpenTsFilePath(e, {
      suppressAlertOnFailure: !0
    });
    if (!r) {
      this.updateState(Ur.None);
      return;
    }
    if (!this._ready) return;
    let n = Ir(e) ? 0 : 1,
      o = new Ur.Pending(e.uri, n);
    this.updateState(o);
    let s = await this._client.execute("projectInfo", {
      file: r,
      needFileNameList: !1
    }, o.cancellation.token);
    s.type === "response" && s.body && this._state === o && this.updateState(new Ur.Resolved(e.uri, n, s.body.configFileName));
  }
  updateState(e) {
    if (this._state !== e) switch (this._state.type === 1 && (this._state.cancellation.cancel(), this._state.cancellation.dispose()), this._state = e, this._state.type) {
      case 0:
        {
          this._statusItem?.dispose(), this._statusItem = void 0;
          break;
        }
      case 1:
        {
          let r = this.ensureStatusItem();
          r.severity = fe.LanguageStatusSeverity.Information, r.text = fe.l10n.t("Loading IntelliSense status"), r.detail = void 0, r.command = void 0, r.busy = !0;
          break;
        }
      case 2:
        {
          let r = this._state.projectType === 0 ? fe.l10n.t("No tsconfig") : fe.l10n.t("No jsconfig"),
            n = this._client.getWorkspaceRootForResource(this._state.resource);
          if (!n) {
            this._statusItem && (this._statusItem.text = r, this._statusItem.detail = fe.workspace.workspaceFolders ? fe.l10n.t("File is not part opened folders") : fe.l10n.t("No opened folders"), this._statusItem.busy = !1);
            return;
          }
          let o = this.ensureStatusItem();
          o.busy = !1, o.detail = void 0, o.severity = fe.LanguageStatusSeverity.Information, Rr(this._state.configFile) ? (o.text = r, o.detail = void 0, o.command = {
            command: this.createOrOpenConfigCommandId,
            title: this._state.projectType === 0 ? fe.l10n.t("Configure TSConfig") : fe.l10n.t("Configure JSConfig"),
            arguments: [n, this._state.projectType]
          }) : (o.text = fe.workspace.asRelativePath(this._state.configFile), o.detail = void 0, o.command = {
            command: this.openOpenConfigCommandId,
            title: fe.l10n.t("Open Config File"),
            arguments: [n, this._state.projectType]
          });
          break;
        }
      case 3:
        {
          let r = this.ensureStatusItem();
          r.severity = fe.LanguageStatusSeverity.Warning, r.text = fe.l10n.t("Partial mode"), r.detail = fe.l10n.t("Project wide IntelliSense not available"), r.busy = !1, r.command = {
            title: fe.l10n.t("Learn More"),
            command: "vscode.open",
            arguments: [fe.Uri.parse("https://aka.ms/vscode/jsts/partial-mode")]
          };
          break;
        }
    }
  }
  ensureStatusItem() {
    return this._statusItem || (this._statusItem = fe.languages.createLanguageStatusItem("typescript.projectStatus", On), this._statusItem.name = fe.l10n.t("JS/TS IntelliSense Status")), this._statusItem;
  }
};
var we = v(require("vscode"));
Qr();
var Dc = class {
  constructor(t) {
    this.telemetryReporter = t;
    this._item = we.window.createStatusBarItem("status.typescript.exclude", we.StatusBarAlignment.Right, 98), this._item.name = we.l10n.t("TypeScript: Configure Excludes"), this._item.command = "js.projectStatus.command";
  }
  getCurrentHint() {
    return this._currentHint;
  }
  hide() {
    this._item.hide();
  }
  show(t) {
    this._currentHint = {
      message: t ? we.l10n.t("To enable project-wide JavaScript/TypeScript language features, exclude folders with many files, like: {0}", t) : we.l10n.t("To enable project-wide JavaScript/TypeScript language features, exclude large folders with source files that you do not work on.")
    }, this._item.tooltip = this._currentHint.message, this._item.text = we.l10n.t("Configure Excludes"), this._item.tooltip = we.l10n.t("To enable project-wide JavaScript/TypeScript language features, exclude large folders with source files that you do not work on."), this._item.color = "#A5DF3B", this._item.show(), this.telemetryReporter.logTelemetry("js.hintProjectExcludes");
  }
};
function kb(i, t) {
  return t.onProjectLanguageServiceStateChanged(e => {
    if (e.languageServiceEnabled) i.hide();else {
      i.show();
      let r = e.projectName;
      r && (i.configFileName = r, we.window.showWarningMessage(i.getCurrentHint().message, {
        title: we.l10n.t("Configure Excludes"),
        index: 0
      }).then(n => {
        n?.index === 0 && ug(t, r);
      }));
    }
  });
}
function ug(i, t) {
  if (!Rr(t)) we.workspace.openTextDocument(t).then(we.window.showTextDocument);else {
    let e = i.getWorkspaceRootForResource(we.Uri.file(t));
    e && Ni(i.apiVersion, /tsconfig\.?.*\.json/.test(t) ? 0 : 1, e, i.configuration);
  }
}
function fg(i) {
  let t = [],
    e = new Dc(i.telemetryReporter);
  return t.push(we.commands.registerCommand("js.projectStatus.command", () => {
    e.configFileName && ug(i, e.configFileName);
    let {
      message: r
    } = e.getCurrentHint();
    return we.window.showInformationMessage(r);
  })), t.push(kb(e, i)), we.Disposable.from(...t);
}
var Tt = v(require("vscode"));
ve();
le();
var gg = 30 * 1e3,
  pn = class extends A {
    constructor(e) {
      super();
      this._acquiringTypings = new Map();
      this._client = e, this._register(this._client.onDidBeginInstallTypings(r => this.onBeginInstallTypings(r.eventId))), this._register(this._client.onDidEndInstallTypings(r => this.onEndInstallTypings(r.eventId)));
    }
    dispose() {
      super.dispose();
      for (let e of this._acquiringTypings.values()) clearTimeout(e);
    }
    get isAcquiringTypings() {
      return Object.keys(this._acquiringTypings).length > 0;
    }
    onBeginInstallTypings(e) {
      this._acquiringTypings.has(e) || this._acquiringTypings.set(e, setTimeout(() => {
        this.onEndInstallTypings(e);
      }, gg));
    }
    onEndInstallTypings(e) {
      let r = this._acquiringTypings.get(e);
      r && clearTimeout(r), this._acquiringTypings.delete(e);
    }
  },
  ls = class extends A {
    constructor(e) {
      super();
      this._promises = new Map();
      this._register(e.onDidBeginInstallTypings(r => this._onBegin(r.eventId))), this._register(e.onDidEndInstallTypings(r => this._onEndOrTimeout(r.eventId))), this._register(e.onTypesInstallerInitializationFailed(r => this.onTypesInstallerInitializationFailed()));
    }
    dispose() {
      super.dispose(), this._promises.forEach(e => e());
    }
    _onBegin(e) {
      let r = setTimeout(() => this._onEndOrTimeout(e), gg),
        n = new Promise(o => {
          this._promises.set(e, () => {
            clearTimeout(r), o();
          });
        });
      Tt.window.withProgress({
        location: Tt.ProgressLocation.Window,
        title: Tt.l10n.t("Fetching data for better TypeScript IntelliSense")
      }, () => n);
    }
    _onEndOrTimeout(e) {
      let r = this._promises.get(e);
      r && (this._promises.delete(e), r());
    }
    async onTypesInstallerInitializationFailed() {
      if (y("tsserver.checkNpmIsInstalled", !0, {
        fallbackSection: "typescript",
        fallbackSubSectionNameOverride: "check.npmIsInstalled"
      })) {
        let e = {
          title: Tt.l10n.t("Don't Show Again")
        };
        (await Tt.window.showWarningMessage(Tt.l10n.t("Could not install typings files for JavaScript language features. Please ensure that NPM is installed, or configure 'js/ts.tsserver.npm.path' in your user settings. Alternatively, check the [documentation]({0}) to learn more.", "https://go.microsoft.com/fwlink/?linkid=847635"), e)) === e && Tt.workspace.getConfiguration("js/ts").update("tsserver.checkNpmIsInstalled", !1, !0);
      }
    }
  };
var vi = v(require("vscode"));
lt();
le();
var ds = class extends A {
  constructor(e) {
    super();
    this._client = e;
    this._statusItem = this._register(vi.languages.createLanguageStatusItem("typescript.version", On)), this._statusItem.name = vi.l10n.t("TypeScript Version"), this._statusItem.detail = vi.l10n.t("TypeScript version"), this._register(this._client.onTsServerStarted(({
      version: r
    }) => this.onDidChangeTypeScriptVersion(r)));
  }
  onDidChangeTypeScriptVersion(e) {
    this._statusItem.text = e.displayName, this._statusItem.command = {
      command: Zr.id,
      title: vi.l10n.t("Select Version"),
      tooltip: e.path
    };
  }
};
dt();
le();
var Fb = new Set([...ko, ...Zp, ...eu, ...Io, ...tu, ...ru, ...iu]),
  un = class extends A {
    constructor(e, r, n, o, s) {
      super();
      this.languages = [];
      this.languagePerId = new Map();
      this.reportStyleCheckAsWarnings = !0;
      this.commandManager = o.commandManager;
      let a = this.getAllModeIds(e, o.pluginManager);
      this.client = this._register(new dn(r, n, o, a)), this.client.onDiagnosticsReceived(({
        kind: c,
        resource: l,
        diagnostics: d,
        spans: p
      }) => {
        this.diagnosticsReceived(c, l, d, p);
      }, null, this._disposables), this.client.onConfigDiagnosticsReceived(c => this.configFileDiagnosticsReceived(c), null, this._disposables), this.client.onResendModelsRequested(() => this.populateService(), null, this._disposables), this._register(new ds(this.client)), this._register(new cs(this.client, o.commandManager, o.activeJsTsEditorTracker)), this._register(new ls(this.client)), this.typingsStatus = this._register(new pn(this.client)), this._register(fg(this.client)), this.fileConfigurationManager = this._register(new Wi(this.client, n));
      for (let c of e) {
        let l = new ui(this.client, c, this.commandManager, this.client.telemetryReporter, this.typingsStatus, this.fileConfigurationManager, s);
        this.languages.push(l), this._register(l), this.languagePerId.set(c.id, l);
      }
      Promise.resolve().then(() => (hg(), mg)).then(c => this._register(c.register(this.client, this.fileConfigurationManager, l => this.handles(l)))), Promise.resolve().then(() => (yg(), vg)).then(c => this._register(c.register(this.client, a))), this.client.ensureServiceStarted(), this.client.onReady(() => {
        let c = new Set();
        for (let l of o.pluginManager.plugins) if (l.configNamespace && l.languages.length) this.registerExtensionLanguageProvider({
          id: l.configNamespace,
          languageIds: Array.from(l.languages),
          diagnosticSource: "ts-plugin",
          diagnosticLanguage: 1,
          diagnosticOwner: "typescript",
          isExternal: !0,
          standardFileExtensions: []
        }, s);else for (let d of l.languages) c.add(d);
        c.size && this.registerExtensionLanguageProvider({
          id: "typescript-plugins",
          languageIds: Array.from(c.values()),
          diagnosticSource: "ts-plugin",
          diagnosticLanguage: 1,
          diagnosticOwner: "typescript",
          isExternal: !0,
          standardFileExtensions: []
        }, s);
      }), this.client.onTsServerStarted(() => {
        this.triggerAllDiagnostics();
      }), Ee.workspace.onDidChangeConfiguration(this.configurationChanged, this, this._disposables), this.configurationChanged(), this._register(new Xo(r));
    }
    registerExtensionLanguageProvider(e, r) {
      let n = new ui(this.client, e, this.commandManager, this.client.telemetryReporter, this.typingsStatus, this.fileConfigurationManager, r);
      this.languages.push(n), this._register(n), this.languagePerId.set(e.id, n);
    }
    getAllModeIds(e, r) {
      return [...e.map(n => n.languageIds), ...r.plugins.map(n => n.languages)].flat();
    }
    get serviceClient() {
      return this.client;
    }
    reloadProjects() {
      this.client.executeWithoutWaitingForResponse("reloadProjects", null), this.triggerAllDiagnostics();
    }
    async handles(e) {
      return (await this.findLanguage(e)) ? !0 : this.client.bufferSyncSupport.handles(e);
    }
    configurationChanged() {
      this.reportStyleCheckAsWarnings = y("reportStyleChecksAsWarnings", !0, {
        scope: null,
        fallbackSection: "typescript"
      });
    }
    async findLanguage(e) {
      try {
        for (let n of this.languages) if (n.handlesUri(e)) return n;
        let r = await Ee.workspace.openTextDocument(e);
        return this.languages.find(n => n.handlesDocument(r));
      } catch {
        return;
      }
    }
    triggerAllDiagnostics() {
      for (let e of this.languagePerId.values()) e.triggerAllDiagnostics();
    }
    populateService() {
      this.fileConfigurationManager.reset();
      for (let e of this.languagePerId.values()) e.reInitialize();
    }
    async diagnosticsReceived(e, r, n, o) {
      let s = await this.findLanguage(r);
      s && s.diagnosticsReceived(e, r, this.createMarkerDatas(n, s.diagnosticSource), o?.map(a => M.fromTextSpan(a)));
    }
    configFileDiagnosticsReceived(e) {
      let r = e.body;
      !r?.diagnostics || !r.configFile || this.findLanguage(this.client.toResource(r.configFile)).then(n => {
        n?.configFileDiagnosticsReceived(this.client.toResource(r.configFile), r.diagnostics.map(o => {
          let s = o.start && o.end ? M.fromTextSpan(o) : new Ee.Range(0, 0, 0, 1),
            a = new Ee.Diagnostic(s, o.text, this.getDiagnosticSeverity(o));
          return a.source = n.diagnosticSource, a;
        }));
      });
    }
    createMarkerDatas(e, r) {
      return e.map(n => this.tsDiagnosticToVsDiagnostic(n, r));
    }
    tsDiagnosticToVsDiagnostic(e, r) {
      let {
          start: n,
          end: o,
          text: s
        } = e,
        a = new Ee.Range(N.fromLocation(n), N.fromLocation(o)),
        c = new Ee.Diagnostic(a, s, this.getDiagnosticSeverity(e));
      c.source = e.source || r, e.code && (c.code = e.code);
      let l = e.relatedInformation;
      l && (c.relatedInformation = ke(l.map(u => {
        let h = u.span;
        if (h) return new Ee.DiagnosticRelatedInformation(_e.fromTextSpan(this.client.toResource(h.file), h), u.message);
      })));
      let d = [];
      e.reportsUnnecessary && d.push(Ee.DiagnosticTag.Unnecessary), e.reportsDeprecated && d.push(Ee.DiagnosticTag.Deprecated), c.tags = d.length ? d : void 0;
      let p = c;
      return p.reportUnnecessary = e.reportsUnnecessary, p.reportDeprecated = e.reportsDeprecated, p;
    }
    getDiagnosticSeverity(e) {
      if (this.reportStyleCheckAsWarnings && this.isStyleCheckDiagnostic(e.code) && e.category === Lr.error) return Ee.DiagnosticSeverity.Warning;
      switch (e.category) {
        case Lr.error:
          return Ee.DiagnosticSeverity.Error;
        case Lr.warning:
          return Ee.DiagnosticSeverity.Warning;
        case Lr.suggestion:
          return Ee.DiagnosticSeverity.Hint;
        default:
          return Ee.DiagnosticSeverity.Error;
      }
    }
    isStyleCheckDiagnostic(e) {
      return typeof e == "number" && Fb.has(e);
    }
  };
var Sg = v(require("vscode"));
yt();
ar();
lt();
le();
var fn = class i extends A {
  constructor(e) {
    super();
    this.isInManagedFileContext = !1;
    e.onDidChangeActiveJsTsEditor(this.onDidChangeActiveTextEditor, this, this._disposables), this.onDidChangeActiveTextEditor(e.activeJsTsEditor);
  }
  static {
    this.contextName = "typescript.isManagedFile";
  }
  dispose() {
    this.updateContext(!1), super.dispose();
  }
  onDidChangeActiveTextEditor(e) {
    e ? this.updateContext(this.isManagedFile(e)) : this.updateContext(!1);
  }
  updateContext(e) {
    e !== this.isInManagedFileContext && (Sg.commands.executeCommand("setContext", i.contextName, e), this.isInManagedFileContext = e);
  }
  isManagedFile(e) {
    return this.isManagedScriptFile(e) || this.isManagedConfigFile(e);
  }
  isManagedScriptFile(e) {
    return wt(e.document) && !Ar.has(e.document.uri.scheme);
  }
  isManagedConfigFile(e) {
    return ei(e.document.fileName);
  }
};
yt();
ar();
fr();
function bg(i, t, e, r) {
  return new Ne(() => new un(da, i, t, e, r));
}
function Cg(i, t, e, r = () => Promise.resolve()) {
  let n = [],
    o = [...da.map(l => l.languageIds), ...t.plugins.map(l => l.languages)].flat(),
    s = !1,
    a = l => !s && Lb(o, l) ? (s = !0, r().then(() => {
      i.value, n.push(new fn(e));
    }), !0) : !1;
  if (!gn.workspace.textDocuments.some(a)) {
    let l = gn.workspace.onDidOpenTextDocument(d => {
      a(d) && l.dispose();
    }, void 0, n);
  }
  return new gn.Disposable(() => {
    n.forEach(l => l.dispose());
  });
}
function Lb(i, t) {
  return (i.indexOf(t.languageId) >= 0 || ei(t.fileName)) && !Ar.has(t.uri.scheme);
}
var Tg = v(require("vscode"));
fr();
var ps = class {
  constructor() {
    this.output = new Ne(() => Tg.window.createOutputChannel("TypeScript", {
      log: !0
    }));
  }
  get logLevel() {
    return this.output.value.logLevel;
  }
  info(t, ...e) {
    this.output.value.info(t, ...e);
  }
  trace(t, ...e) {
    this.output.value.trace(t, ...e);
  }
  error(t, e) {
    e && e.message === "No content available." || this.output.value.error(t, ...(e ? [e] : []));
  }
};
var Rg = v(require("fs"));
var Pg = v(require("fs")),
  xg = v(require("os")),
  us = v(require("path"));
fr();
function wg(i) {
  let t = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"],
    e = "";
  for (let r = 0; r < i; r++) {
    let n = Math.floor(t.length * Math.random());
    e += t[n];
  }
  return e;
}
var Mb = new Ne(() => {
    let i = `vscode-typescript${process.platform !== "win32" && process.getuid ? process.getuid() : ""}`;
    return us.join(xg.tmpdir(), i);
  }),
  Lc = new Ne(() => {
    let i = us.join(Mb.value, wg(20));
    return Pg.mkdirSync(i, {
      recursive: !0
    }), i;
  });
function fs(i) {
  return us.join(Lc.value, `${i}-${wg(20)}.tmp`);
}
var Mc = class {
    constructor(t, e) {
      this._serverId = t;
      this._tracer = e;
      this.cancellationPipeName = fs("tscancellation");
    }
    tryCancelOngoingRequest(t) {
      if (!this.cancellationPipeName) return !1;
      this._tracer.trace(this._serverId, `TypeScript Server: trying to cancel ongoing request with sequence number ${t}`);
      try {
        Rg.writeFileSync(this.cancellationPipeName + t, "");
      } catch {}
      return !0;
    }
  },
  kg = new class {
    create(i, t) {
      return new Mc(i, t);
    }
  }();
var Si = v(require("fs")),
  Ig = v(require("path")),
  Eg = v(require("vscode"));
fr();
var gs = class {
  constructor(t) {
    this.context = t;
    this.logDirectory = new Ne(() => {
      try {
        let t = this.context.logPath;
        return Si.existsSync(t) || Si.mkdirSync(t), this.context.logPath;
      } catch {
        return;
      }
    });
  }
  getNewLogDirectory() {
    let t = this.logDirectory.value;
    if (t) try {
      return Eg.Uri.file(Si.mkdtempSync(Ig.join(t, "tsserver-log-")));
    } catch {
      return;
    }
  }
};
var bi = v(require("vscode"));
dt();
le();
var Dg;
(t => {
  function i(e, r) {
    return e.uri.toString() === r.uri.toString() && e.name === r.name && e.enableForWorkspaceTypeScriptVersions === r.enableForWorkspaceTypeScriptVersions && Kt(e.languages, r.languages);
  }
  t.equals = i;
})(Dg ||= {});
var ms = class extends A {
  constructor() {
    super();
    this._pluginConfigurations = new Map();
    this._onDidUpdatePlugins = this._register(new bi.EventEmitter());
    this.onDidChangePlugins = this._onDidUpdatePlugins.event;
    this._onDidUpdateConfig = this._register(new bi.EventEmitter());
    this.onDidUpdateConfig = this._onDidUpdateConfig.event;
    bi.extensions.onDidChange(() => {
      if (!this._plugins) return;
      let e = this.readPlugins();
      Kt(Array.from(this._plugins.values()).flat(), Array.from(e.values()).flat(), Dg.equals) || (this._plugins = e, this._onDidUpdatePlugins.fire(this));
    }, void 0, this._disposables);
  }
  get plugins() {
    return this._plugins ??= this.readPlugins(), Array.from(this._plugins.values()).flat();
  }
  setConfiguration(e, r) {
    this._pluginConfigurations.set(e, r), this._onDidUpdateConfig.fire({
      pluginId: e,
      config: r
    });
  }
  configurations() {
    return this._pluginConfigurations.entries();
  }
  readPlugins() {
    let e = new Map();
    for (let r of bi.extensions.all) {
      let n = r.packageJSON;
      if (n.contributes && Array.isArray(n.contributes.typescriptServerPlugins)) {
        let o = [];
        for (let s of n.contributes.typescriptServerPlugins) o.push({
          extension: r,
          name: s.name,
          enableForWorkspaceTypeScriptVersions: !!s.enableForWorkspaceTypeScriptVersions,
          uri: r.extensionUri,
          languages: Array.isArray(s.languages) ? s.languages : [],
          configNamespace: s.configNamespace
        });
        o.length && e.set(r.id, o);
      }
    }
    return e;
  }
};
var Ss = v(require("child_process")),
  _g = v(require("fs")),
  Fg = v(require("path")),
  Pt = v(require("vscode"));
le();
xe();
Bi();
var Oc = 8192,
  Nb = "Content-Length: ",
  Ag = Buffer.byteLength(Nb, "utf8"),
  qb = Buffer.from(" ", "utf8")[0],
  hs = Buffer.from("\r", "utf8")[0],
  vs = Buffer.from(`
`, "utf8")[0],
  Lg = 5e3,
  Mg = {
    seq: 0,
    type: "request",
    command: "exit"
  },
  Nc = class {
    constructor() {
      this.index = 0;
      this.buffer = Buffer.allocUnsafe(Oc);
    }
    append(t) {
      let e = null;
      if (Buffer.isBuffer(t) ? e = t : e = Buffer.from(t, "utf8"), this.buffer.length - this.index >= e.length) e.copy(this.buffer, this.index, 0, e.length);else {
        let r = (Math.ceil((this.index + e.length) / Oc) + 1) * Oc;
        this.index === 0 ? (this.buffer = Buffer.allocUnsafe(r), e.copy(this.buffer, 0, 0, e.length)) : this.buffer = Buffer.concat([this.buffer.slice(0, this.index), e], r);
      }
      this.index += e.length;
    }
    tryReadContentLength() {
      let t = -1,
        e = 0;
      for (; e < this.index && (this.buffer[e] === qb || this.buffer[e] === hs || this.buffer[e] === vs);) e++;
      if (this.index < e + Ag) return t;
      e += Ag;
      let r = e;
      for (; e < this.index && this.buffer[e] !== hs;) e++;
      if (e + 3 >= this.index || this.buffer[e + 1] !== vs || this.buffer[e + 2] !== hs || this.buffer[e + 3] !== vs) return t;
      let n = this.buffer.toString("utf8", r, e);
      return t = parseInt(n), this.buffer = this.buffer.slice(e + 4), this.index = this.index - (e + 4), t;
    }
    tryReadContent(t) {
      if (this.index < t) return null;
      let e = this.buffer.toString("utf8", 0, t),
        r = t;
      for (; r < this.index && (this.buffer[r] === hs || this.buffer[r] === vs);) r++;
      return this.buffer.copy(this.buffer, 0, r), this.index = this.index - r, e;
    }
  },
  qc = class extends A {
    constructor(e) {
      super();
      this.buffer = new Nc();
      this.nextMessageLength = -1;
      this._onError = this._register(new Pt.EventEmitter());
      this.onError = this._onError.event;
      this._onData = this._register(new Pt.EventEmitter());
      this.onData = this._onData.event;
      e.on("data", r => this.onLengthData(r));
    }
    onLengthData(e) {
      if (!this.isDisposed) try {
        for (this.buffer.append(e);;) {
          if (this.nextMessageLength === -1 && (this.nextMessageLength = this.buffer.tryReadContentLength(), this.nextMessageLength === -1)) return;
          let r = this.buffer.tryReadContent(this.nextMessageLength);
          if (r === null) return;
          this.nextMessageLength = -1;
          let n = JSON.parse(r);
          this._onData.fire(n);
        }
      } catch (r) {
        this._onError.fire(r);
      }
    }
  };
function Vb(i, t, e) {
  let r = Object.assign({}, i);
  return e || (r.ELECTRON_RUN_AS_NODE = "1"), r.NODE_PATH = Fg.join(t, "..", "..", ".."), r.PATH = r.PATH || process.env.PATH, r;
}
function jb(i, t) {
  let e = [],
    r = Ub(i);
  if (r) {
    let n = Og() ? "--inspect-brk" : "--inspect";
    e.push(`${n}=${r}`);
  }
  return t.maxTsServerMemory && e.push(`--max-old-space-size=${t.maxTsServerMemory}`), t.diagnosticDir && e.push(`--diagnostic-dir=${t.diagnosticDir}`), t.heapSnapshot > 0 && e.push(`--heapsnapshot-near-heap-limit=${t.heapSnapshot}`), t.heapProfile.enabled && (e.push("--heap-prof"), t.heapProfile.dir && e.push(`--heap-prof-dir=${t.heapProfile.dir}`), t.heapProfile.interval && e.push(`--heap-prof-interval=${t.heapProfile.interval}`)), e;
}
function Ub(i) {
  if (i === "syntax") return;
  let t = Og() || Wb();
  if (t) {
    let e = parseInt(t);
    if (!isNaN(e)) return e;
  }
}
function Wb() {
  return process.env[Pt.env.remoteName ? "TSS_REMOTE_DEBUG" : "TSS_DEBUG"];
}
function Og() {
  return process.env[Pt.env.remoteName ? "TSS_REMOTE_DEBUG_BRK" : "TSS_DEBUG_BRK"];
}
var Vc = class extends A {
    constructor(e, r) {
      super();
      this._process = e;
      this._useGracefulShutdown = r;
      this._isShuttingDown = !1;
      this._process.once("exit", () => this.clearKillTimeout());
    }
    write(e) {
      this._process.send(e);
    }
    onData(e) {
      this._process.on("message", e);
    }
    onExit(e) {
      this._process.on("exit", e);
    }
    onError(e) {
      this._process.on("error", e);
    }
    getPid() {
      return this._process.pid;
    }
    kill() {
      if (!this._useGracefulShutdown) {
        this._process.kill();
        return;
      }
      if (!this._isShuttingDown) {
        this._isShuttingDown = !0;
        try {
          this._process.send(Mg);
        } catch {
          this._process.kill();
          return;
        }
        this._killTimeout = setTimeout(() => this._process.kill(), Lg), this._killTimeout.unref?.();
      }
    }
    clearKillTimeout() {
      this._killTimeout && (clearTimeout(this._killTimeout), this._killTimeout = void 0);
    }
  },
  jc = class extends A {
    constructor(e, r) {
      super();
      this._process = e;
      this._useGracefulShutdown = r;
      this._isShuttingDown = !1;
      this._reader = this._register(new qc(this._process.stdout)), this._process.once("exit", () => this.clearKillTimeout());
    }
    write(e) {
      this._process.stdin.write(JSON.stringify(e) + `\r
`, "utf8");
    }
    onData(e) {
      this._reader.onData(e);
    }
    onExit(e) {
      this._process.on("exit", e);
    }
    onError(e) {
      this._process.on("error", e), this._reader.onError(e);
    }
    getPid() {
      return this._process.pid;
    }
    kill() {
      if (!this._useGracefulShutdown) {
        this._process.kill(), this._reader.dispose();
        return;
      }
      if (!this._isShuttingDown) {
        this._isShuttingDown = !0;
        try {
          this._process.stdin?.write(JSON.stringify(Mg) + `\r
`, "utf8"), this._process.stdin?.end();
        } catch {
          this._process.kill(), this._reader.dispose();
          return;
        }
        this._killTimeout = setTimeout(() => {
          this._process.kill(), this._reader.dispose();
        }, Lg), this._killTimeout.unref?.();
      }
    }
    clearKillTimeout() {
      this._killTimeout && (clearTimeout(this._killTimeout), this._killTimeout = void 0), this._reader.dispose();
    }
  },
  ys = class {
    fork(t, e, r, n, o, s, a) {
      let c = t.tsServerPath;
      _g.existsSync(c) || (Pt.window.showWarningMessage(Pt.l10n.t("The path {0} doesn't point to a valid tsserver install. Falling back to bundled TypeScript version.", c)), o.reset(), c = o.currentVersion.tsServerPath);
      let d = s.currentVersion,
        p = !1;
      if (!d && n.useBundledNode) {
        let Z = Pt.env.bundledNodePath?.();
        Z && (d = Z, p = !0);
      }
      let u = Vb(process.env, c, !!d);
      u.CURSOR_SPAWNED_BY_EXTENSION_ID = "vscode.typescript-language-features", u.CURSOR_SPAWN_CHAIN = "vscode.typescript-language-features";
      let h = [...e],
        w = jb(r, n),
        z = n.heapProfile.enabled,
        U = !d && t.apiVersion?.gte(_.v460);
      U && h.push("--useNodeIpc"), (U || p) && (u.VSCODE_PROCESS_TITLE = `tsserver[${t.displayName}]: ${r}`, w.push("-e", 'process.title = process.env["VSCODE_PROCESS_TITLE"]; require(process.argv[1])'));
      let X = d ? Ss.spawn(d, [...w, c, ...h], {
        windowsHide: !0,
        cwd: void 0,
        env: u
      }) : Ss.fork(c, h, {
        silent: !0,
        cwd: void 0,
        env: u,
        execArgv: w,
        stdio: U ? ["pipe", "pipe", "pipe", "ipc"] : void 0
      });
      return U ? new Vc(X, z) : new jc(X, z);
    }
  };
var Ci = v(require("fs")),
  Ue = v(require("path")),
  xt = v(require("vscode"));
xe();
var Ng = v(require("vscode"));
var Wr = class {
  constructor(t, e, r, n) {
    this.source = t;
    this.path = e;
    this.apiVersion = r;
    this._pathLabel = n;
  }
  get tsServerPath() {
    return this.path;
  }
  get pathLabel() {
    return this._pathLabel ?? this.path;
  }
  get isValid() {
    return this.apiVersion !== void 0;
  }
  eq(t) {
    return this.path !== t.path ? !1 : this.apiVersion === t.apiVersion ? !0 : !this.apiVersion || !t.apiVersion ? !1 : this.apiVersion.eq(t.apiVersion);
  }
  get displayName() {
    let t = this.apiVersion;
    return t ? t.displayName : Ng.l10n.t("Could not load the TypeScript version at this path");
  }
};
var bs = class i {
  constructor(t) {
    this.configuration = t;
  }
  updateConfiguration(t) {
    this.configuration = t;
  }
  get defaultVersion() {
    return this.globalVersion || this.bundledVersion;
  }
  get globalVersion() {
    if (this.configuration?.globalTsdk) {
      let t = this.loadVersionsFromSetting("user-setting", this.configuration.globalTsdk);
      if (t?.length) return t[0];
    }
    return this.contributedTsNextVersion;
  }
  get localVersion() {
    let t = this.localTsdkVersions;
    if (t?.length) return t[0];
    let e = this.localNodeModulesVersions;
    if (e?.length === 1) return e[0];
  }
  get localVersions() {
    let t = this.localTsdkVersions.concat(this.localNodeModulesVersions),
      e = new Set();
    return t.filter(r => e.has(r.path) ? !1 : (e.add(r.path), !0));
  }
  get bundledVersion() {
    let t = this.getContributedVersion("bundled", "vscode.typescript-language-features", ["..", "node_modules"]);
    if (t) return t;
    throw xt.window.showErrorMessage(xt.l10n.t("VS Code's tsserver was deleted by another application such as a misbehaving virus detection tool. Please reinstall VS Code.")), new Error("Could not find bundled tsserver.js");
  }
  get contributedTsNextVersion() {
    return this.getContributedVersion("ts-nightly-extension", "ms-vscode.vscode-typescript-next", ["node_modules"]);
  }
  getContributedVersion(t, e, r) {
    try {
      let n = xt.extensions.getExtension(e);
      if (n) {
        let o = Ue.join(n.extensionPath, ...r, "typescript", "lib", "tsserver.js"),
          s = new Wr(t, o, i.getApiVersion(o), "");
        if (s.isValid) return s;
      }
    } catch {}
  }
  get localTsdkVersions() {
    let t = this.configuration?.localTsdk;
    return t ? this.loadVersionsFromSetting("workspace-setting", t) : [];
  }
  loadVersionsFromSetting(t, e) {
    if (Ue.isAbsolute(e)) {
      let n = Ue.join(e, "tsserver.js");
      return [new Wr(t, n, i.getApiVersion(n), e)];
    }
    let r = or.asAbsoluteWorkspacePath(e);
    if (r !== void 0) {
      let n = Ue.join(r, "tsserver.js");
      return [new Wr(t, n, i.getApiVersion(n), e)];
    }
    return this.loadTypeScriptVersionsFromPath(t, e);
  }
  get localNodeModulesVersions() {
    return this.loadTypeScriptVersionsFromPath("node-modules", Ue.join("node_modules", "typescript", "lib")).filter(t => t.isValid);
  }
  loadTypeScriptVersionsFromPath(t, e) {
    if (!xt.workspace.workspaceFolders) return [];
    let r = [];
    for (let n of xt.workspace.workspaceFolders) {
      let o = e;
      xt.workspace.workspaceFolders.length > 1 && (o = Ue.join(n.name, e));
      let s = Ue.join(n.uri.fsPath, e, "tsserver.js");
      r.push(new Wr(t, s, i.getApiVersion(s), o));
    }
    return r;
  }
  static getApiVersion(t) {
    let e = i.getTypeScriptVersion(t);
    if (e) return e;
    let r = xt.workspace.getConfiguration().get("typescript.tsdk_version", void 0);
    if (r) return _.fromVersionString(r);
  }
  static getTypeScriptVersion(t) {
    if (!Ci.existsSync(t)) return;
    let e = t.split(Ue.sep);
    if (e.length <= 2) return;
    let n = e.slice(0, -2).join(Ue.sep),
      o = Ue.join(n, "package.json");
    if (Ci.existsSync(o) || Ue.basename(n) === "built" && (o = Ue.join(n, "..", "package.json")), !Ci.existsSync(o)) return;
    let s = Ci.readFileSync(o).toString(),
      a;
    try {
      a = JSON.parse(s);
    } catch {
      return;
    }
    if (a?.version) return a.version ? _.fromVersionString(a.version) : void 0;
  }
};
var De = v(require("vscode"));
ar();
lt();
le();
dt();
var Cs = class extends A {
  constructor() {
    super();
    this._onDidChangeActiveJsTsEditor = this._register(new De.EventEmitter());
    this.onDidChangeActiveJsTsEditor = this._onDidChangeActiveJsTsEditor.event;
    this._register(De.window.onDidChangeActiveTextEditor(e => this.update())), this._register(De.window.onDidChangeVisibleTextEditors(e => this.update())), this._register(De.window.tabGroups.onDidChangeTabGroups(e => this.update())), this.update();
  }
  get activeJsTsEditor() {
    return this._activeJsTsEditor;
  }
  update() {
    let n = this.getEditorCandidatesForActiveTab().filter(o => this.isManagedFile(o))[0];
    this._activeJsTsEditor !== n && (this._activeJsTsEditor = n, this._onDidChangeActiveJsTsEditor.fire(this._activeJsTsEditor));
  }
  getEditorCandidatesForActiveTab() {
    let e = this.getActiveTabInfo();
    if (!e) return this.getVisibleEditorCandidates();
    let {
      tab: r,
      viewColumn: n
    } = e;
    if (r.input instanceof De.TabInputText) {
      let o = r.input.uri,
        s = De.window.visibleTextEditors.find(a => a.document.uri.toString() === o.toString() && a.viewColumn === n);
      return s ? [s] : [];
    }
    if (r.input instanceof De.TabInputTextDiff) {
      let o = r.input.original,
        s = r.input.modified;
      return ke([De.window.activeTextEditor, ...De.window.visibleTextEditors]).filter(a => (a.document.uri.toString() === o.toString() || a.document.uri.toString() === s.toString()) && a.viewColumn === void 0);
    }
    if (r.input instanceof De.TabInputNotebook) {
      let o = De.window.activeTextEditor;
      return o ? o.viewColumn !== void 0 ? [] : De.window.visibleNotebookEditors.find(a => a.notebook.uri.toString() === r.input.uri.toString() && a.viewColumn === n)?.notebook.getCells().some(a => a.document.uri.toString() === o.document.uri.toString()) ? [o] : [] : [];
    }
    return [];
  }
  getActiveTabInfo() {
    try {
      let e = De.window.tabGroups.all.find(r => r.isActive);
      return e?.activeTab ? {
        tab: e.activeTab,
        viewColumn: e.viewColumn
      } : void 0;
    } catch {
      return;
    }
  }
  getVisibleEditorCandidates() {
    return ke([De.window.activeTextEditor, ...De.window.visibleTextEditors]);
  }
  isManagedFile(e) {
    return this.isManagedScriptFile(e) || this.isManagedConfigFile(e);
  }
  isManagedScriptFile(e) {
    return wt(e.document);
  }
  isManagedConfigFile(e) {
    return ei(e.document.fileName);
  }
};
var We = v(require("vscode"));
var Uc = "typescript.suggestNativePreview.dismissed";