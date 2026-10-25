function E2(r, e) {
  if (r && (e = ni(e, "workspaceFolder", r.uri.fsPath)), rn.workspace.workspaceFolders?.length && (e = ni(e, "workspaceRoot", rn.workspace.workspaceFolders[0].uri.fsPath)), it.isAbsolute(e)) return e;
  if (r) return it.join(r.uri.fsPath, e);
}
async function Hne(r, e, t) {
  if (t.outFiles || !e) return;
  let n;
  if (t.program ? (n = E2(e, t.program), n && (n = it.dirname(n))) : t.cwd && (n = E2(e, t.cwd)), !n || Um(e.uri.fsPath, n)) return;
  let i = await ma(n, async o => !o.includes("node_modules") && (await r.exists(it.join(o, "package.json"))) ? o : void 0);
  if (i) {
    let o = Te(it.relative(e.uri.fsPath, i));
    o.length && (t.outFiles = [...Ph.outFiles, `\${workspaceFolder}/${o}/**/*.js`, `!\${workspaceFolder}/${o}/**/node_modules/**`]);
  }
}
var gne = ["index.js", "main.js"];
async function N0(r, e, t) {
  let n = {
    type: "pwa-node",
    request: "launch",
    name: Vs.t("Launch Program"),
    skipFiles: ["<node_internals>/**"]
  };
  t && t.noDebug && (n.noDebug = !0);
  let i = await P2(r, "package.json"),
    o,
    s = !1;
  if (i && i.name === "mern-starter") return e && rv(Vs.t("Launch configuration for '{0}' project created.", "Mern Starter")), bne(n), n;
  if (i && (o = await Ine(r, i, e), o && e && rv(Vs.t("Launch configuration created based on 'package.json'."))), !o) {
    let a = rn.window.activeTextEditor;
    a && Lh.includes(a.document.languageId) && (s = a.document.languageId !== "javascript", o = r ? it.relative(r.uri.fsPath, a.document.uri.fsPath) : a.document.uri.fsPath, it.isAbsolute(o) || (o = "${workspaceFolder}" + it.sep + o));
  }
  if (!o && r) {
    let a = r.uri.fsPath;
    o = await Ai(gne.map(async c => (await Fr(np.promises, it.join(a, c))) && "${workspaceFolder}" + it.sep + c));
  }
  if (o || (o = "${file}"), o && (n.program = o, r || (n.__workspaceFolder = it.dirname(o))), s || rn.workspace.textDocuments.some(a => vne(a.languageId))) {
    e && rv(Vs.t("Adjust glob pattern(s) in the 'outFiles' attribute so that they cover the generated JavaScript."));
    let a = "",
      c = await P2(r, "tsconfig.json");
    if (c?.compilerOptions?.outDir && yne()) {
      let u = c.compilerOptions.outDir;
      it.isAbsolute(u) || (a = u, a.indexOf("./") === 0 && (a = a.substr(2)), a[a.length - 1] !== "/" && (a += "/")), n.preLaunchTask = "tsc: build - tsconfig.json";
    }
    n.outFiles = ["${workspaceFolder}/" + a + "**/*.js"];
  }
  return n;
}
function yne() {
  let r = rn.workspace.getConfiguration().get("typescript.tsc.autoDetect");
  return r !== "off" && r !== "watch";
}
function bne(r) {
  r.request === "launch" && (r.runtimeExecutable = "nodemon", r.program = "${workspaceFolder}/index.js", r.restart = !0, r.env = {
    BABEL_DISABLE_CACHE: "1",
    NODE_ENV: "development"
  }, r.console = "integratedTerminal", r.internalConsoleOptions = "neverOpen");
}
function vne(r) {
  return r === "typescript" || r === "coffeescript";
}
async function P2(r, e) {
  if (r) try {
    let t = await np.promises.readFile(it.join(r.uri.fsPath, e), "utf8");
    return JSON.parse(t);
  } catch {}
}
async function Ine(r, e, t) {
  let n;
  try {
    if (e.main ? n = e.main : e.scripts && typeof e.scripts.start == "string" && (n = e.scripts.start.split(" ").pop()), n) {
      let i;
      if (it.isAbsolute(n) ? i = n : (i = r ? it.join(r.uri.fsPath, n) : void 0, n = it.join("${workspaceFolder}", n)), t && i && !(await Fr(np.promises, i)) && !(await Fr(np.promises, i + ".js"))) return;
    }
  } catch {}
  return n;
}
var C2 = g(require("vscode"));
var ip = class extends Dn {
  async resolveDebugConfigurationAsync(e, t) {
    if (t.cwd || (t.cwd = O0(void 0, e)), t.request === "launch" && !t.command) {
      await _h(C2.commands, "extension.js-debug.createDebuggerTerminal", void 0, e);
      return;
    }
    return t.remoteRoot && !t.localRoot && (t.localRoot = "${workspaceFolder}"), PI(t);
  }
  getType() {
    return "node-terminal";
  }
};
var wne = r => r.request === "launch",
  Ane = r => r.request === "attach",
  Gs = class extends Dn {
    constructor(t, n, i, o, s) {
      super(t);
      this.nodeProvider = n;
      this.terminalProvider = i;
      this.location = o;
      this.fs = s;
    }
    async resolveBrowserCommon(t, n) {
      if (n.request, n.server && "program" in n.server) {
        let o = {
          ...n.server,
          type: "pwa-node",
          request: "launch",
          name: `${n.name}: Server`
        };
        n.server = await this.nodeProvider.resolveDebugConfiguration(t, o);
      } else n.server && "command" in n.server && (n.server = await this.terminalProvider.resolveDebugConfiguration(t, {
        ...n.server,
        type: "node-terminal",
        request: "launch",
        name: `${n.name}: Server`
      }));
      let i = this.location === "remote" ? "ui" : "workspace";
      if (wne(n) && !n.browserLaunchLocation && (n.browserLaunchLocation = i), Ane(n) && !n.browserAttachLocation && (n.browserAttachLocation = i), n.request === "launch") {
        let o = n;
        this.applyDefaultRuntimeExecutable(o);
      }
    }
    getSuggestedWorkspaceFolders(t) {
      return [t.rootPath, t.webRoot];
    }
    async resolveDebugConfigurationWithSubstitutedVariables(t, n) {
      if ("__pendingTargetId" in n) return n;
      let i = n;
      if ("port" in i && typeof i.port == "string" && (i.port = Number(i.port)), i.request === "launch") {
        let o = await this.ensureNoLockfile(i);
        if (o === void 0) return;
        i = o;
      }
      return i;
    }
    async ensureNoLockfile(t) {
      if (t.request !== "launch") return t;
      let n = t;
      if (n.userDataDir === !1 || n.port && !(await bM(n.port))) return t;
      let i = typeof n.userDataDir == "string" ? n.userDataDir : (0, sp.join)(this.extensionContext.storagePath ?? (0, x2.tmpdir)(), n.runtimeArgs?.includes("--headless") ? ".headless-profile" : ".profile"),
        o = (0, sp.join)(i, process.platform === "win32" ? "lockfile" : "SingletonLock");
      if (await Ai([vL(this.fs, o), this.isVsCodeLocked((0, sp.join)(i, "code.lock"))])) {
        let a = op.t("Debug Anyway");
        if ((await Zf.window.showErrorMessage(op.t("It looks like a browser is already running from {0}. Please close it before trying to debug, otherwise VS Code may not be able to connect to it.", n.userDataDir === !0 ? op.t("an old debug session") : op.t("the configured userDataDir")), {
          modal: !0
        }, a)) !== a) return;
      }
      return {
        ...t,
        userDataDir: i
      };
    }
    async isVsCodeLocked(t) {
      try {
        let n = Number(await this.fs.readFile(t, "utf-8"));
        return process.kill(n, 0), !0;
      } catch {
        return !1;
      }
    }
  };
Gs = I([(0, ko.injectable)(), m(0, (0, ko.inject)(Ue)), m(1, (0, ko.inject)(qs)), m(2, (0, ko.inject)(ip)), m(3, (0, ko.inject)(Vn)), m(4, (0, ko.inject)(se))], Gs);
var Ks = class extends To {
  provide() {
    return this.createLaunchConfigFromContext() || this.getDefaultLaunch();
  }
  getTriggerKind() {
    return Zf.DebugConfigurationProviderTriggerKind.Initial;
  }
  createLaunchConfigFromContext() {
    let e = Zf.window.activeTextEditor;
    if (e && e.document.languageId === "html") return {
      type: this.getType(),
      request: "launch",
      name: `Open ${(0, sp.basename)(e.document.uri.fsPath)}`,
      file: e.document.uri.fsPath
    };
  }
  getDefaultLaunch() {
    return {
      type: this.getType(),
      request: "launch",
      name: op.t("Launch Chrome against localhost"),
      url: "http://localhost:8080",
      webRoot: "${workspaceFolder}"
    };
  }
};
Ks = I([(0, ko.injectable)()], Ks);
var F0 = g(T());
var ap = class extends Gs {
  async resolveDebugConfigurationAsync(e, t) {
    if (!t.name && !t.type && !t.request) {
      let n = new hc().createLaunchConfigFromContext();
      if (!n) return null;
      t = n;
    }
    return await this.resolveBrowserCommon(e, t), t.request === "attach" ? {
      ...Xp,
      ...t
    } : {
      ...xh,
      ...t
    };
  }
  getType() {
    return "pwa-chrome";
  }
};
ap = I([(0, F0.injectable)()], ap);
var hc = class extends Ks {
  getType() {
    return "pwa-chrome";
  }
};
hc = I([(0, F0.injectable)()], hc);
var D2 = g(ie()),
  B0 = g(T());
var cp = class extends Gs {
  async resolveDebugConfigurationAsync(e, t) {
    if (!t.name && !t.type && !t.request) {
      let n = new mc().createLaunchConfigFromContext();
      if (!n) return;
      t = n;
    }
    return await this.resolveBrowserCommon(e, t), t.useWebView && (t.timeout = t.timeout ?? 0), t.request === "attach" ? {
      ...wI,
      ...t
    } : {
      ...AI,
      ...t
    };
  }
  getType() {
    return "pwa-msedge";
  }
};
cp = I([(0, B0.injectable)()], cp);
var mc = class extends Ks {
  getType() {
    return "pwa-msedge";
  }
  getDefaultLaunch() {
    return {
      ...super.getDefaultLaunch(),
      name: D2.t("Launch Edge against localhost")
    };
  }
};
mc = I([(0, B0.injectable)()], mc);
var nv = g(ie()),
  L2 = g(nm()),
  U0 = require("fs"),
  T2 = g(T()),
  Ft = g(require("path")),
  $2 = g(require("vscode"));
var _ne = ["workspace"],
  up = class extends Dn {
    async resolveDebugConfigurationAsync(e, t) {
      let n = new vl(t.args),
        i = await Pne(e, t, n);
      if (t.debugWebWorkerHost === void 0) {
        let o = i?.value.extensionKind ?? _ne;
        t = {
          ...t,
          debugWebWorkerHost: o.length === 1 && o[0] === "web"
        };
      }
      if (Dh(t), t.debugWebWorkerHost && (t.outFiles = []), !t.outFiles && i && e) {
        let o = await Sne(e, i);
        o && (t.outFiles = o);
      }
      return Promise.resolve({
        ...II,
        ...t
      });
    }
    async resolveDebugConfigurationWithSubstitutedVariables(e, t) {
      let n = t;
      try {
        let i = await Cne(n);
        i && (n.env = {
          ...n.env,
          ...i.env
        }, n.args = [...(n.args || []), ...(i.config.launchArgs || []), `--extensionDevelopmentPath=${i.extensionDevelopmentPath}`, `--extensionTestsPath=${i.extensionTestsPath}`]);
      } catch (i) {
        if (i instanceof Gr) return;
        throw i;
      }
      return n;
    }
    getType() {
      return "pwa-extensionHost";
    }
  };
up = I([(0, T2.injectable)()], up);
var Sne = async (r, e) => {
    if (!e.value.main) return;
    let t = Ft.resolve(Ft.dirname(e.path), e.value.main),
      n = Ft.relative(r.uri.fsPath, Ft.dirname(e.path)),
      o = Ft.relative(Ft.dirname(e.path), t).split(Ft.sep)[0];
    return [Ft.join("${workspaceFolder}", n, o, "**/*.js").replaceAll("\\", "/")];
  },
  Ene = "--extensionDevelopmentPath",
  Pne = async (r, e, t) => {
    let n = t.get(Ene);
    if (!n) return;
    let i = ni(n, "workspaceFolder", r?.uri.fsPath ?? e.__workspaceFolder ?? "");
    try {
      let o = Ft.join(i, "package.json"),
        s = await U0.promises.readFile(o, "utf-8");
      return {
        value: JSON.parse(s),
        path: o
      };
    } catch {
      return;
    }
  },
  Cne = async r => {
    let {
        testConfiguration: e
      } = r,
      {
        testConfigurationLabel: t
      } = r;
    if (!e) return;
    let n = Ft.join("node_modules", "@vscode", "test-cli", "out", "bin.mjs"),
      i = await ma(e, async c => {
        let u = Ft.join(c, n);
        return (await uo(U0.promises, u)) ? c : void 0;
      });
    if (!i) throw new Error(nv.t("Cannot find `{0}` installed in {1}", "@vscode/test-cli", Ft.dirname(e)));
    let o = await (0, L2.default)(process.execPath, [Ft.join(i, n), "--config", e, "--list-configuration"], {
        env: {
          ...process.env,
          ELECTRON_RUN_AS_NODE: "1"
        }
      }),
      s = JSON.parse(o.stdout);
    if (s.length === 1) return s[0];
    if (s.length && !t && (t = await $2.window.showQuickPick(s.map((c, u) => c.config.label || String(u)), {
      title: nv.t("Select test configuration to run")
    }), !t)) throw new Gr("cancelled");
    let a = s.find((c, u) => c.config.label === t || String(u) === t);
    if (!a) throw new Error(nv.t("Cannot find test configuration with label `{0}`, got: {1}", String(t), s.map((c, u) => c.config.label || u).join(", ")));
    return a;
  };
var ov = g(ie()),
  q0 = g(T()),
  fp = g(require("path")),
  eh = g(require("vscode"));
var lp = g(ie()),
  O2 = g(require("fs")),
  iv = g(require("path")),
  Fe = g(require("vscode"));
var k2 = require("vscode"),
  W0 = async r => {
    try {
      return await k2.commands.executeCommand("npm.packageManager", r?.uri);
    } catch {
      return "npm";
    }
  },
  R2 = async (r, e) => `${await W0(e)} run ${r}`;
async function N2(r) {
  let e = await V0(r ? [r] : void 0);
  if (!e) return;
  let t = async a => {
    let c = Fe.workspace.getWorkspaceFolder(Fe.Uri.file(a.directory));
    _h(Fe.commands, "extension.js-debug.createDebuggerTerminal", await R2(a.name, c), c, {
      cwd: a.directory
    });
  };
  if (e.length === 1) return t(e[0]);
  let n = e.some(a => a.directory !== e[0].directory),
    i = Fe.window.createQuickPick(),
    o,
    s = [];
  for (let a of e) a.directory !== o && n && (s.push({
    label: iv.basename(a.directory),
    kind: Fe.QuickPickItemKind.Separator
  }), o = a.directory), s.push({
    script: a,
    label: a.name,
    description: a.command
  });
  i.items = s, i.onDidAccept(async () => {
    t(i.selectedItems[0].script), i.dispose();
  }), i.show();
}
var j0 = (r, e) => r.score > e.score ? r : e;
async function V0(r, e = !1) {
  let t = r ?? Fe.workspace.workspaceFolders ?? [];
  if (!t || t.length === 0) {
    e || Fe.window.showErrorMessage(lp.t("You need to open a workspace folder to debug npm scripts."));
    return;
  }
  let n = (await Promise.all(t.map(s => Fe.workspace.findFiles(new Fe.RelativePattern(s, "**/package.json"), "**/{node_modules,.vscode-test}/**")))).flat();
  if (n.length === 0) {
    e || Fe.window.showErrorMessage(lp.t("No package.json files found in your workspace."));
    return;
  }
  let i = [],
    o = {
      path: n[0].fsPath,
      score: 0
    };
  for (let {
    fsPath: s
  } of new Set(n)) {
    o = j0(o, {
      path: s,
      score: 1
    });
    let a;
    try {
      a = JSON.parse(await Om(s));
    } catch (c) {
      e || M2("showWarningMessage", lp.t("Could not read {0}: {1}", s, c.message), s), o = j0(o, {
        path: void 0,
        score: 3
      });
      continue;
    }
    if (o = j0(o, {
      path: void 0,
      score: 2
    }), !!a.scripts) for (let c of Object.keys(a.scripts)) i.push({
      directory: iv.dirname(s),
      name: c,
      command: a.scripts[c]
    });
  }
  if (i.length === 0) {
    o.path && !e && M2("showErrorMessage", lp.t("No npm scripts found in your package.json"), o.path);
    return;
  }
  return i.sort((s, a) => (s.name === "start" ? -1 : 0) + (a.name === "start" ? 1 : 0)), i;
}
var xne = `{
  "scripts": {
    
  }
}
`;
async function M2(r, e, t) {
  let n = lp.t("Edit package.json");
  if ((await Fe.window[r](e, n)) !== n) return;
  if (O2.existsSync(t)) {
    let a = await Fe.workspace.openTextDocument(t);
    await Fe.window.showTextDocument(a);
    return;
  }
  let i = await Fe.workspace.openTextDocument(Fe.Uri.file(t).with({
      scheme: "untitled"
    })),
    o = await Fe.window.showTextDocument(i);
  await o.edit(a => a.insert(new Fe.Position(0, 0), xne));
  let s = new Fe.Position(2, 5);
  o.selection = new Fe.Selection(s, s);
}
var pp = class extends To {
  provide(e) {
    return N0(e, !0);
  }
  getType() {
    return "pwa-node";
  }
  getTriggerKind() {
    return eh.DebugConfigurationProviderTriggerKind.Initial;
  }
};
pp = I([(0, q0.injectable)()], pp);
var Dne = ["cwd", "program"],
  dp = class extends To {
    async provide(e) {
      let t = io(await Promise.all([this.getFromNpmScripts(e), this.getFromActiveFile()]));
      if (e) for (let n of t) {
        let i = n;
        for (let o of Dne) {
          let s = i[o];
          s && fp.isAbsolute(s) && (i[o] = fp.join("${workspaceFolder}", fp.relative(e.uri.fsPath, s)));
        }
      }
      return t;
    }
    getType() {
      return "pwa-node";
    }
    getTriggerKind() {
      return eh.DebugConfigurationProviderTriggerKind.Dynamic;
    }
    async getFromNpmScripts(e) {
      let t = {
        type: xc("node-terminal"),
        name: ov.t("JavaScript Debug Terminal"),
        request: "launch",
        cwd: e?.uri.fsPath
      };
      if (!e) return [t];
      let n = await V0([e], !0);
      if (!n) return [t];
      let i = await W0(e);
      return n.map(o => ({
        type: xc("node-terminal"),
        name: ov.t("Run Script: {0}", o.name),
        request: "launch",
        command: `${i} run ${o.name}`,
        cwd: o.directory
      })).concat(t);
    }
    getFromActiveFile() {
      let e = eh.window.activeTextEditor;
      return !e || !Lh.includes(e.document.languageId) || e.document.uri.scheme !== "file" ? [] : [{
        type: xc("pwa-node"),
        name: ov.t("Run Current File"),
        request: "launch",
        program: e.document.uri.fsPath
      }];
    }
  };
dp = I([(0, q0.injectable)()], dp);
var F2 = [ap, cp, up, qs, ip],
  B2 = [hc, mc, pp, dp];
var hp = g(ie()),
  th = g(T()),
  K0 = require("url"),
  kr = g(require("vscode"));
function G0(r, e) {
  if (r) {
    try {
      if (new K0.URL(r).hostname) return r;
    } catch {}
    try {
      let t = `http://${r}`,
        n = new K0.URL(t);
      if (!e || n.port) return t;
    } catch {}
  }
}
var mp = class {
  constructor(e, t) {
    this.defaultBrowser = e;
    this.context = t;
  }
  register(e) {
    e.subscriptions.push(kr.commands.registerCommand("extension.js-debug.debugLink", t => this.handle(t)));
  }
  async handle(e) {
    if (e = e ?? (await this.getLinkFromTextEditor()) ?? (await this.getLinkFromQuickInput()), !e) return;
    let t = "pwa-chrome";
    try {
      (await this.defaultBrowser.lookup()) === "edge" && (t = "pwa-msedge");
    } catch {}
    let n = Je(kr.workspace, "debug.javascript.debugByLinkOptions") ?? {},
      i = {
        ...(typeof n == "string" ? {} : n),
        type: xc(t),
        name: e,
        request: "launch",
        url: e
      };
    kr.debug.startDebugging(kr.workspace.workspaceFolders?.[0], i), this.persistConfig(i);
  }
  getLinkFromTextEditor() {
    let e = kr.window.activeTextEditor;
    if (e) return G0(e.document.getText(e.selection), !0);
  }
  async getLinkFromQuickInput() {
    let e = await kr.env.clipboard.readText(),
      t = await kr.window.showInputBox({
        value: G0(e, !1) || this.mostRecentLink,
        placeHolder: "https://localhost:8080",
        validateInput: n => {
          if (n && !G0(n, !1)) return hp.t("The URL provided is invalid");
        }
      });
    if (t) return this.mostRecentLink = t, t;
  }
  async persistConfig(e) {
    if (this.context.globalState.get("saveDebugLinks") === !1) return;
    let t = kr.workspace.getConfiguration("launch"),
      n = t.get("configurations") ?? [];
    if (n.some(a => a.url === e.url)) return;
    let i = hp.t("Yes"),
      o = hp.t("Never"),
      s = await kr.window.showInformationMessage(hp.t("Would you like to save a configuration in your launch.json for easy access later?"), i, hp.t("No"), o);
    s === o && this.context.globalState.update("saveDebugLinks", !1), s === i && (await t.update("configurations", [...n, e]));
  }
};
mp = I([(0, th.injectable)(), m(0, (0, th.inject)(fl)), m(1, (0, th.inject)(Ue))], mp);
var Hp = g(ie()),
  yp = g(T()),
  nn = g(require("vscode"));
var U2 = "neverRemind",
  gp = class {
    constructor(e, t, n) {
      this.fs = e;
      this.context = t;
      this.tracker = n;
      this.dismissedForSession = !1;
      this.isPrompting = !1;
    }
    register(e) {
      e.subscriptions.push(ae(nn.commands, "extension.js-debug.getDiagnosticLogs", async () => {
        let t = await this.getTargetSession();
        if (!t) return;
        let n = await nn.window.showSaveDialog({
          filters: {
            JSON: ["json"]
          }
        });
        n && t.customRequest("saveDiagnosticLogs", {
          toFile: n.fsPath
        });
      }), ae(nn.commands, "extension.js-debug.createDiagnostics", async () => this.getDiagnosticInfo(await this.getTargetSession())), nn.debug.onDidReceiveDebugSessionCustomEvent(async t => {
        if (t.event === "openDiagnosticTool") return this.openDiagnosticTool(t.body.file);
        if (t.event !== "suggestDiagnosticTool" || this.dismissedForSession || this.context.workspaceState.get(U2) || this.isPrompting) return;
        this.isPrompting = !0;
        let n = Hp.t("Yes"),
          i = Hp.t("Not Now"),
          o = Hp.t("Never"),
          s = await nn.window.showInformationMessage("It looks like you might be having trouble with breakpoints. Would you like to open our diagnostic tool?", n, i, o);
        switch (this.isPrompting = !1, s) {
          case n:
            this.getDiagnosticInfo(await this.getTargetSession(), !0);
            break;
          case o:
            e.workspaceState.update(U2, !0);
            break;
          case i:
            this.dismissedForSession = !0;
            break;
        }
      }));
    }
    getTargetSession() {
      let e = nn.debug.activeDebugSession;
      if (!e || !Bo(e?.type)) return this.pickSession();
      if (Pe.isConcreteSession(e)) return e;
      let t = this.tracker.getChildren(e);
      return t.length === 1 ? t[0] : this.pickSession();
    }
    pickSession() {
      return Pe.pickSession(this.tracker.getConcreteSessions(), Hp.t("Select the session you want to inspect:"));
    }
    async getDiagnosticInfo(e, t = !1) {
      if (!e || !this.tracker.isRunning(e)) {
        nn.window.showErrorMessage(Hp.t('It looks like your debug session has already ended. Try debugging again, then run the "Debug: Diagnose Breakpoint Problems" command.'));
        return;
      }
      let {
        file: n
      } = await e.customRequest("createDiagnostics", {
        fromSuggestion: t
      });
      await this.openDiagnosticTool(n);
    }
    async openDiagnosticTool(e) {
      let t = nn.window.createWebviewPanel("jsDebugDiagnostics", "Debug Diagnostics", nn.ViewColumn.Active, {
        enableScripts: !0
      });
      t.webview.html = await this.fs.readFile(e, "utf-8");
    }
  };
gp = I([(0, yp.injectable)(), m(0, (0, yp.inject)(se)), m(1, (0, yp.inject)(Ue)), m(2, (0, yp.inject)(Pe))], gp);
var bp = g(ie()),
  W2 = g(T()),
  Ln = g(require("vscode"));
var Hc = class {
  register(e) {
    e.subscriptions.push(Ln.debug.onDidReceiveDebugSessionCustomEvent(t => {
      if (t.event !== "suggestDisableSourcemap" || !Bo(t.session.type)) return;
      let n = t.body;
      this.unmap(t.session, n.source).catch(i => Ln.window.showErrorMessage(i.message));
    }));
  }
  async unmap(e, t) {
    (Je(Ln.workspace, "debug.javascript.unmapMissingSources") || (await this.prompt())) && (await e.customRequest("disableSourcemap", {
      source: t
    }));
  }
  async prompt() {
    let e = bp.t("Always"),
      t = bp.t("Always in this Workspace"),
      n = bp.t("Yes");
    switch (await Ln.window.showInformationMessage(bp.t("This is a missing file path referenced by a sourcemap. Would you like to debug the compiled version instead?"), e, t, bp.t("No"), n)) {
      case e:
        return bI(Ln.workspace, "debug.javascript.unmapMissingSources", !0, Ln.ConfigurationTarget.Global), !0;
      case t:
        return bI(Ln.workspace, "debug.javascript.unmapMissingSources", !0, Ln.ConfigurationTarget.Workspace), !0;
      case n:
        return !0;
      default:
        return !1;
    }
  }
};
Hc = I([(0, W2.injectable)()], Hc);
var gc = g(ie()),
  sv = g(T()),
  ti = g(require("vscode"));
var j2 = "ms-vscode.wasm-dwarf-debugging",
  V2 = "dwarf.neverRemind",
  vp = class {
    constructor(e) {
      this.context = e;
      this.didPromptForSession = this.context.workspaceState.get(V2, !1);
    }
    async load() {
      try {
        return await import("@vscode/dwarf-debugging");
      } catch {}
      let e = ti.extensions.getExtension(j2);
      if (e) return e.isActive || (await e.activate()), e.exports;
    }
    async prompt() {
      if (this.didPromptForSession) return;
      this.didPromptForSession = !0;
      let e = gc.t("Yes"),
        t = gc.t("Never"),
        n = await ti.window.showInformationMessage(gc.t({
          message: 'VS Code can provide better debugging experience for WebAssembly via "DWARF Debugging" extension. Would you like to install it?',
          comment: '"DWARF Debugging" is the extension name and should not be localized.'
        }), e, gc.t("Not Now"), t);
      n === e ? this.install() : n === t && this.context.workspaceState.update(V2, !0);
    }
    async install() {
      await ti.window.withProgress({
        location: ti.ProgressLocation.Notification,
        title: gc.t("Installing the DWARF debugger...")
      }, async () => {
        try {
          await ti.commands.executeCommand("workbench.extensions.installExtension", j2), ti.window.showInformationMessage(gc.t("Installation complete! The extension will be used after you restart your debug session."));
        } catch (e) {
          ti.window.showErrorMessage(e.message || String(e));
        }
      });
    }
  };
vp = I([(0, sv.injectable)(), m(0, (0, sv.inject)(Ue))], vp);
var G2 = g(ie()),
  av = g(T()),
  Xs = g(require("vscode"));
var q2 = r => {
    if (r?.type !== "pwa-msedge") return !1;
    let e = r.configuration.__browserTargetType;
    return e === "iframe" || e === "page";
  },
  Tne = "ms-edgedevtools.vscode-edge-devtools",
  $ne = "vscode-edge-devtools.attachToCurrentDebugTarget";
function kne(r) {
  let e = r;
  for (; e.parentSession;) e = e.parentSession;
  return e;
}
var Ip = class {
  constructor(e) {
    this.tracker = e;
  }
  register(e) {
    e.subscriptions.push(ae(Xs.commands, "extension.js-debug.openEdgeDevTools", async () => {
      let t = Xs.debug.activeDebugSession && q2(Xs.debug.activeDebugSession) ? Xs.debug.activeDebugSession : await Pe.pickSession(this.tracker.getConcreteSessions().filter(q2), G2.t("Select the page where you want to open the devtools"));
      if (!t) return;
      let n = kne(t);
      try {
        return await Xs.commands.executeCommand($ne, t.id, n.configuration);
      } catch (i) {
        if (i instanceof Error && /command .+ not found/.test(i.message)) return Xs.commands.executeCommand("workbench.extensions.action.showExtensionsWithIds", [Tne]);
        throw i;
      }
    }));
  }
};
Ip = I([(0, av.injectable)(), m(0, (0, av.inject)(Pe))], Ip);
var Y2 = require("crypto"),
  cv = g(T()),
  Q2 = require("path"),
  Ve = g(require("vscode"));
var K2 = ({
    name: r,
    line: e,
    column: t,
    source: n
  }) => `${r} (${(0, Q2.basename)(String(n.path))}:${e}:${t})`,
  X2 = ({
    name: r,
    line: e,
    column: t,
    source: n
  }) => `${r} (${n.path}:${e}:${t})`,
  z2 = async ({
    line: r,
    column: e,
    source: t
  }) => {
    if (t.sourceReference !== 0 || !t.path) return;
    let n = Ve.Uri.file(t.path),
      i = await Ve.workspace.openTextDocument(n),
      o = await Ve.window.showTextDocument(i),
      s = new Ve.Position(r - 1, e - 1);
    o.revealRange(new Ve.Range(s, s)), o.selection = new Ve.Selection(s, s);
  },
  X0 = class {
    constructor(e, t) {
      this.caller = e;
      this.target = t;
      this.treeItem = new Ve.TreeItem(`${K2(e)} \u2192 ${K2(t)}`, Ve.TreeItemCollapsibleState.None), this.treeItem.tooltip = `Breaks at ${X2(t)} containing ${X2(e)} will be skipped`, this.id = this.treeItem.id = (0, Y2.createHash)("sha256").update(JSON.stringify([e, t])).digest("base64");
    }
    toDap() {
      return {
        caller: this.caller,
        target: this.target
      };
    }
  },
  wp = class {
    constructor(e) {
      this.sessionTracker = e;
      this._onDidChangeTreeData = new Ve.EventEmitter();
      this.allCallers = new Map();
      this.lastHadCallers = !1;
      this.onDidChangeTreeData = this._onDidChangeTreeData.event;
    }
    register(e) {
      e.subscriptions.push(Ve.window.createTreeView("jsExcludedCallers", {
        treeDataProvider: this
      }), ae(Ve.commands, "extension.js-debug.callers.add", async (t, n) => {
        let i = await this.sessionTracker.getById(n.sessionId)?.customRequest("stackTrace", {
          threadId: 0,
          startFrame: 0,
          levels: 1
        });
        if (!i?.stackFrames.length) return;
        let o = i.stackFrames[0],
          s = new X0({
            name: n.frameName,
            column: n.frameLocation.range.startColumn,
            line: n.frameLocation.range.startLineNumber,
            source: n.frameLocation.source
          }, {
            name: o.name,
            column: o.column,
            line: o.line,
            source: o.source
          });
        this.allCallers.set(s.id, s), this.triggerUpdate();
      }), ae(Ve.commands, "extension.js-debug.callers.goToCaller", t => z2(t.caller)), ae(Ve.commands, "extension.js-debug.callers.gotToTarget", t => z2(t.target)), ae(Ve.commands, "extension.js-debug.callers.remove", async t => {
        this.allCallers.delete(t.id), this.triggerUpdate();
      }), ae(Ve.commands, "extension.js-debug.callers.removeAll", async () => {
        this.allCallers.clear(), this.triggerUpdate();
      }), this.sessionTracker.onSessionAdded(t => {
        this.allCallers.size > 0 && this.sendCallersToSession(t);
      }));
    }
    getTreeItem(e) {
      return e.treeItem;
    }
    getChildren(e) {
      return e ? [] : [...this.allCallers.values()];
    }
    sendCallersToSession(e) {
      e.customRequest("setExcludedCallers", {
        callers: [...this.allCallers.values()].map(t => t.toDap())
      });
    }
    triggerUpdate() {
      this._onDidChangeTreeData.fire(void 0);
      for (let t of this.sessionTracker.getConcreteSessions()) this.sendCallersToSession(t);
      let e = this.allCallers.size > 0;
      e !== this.lastHadCallers && (Uo(Ve.commands, "jsDebugHasExcludedCallers", e), this.lastHadCallers = e);
    }
  };
wp = I([(0, cv.injectable)(), m(0, (0, cv.inject)(Pe))], wp);
var z0 = g(ie()),
  rh = g(T());
var Z2 = "linkBpWarnIgnored",
  Rne = "https://code.visualstudio.com/docs/nodejs/nodejs-debugging#_can-i-debug-if-im-using-symlinks",
  Ap = class {
    constructor(e, t) {
      this.vscode = e;
      this.context = t;
      this.didWarn = this.context.workspaceState.get(Z2, !1);
    }
    async warn() {
      if (this.didWarn) return;
      this.didWarn = !0;
      let e = z0.t("Read More"),
        t = z0.t("Ignore"),
        n = await this.vscode.window.showWarningMessage("It looks like you have symlinked files. You might need to update your configuration to make this work as expected.", t, e);
      n === t ? this.context.workspaceState.update(Z2, !0) : n === e && this.vscode.env.openExternal(this.vscode.Uri.parse(Rne));
    }
  };
Ap = I([(0, rh.injectable)(), m(0, (0, rh.inject)(Pr)), m(1, (0, rh.inject)(Ue))], Ap);
var nh = g(ie()),
  uv = g(T()),
  tW = require("path"),
  Ro = g(require("vscode"));
var eW = "omitLongPredictions",
  _p = class {
    constructor(e) {
      this.context = e;
    }
    register(e) {
      e.subscriptions.push(Ro.debug.onDidReceiveDebugSessionCustomEvent(t => {
        t.event === "longPrediction" && this.promptLongBreakpoint(t.session.workspaceFolder);
      }));
    }
    async promptLongBreakpoint(e) {
      if (this.context.workspaceState.get(eW)) return;
      let t = nh.t("It's taking a while to configure your breakpoints. You can speed this up by updating the 'outFiles' in your launch.json."),
        n = nh.t("Open launch.json"),
        i = nh.t("Don't show again"),
        o = await Ro.window.showWarningMessage(t, i, n);
      if (o === i) {
        this.context.workspaceState.update(eW, !0);
        return;
      }
      if (o !== n) return;
      if (e || (e = await Ro.window.showWorkspaceFolderPick()), !e) {
        await Ro.window.showWarningMessage(nh.t("No workspace folder open."));
        return;
      }
      let s = await Ro.workspace.openTextDocument((0, tW.join)(e.uri.fsPath, ".vscode", "launch.json"));
      await Ro.window.showTextDocument(s);
    }
  };
_p = I([(0, uv.injectable)(), m(0, (0, uv.inject)(Ue))], _p);
var lv = g(T()),
  Ep = require("vscode");
var Sp = class {
  constructor(e) {
    this.leaseTracker = e;
    this.cachedResolutions = new Array(16).fill("");
    this.cachedResolutionIndex = 0;
  }
  register(e) {
    typeof Ep.workspace.registerPortAttributesProvider == "function" && e.subscriptions.push(Ep.workspace.registerPortAttributesProvider({
      portRange: [53e3, 54e3]
    }, this));
  }
  async providePortAttributes({
    port: e,
    pid: t
  }) {
    if (t && this.cachedResolutions.includes(`${e}:${t}`)) return {
      port: e,
      autoForwardAction: Ep.PortAutoForwardAction.Ignore
    };
    if (await this.leaseTracker.isRegistered(e)) {
      if (t) {
        let n = this.cachedResolutionIndex++ % this.cachedResolutions.length;
        this.cachedResolutions[n] = `${e}:${t}`;
      }
      return {
        port: e,
        autoForwardAction: Ep.PortAutoForwardAction.Ignore
      };
    }
  }
};
Sp = I([(0, lv.injectable)(), m(0, (0, lv.inject)(Ke))], Sp);
var pv = g(T()),
  nW = g(require("querystring")),
  yc = g(require("vscode"));
var Pp = class {
  constructor(e) {
    this.tracker = e;
    this.canPrettyPrintKey = new ep("jsDebugCanPrettyPrint");
  }
  register(e) {
    e.subscriptions.push(ae(yc.commands, "extension.js-debug.prettyPrint", () => this.prettifyActive()), yc.window.onDidChangeActiveTextEditor(t => this.updateEditorState(t)), this.tracker.onSessionAdded(() => this.updateEditorState(yc.window.activeTextEditor)), this.tracker.onSessionEnded(() => this.updateEditorState(yc.window.activeTextEditor)));
  }
  async prettifyActive() {
    let e = yc.window.activeTextEditor;
    if (!e || !this.canPrettyPrint(e)) return;
    let {
        sessionId: t,
        source: n
      } = Mne(e.document.uri),
      i = t && this.tracker.getById(t);
    if (i) rW(i, n, e.selection.start);else for (let o of this.tracker.getConcreteSessions()) rW(o, n, e.selection.start);
  }
  canPrettyPrint(e) {
    return this.tracker.isDebugging && e.document.languageId === "javascript" && !e.document.fileName.endsWith("-pretty.js");
  }
  updateEditorState(e) {
    if (!this.tracker.isDebugging) {
      this.canPrettyPrintKey.value = void 0;
      return;
    }
    e && this.canPrettyPrint(e) && e.document.uri.toString() !== this.canPrettyPrintKey.value?.[0] && (this.canPrettyPrintKey.value = [e.document.uri.toString()]);
  }
};
Pp = I([(0, pv.injectable)(), m(0, (0, pv.inject)(Pe))], Pp);
var rW = (r, e, t) => r.customRequest("prettyPrintSource", {
    source: e,
    line: t.line,
    column: t.character
  }),
  Mne = r => {
    let e = nW.parse(r.query),
      t = e.session,
      n = {
        path: r.fsPath,
        sourceReference: Number(e.ref) || 0
      };
    return {
      sessionId: t,
      source: n
    };
  };
var ih = g(ie()),
  oh = g(T()),
  oW = g(require("path")),
  ri = g(require("vscode"));