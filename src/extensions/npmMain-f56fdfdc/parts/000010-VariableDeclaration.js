var Dt = class extends Y.TreeItem {
    constructor(n) {
      super(n.name, Y.TreeItemCollapsibleState.Expanded);
      this.packages = [];
      this.contextValue = "folder", this.resourceUri = n.uri, this.workspaceFolder = n, this.iconPath = Y.ThemeIcon.Folder;
    }
    addPackage(n) {
      this.packages.push(n);
    }
  },
  _n = "package.json",
  Xe = class e extends Y.TreeItem {
    constructor(n, r) {
      super(e.getLabel(r), Y.TreeItemCollapsibleState.Expanded);
      this.scripts = [];
      this.folder = n, this.path = r, this.contextValue = "packageJSON", r ? this.resourceUri = Y.Uri.file(Qe.join(n.resourceUri.fsPath, r, _n)) : this.resourceUri = Y.Uri.file(Qe.join(n.resourceUri.fsPath, _n)), this.iconPath = Y.ThemeIcon.File;
    }
    static getLabel(n) {
      return n.length > 0 ? Qe.join(n, _n) : _n;
    }
    addScript(n) {
      this.scripts.push(n);
    }
  },
  ze = class extends Y.TreeItem {
    constructor(t, n, r) {
      let i = n.path.length > 0 ? r.task.name.substring(0, r.task.name.length - n.path.length - 2) : r.task.name;
      super(i, Y.TreeItemCollapsibleState.None), this.taskLocation = r.location;
      let o = i === `${Ke} ` ? "run" : Y.workspace.getConfiguration("npm").get("scriptExplorerAction") || "open",
        s = {
          open: {
            title: "Edit Script",
            command: "vscode.open",
            arguments: [this.taskLocation?.uri, this.taskLocation ? {
              selection: new Y.Range(this.taskLocation.range.start, this.taskLocation.range.start)
            } : void 0]
          },
          run: {
            title: "Run Script",
            command: "npm.runScript",
            arguments: [this]
          }
        };
      this.contextValue = "script", this.package = n, this.task = r.task, this.command = s[o], this.task.group && this.task.group === Y.TaskGroup.Clean ? this.iconPath = new Y.ThemeIcon("wrench-subaction") : this.iconPath = new Y.ThemeIcon("wrench"), this.task.detail && (this.tooltip = this.task.detail, this.description = this.task.detail);
    }
    getFolder() {
      return this.package.folder.workspaceFolder;
    }
  },
  jt = class extends Y.TreeItem {
    constructor(t) {
      super(t, Y.TreeItemCollapsibleState.None), this.contextValue = "noscripts";
    }
  },
  Tn = class {
    constructor(t, n) {
      this.context = t;
      this.taskProvider = n;
      this.taskTree = null;
      this._onDidChangeTreeData = new Y.EventEmitter();
      this.onDidChangeTreeData = this._onDidChangeTreeData.event;
      let r = t.subscriptions;
      this.extensionContext = t, r.push(Y.commands.registerCommand("npm.runScript", this.runScript, this)), r.push(Y.commands.registerCommand("npm.debugScript", this.debugScript, this)), r.push(Y.commands.registerCommand("npm.openScript", this.openScript, this)), r.push(Y.commands.registerCommand("npm.runInstall", this.runInstall, this));
    }
    async runScript(t) {
      await Sn(t.getFolder().uri, this.context, !0), Y.tasks.executeTask(t.task);
    }
    async debugScript(t) {
      En(this.extensionContext, t.task.definition.script, Qe.dirname(t.package.resourceUri.fsPath), t.getFolder());
    }
    findScriptPosition(t, n) {
      let r = Oe(t);
      return r ? n ? r.scripts.find(o => Ft(o.name, n.task.definition.path) === n.task.name)?.nameRange.start : r.location.range.start : void 0;
    }
    async runInstall(t) {
      let n;
      if (t instanceof Xe && (n = t.resourceUri), !n) return;
      let r = await kn(this.context, t.folder.workspaceFolder, n);
      Y.tasks.executeTask(r);
    }
    async openScript(t) {
      let n;
      if (t instanceof Xe ? n = t.resourceUri : t instanceof ze && (n = t.package.resourceUri), !n) return;
      let r = await Y.workspace.openTextDocument(n),
        i = this.findScriptPosition(r, t instanceof ze ? t : void 0) || new Y.Position(0, 0);
      await Y.window.showTextDocument(r, {
        preserveFocus: !0,
        selection: new Y.Selection(i, i)
      });
    }
    refresh() {
      this.taskTree = null, this._onDidChangeTreeData.fire(null);
    }
    getTreeItem(t) {
      return t;
    }
    getParent(t) {
      return t instanceof Dt ? null : t instanceof Xe ? t.folder : t instanceof ze ? t.package : (t instanceof jt, null);
    }
    async getChildren(t) {
      if (!this.taskTree) {
        let n = await this.taskProvider.tasksWithLocation;
        if (n) {
          let r = this.buildTaskTree(n);
          if (this.taskTree = this.sortTaskTree(r), this.taskTree.length === 0) {
            let i = Y.l10n.t("No scripts found.");
            $r() || (i = Y.l10n.t('The setting "npm.autoDetect" is "off".')), this.taskTree = [new jt(i)];
          }
        }
      }
      return t instanceof Dt ? t.packages : t instanceof Xe ? t.scripts : t instanceof ze ? [] : t instanceof jt ? [] : !t && this.taskTree ? this.taskTree : [];
    }
    isInstallTask(t) {
      return Ft("install", t.definition.path) === t.name;
    }
    getTaskTreeItemLabel(t) {
      return t === void 0 ? "" : typeof t == "string" ? t : t.label;
    }
    sortTaskTree(t) {
      return t.sort((n, r) => {
        let i = this.getTaskTreeItemLabel(n.label),
          o = this.getTaskTreeItemLabel(r.label);
        return i.localeCompare(o);
      });
    }
    buildTaskTree(t) {
      let n = new Map(),
        r = new Map(),
        i = null,
        o = null,
        s = new Map();
      return t.forEach(a => {
        let u = a.location;
        if (u && !s.has(u.uri.toString())) {
          let c = Y.workspace.getConfiguration("npm", u.uri).get("scriptExplorerExclude", []);
          s.set(u.uri.toString(), c?.map(d => RegExp(d)));
        }
        let l = u && s.has(u.uri.toString()) ? s.get(u.uri.toString()) : void 0;
        if (!(l && l.some(c => a.task.definition.script.match(c))) && xu(a.task.scope) && !this.isInstallTask(a.task)) {
          i = n.get(a.task.scope.name), i || (i = new Dt(a.task.scope), n.set(a.task.scope.name, i));
          let c = a.task.definition,
            d = c.path ? c.path : "",
            h = Qe.join(a.task.scope.name, d);
          o = r.get(h), o || (o = new Xe(i, d), i.addPackage(o), r.set(h, o));
          let v = new ze(this.extensionContext, o, a);
          o.addScript(v);
        }
      }), n.size === 1 ? [...r.values()] : [...n.values()];
    }
  };
var Ou = require("path"),
  ae = require("vscode");
var xt, Cu;
function Ur(e) {
  if (!e) {
    xt = void 0;
    return;
  }
  e.uri === xt && (xt = void 0);
}
var Rn = class {
  constructor(t) {
    this.context = t;
    t.subscriptions.push(ae.commands.registerCommand("npm.runScriptFromHover", this.runScriptFromHover, this)), t.subscriptions.push(ae.commands.registerCommand("npm.debugScriptFromHover", this.debugScriptFromHover, this)), t.subscriptions.push(ae.workspace.onDidChangeTextDocument(r => {
      Ur(r.document);
    }));
    let n = () => ae.workspace.getConfiguration("npm").get("scriptHover", !0);
    this.enabled = n(), t.subscriptions.push(ae.workspace.onDidChangeConfiguration(r => {
      r.affectsConfiguration("npm.scriptHover") && (this.enabled = n());
    }));
  }
  provideHover(t, n, r) {
    if (!this.enabled) return;
    let i;
    return (!xt || xt.fsPath !== t.uri.fsPath) && (Cu = Oe(t), xt = t.uri), Cu?.scripts.forEach(({
      name: o,
      nameRange: s
    }) => {
      if (s.contains(n)) {
        let a = new ae.MarkdownString();
        a.isTrusted = !0, a.appendMarkdown(this.createRunScriptMarkdown(o, t.uri)), a.appendMarkdown(this.createDebugScriptMarkdown(o, t.uri)), i = new ae.Hover(a);
      }
    }), i;
  }
  createRunScriptMarkdown(t, n) {
    let r = {
      documentUri: n,
      script: t
    };
    return this.createMarkdownLink(ae.l10n.t("Run Script"), "npm.runScriptFromHover", r, ae.l10n.t("Run the script as a task"));
  }
  createDebugScriptMarkdown(t, n) {
    let r = {
      documentUri: n,
      script: t
    };
    return this.createMarkdownLink(ae.l10n.t("Debug Script"), "npm.debugScriptFromHover", r, ae.l10n.t("Runs the script under the debugger"), "|");
  }
  createMarkdownLink(t, n, r, i, o) {
    let s = encodeURIComponent(JSON.stringify(r)),
      a = "";
    return o && (a = ` ${o} `), `${a}[${t}](command:${n}?${s} "${i}")`;
  }
  async runScriptFromHover(t) {
    let n = t.script,
      r = t.documentUri,
      i = ae.workspace.getWorkspaceFolder(r);
    if (i) {
      let o = await Mt(this.context, n, i, r);
      await ae.tasks.executeTask(o);
    }
  }
  debugScriptFromHover(t) {
    let n = t.script,
      r = t.documentUri,
      i = ae.workspace.getWorkspaceFolder(r);
    i && En(this.context, n, (0, Ou.dirname)(r.fsPath), i);
  }
};
var Lu = xe(require("path")),
  ge = require("vscode");
var Pu = () => ge.workspace.getConfiguration().get("debug.javascript.codelens.npmScripts"),
  Cn = class {
    constructor() {
      this.lensLocation = Pu();
      this.changeEmitter = new ge.EventEmitter();
      this.subscriptions = [];
      this.onDidChangeCodeLenses = this.changeEmitter.event;
      this.subscriptions.push(this.changeEmitter, ge.workspace.onDidChangeConfiguration(t => {
        t.affectsConfiguration("debug.javascript.codelens.npmScripts") && (this.lensLocation = Pu(), this.changeEmitter.fire());
      }), ge.languages.registerCodeLensProvider({
        language: "json",
        pattern: "**/package.json"
      }, this));
    }
    async provideCodeLenses(t) {
      if (this.lensLocation === "never") return [];
      let n = Oe(t);
      if (!n) return [];
      let r = "$(debug-start) " + ge.l10n.t("Debug"),
        i = Lu.dirname(t.uri.fsPath);
      if (this.lensLocation === "top") return [new ge.CodeLens(n.location.range, {
        title: r,
        command: "extension.js-debug.npmScript",
        arguments: [i]
      })];
      if (this.lensLocation === "all") {
        let o = ge.Uri.joinPath(t.uri, "..");
        return Promise.all(n.scripts.map(async ({
          name: s,
          nameRange: a
        }) => {
          let u = await An(s, o);
          return new ge.CodeLens(a, {
            title: r,
            command: "extension.js-debug.createDebuggerTerminal",
            arguments: [u.join(" "), ge.workspace.getWorkspaceFolder(t.uri), {
              cwd: i
            }]
          });
        }));
      }
      return [];
    }
    dispose() {
      this.subscriptions.forEach(t => t.dispose());
    }
  };
var nc = xe(ec()),
  Ze;
function Ht() {
  Ur(), jr(), Ze && Ze.refresh();
}
async function Vd(e) {
  tc(), e.subscriptions.push(z.workspace.onDidChangeConfiguration(n => {
    (n.affectsConfiguration("http.proxy") || n.affectsConfiguration("http.proxyStrictSSL")) && tc();
  }));
  let t = await Jd();
  e.subscriptions.push(ii(On.xhr, t)), Xd(e), Ze = zd(e), e.subscriptions.push(z.workspace.onDidChangeConfiguration(n => {
    (n.affectsConfiguration("npm.exclude") || n.affectsConfiguration("npm.autoDetect") || n.affectsConfiguration("npm.scriptExplorerExclude") || n.affectsConfiguration("npm.runSilent") || n.affectsConfiguration("npm.packageManager") || n.affectsConfiguration("npm.scriptRunner")) && (jr(), Ze && Ze.refresh()), n.affectsConfiguration("npm.scriptExplorerAction") && Ze && Ze.refresh();
  })), Qd(e), e.subscriptions.push(z.commands.registerCommand("npm.runSelectedScript", Tu)), (await Au()) && z.commands.executeCommand("setContext", "npm:showScriptExplorer", !0), e.subscriptions.push(z.commands.registerCommand("npm.runScriptFromFolder", Ru)), e.subscriptions.push(z.commands.registerCommand("npm.refresh", () => {
    Ht();
  })), e.subscriptions.push(z.commands.registerCommand("npm.scriptRunner", n => n instanceof z.Uri ? Hr(n, e, !0) : "")), e.subscriptions.push(z.commands.registerCommand("npm.packageManager", n => n instanceof z.Uri ? qr(n, e, !0) : "")), e.subscriptions.push(new Cn()), e.subscriptions.push(z.window.registerTerminalQuickFixProvider("ms-vscode.npm-command", {
    provideTerminalQuickFixes({
      outputMatch: n
    }) {
      if (!n) return;
      let r = n.regexMatch[1],
        i = [];
      for (let o of r.split(`
`)) {
        let s = o.indexOf("npm", 1);
        if (s === -1) continue;
        let a = o.lastIndexOf("#");
        i.push({
          terminalCommand: o.slice(s, a === -1 ? void 0 : a - 1)
        });
      }
      return i;
    }
  }));
}
async function Jd() {
  if (z.workspace.isTrusted && Kd()) try {
    return await (0, nc.default)(process.platform === "win32" ? "npm.cmd" : "npm");
  } catch {
    return;
  }
}
function Kd() {
  return z.workspace.workspaceFolders ? z.workspace.workspaceFolders.some(e => e.uri.scheme === "file") : !1;
}
var Br;
function Xd(e) {
  if (z.workspace.workspaceFolders) {
    let t = z.workspace.createFileSystemWatcher("**/package.json");
    t.onDidChange(i => Ht()), t.onDidDelete(i => Ht()), t.onDidCreate(i => Ht()), e.subscriptions.push(t);
    let n = z.workspace.onDidChangeWorkspaceFolders(i => Ht());
    e.subscriptions.push(n), Br = new wn(e);
    let r = z.tasks.registerTaskProvider("npm", Br);
    return e.subscriptions.push(r), r;
  }
}
function zd(e) {
  if (z.workspace.workspaceFolders) {
    let t = new Tn(e, Br),
      n = z.window.createTreeView("npm", {
        treeDataProvider: t,
        showCollapseAll: !0
      });
    return e.subscriptions.push(n), t;
  }
}
function Qd(e) {
  if (z.workspace.workspaceFolders) {
    let t = {
        language: "json",
        scheme: "file",
        pattern: "**/package.json"
      },
      n = new Rn(e);
    return e.subscriptions.push(z.languages.registerHoverProvider(t, n)), n;
  }
}
function tc() {
  let e = z.workspace.getConfiguration("http");
  On.configure(e.get("proxy", ""), e.get("proxyStrictSSL", !0));
}
function Zd() {}
0 && (module.exports = {
  activate,
  deactivate
});