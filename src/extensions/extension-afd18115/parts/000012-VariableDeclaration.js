var os = "typescript.useWorkspaceTsdk",
  cg = "typescript.suppressPromptWorkspaceTsdk",
  ss = class extends A {
    constructor(e, r, n) {
      super();
      this.configuration = e;
      this.versionProvider = r;
      this.workspaceState = n;
      this._onDidPickNewVersion = this._register(new se.EventEmitter());
      this.onDidPickNewVersion = this._onDidPickNewVersion.event;
      if (this._currentVersion = this.versionProvider.defaultVersion, this.useWorkspaceTsdkSetting) if (se.workspace.isTrusted) {
        let o = this.versionProvider.localVersion;
        o && (this._currentVersion = o);
      } else this._disposables.push(se.workspace.onDidGrantWorkspaceTrust(() => {
        this.versionProvider.localVersion && this.updateActiveVersion(this.versionProvider.localVersion);
      }));
      this.isInPromptWorkspaceTsdkState(e) && ur(() => {
        this.promptUseWorkspaceTsdk();
      });
    }
    updateConfiguration(e) {
      let r = this.configuration;
      this.configuration = e, !this.isInPromptWorkspaceTsdkState(r) && this.isInPromptWorkspaceTsdkState(e) && this.promptUseWorkspaceTsdk();
    }
    get currentVersion() {
      return this._currentVersion;
    }
    reset() {
      this._currentVersion = this.versionProvider.bundledVersion;
    }
    async promptUserForVersion() {
      let e = this.getNativePreviewPickItem(),
        r = [this.getBundledPickItem(), ...this.getLocalPickItems()];
      return e && r.push(e), r.push({
        kind: se.QuickPickItemKind.Separator,
        label: "",
        run: () => {}
      }, Cb), (await se.window.showQuickPick(r, {
        placeHolder: se.l10n.t("Select the TypeScript version used for JavaScript and TypeScript language features")
      }))?.run();
    }
    getBundledPickItem() {
      let e = this.versionProvider.defaultVersion;
      return {
        label: (!this.useWorkspaceTsdkSetting || !se.workspace.isTrusted ? "\u2022 " : "") + se.l10n.t("Use VS Code's Version"),
        description: e.displayName,
        detail: e.pathLabel,
        run: async () => {
          await this.workspaceState.update(os, !1), this.updateActiveVersion(e);
        }
      };
    }
    getLocalPickItems() {
      return this.versionProvider.localVersions.map(e => ({
        label: (this.useWorkspaceTsdkSetting && se.workspace.isTrusted && this.currentVersion.eq(e) ? "\u2022 " : "") + se.l10n.t("Use Workspace Version"),
        description: e.displayName,
        detail: e.pathLabel,
        run: async () => {
          (await se.workspace.requestWorkspaceTrust()) && (await this.workspaceState.update(os, !0), await se.workspace.getConfiguration(Ke).update("tsdk.path", e.pathLabel, !1), this.updateActiveVersion(e));
        }
      }));
    }
    getNativePreviewPickItem() {
      let e = Cr();
      return e ? {
        label: (y("experimental.useTsgo", !1, {
          fallbackSection: "typescript"
        }) ? "\u2022 " : "") + se.l10n.t("Use TypeScript Native Preview (Experimental)"),
        description: e.packageJSON.version,
        run: async () => {
          await se.commands.executeCommand("typescript.native-preview.enable");
        }
      } : void 0;
    }
    async promptUseWorkspaceTsdk() {
      let e = this.versionProvider.localVersion;
      if (e === void 0) throw new Error("Could not prompt to use workspace TypeScript version because no workspace version is specified");
      let r = se.l10n.t("Allow"),
        n = se.l10n.t("Dismiss"),
        o = se.l10n.t("Never in this Workspace"),
        s = await se.window.showInformationMessage(se.l10n.t("This workspace contains a TypeScript version. Would you like to use the workspace TypeScript version for TypeScript and JavaScript language features?"), r, n, o);
      s === r ? (await this.workspaceState.update(os, !0), this.updateActiveVersion(e)) : s === o && (await this.workspaceState.update(cg, !0));
    }
    updateActiveVersion(e) {
      let r = this.currentVersion;
      this._currentVersion = e, r.eq(e) || this._onDidPickNewVersion.fire();
    }
    get useWorkspaceTsdkSetting() {
      return this.workspaceState.get(os, !1);
    }
    get suppressPromptWorkspaceTsdkSetting() {
      return this.workspaceState.get(cg, !1);
    }
    isInPromptWorkspaceTsdkState(e) {
      return e.localTsdk !== null && e.enablePromptUseWorkspaceTsdk === !0 && this.suppressPromptWorkspaceTsdkSetting === !1 && this.useWorkspaceTsdkSetting === !1;
    }
  },
  Cb = {
    label: se.l10n.t("Learn more about managing TypeScript versions"),
    description: "",
    run: () => {
      se.env.openExternal(se.Uri.parse("https://go.microsoft.com/fwlink/?linkid=839919"));
    }
  };
ae();
le();
function lg(i, t, e, r) {
  return n => {
    t() === i && e() && r(n);
  };
}
function as(i, t = 0) {
  switch (typeof i) {
    case "object":
      return i === null ? jr(349, t) : Array.isArray(i) ? Pb(i, t) : xb(i, t);
    case "string":
      return kc(i, t);
    case "boolean":
      return Tb(i, t);
    case "number":
      return jr(i, t);
    case "undefined":
      return 937 * 31;
    default:
      return kc(String(i), 617);
  }
}
function jr(i, t) {
  return (t << 5) - t + i | 0;
}
function Tb(i, t) {
  return jr(i ? 433 : 863, t);
}
function kc(i, t) {
  t = jr(149417, t);
  for (let e = 0, r = i.length; e < r; e++) t = jr(i.charCodeAt(e), t);
  return t;
}
function Pb(i, t) {
  return t = jr(104579, t), i.reduce((e, r) => as(r, e), t);
}
function xb(i, t) {
  return t = jr(181387, t), Object.keys(i).sort().reduce((e, r) => (e = kc(r, e), as(Reflect.get(i, r), e)), t);
}
ri();
var yr;
(n => {
  let i;
  (c => (c[c.None = 0] = "None", c[c.Running = 1] = "Running", c[c.Errored = 2] = "Errored"))(i = n.Type ||= {}), n.None = {
    type: 0
  };
  class e {
    constructor(s, a, c, l) {
      this.server = s;
      this.apiVersion = a;
      this.tsserverVersion = c;
      this.languageServiceEnabled = l;
      this.type = 1;
      this.toCancelOnResourceChange = new Set();
    }
    updateTsserverVersion(s) {
      this.tsserverVersion = s;
    }
    updateLanguageServiceEnabled(s) {
      this.languageServiceEnabled = s;
    }
  }
  n.Running = e;
  class r {
    constructor(s, a) {
      this.error = s;
      this.tsServerLog = a;
      this.type = 2;
    }
  }
  n.Errored = r;
})(yr ||= {});
var Ic = "ts-nul-authority",
  hi = "^",
  wb = "github.copilot-chat",
  dn = class extends A {
    constructor(e, r, n, o) {
      super();
      this.context = e;
      this.serverState = yr.None;
      this._isPromptingAfterCrash = !1;
      this.isRestarting = !1;
      this.hasServerFatallyCrashedTooManyTimes = !1;
      this.watches = new Map();
      this.watchEvents = new Map();
      this._memoryMonitorEnabled = !1;
      this._onDidChangeCapabilities = this._register(new T.EventEmitter());
      this.onDidChangeCapabilities = this._onDidChangeCapabilities.event;
      this._onTsServerStarted = this._register(new T.EventEmitter());
      this.onTsServerStarted = this._onTsServerStarted.event;
      this._onDiagnosticsReceived = this._register(new T.EventEmitter());
      this.onDiagnosticsReceived = this._onDiagnosticsReceived.event;
      this._onConfigDiagnosticsReceived = this._register(new T.EventEmitter());
      this.onConfigDiagnosticsReceived = this._onConfigDiagnosticsReceived.event;
      this._onResendModelsRequested = this._register(new T.EventEmitter());
      this.onResendModelsRequested = this._onResendModelsRequested.event;
      this._onProjectLanguageServiceStateChanged = this._register(new T.EventEmitter());
      this.onProjectLanguageServiceStateChanged = this._onProjectLanguageServiceStateChanged.event;
      this._onDidBeginInstallTypings = this._register(new T.EventEmitter());
      this.onDidBeginInstallTypings = this._onDidBeginInstallTypings.event;
      this._onDidEndInstallTypings = this._register(new T.EventEmitter());
      this.onDidEndInstallTypings = this._onDidEndInstallTypings.event;
      this._onTypesInstallerInitializationFailed = this._register(new T.EventEmitter());
      this.onTypesInstallerInitializationFailed = this._onTypesInstallerInitializationFailed.event;
      this._onSurveyReady = this._register(new T.EventEmitter());
      this.onSurveyReady = this._onSurveyReady.event;
      this.token = 0;
      this.loadingIndicator = this._register(new Ec(this)), this.logger = n.logger, this.tracer = new cn(this.logger), this.pluginManager = n.pluginManager, this.logDirectoryProvider = n.logDirectoryProvider, this.cancellerFactory = n.cancellerFactory, this.versionProvider = n.versionProvider, this.processFactory = n.processFactory, this.lastStart = Date.now();
      let s,
        a,
        c = new Promise((l, d) => {
          s = l, a = d;
        });
      this._onReady = {
        promise: c,
        resolve: s,
        reject: a
      }, this.numberRestarts = 0, this._configuration = n.serviceConfigurationProvider.loadFromWorkspace(), this.versionProvider.updateConfiguration(this._configuration), this.pluginPathsProvider = new rs(this._configuration), this._versionManager = this._register(new ss(this._configuration, this.versionProvider, e.workspaceState)), this._register(this._versionManager.onDidPickNewVersion(() => {
        this.restartTsServer();
      })), this._nodeVersionManager = this._register(new ts(this._configuration, e.workspaceState)), this._register(this._nodeVersionManager.onDidPickNewVersion(() => {
        this.restartTsServer();
      })), this.bufferSyncSupport = new ln(this, o, r), this.onReady(() => {
        this.bufferSyncSupport.listen();
      }), this.bufferSyncSupport.onDelete(l => {
        this.cancelInflightRequestsForResource(l), this.diagnosticsManager.deleteAllDiagnosticsInFile(l);
      }, null, this._disposables), this.bufferSyncSupport.onWillChange(l => {
        this.cancelInflightRequestsForResource(l);
      }), T.workspace.onDidChangeConfiguration(() => {
        let l = this._configuration;
        this._configuration = n.serviceConfigurationProvider.loadFromWorkspace(), this.versionProvider.updateConfiguration(this._configuration), this._versionManager.updateConfiguration(this._configuration), this.pluginPathsProvider.updateConfiguration(this._configuration), this._nodeVersionManager.updateConfiguration(this._configuration), this.serverState.type === 1 && (this._configuration.implicitProjectConfiguration.isEqualTo(l.implicitProjectConfiguration) || this.setCompilerOptionsForInferredProjects(this._configuration), op(this._configuration, l) || this.restartTsServer());
      }, this, this._disposables), this.telemetryReporter = new es(n.experimentTelemetryReporter, () => this.serverState.type === 1 && this.serverState.tsserverVersion ? this.serverState.tsserverVersion : this.apiVersion.fullVersionString), this.diagnosticsManager = this._register(new to("typescript", this._configuration, this.telemetryReporter, r)), this.typescriptServerSpawner = new ns(this.versionProvider, this._versionManager, this._nodeVersionManager, this.logDirectoryProvider, this.pluginPathsProvider, this.logger, this.telemetryReporter, this.tracer, this.processFactory), this._register(this.pluginManager.onDidUpdateConfig(l => {
        this.configurePlugin(l.pluginId, l.config);
      })), this._register(this.pluginManager.onDidChangePlugins(() => {
        this.restartTsServer();
      }));
    }
    get capabilities() {
      return this._configuration.useSyntaxServer === 1 ? new lr(0, 1) : je() ? this.isProjectWideIntellisenseOnWebEnabled() ? new lr(0, 1, 2) : new lr(0, 1) : this.apiVersion.gte(_.v400) ? new lr(0, 1, 2) : new lr(0, 2);
    }
    isProjectWideIntellisenseOnWebEnabled() {
      return cr() && this._configuration.webProjectWideIntellisenseEnabled;
    }
    cancelInflightRequestsForResource(e) {
      if (this.serverState.type === 1) for (let r of this.serverState.toCancelOnResourceChange) r.resource.toString() === e.toString() && r.cancel();
    }
    get configuration() {
      return this._configuration;
    }
    dispose() {
      super.dispose(), this.bufferSyncSupport.dispose(), this.serverState.type === 1 && this.serverState.server.kill(), this.loadingIndicator.reset(), this.resetWatchers(), this._stopMemoryMonitor();
    }
    restartTsServer(e = !1) {
      this.serverState.type === 1 && (this.logger.info("Killing TS Server"), this.isRestarting = !0, this.serverState.server.kill()), e && (this.hasServerFatallyCrashedTooManyTimes = !1, this.numberRestarts = 0, this.lastStart = Date.now()), this.serverState = this.startService(!0);
    }
    get apiVersion() {
      return this.serverState.type === 1 ? this.serverState.apiVersion : _.defaultVersion;
    }
    onReady(e) {
      return this._onReady.promise.then(e);
    }
    ensureServiceStarted() {
      this.serverState.type !== 1 && this.startService();
    }
    startService(e = !1) {
      if (this.logger.info("Starting TS Server"), this.isDisposed) return this.logger.info("Not starting server: disposed"), yr.None;
      if (this.hasServerFatallyCrashedTooManyTimes) return this.logger.info("Not starting server: too many crashes"), yr.None;
      let r = this._versionManager.currentVersion;
      r.isValid || (T.window.showWarningMessage(T.l10n.t("The path {0} doesn't point to a valid tsserver install. Falling back to bundled TypeScript version.", r.path)), this._versionManager.reset(), r = this._versionManager.currentVersion), this.logger.info(`Using tsserver from: ${r.path}`);
      let n = this._nodeVersionManager.currentVersion;
      n && this.logger.info(`Using Node installation from ${n} to run TS Server`), this.resetWatchers();
      let o = r.apiVersion || _.defaultVersion,
        s = ++this.token,
        a = this.typescriptServerSpawner.spawn(r, this.capabilities, this.configuration, this.pluginManager, this.cancellerFactory, {
          onFatalError: (l, d) => this.fatalError(l, d)
        });
      this.serverState = new yr.Running(a, o, void 0, !0), this.lastStart = Date.now();
      let c = {
        hasGlobalPlugins: this.pluginManager.plugins.length > 0,
        globalPluginNameHashes: JSON.stringify(this.pluginManager.plugins.map(l => as(l.name)))
      };
      return this.telemetryReporter.logTelemetry("tsserver.spawned", {
        ...c,
        localTypeScriptVersion: this.versionProvider.localVersion ? this.versionProvider.localVersion.displayName : "",
        typeScriptVersionSource: r.source
      }), a.onError(l => {
        if (this.token === s) {
          if (!(l instanceof Error)) {
            this.logger.error("TSServer got unknown error type:", l);
            return;
          }
          l && T.window.showErrorMessage(T.l10n.t("TypeScript language server exited with error. Error message is: {0}", l.message || l.name)), this.serverState = new yr.Errored(l, a.tsServerLog), this.logger.error("TSServer errored with error.", l), a.tsServerLog?.type === "file" && this.logger.error(`TSServer log file: ${a.tsServerLog.uri.fsPath}`), this.telemetryReporter.logTelemetry("tsserver.error", {
            ...c
          }), this.serviceExited(!1, o);
        }
      }), a.onExit(l => {
        let {
          code: d,
          signal: p
        } = l;
        this.logger.error(`TSServer exited. Code: ${d}. Signal: ${p}`), this.telemetryReporter.logTelemetry("tsserver.exitWithCode", {
          ...c,
          code: d ?? void 0,
          signal: p ?? void 0
        }), this.token === s && (a.tsServerLog?.type === "file" && this.logger.info(`TSServer log file: ${a.tsServerLog.uri.fsPath}`), this.serviceExited(!this.isRestarting, o), this.isRestarting = !1);
      }), a.onEvent(lg(s, () => this.token, () => !this.isDisposed && this.serverState.type === 1 && this.serverState.server === a, l => this.dispatchEvent(l))), this._startMemoryMonitor(a), this.serviceStarted(e), this._onReady.resolve(), this._onTsServerStarted.fire({
        version: r,
        usedApiVersion: o
      }), this._onDidChangeCapabilities.fire(), this.serverState;
    }
    resetWatchers() {
      clearTimeout(this.watchChangeTimeout), Is(Array.from(this.watches.values()));
    }
    async showVersionPicker() {
      this._versionManager.promptUserForVersion();
    }
    async promptForNodeVersion() {
      await this._nodeVersionManager.resetWorkspaceNodeChoice();
    }
    async openTsServerLogFile() {
      if (this._configuration.tsServerLogLevel === 0) return T.window.showErrorMessage(T.l10n.t("TS Server logging is off. Please set 'js/ts.tsserver.log' and restart the TS server to enable logging"), {
        title: T.l10n.t("Enable logging and restart TS server")
      }).then(e => {
        if (e) return T.workspace.getConfiguration().update("js/ts.tsserver.log", "verbose", !0).then(() => {
          this.restartTsServer();
        });
      }), !1;
      if (this.serverState.type !== 1 || !this.serverState.server.tsServerLog) return T.window.showWarningMessage(T.l10n.t("TS Server has not started logging.")), !1;
      switch (this.serverState.server.tsServerLog.type) {
        case "output":
          return this.serverState.server.tsServerLog.output.show(), !0;
        case "file":
          {
            try {
              let e = await T.workspace.openTextDocument(this.serverState.server.tsServerLog.uri);
              return await T.window.showTextDocument(e), !0;
            } catch {}
            try {
              return await T.commands.executeCommand("revealFileInOS", this.serverState.server.tsServerLog.uri), !0;
            } catch {
              return T.window.showWarningMessage(T.l10n.t("Could not open TS Server log file")), !1;
            }
          }
      }
    }
    serviceStarted(e) {
      this.bufferSyncSupport.reset();
      let r = this.apiVersion.gte(_.v380) ? this.configuration.watchOptions : void 0,
        n = {
          hostInfo: "vscode",
          preferences: {
            providePrefixAndSuffixTextForRename: !0,
            allowRenameOfImportPath: !0,
            includePackageJsonAutoImports: this._configuration.includePackageJsonAutoImports,
            excludeLibrarySymbolsInNavTo: this._configuration.workspaceSymbolsExcludeLibrarySymbols
          },
          watchOptions: r
        };
      this.executeWithoutWaitingForResponse("configure", n), this.setCompilerOptionsForInferredProjects(this._configuration), e && (this._onResendModelsRequested.fire(), this.bufferSyncSupport.reinitialize(), this.bufferSyncSupport.requestAllDiagnostics());
      for (let [o, s] of this.pluginManager.configurations()) this.configurePlugin(o, s);
    }
    setCompilerOptionsForInferredProjects(e) {
      let r = {
        options: this.getCompilerOptionsForInferredProjects(e)
      };
      this.executeWithoutWaitingForResponse("compilerOptionsForInferredProjects", r);
    }
    getCompilerOptionsForInferredProjects(e) {
      return {
        ...Ys(this.apiVersion, 0, e),
        allowJs: !0,
        allowSyntheticDefaultImports: !0,
        allowNonTsExtensions: !0,
        resolveJsonModule: !0
      };
    }
    serviceExited(e, r) {
      if (this.resetWatchers(), this.loadingIndicator.reset(), this.serverState = yr.None, !this.isDisposed && e) {
        let n = Date.now() - this.lastStart;
        this.numberRestarts++;
        let o = !0,
          s = this.pluginManager.plugins,
          a = s.filter(p => p.extension.id.toLowerCase() !== wb),
          c = [...new Set(a.map(p => p.extension.id))].join(", "),
          l = {
            title: T.l10n.t("Report Issue")
          },
          d;
        this.numberRestarts == 2 && (this.tracer.forceLogging = !0), this.numberRestarts > 5 ? (this.numberRestarts = 0, n < 10 * 1e3 ? (this.lastStart = Date.now(), o = !1, this.hasServerFatallyCrashedTooManyTimes = !0, a.length ? d = T.window.showErrorMessage(T.l10n.t(`The JS/TS language service immediately crashed 5 times. The service will not be restarted.
This may be caused by a plugin contributed by one of these extensions: {0}.
Please try disabling these extensions before filing an issue against VS Code.`, c)) : s.length || (d = T.window.showErrorMessage(T.l10n.t("The JS/TS language service immediately crashed 5 times. The service will not be restarted."), l)), this.telemetryReporter.logTelemetry("serviceExited")) : n < 60 * 1e3 * 5 && (this.lastStart = Date.now(), this._isPromptingAfterCrash || (a.length ? d = T.window.showWarningMessage(T.l10n.t(`The JS/TS language service crashed 5 times in the last 5 Minutes.
This may be caused by a plugin contributed by one of these extensions: {0}
Please try disabling these extensions before filing an issue against VS Code.`, c)) : s.length || (d = T.window.showWarningMessage(T.l10n.t("The JS/TS language service crashed 5 times in the last 5 Minutes."), l))))) : ["vscode-insiders", "code-oss"].includes(T.env.uriScheme) && (this.numberRestarts = 0, this._isPromptingAfterCrash || (a.length ? d = T.window.showWarningMessage(T.l10n.t(`The JS/TS language service crashed.
This may be caused by a plugin contributed by one of these extensions: {0}.
Please try disabling these extensions before filing an issue against VS Code.`, c)) : s.length || (d = T.window.showWarningMessage(T.l10n.t("The JS/TS language service crashed."), l)))), d && (this._isPromptingAfterCrash = !0), d?.then(async p => {
          if (this._isPromptingAfterCrash = !1, p === l) {
            let u = this.versionProvider.bundledVersion.apiVersion;
            if (r.isYarnPnp()) {
              let h = {
                title: T.l10n.t("Report issue against Yarn PnP")
              };
              (await T.window.showWarningMessage(T.l10n.t("Please report an issue against Yarn PnP"), {
                modal: !0,
                detail: T.l10n.t("The workspace is using a version of the TypeScript Server that has been patched by Yarn PnP. This patching is a common source of bugs.")
              }, h)) === h && T.env.openExternal(T.Uri.parse("https://github.com/yarnpkg/berry/issues"));
            } else u && r.lt(u) ? T.window.showWarningMessage(T.l10n.t("Please update your TypeScript version"), {
              modal: !0,
              detail: T.l10n.t(`The workspace is using an old version of TypeScript ({0}).

Before reporting an issue, please update the workspace to use TypeScript {1} or newer to make sure the bug has not already been fixed.`, r.displayName, u.displayName)
            }) : T.env.openExternal(T.Uri.parse("https://github.com/microsoft/vscode/wiki/TypeScript-Issues"));
          }
        }), o && this.startService(!0);
      }
    }
    toTsFilePath(e) {
      if (!Ar.has(e.scheme)) return e.scheme === vt && !je() ? e.fsPath : (this.isProjectWideIntellisenseOnWebEnabled() ? "" : hi) + "/" + e.scheme + "/" + (e.authority || Ic) + (e.path.startsWith("/") ? e.path : "/" + e.path) + (e.fragment ? "#" + e.fragment : "");
    }
    toOpenTsFilePath(e, r = {}) {
      let n = e instanceof T.Uri ? e : e.uri;
      if (!this.bufferSyncSupport.ensureHasBuffer(n)) {
        !r.suppressAlertOnFailure && !Ar.has(n.scheme) && console.error(`Unexpected resource ${n}`);
        return;
      }
      return this.toTsFilePath(n);
    }
    hasCapabilityForResource(e, r) {
      if (!this.capabilities.has(r)) return !1;
      switch (r) {
        case 2:
          return Jn().includes(e.scheme);
        case 0:
        case 1:
          return !0;
      }
    }
    toResource(e) {
      if (je()) {
        if (e.startsWith("/lib.") && e.endsWith(".d.ts")) return T.Uri.joinPath(this.context.extensionUri, "dist", "browser", "typescript", e.slice(1));
        let r = e.match(/^\/([^\/]+)\/([^\/]*)\/(.+)$/);
        if (r) {
          let n = T.Uri.parse(r[1] + "://" + (r[2] === Ic ? "" : r[2]) + "/" + r[3]);
          return this.bufferSyncSupport.toVsCodeResource(n);
        }
      }
      if (e.startsWith(hi)) {
        let r = e.match(/^\^\/([^\/]+)\/([^\/]*)\/(.+)$/);
        if (r) {
          let n = T.Uri.parse(r[1] + "://" + (r[2] === Ic ? "" : r[2]) + "/" + r[3]);
          return this.bufferSyncSupport.toVsCodeResource(n);
        }
      }
      return this.bufferSyncSupport.toResource(e);
    }
    getWorkspaceRootForResource(e) {
      let r = T.workspace.workspaceFolders ? Array.from(T.workspace.workspaceFolders) : void 0;
      if (r?.length) {
        if (e.scheme === oi.notebookCell) {
          for (let n of T.workspace.notebookDocuments) for (let o of n.getCells()) if (o.document.uri.toString() === e.toString()) {
            e = n.uri;
            break;
          }
        }
        for (let n of r.sort((o, s) => o.uri.path.length - s.uri.path.length)) if (n.uri.scheme === e.scheme && n.uri.authority === e.authority && e.path.startsWith(n.uri.path + "/")) return n.uri;
        return T.workspace.getWorkspaceFolder(e)?.uri;
      }
    }
    execute(e, r, n, o) {
      let s;
      if (o?.cancelOnResourceChange) {
        let a = this.serverState;
        if (a.type === 1) {
          let c = new T.CancellationTokenSource();
          n.onCancellationRequested(() => c.cancel());
          let l = {
            resource: o.cancelOnResourceChange,
            cancel: () => c.cancel()
          };
          a.toCancelOnResourceChange.add(l), s = this.executeImpl(e, r, {
            isAsync: !1,
            token: c.token,
            expectsResult: !0,
            ...o
          }), s[0].finally(() => {
            a.toCancelOnResourceChange.delete(l), c.dispose();
          });
        }
      }
      if (s || (s = this.executeImpl(e, r, {
        isAsync: !1,
        token: n,
        expectsResult: !0,
        ...o
      })), o?.nonRecoverable && s[0].catch(a => this.fatalError(e, a)), e === "updateOpen") {
        let a = Promise.all(s).then(() => {
            this.loadingIndicator.reset();
          }),
          c = r;
        c.openFiles?.length === 1 && this.loadingIndicator.startedLoadingFile(c.openFiles[0].file, a);
      }
      return s[0];
    }
    executeWithoutWaitingForResponse(e, r) {
      this.executeImpl(e, r, {
        isAsync: !1,
        token: void 0,
        expectsResult: !1
      });
    }
    executeAsync(e, r, n) {
      return this.executeImpl(e, r, {
        isAsync: !0,
        token: n,
        expectsResult: !0
      })[0];
    }
    executeImpl(e, r, n) {
      let o = this.serverState;
      return o.type === 1 ? (this.bufferSyncSupport.beforeCommand(e), o.server.executeImpl(e, r, n)) : [Promise.resolve(It.NoServer)];
    }
    interruptGetErr(e) {
      return this.bufferSyncSupport.interruptGetErr(e);
    }
    fatalError(e, r) {
      if (this.telemetryReporter.logTelemetry("fatalError", {
        ...(r instanceof Jt ? r.telemetry : {
          command: e
        })
      }), console.error(`A non-recoverable error occurred while executing tsserver command: ${e}`), r instanceof Jt && r.serverErrorText && console.error(r.serverErrorText), this.serverState.type === 1) {
        this.logger.info("Killing TS Server");
        let n = this.serverState.server.tsServerLog;
        this.serverState.server.kill(), r instanceof Jt && (this.serverState = new yr.Errored(r, n));
      }
    }
    dispatchEvent(e) {
      switch (e.event) {
        case "syntaxDiag":
        case "semanticDiag":
        case "suggestionDiag":
        case "regionSemanticDiag":
          {
            this.loadingIndicator.reset();
            let r = e;
            r.body?.diagnostics && this._onDiagnosticsReceived.fire({
              kind: Rb(e),
              resource: this.toResource(r.body.file),
              diagnostics: r.body.diagnostics,
              spans: r.body.spans
            });
            return;
          }
        case "configFileDiag":
          this._onConfigDiagnosticsReceived.fire(e);
          return;
        case "telemetry":
          {
            let r = e.body;
            this.dispatchTelemetryEvent(r);
            return;
          }
        case "projectLanguageServiceState":
          {
            let r = e.body;
            this.serverState.type === 1 && this.serverState.updateLanguageServiceEnabled(r.languageServiceEnabled), this._onProjectLanguageServiceStateChanged.fire(r);
            return;
          }
        case "projectsUpdatedInBackground":
          {
            this.loadingIndicator.reset();
            let n = e.body.openFiles.map(o => this.toResource(o));
            this.bufferSyncSupport.getErr(n);
            return;
          }
        case "beginInstallTypes":
          this._onDidBeginInstallTypings.fire(e.body);
          return;
        case "endInstallTypes":
          this._onDidEndInstallTypings.fire(e.body);
          return;
        case "typesInstallerInitializationFailed":
          this._onTypesInstallerInitializationFailed.fire(e.body);
          return;
        case "surveyReady":
          this._onSurveyReady.fire(e.body);
          return;
        case "projectLoadingStart":
          this.loadingIndicator.startedLoadingProject(e.body.projectName);
          return;
        case "projectLoadingFinish":
          this.loadingIndicator.finishedLoadingProject(e.body.projectName);
          return;
        case "createDirectoryWatcher":
          {
            let r = e.body.path;
            if (r.startsWith(hi)) return;
            this.createFileSystemWatcher(e.body.id, new T.RelativePattern(T.Uri.file(r), e.body.recursive ? "**" : "*"), e.body.ignoreUpdate);
            return;
          }
        case "createFileWatcher":
          {
            let r = e.body.path;
            if (r.startsWith(hi)) return;
            this.createFileSystemWatcher(e.body.id, new T.RelativePattern(T.Uri.file(r), "*"));
            return;
          }
        case "closeFileWatcher":
          this.closeFileSystemWatcher(e.body.id);
          return;
        case "requestCompleted":
          {
            let r = e.body.performanceData?.diagnosticsDuration;
            r && this.diagnosticsManager.logDiagnosticsPerformanceTelemetry(r.map(n => {
              let o = this.toResource(n.file);
              return {
                ...n,
                fileLineCount: this.bufferSyncSupport.lineCount(o)
              };
            }));
            return;
          }
      }
    }
    scheduleExecuteWatchChangeRequest() {
      this.watchChangeTimeout || (this.watchChangeTimeout = setTimeout(() => {
        this.watchChangeTimeout = void 0;
        let e = Array.from(this.watchEvents, ([r, n]) => ({
          id: r,
          updated: n.updated && Array.from(n.updated),
          created: n.created && Array.from(n.created),
          deleted: n.deleted && Array.from(n.deleted)
        }));
        this.watchEvents.clear(), this.executeWithoutWaitingForResponse("watchChange", e);
      }, 100));
    }
    addWatchEvent(e, r, n) {
      let o = this.watchEvents.get(e),
        s = c => {
          o?.[c]?.delete(n) && o[c].size === 0 && (o[c] = void 0);
        },
        a = () => {
          o || this.watchEvents.set(e, o = {}), (o[r] ??= new Set()).add(n);
        };
      switch (r) {
        case "created":
          s("deleted"), s("updated"), a();
          break;
        case "deleted":
          s("created"), s("updated"), a();
          break;
        case "updated":
          if (o?.created?.has(n)) return;
          s("deleted"), a();
          break;
      }
      this.scheduleExecuteWatchChangeRequest();
    }
    createFileSystemWatcher(e, r, n) {
      let o = new Sr(),
        s = o.add(T.workspace.createFileSystemWatcher(r, void 0, n));
      o.add(s.onDidChange(a => this.addWatchEvent(e, "updated", a.fsPath))), o.add(s.onDidCreate(a => this.addWatchEvent(e, "created", a.fsPath))), o.add(s.onDidDelete(a => this.addWatchEvent(e, "deleted", a.fsPath))), o.add({
        dispose: () => {
          this.watchEvents.delete(e), this.watches.delete(e);
        }
      }), this.watches.has(e) && this.closeFileSystemWatcher(e), this.watches.set(e, o);
    }
    closeFileSystemWatcher(e) {
      this.watches.get(e)?.dispose();
    }
    dispatchTelemetryEvent(e) {
      let r = Object.create(null);
      switch (e.telemetryEventName) {
        case "typingsInstalled":
          {
            let n = e.payload;
            r.installedPackages = n.installedPackages, typeof n.installSuccess == "boolean" && (r.installSuccess = n.installSuccess.toString()), typeof n.typingsInstallerVersion == "string" && (r.typingsInstallerVersion = n.typingsInstallerVersion);
            break;
          }
        default:
          {
            let n = e.payload;
            n && Object.keys(n).forEach(o => {
              try {
                n.hasOwnProperty(o) && (r[o] = typeof n[o] == "string" ? n[o] : JSON.stringify(n[o]));
              } catch {}
            });
            break;
          }
      }
      e.telemetryEventName === "projectInfo" && this.serverState.type === 1 && this.serverState.updateTsserverVersion(r.version), this.telemetryReporter.logTelemetry(e.telemetryEventName, r);
    }
    configurePlugin(e, r) {
      this.executeWithoutWaitingForResponse("configurePlugin", {
        pluginName: e,
        configuration: r
      });
    }
    _startMemoryMonitor(e) {
      let r = e.pids;
      if (r.length === 0) return;
      let n = this.configuration.maxTsServerMemory,
        o = n * .85;
      if (process.platform === "win32") return;
      let s = async () => {
          let c = await (0, pg.default)(r),
            d = Object.values(c).map(u => u.memory / 1024 / 1024).find(u => u > o),
            p = T.l10n.t("TypeScript language service is approaching its memory limit");
          return d ? (T.window.showWarningMessage(p, "Fix").then(async u => {
            u === "Fix" && (await T.window.showWarningMessage(p, {
              modal: !0,
              detail: T.l10n.t(`A TypeScript language service process is using {0} MB of memory (>{1}% of the configured limit of {2} MB). You may experience slowness and instability.

You can configure the memory limit in application settings.`, d.toFixed(0), 100 * o / n, n)
            }, "Configure")) === "Configure" && (await T.commands.executeCommand("workbench.action.openSettings", "typescript.tsserver.nodePath"));
          }), !0) : !1;
        },
        a = async c => {
          this._memoryMonitorEnabled && (this._memoryCheckTimer = setTimeout(async () => {
            let l = !1;
            try {
              l = await s();
            } catch {}
            l ? this._memoryMonitorEnabled = !1 : a(c);
          }, c));
        };
      this._memoryMonitorEnabled = !0, this._memoryCheckTimer !== void 0 && (clearTimeout(this._memoryCheckTimer), this._memoryCheckTimer = void 0), a(800), e.onExit(() => {
        this._stopMemoryMonitor();
      });
    }
    _stopMemoryMonitor() {
      this._memoryCheckTimer !== void 0 && (clearTimeout(this._memoryCheckTimer), this._memoryCheckTimer = void 0, this._memoryMonitorEnabled = !1);
    }
  };
function Rb(i) {
  switch (i.event) {
    case "syntaxDiag":
      return 0;
    case "semanticDiag":
      return 1;
    case "suggestionDiag":
      return 2;
    case "regionSemanticDiag":
      return 3;
  }
  throw new Error("Unknown dignostics kind");
}
var Ec = class extends A {
  constructor(e) {
    super();
    this.client = e;
  }
  reset() {
    this._task && (this._task.resolve(), this._task = void 0);
  }
  startedLoadingProject(e) {
    this.reset();
    let r = this.getProjectDisplayName(e);
    T.window.withProgress({
      location: T.ProgressLocation.Window,
      title: T.l10n.t("Initializing '{0}'", r)
    }, () => new Promise(n => {
      this._task = {
        project: e,
        resolve: n
      };
    }));
  }
  getProjectDisplayName(e) {
    let r = this.client.toResource(e),
      n = T.workspace.asRelativePath(r),
      o = 60;
    return n.length > o ? "..." + n.slice(-o) : n;
  }
  startedLoadingFile(e, r) {
    this._task || T.window.withProgress({
      location: T.ProgressLocation.Window,
      title: T.l10n.t("Analyzing '{0}' and its dependencies", dg.basename(e))
    }, () => r);
  }
  finishedLoadingProject(e) {
    this._task?.project === e && (this._task.resolve(), this._task = void 0);
  }
};
var fe = v(require("vscode"));
lt();
Qr();
ae();
le();
var Ur;
(o => {
  let i;
  (d => (d[d.None = 0] = "None", d[d.Pending = 1] = "Pending", d[d.Resolved = 2] = "Resolved", d[d.SyntaxOnly = 3] = "SyntaxOnly"))(i = o.Type ||= {}), o.None = Object.freeze({
    type: 0
  }), o.SyntaxOnly = Object.freeze({
    type: 3
  });
  class r {
    constructor(a, c) {
      this.resource = a;
      this.projectType = c;
      this.type = 1;
      this.cancellation = new fe.CancellationTokenSource();
    }
  }
  o.Pending = r;
  class n {
    constructor(a, c, l) {
      this.resource = a;
      this.projectType = c;
      this.configFile = l;
      this.type = 2;
    }
  }
  o.Resolved = n;
})(Ur ||= {});