var ot,
  Q,
  Qc,
  sm = x(() => {
    "use strict";

    Jc();
    ot = v(require("path")), Q = v(require("vscode"));
    im();
    ae();
    dt();
    ve();
    le();
    Yn();
    ar();
    Qr();
    nm();
    Qc = class i extends A {
      constructor(e) {
        super();
        this.client = e;
        this.projectInfoRequestTimeout = 2e3;
        this.findConfigFilesTimeout = 5e3;
        this.autoDetect = "on";
        this.tsconfigProvider = new Rs(), this._register(Q.workspace.onDidChangeConfiguration(this.onConfigurationChanged, this)), this.onConfigurationChanged();
      }
      async provideTasks(e) {
        let r = Q.workspace.workspaceFolders;
        if (this.autoDetect === "off" || !r?.length) return [];
        let n = new Set(),
          o = [];
        for (let s of await this.getAllTsConfigs(e)) n.has(s.fsPath) || (n.add(s.fsPath), o.push(...(await this.getTasksForProject(s))));
        return o;
      }
      async resolveTask(e) {
        let r = e.definition;
        if (/\\tsconfig.*\.json/.test(r.tsconfig)) {
          Q.window.showWarningMessage(Q.l10n.t('TypeScript Task in tasks.json contains "\\\\". TypeScript tasks tsconfig must use "/"'));
          return;
        }
        let n = r.tsconfig;
        if (!n || e.scope === void 0 || e.scope === Q.TaskScope.Global || e.scope === Q.TaskScope.Workspace) return;
        let o = e.scope.uri.with({
            path: e.scope.uri.path + "/" + n
          }),
          s = {
            uri: o,
            fsPath: o.fsPath,
            posixPath: o.path,
            workspaceFolder: e.scope
          };
        return this.getTasksForProjectAndDefinition(s, r);
      }
      async getAllTsConfigs(e) {
        let r = (await Promise.all([this.getTsConfigForActiveFile(e), this.getTsConfigsInWorkspace(e)])).flat();
        return Promise.all(r.map(async n => (await _r(n.uri)) ? n : void 0)).then(ke);
      }
      async getTsConfigForActiveFile(e) {
        let r = Q.window.activeTextEditor;
        if (r && dp(r.document.fileName)) {
          let a = r.document.uri;
          return [{
            uri: a,
            fsPath: a.fsPath,
            posixPath: a.path,
            workspaceFolder: Q.workspace.getWorkspaceFolder(a)
          }];
        }
        let n = this.getActiveTypeScriptFile();
        if (!n) return [];
        let o = await Promise.race([this.client.value.execute("projectInfo", {
          file: n,
          needFileNameList: !1
        }, e), new Promise(a => setTimeout(() => a(It.NoContent), this.projectInfoRequestTimeout))]);
        if (o.type !== "response" || !o.body) return [];
        let {
          configFileName: s
        } = o.body;
        if (s && !Rr(s)) {
          let a = ot.normalize(s),
            c = Q.Uri.file(a),
            l = Q.workspace.getWorkspaceFolder(c);
          return [{
            uri: c,
            fsPath: a,
            posixPath: c.path,
            workspaceFolder: l
          }];
        }
        return [];
      }
      async getTsConfigsInWorkspace(e) {
        let r = new Q.CancellationTokenSource();
        return e.onCancellationRequested(() => r.cancel()), Promise.race([this.tsconfigProvider.getConfigsForWorkspace(r.token).then(n => Array.from(n)), rm(this.findConfigFilesTimeout).then(() => (r.cancel(), []))]);
      }
      static async getCommand(e) {
        if (e.workspaceFolder) {
          let r = await i.getLocalTscAtPath(ot.dirname(e.fsPath));
          if (r) return r;
          let n = await i.getLocalTscAtPath(e.workspaceFolder.uri.fsPath);
          if (n) return n;
        }
        return "tsc";
      }
      static async getLocalTscAtPath(e) {
        let r = process.platform,
          n = ot.join(e, "node_modules", ".bin");
        if (r === "win32" && (await _r(Q.Uri.file(ot.join(n, "tsc.cmd"))))) return ot.join(n, "tsc.cmd");
        if ((r === "linux" || r === "darwin") && (await _r(Q.Uri.file(ot.join(n, "tsc"))))) return ot.join(n, "tsc");
      }
      getActiveTypeScriptFile() {
        let e = Q.window.activeTextEditor;
        if (e) {
          let r = e.document;
          if (r && (r.languageId === "typescript" || r.languageId === "typescriptreact")) return this.client.value.toTsFilePath(r.uri);
        }
      }
      getBuildTask(e, r, n, o, s) {
        let a = new Q.Task(s, e || Q.TaskScope.Workspace, Q.l10n.t("build - {0}", r), "tsc", new Q.ShellExecution(n, o), "$tsc");
        return a.group = Q.TaskGroup.Build, a.isBackground = !1, a;
      }
      getWatchTask(e, r, n, o, s) {
        let a = new Q.Task(s, e || Q.TaskScope.Workspace, Q.l10n.t("watch - {0}", r), "tsc", new Q.ShellExecution(n, [...o, "--watch"]), "$tsc-watch");
        return a.group = Q.TaskGroup.Build, a.isBackground = !0, a;
      }
      async getTasksForProject(e) {
        let r = await i.getCommand(e),
          n = await this.getBuildShellArgs(e),
          o = this.getLabelForTasks(e),
          s = [];
        return (this.autoDetect === "build" || this.autoDetect === "on") && s.push(this.getBuildTask(e.workspaceFolder, o, r, n, {
          type: "typescript",
          tsconfig: o
        })), (this.autoDetect === "watch" || this.autoDetect === "on") && s.push(this.getWatchTask(e.workspaceFolder, o, r, n, {
          type: "typescript",
          tsconfig: o,
          option: "watch"
        })), s;
      }
      async getTasksForProjectAndDefinition(e, r) {
        let n = await i.getCommand(e),
          o = await this.getBuildShellArgs(e),
          s = this.getLabelForTasks(e),
          a;
        return r.option === void 0 ? a = this.getBuildTask(e.workspaceFolder, s, n, o, r) : r.option === "watch" && (a = this.getWatchTask(e.workspaceFolder, s, n, o, r)), a;
      }
      async getBuildShellArgs(e) {
        let r = ["-p", e.fsPath];
        try {
          let n = await Q.workspace.fs.readFile(e.uri),
            o = Buffer.from(n).toString("utf-8");
          if (Jg(o)?.references) return ["-b", e.fsPath];
        } catch {}
        return r;
      }
      getLabelForTasks(e) {
        if (e.workspaceFolder) {
          let r = Q.Uri.file(ot.normalize(e.workspaceFolder.uri.fsPath));
          return ot.posix.relative(r.path, e.posixPath);
        }
        return e.posixPath;
      }
      onConfigurationChanged() {
        let e = y("tsc.autoDetect", void 0, {
          fallbackSection: "typescript"
        });
        this.autoDetect = typeof e > "u" ? "on" : e;
      }
    };
  });
var lC = {};
ee(lC, {
  activate: () => aC,
  deactivate: () => cC
});
module.exports = gm(lC);
var mm = {
    dispose: () => {}
  },
  hm = (i, t, e) => mm,
  Ri = class {
    constructor(t, e) {
      this.telemetryLevel = "off";
      this.onDidChangeTelemetryLevel = hm;
    }
    sendTelemetryEvent(t, e, r) {}
    sendRawTelemetryEvent(t, e, r) {}
    sendDangerousTelemetryEvent(t, e, r) {}
    sendTelemetryErrorEvent(t, e, r) {}
    sendDangerousTelemetryErrorEvent(t, e, r) {}
    dispose() {
      return Promise.resolve();
    }
  };
var am = v(require("fs")),
  cm = v(require("vscode"));
var ks = class {
  constructor(t, e) {
    this.onCompletionAccepted = t;
    this._pluginManager = e;
  }
  configurePlugin(t, e) {
    this._pluginManager.setConfiguration(t, e);
  }
};
function Zc(i, t) {
  return {
    getAPI(e) {
      if (e === 0) return new ks(i, t);
    }
  };
}
var Sn = v(require("vscode")),
  ki = class {
    constructor() {
      this.commands = new Map();
    }
    dispose() {
      for (let t of this.commands.values()) t.registration.dispose();
      this.commands.clear();
    }
    register(t) {
      let e = this.commands.get(t.id);
      return e ? e.refCount += 1 : (e = {
        refCount: 1,
        registration: Sn.commands.registerCommand(t.id, t.execute, t)
      }, this.commands.set(t.id, e)), new Sn.Disposable(() => {
        e.refCount -= 1, e.refCount <= 0 && (e.registration.dispose(), this.commands.delete(t.id));
      });
    }
  };
var Re = v(require("vscode"));
ve();
var Ds = "typescriptteam.native-preview",
  As = ["typescriptteam.vscode-typescript", Ds];
function Cr() {
  for (let i of As) {
    let t = Re.extensions.getExtension(i);
    if (t) return t;
  }
}
var Cn = class {
    constructor() {
      this.id = "typescript.experimental.enableTsgo";
    }
    async execute() {
      await el(!0);
    }
  },
  Br = class {
    constructor() {
      this.id = "typescript.experimental.disableTsgo";
    }
    async execute() {
      await el(!1);
    }
  };
async function el(i) {
  if (Cr() || (await Re.window.showErrorMessage(Re.l10n.t("The TypeScript Go extension is not installed."), {
    title: Re.l10n.t("Open on GitHub"),
    isCloseAffordance: !0
  })) && (await Re.env.openExternal(Re.Uri.parse("https://github.com/microsoft/typescript-go"))), y("experimental.useTsgo", !1, {
    fallbackSection: "typescript"
  }) === i) return;
  let r = Re.ConfigurationTarget.Global,
    n = Re.workspace.getConfiguration(Ke),
    o = n.inspect("experimental.useTsgo"),
    s = Re.workspace.getConfiguration("typescript").inspect("experimental.useTsgo");
  if (o?.workspaceValue !== void 0 || s?.workspaceValue !== void 0) r = Re.ConfigurationTarget.Workspace;else if (o?.workspaceFolderValue !== void 0 || s?.workspaceFolderValue !== void 0) r = Re.ConfigurationTarget.WorkspaceFolder;else {
    let c = Re.workspace.getConfiguration("typescript-go").inspect("executablePath");
    c?.workspaceValue !== void 0 ? r = Re.ConfigurationTarget.Workspace : c?.workspaceFolderValue !== void 0 && (r = Re.ConfigurationTarget.WorkspaceFolder);
  }
  await n.update("experimental.useTsgo", i, r);
}
var Tn = class {
  constructor(t) {
    this.pluginManager = t;
    this.id = "_typescript.configurePlugin";
  }
  execute(t, e) {
    this.pluginManager.setConfiguration(t, e);
  }
};
Qr();
var Ln = class {
    constructor(t, e) {
      this.activeJsTsEditorTracker = t;
      this.lazyClientHost = e;
      this.id = "typescript.goToProjectConfig";
    }
    execute() {
      let t = this.activeJsTsEditorTracker.activeJsTsEditor;
      t && qi(0, this.lazyClientHost.value.serviceClient, t.document.uri);
    }
  },
  Mn = class {
    constructor(t, e) {
      this.activeJsTsEditorTracker = t;
      this.lazyClientHost = e;
      this.id = "javascript.goToProjectConfig";
    }
    execute() {
      let t = this.activeJsTsEditorTracker.activeJsTsEditor;
      t && qi(1, this.lazyClientHost.value.serviceClient, t.document.uri);
    }
  };
ia();
na();
var Nn = class {
  constructor(t) {
    this.lazyClientHost = t;
    this.id = "typescript.openTsServerLog";
  }
  execute() {
    this.lazyClientHost.value.serviceClient.openTsServerLogFile();
  }
};
var qn = class {
    constructor(t) {
      this.lazyClientHost = t;
      this.id = "typescript.reloadProjects";
    }
    execute() {
      this.lazyClientHost.value.reloadProjects();
    }
  },
  Vn = class {
    constructor(t) {
      this.lazyClientHost = t;
      this.id = "javascript.reloadProjects";
    }
    execute() {
      this.lazyClientHost.value.reloadProjects();
    }
  };
var jn = class {
  constructor(t) {
    this.lazyClientHost = t;
    this.id = "typescript.restartTsServer";
  }
  execute() {
    this.lazyClientHost.value.serviceClient.restartTsServer(!0);
  }
};
var Un = class {
  constructor(t) {
    this.lazyClientHost = t;
    this.id = "typescript.reselectNodeVersion";
  }
  async execute() {
    await this.lazyClientHost.value.serviceClient.promptForNodeVersion();
  }
};
var Zr = class i {
  constructor(t) {
    this.lazyClientHost = t;
    this.id = i.id;
  }
  static {
    this.id = "typescript.selectTypeScriptVersion";
  }
  execute() {
    this.lazyClientHost.value.serviceClient.showVersionPicker();
  }
};
var tp = v(require("vscode"));
Ut();
function py(i) {
  return i && typeof i.isCancellationRequested == "boolean" && typeof i.onCancellationRequested == "function";
}
var Wn = class {
  constructor(t) {
    this.lazyClientHost = t;
    this.id = "typescript.tsserverRequest";
  }
  async execute(t, e, r, n) {
    if (py(n) || (n = Te), e && typeof e == "object" && !Array.isArray(e)) {
      let s = e,
        a = s.file instanceof tp.Uri,
        c = typeof s.$traceId == "string";
      if (a || c) {
        let l = {
          file: void 0,
          ...e
        };
        if (a) {
          let d = this.lazyClientHost.value.serviceClient;
          l.file = d.toOpenTsFilePath(s.file);
        }
        c && this.lazyClientHost.value.serviceClient.telemetryReporter.logTraceEvent("TSServerRequestCommand.execute", s.$traceId, JSON.stringify({
          command: t
        })), e = l;
      }
    }
    if (["emit-output", "semanticDiagnosticsSync", "syntacticDiagnosticsSync", "suggestionDiagnosticsSync", "quickinfo", "quickinfo-full", "completionInfo"].includes(t) || t.startsWith("_")) return this.lazyClientHost.value.serviceClient.execute(t, e, n, r);
  }
};
function rp(i, t, e, r) {
  i.register(new qn(t)), i.register(new Vn(t)), i.register(new Zr(t)), i.register(new Nn(t)), i.register(new jn(t)), i.register(new Un(t)), i.register(new Ln(r, t)), i.register(new Mn(r, t)), i.register(new Tn(e)), i.register(new Yr()), i.register(new Wn(t)), i.register(new ir()), i.register(new Cn()), i.register(new Br());
}
var cp = v(require("os")),
  Dr = v(require("path")),
  sr = v(require("vscode")),
  lp = v(require("child_process")),
  Bn = v(require("fs"));
var ip = v(require("vscode"));
ve();
ji();
var np = v(require("os")),
  Rt = (o => (o[o.Off = 0] = "Off", o[o.Normal = 1] = "Normal", o[o.Terse = 2] = "Terse", o[o.Verbose = 3] = "Verbose", o[o.RequestTime = 4] = "RequestTime", o))(Rt || {});
(e => {
  function i(r) {
    switch (r?.toLowerCase()) {
      case "normal":
        return 1;
      case "terse":
        return 2;
      case "verbose":
        return 3;
      case "requestTime":
        return 4;
      case "off":
      default:
        return 0;
    }
  }
  e.fromString = i;
  function t(r) {
    switch (r) {
      case 1:
        return "normal";
      case 2:
        return "terse";
      case 3:
        return "verbose";
      case 4:
        return "requestTime";
      case 0:
      default:
        return "off";
    }
  }
  e.toString = t;
})(Rt ||= {});
var aa = class i {
  constructor(t) {
    this.target = i.readTarget(t), this.module = i.readModule(t), this.checkJs = i.readCheckJs(t), this.experimentalDecorators = i.readExperimentalDecorators(t), this.strictNullChecks = i.readImplicitStrictNullChecks(t), this.strictFunctionTypes = i.readImplicitStrictFunctionTypes(t), this.strict = i.readImplicitStrict(t);
  }
  isEqualTo(t) {
    return ht(this, t);
  }
  static readTarget(t) {
    return t.get("js/ts.implicitProjectConfig.target");
  }
  static readModule(t) {
    return t.get("js/ts.implicitProjectConfig.module");
  }
  static readCheckJs(t) {
    let e = t.inspect("js/ts.implicitProjectConfig.checkJs");
    if (this.hasValue(e)) return t.get("js/ts.implicitProjectConfig.checkJs");
  }
  static readExperimentalDecorators(t) {
    return t.get("js/ts.implicitProjectConfig.experimentalDecorators", !1);
  }
  static readImplicitStrictNullChecks(t) {
    return t.get("js/ts.implicitProjectConfig.strictNullChecks", !0);
  }
  static readImplicitStrictFunctionTypes(t) {
    return t.get("js/ts.implicitProjectConfig.strictFunctionTypes", !0);
  }
  static readImplicitStrict(t) {
    return t.get("js/ts.implicitProjectConfig.strict", !0);
  }
  static hasValue(t) {
    return t === void 0 ? !1 : t.globalValue !== void 0 || t.workspaceValue !== void 0 || t.workspaceFolderValue !== void 0 || t.globalLanguageValue !== void 0 || t.workspaceLanguageValue !== void 0 || t.workspaceFolderLanguageValue !== void 0;
  }
};
function op(i, t) {
  return ht(i, t);
}
var sa = "vscode",
  ca = 3072;
function fy() {
  let i = np.totalmem(),
    t = 1024 * 1024 * 1024,
    e = i / t,
    n = Math.floor(Math.min(e * .5, 32) * 1024);
  return n < ca && (n = ca), n;
}
var Kn = class {
  loadFromWorkspace() {
    let t = ip.workspace.getConfiguration();
    return {
      locale: this.readLocale(),
      globalTsdk: this.readGlobalTsdk(t),
      localTsdk: this.readLocalTsdk(t),
      npmLocation: this.readNpmLocation(),
      tsServerLogLevel: this.readTsServerLogLevel(),
      tsServerPluginPaths: this.readTsServerPluginPaths(),
      implicitProjectConfiguration: new aa(t),
      disableAutomaticTypeAcquisition: this.readDisableAutomaticTypeAcquisition(t),
      useSyntaxServer: this.readUseSyntaxServer(t),
      webProjectWideIntellisenseEnabled: this.readWebProjectWideIntellisenseEnable(),
      webProjectWideIntellisenseSuppressSemanticErrors: this.readWebProjectWideIntellisenseSuppressSemanticErrors(),
      webTypeAcquisitionEnabled: this.readWebTypeAcquisition(),
      enableDiagnosticsTelemetry: this.readEnableDiagnosticsTelemetry(),
      enableProjectDiagnostics: this.readEnableProjectDiagnostics(),
      maxTsServerMemory: this.readMaxTsServerMemory(),
      useBundledNode: this.readUseBundledNode(),
      diagnosticDir: this.readDiagnosticDir(),
      heapSnapshot: this.readHeapSnapshot(),
      heapProfile: this.readHeapProfileConfiguration(),
      enablePromptUseWorkspaceTsdk: this.readEnablePromptUseWorkspaceTsdk(),
      useVsCodeWatcher: this.readUseVsCodeWatcher(t),
      watchOptions: this.readWatchOptions(),
      includePackageJsonAutoImports: this.readIncludePackageJsonAutoImports(),
      enableTsServerTracing: this.readEnableTsServerTracing(),
      localNodePath: this.readLocalNodePath(t),
      globalNodePath: this.readGlobalNodePath(t),
      workspaceSymbolsExcludeLibrarySymbols: this.readWorkspaceSymbolsExcludeLibrarySymbols()
    };
  }
  readTsServerLogLevel() {
    let t = y("tsserver.log", "off", {
      fallbackSection: "typescript"
    });
    return Rt.fromString(t);
  }
  readTsServerPluginPaths() {
    return y("tsserver.pluginPaths", [], {
      fallbackSection: "typescript"
    });
  }
  readNpmLocation() {
    return y("tsserver.npm.path", null, {
      fallbackSection: "typescript",
      fallbackSubSectionNameOverride: "npm"
    });
  }
  readDisableAutomaticTypeAcquisition(t) {
    let e = y("tsserver.automaticTypeAcquisition.enabled", void 0, {
      fallbackSection: "typescript"
    });
    return e !== void 0 ? !e : t.get("typescript.disableAutomaticTypeAcquisition", !1);
  }
  readLocale() {
    let t = y("locale", "auto", {
      fallbackSection: "typescript"
    });
    return !t || t === "auto" ? null : t;
  }
  readUseSyntaxServer(t) {
    switch (y("tsserver.useSyntaxServer", void 0, {
      fallbackSection: "typescript"
    })) {
      case "never":
        return 0;
      case "always":
        return 1;
      case "auto":
        return 2;
    }
    let r = t.get("typescript.tsserver.useSeparateSyntaxServer", !0);
    return r === "forAllRequests" ? 1 : r === !0 ? 2 : 0;
  }
  readEnableDiagnosticsTelemetry() {
    return y("enableDiagnosticsTelemetry", !1, {
      fallbackSection: "typescript"
    });
  }
  readEnableProjectDiagnostics() {
    return y("tsserver.experimental.enableProjectDiagnostics", !1, {
      fallbackSection: "typescript"
    });
  }
  readUseVsCodeWatcher(t) {
    let e = t.get("files.watcherExclude") ?? {};
    if (e["**/node_modules/*/**"] === !0 || e["**/node_modules/**"] === !0 || e["**/node_modules"] === !0 || e["**"] === !0) return !1;
    let r = t.inspect("typescript.tsserver.experimental.useVsCodeWatcher");
    return typeof r?.globalValue == "boolean" ? r.globalValue : typeof r?.workspaceValue == "boolean" ? r.workspaceValue : typeof r?.workspaceFolderValue == "boolean" ? r.workspaceFolderValue : y("tsserver.watchOptions", sa, {
      fallbackSection: "typescript"
    }) === sa;
  }
  readWatchOptions() {
    let t = y("tsserver.watchOptions", void 0, {
      fallbackSection: "typescript"
    });
    if (!(!t || t === sa)) return {
      ...(t ?? {})
    };
  }
  readIncludePackageJsonAutoImports() {
    return y("preferences.includePackageJsonAutoImports", void 0, {
      fallbackSection: "typescript"
    });
  }
  readMaxTsServerMemory() {
    let r = y("tsserver.maxMemory", -1, {
      fallbackSection: "typescript",
      fallbackSubSectionNameOverride: "tsserver.maxTsServerMemory"
    });
    return r <= 0 && (r = fy()), r < 128 && (r = 128), Number.isSafeInteger(r) ? Math.max(r, 128) : ca;
  }
  readUseBundledNode() {
    return y("tsserver.experimental.useBundledNode", !0, {
      fallbackSection: "typescript"
    });
  }
  readDiagnosticDir() {
    let t = y("tsserver.diagnosticDir", void 0, {
      fallbackSection: "typescript"
    });
    return typeof t == "string" && t.length > 0 ? t : void 0;
  }
  readHeapSnapshot() {
    let e = y("tsserver.heapSnapshot", 0, {
      fallbackSection: "typescript"
    });
    return Number.isSafeInteger(e) ? Math.max(e, 0) : 0;
  }
  readHeapProfileConfiguration() {
    let e = y("tsserver.heapProfile", {
        enabled: !1,
        dir: void 0,
        interval: void 0
      }, {
        fallbackSection: "typescript"
      }),
      r = typeof e.enabled == "boolean" ? e.enabled : !1,
      n = typeof e.dir == "string" && e.dir.length > 0 ? e.dir : void 0,
      o = typeof e.interval == "number" && Number.isSafeInteger(e.interval) && e.interval > 0 ? e.interval : void 0;
    return {
      enabled: r,
      dir: n,
      interval: o
    };
  }
  readEnablePromptUseWorkspaceTsdk() {
    return y("tsdk.promptToUseWorkspaceVersion", !1, {
      fallbackSection: "typescript",
      fallbackSubSectionNameOverride: "enablePromptUseWorkspaceTsdk"
    });
  }
  readEnableTsServerTracing() {
    return y("tsserver.tracing.enabled", !1, {
      fallbackSection: "typescript",
      fallbackSubSectionNameOverride: "tsserver.enableTracing"
    });
  }
  readWorkspaceSymbolsExcludeLibrarySymbols() {
    return y("workspaceSymbols.excludeLibrarySymbols", !0, {
      scope: null,
      fallbackSection: "typescript"
    });
  }
  readWebProjectWideIntellisenseEnable() {
    return y("tsserver.web.projectWideIntellisense.enabled", !0, {
      fallbackSection: "typescript"
    });
  }
  readWebProjectWideIntellisenseSuppressSemanticErrors() {
    return this.readWebTypeAcquisition() && y("tsserver.web.projectWideIntellisense.suppressSemanticErrors", !1, {
      fallbackSection: "typescript"
    });
  }
  readWebTypeAcquisition() {
    return y("tsserver.web.typeAcquisition.enabled", !0, {
      fallbackSection: "typescript"
    });
  }
};
var sp = v(require("path")),
  ap = v(require("vscode")),
  or = class {
    static asAbsoluteWorkspacePath(t) {
      for (let e of ap.workspace.workspaceFolders || []) {
        let r = [`./${e.name}/`, `${e.name}/`, `.\\${e.name}\\`, `${e.name}\\`];
        for (let n of r) if (t.startsWith(n)) return sp.join(e.uri.fsPath, t.replace(n, ""));
      }
    }
  };
var $n = class extends Kn {
  fixPathPrefixes(t) {
    let e = ["~" + Dr.sep];
    for (let r of e) if (t.startsWith(r)) return Dr.join(cp.homedir(), t.slice(r.length));
    return t;
  }
  readGlobalTsdk(t) {
    let e = t.inspect("js/ts.tsdk.path");
    if (e && typeof e.globalValue == "string") return this.fixPathPrefixes(e.globalValue);
    let r = t.inspect("typescript.tsdk");
    return r && typeof r.globalValue == "string" ? this.fixPathPrefixes(r.globalValue) : null;
  }
  readLocalTsdk(t) {
    let e = t.inspect("js/ts.tsdk.path");
    if (e && typeof e.workspaceValue == "string") return this.fixPathPrefixes(e.workspaceValue);
    let r = t.inspect("typescript.tsdk");
    return r && typeof r.workspaceValue == "string" ? this.fixPathPrefixes(r.workspaceValue) : null;
  }
  readLocalNodePath(t) {
    return this.validatePath(this.readLocalNodePathWorker(t));
  }
  readLocalNodePathWorker(t) {
    let e = t.inspect("js/ts.tsserver.node.path"),
      r = e?.workspaceValue && typeof e.workspaceValue == "string" ? e : t.inspect("typescript.tsserver.nodePath");
    if (r?.workspaceValue && typeof r.workspaceValue == "string") {
      if (r.workspaceValue === "node") return this.findNodePath();
      let n = this.fixPathPrefixes(r.workspaceValue);
      return Dr.isAbsolute(n) ? n : or.asAbsoluteWorkspacePath(n) || null;
    }
    return null;
  }
  readGlobalNodePath(t) {
    return this.validatePath(this.readGlobalNodePathWorker(t));
  }
  readGlobalNodePathWorker(t) {
    let e = t.inspect("js/ts.tsserver.node.path"),
      r = e?.globalValue && typeof e.globalValue == "string" ? e : t.inspect("typescript.tsserver.nodePath");
    if (r?.globalValue && typeof r.globalValue == "string") {
      if (r.globalValue === "node") return this.findNodePath();
      let n = this.fixPathPrefixes(r.globalValue);
      if (Dr.isAbsolute(n)) return n;
    }
    return null;
  }
  findNodePath() {
    try {
      return lp.execFileSync("node", ["-e", "console.log(process.execPath)"], {
        windowsHide: !0,
        timeout: 2e3,
        cwd: sr.workspace.workspaceFolders?.[0].uri.fsPath,
        encoding: "utf-8"
      }).trim();
    } catch {
      return sr.window.showWarningMessage(sr.l10n.t("Could not detect a Node installation to run TS Server.")), null;
    }
  }
  validatePath(t) {
    return t && (!Bn.existsSync(t) || Bn.lstatSync(t).isDirectory()) ? (sr.window.showWarningMessage(sr.l10n.t("The path {0} doesn't point to a valid Node installation to run TS Server. Falling back to bundled Node.", t)), null) : t;
  }
};
var Hn = class {
  constructor(t) {
    this._sharedProperties = {};
    this._reporter = t;
  }
  setSharedProperty(t, e) {
    this._sharedProperties[t] = e;
  }
  postEvent(t, e) {
    let r = {
      ...this._sharedProperties,
      ...Object.fromEntries(e)
    };
    this._reporter.sendTelemetryEvent(t, r);
  }
  postEventObj(t, e) {
    this._reporter.sendTelemetryEvent(t, {
      ...this._sharedProperties,
      ...e
    });
  }
  dispose() {
    this._reporter.dispose();
  }
};
var zn = class {
  constructor(t, e, r, n) {
    this._experimentationServicePromise = gy(t, e, r, n);
  }
  async getTreatmentVariable(t, e) {
    let r = await this._experimentationServicePromise;
    try {
      return (await r.getTreatmentVariableAsync("vscode", t, !0)) ?? e;
    } catch {
      return e;
    }
  }
};
async function gy(i, t, e, r) {
  return {
    initialFetch: Promise.resolve(),
    getTreatmentVariableAsync: async () => {}
  };
}
var gn = v(require("vscode"));
var Ee = v(require("vscode"));
ar();
ve();
ma();
var Jo = require("path");
yt();
eo();
var Fr = v(require("vscode"));
dt();
le();
ji();
Zn();
function ky(i, t) {
  return i === t ? !0 : i.code === t.code && i.message === t.message && i.severity === t.severity && i.source === t.source && i.range.isEqual(t.range) && Kt(i.relatedInformation || Vi, t.relatedInformation || Vi, (e, r) => e.message === r.message && e.location.range.isEqual(r.location.range) && e.location.uri.fsPath === r.location.uri.fsPath) && Kt(i.tags || Vi, t.tags || Vi);
}
var ha = class {
  constructor(t, e) {
    this.file = t;
    this.language = e;
    this._diagnostics = new Map();
  }
  updateDiagnostics(t, e, r, n) {
    return t !== this.language && (this._diagnostics.clear(), this.language = t), this._diagnostics.get(e)?.length === 0 && r.length === 0 ? !1 : e === 3 ? this.updateRegionDiagnostics(r, n) : (this._diagnostics.set(e, r), !0);
  }
  getAllDiagnostics(t) {
    return t.getValidate(this.language) ? [...this.get(0), ...this.get(1), ...this.getSuggestionDiagnostics(t)] : [];
  }
  delete(t) {
    for (let [e, r] of this._diagnostics) this._diagnostics.set(e, r.filter(n => !ky(n, t)));
  }
  updateRegionDiagnostics(t, e) {
    if (!this._diagnostics.get(1)) return this._diagnostics.set(1, t), !0;
    let n = this._diagnostics.get(1).filter(o => !e.some(s => o.range.intersection(s)));
    return n.push(...t), this._diagnostics.set(1, n), !0;
  }
  getSuggestionDiagnostics(t) {
    let e = t.getEnableSuggestions(this.language);
    return this.get(2).filter(r => e ? !0 : r.tags && (r.tags.includes(Fr.DiagnosticTag.Unnecessary) || r.tags.includes(Fr.DiagnosticTag.Deprecated)));
  }
  get(t) {
    return this._diagnostics.get(t) || [];
  }
};
function Iy(i, t) {
  return i.validate === t.validate && i.enableSuggestions === t.enableSuggestions;
}
var va = class i {
    constructor() {
      this._languageSettings = new Map();
    }
    static {
      this.defaultSettings = {
        validate: !0,
        enableSuggestions: !0
      };
    }
    getValidate(t) {
      return this.get(t).validate;
    }
    setValidate(t, e) {
      return this.update(t, r => ({
        validate: e,
        enableSuggestions: r.enableSuggestions
      }));
    }
    getEnableSuggestions(t) {
      return this.get(t).enableSuggestions;
    }
    setEnableSuggestions(t, e) {
      return this.update(t, r => ({
        validate: r.validate,
        enableSuggestions: e
      }));
    }
    get(t) {
      return this._languageSettings.get(t) || i.defaultSettings;
    }
    update(t, e) {
      let r = this.get(t),
        n = e(r);
      return this._languageSettings.set(t, n), !Iy(r, n);
    }
  },
  ya = class extends A {
    constructor(e, r) {
      super();
      this._telemetryReporter = e;
      this._diagnosticsCollection = r;
      this._diagnosticCodesMap = new Map();
      this._diagnosticSnapshotsMap = new Ge(e => e.toString(), {
        onCaseInsensitiveFileSystem: !1
      });
      this._register(Fr.workspace.onDidChangeTextDocument(n => {
        (n.document.languageId === "typescript" || n.document.languageId === "typescriptreact") && this._updateAllDiagnosticCodesAfterTimeout();
      })), this._updateAllDiagnosticCodesAfterTimeout(), this._registerTelemetryEventEmitter();
    }
    logDiagnosticsPerformanceTelemetry(e) {
      for (let r of e) this._telemetryReporter.logTelemetry("diagnostics.performance", {
        syntaxDiagDuration: r.syntaxDiag,
        semanticDiagDuration: r.semanticDiag,
        suggestionDiagDuration: r.suggestionDiag,
        regionSemanticDiagDuration: r.regionSemanticDiag,
        fileLineCount: r.fileLineCount
      });
    }
    _updateAllDiagnosticCodesAfterTimeout() {
      clearTimeout(this._timeout), this._timeout = setTimeout(() => this._updateDiagnosticCodes(), 5e3);
    }
    _increaseDiagnosticCodeCount(e) {
      e !== void 0 && this._diagnosticCodesMap.set(Number(e), (this._diagnosticCodesMap.get(Number(e)) || 0) + 1);
    }
    _updateDiagnosticCodes() {
      this._diagnosticsCollection.forEach((e, r) => {
        let n = this._diagnosticSnapshotsMap.get(e);
        this._diagnosticSnapshotsMap.set(e, r), r.filter(s => !n?.some(a => ht(s, a))).forEach(s => {
          let a = s.code;
          this._increaseDiagnosticCodeCount(typeof a == "string" || typeof a == "number" ? a : a?.value);
        });
      });
    }
    _registerTelemetryEventEmitter() {
      this._telemetryEmitter = setInterval(() => {
        if (this._diagnosticCodesMap.size > 0) {
          let e = "";
          this._diagnosticCodesMap.forEach((r, n) => {
            e += `${n}:${r},`;
          }), this._diagnosticCodesMap.clear(), this._telemetryReporter.logTelemetry("typescript.diagnostics", {
            diagnosticCodes: e
          });
        }
      }, 300 * 1e3);
    }
    dispose() {
      super.dispose(), clearTimeout(this._timeout), clearInterval(this._telemetryEmitter);
    }
  },
  to = class extends A {
    constructor(e, r, n, o) {
      super();
      this._settings = new va();
      this._updateDelay = 50;
      this._diagnostics = new Ge(void 0, {
        onCaseInsensitiveFileSystem: o
      }), this._pendingUpdates = new Ge(void 0, {
        onCaseInsensitiveFileSystem: o
      }), this._currentDiagnostics = this._register(Fr.languages.createDiagnosticCollection(e)), (Math.random() * 1e3 <= 1 || r.enableDiagnosticsTelemetry) && (this._diagnosticsTelemetryManager = this._register(new ya(n, this._currentDiagnostics)));
    }
    dispose() {
      super.dispose();
      for (let e of this._pendingUpdates.values()) clearTimeout(e);
      this._pendingUpdates.clear();
    }
    reInitialize() {
      this._currentDiagnostics.clear(), this._diagnostics.clear();
    }
    setValidate(e, r) {
      this._settings.setValidate(e, r) && this.rebuildAll();
    }
    setEnableSuggestions(e, r) {
      this._settings.setEnableSuggestions(e, r) && this.rebuildAll();
    }
    updateDiagnostics(e, r, n, o, s) {
      let a = !1,
        c = this._diagnostics.get(e);
      if (c) a = c.updateDiagnostics(r, n, o, s);else if (o.length) {
        let l = new ha(e, r);
        l.updateDiagnostics(r, n, o, s), this._diagnostics.set(e, l), a = !0;
      }
      a && this.scheduleDiagnosticsUpdate(e);
    }
    configFileDiagnosticsReceived(e, r) {
      this._currentDiagnostics.set(e, r);
    }
    deleteAllDiagnosticsInFile(e) {
      this._currentDiagnostics.delete(e), this._diagnostics.delete(e);
    }
    deleteDiagnostic(e, r) {
      let n = this._diagnostics.get(e);
      n && (n.delete(r), this.rebuildFile(n));
    }
    getDiagnostics(e) {
      return this._currentDiagnostics.get(e) || [];
    }
    logDiagnosticsPerformanceTelemetry(e) {
      this._diagnosticsTelemetryManager?.logDiagnosticsPerformanceTelemetry(e);
    }
    scheduleDiagnosticsUpdate(e) {
      this._pendingUpdates.has(e) || this._pendingUpdates.set(e, setTimeout(() => this.updateCurrentDiagnostics(e), this._updateDelay));
    }
    updateCurrentDiagnostics(e) {
      this._pendingUpdates.has(e) && (clearTimeout(this._pendingUpdates.get(e)), this._pendingUpdates.delete(e));
      let r = this._diagnostics.get(e);
      this._currentDiagnostics.set(e, r ? r.getAllDiagnostics(this._settings) : []);
    }
    rebuildAll() {
      this._currentDiagnostics.clear();
      for (let e of this._diagnostics.values()) this.rebuildFile(e);
    }
    rebuildFile(e) {
      this._currentDiagnostics.set(e.file, e.getAllDiagnostics(this._settings));
    }
  };
var ro = class {
  constructor() {
    this.version = -1;
    this.document = "";
  }
  execute(t, e) {
    return this.response && this.matches(t) ? this.response = this.response.then(r => r.type === "cancelled" ? e() : r) : this.reset(t, e);
  }
  matches(t) {
    return this.version === t.version && this.document === t.uri.toString();
  }
  async reset(t, e) {
    return this.version = t.version, this.document = t.uri.toString(), this.response = e();
  }
};
ae();
le();
ve();
ri();