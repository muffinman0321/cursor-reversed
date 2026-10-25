var iW = "breakpointTerminationWarnedSlow",
  Cp = class {
    constructor(e, t) {
      this.fs = e;
      this.context = t;
      this.sortOrder = 2;
      this.id = "breakpoint";
      this.label = ih.t("Pick Breakpoint");
      this.description = ih.t("Run until a specific breakpoint is hit");
    }
    async onPick(e, t) {
      if (t) return new dv(t);
      let n = ri.window.createQuickPick();
      n.canSelectMany = !0, n.matchOnDescription = !0, n.busy = !0;
      let i = await new Promise(o => {
        n.onDidAccept(() => o(n.selectedItems)), n.onDidHide(() => o(void 0)), n.onDidChangeActive(async s => {
          if (!s.length) return;
          let a = s[0].location,
            c = await ri.workspace.openTextDocument(a.uri);
          ri.window.showTextDocument(c, {
            selection: a.range,
            preview: !0,
            preserveFocus: !0
          });
        }), n.show(), (async () => {
          let s = ri.debug.breakpoints.filter(u => u.enabled && u instanceof ri.SourceBreakpoint),
            a = await Promise.all(s.map(u => e.getDebugProtocolBreakpoint(u))),
            c = await this.getCandidates(a, s);
          n.items = c, n.selectedItems = c, n.busy = !1;
        })();
      });
      if (n.dispose(), !!i) return await this.warnSlowCode(), new dv(i.map(o => Number(o.id)));
    }
    async warnSlowCode() {
      this.context.workspaceState.get(iW) || (ri.window.showWarningMessage(ih.t('Profiling with breakpoints enabled can change the performance of your code. It can be useful to validate your findings with the "duration" or "manual" termination conditions.'), ih.t("Got it!")), await this.context.workspaceState.update(iW, !0));
    }
    async getCandidates(e, t) {
      if (e.length !== t.length) throw new Error("Mismatched breakpoint array lengths");
      let n = no(o => this.getFileLines(o));
      return (await Promise.all(t.map(async (o, s) => {
        let a = e[s];
        if (!a || !a.id) return;
        let c = o.location,
          u = ri.workspace.getWorkspaceFolder(c.uri),
          l = u ? oW.relative(u.uri.fsPath, c.uri.fsPath) : c.uri.fsPath,
          p = await n(c.uri.fsPath);
        return {
          id: a.id,
          label: `${l}:${c.range.start.line}:${c.range.start.character}`,
          location: c,
          description: p?.[c.range.start.line]?.trim()
        };
      }))).filter(ot);
    }
    async getFileLines(e) {
      try {
        return (await this.fs.readFile(e, "utf-8")).split(`
`);
      } catch {
        return;
      }
    }
  };
Cp = I([(0, oh.injectable)(), m(0, (0, oh.inject)(se)), m(1, (0, oh.inject)(Ue))], Cp);
var dv = class {
  constructor(e) {
    this.breakpointIds = e;
  }
  get customData() {
    return {
      stopAtBreakpoint: this.breakpointIds.slice()
    };
  }
  dispose() {}
};
var bc = g(ie()),
  sW = g(T()),
  aW = g(require("vscode"));
var fv = g(ie()),
  Yi = g(require("vscode"));
var sh = class {
  constructor(e, t, n) {
    this.session = e;
    this.impl = t;
    this.termination = n;
    this.statusChangeEmitter = new D();
    this.stopEmitter = new D();
    this._innerStatus = [];
    this.disposables = new ce();
    this.state = 0;
    this.onStatusChange = this.statusChangeEmitter.event;
    this.onStop = this.stopEmitter.event;
    this.disposables.push(Yi.debug.onDidReceiveDebugSessionCustomEvent(i => {
      i.session === e && i.event === "profilerStateUpdate" && this.onStateUpdate(i.body);
    }), Yi.debug.onDidTerminateDebugSession(i => {
      i === e && this.stopEmitter.fire(void 0);
    })), n && (this.disposables.push(n), n.attachTo?.(this));
  }
  get status() {
    return this._innerStatus.filter(e => !!e).join(", ") || void 0;
  }
  async start() {
    try {
      await Yi.window.withProgress({
        location: Yi.ProgressLocation.Window,
        title: fv.t("Starting profile...")
      }, () => this.session.customRequest("startProfile", {
        type: this.impl.type,
        ...this.termination?.customData
      }));
    } catch (e) {
      Yi.window.showErrorMessage(e.message), this.stopEmitter.fire(void 0);
    }
  }
  dispose() {
    this.state = 2, this.disposables.dispose();
  }
  setFile(e) {
    this.file = e;
  }
  async stop() {
    this.state === 0 && (this.setStatus(-1, fv.t("Saving")), this.state = 1, await Yi.window.withProgress({
      location: Yi.ProgressLocation.Window,
      title: fv.t("Stopping profile...")
    }, () => this.session.customRequest("stopProfile", {})));
  }
  onStateUpdate(e) {
    if (e.running) {
      this.setStatus(0, e.label);
      return;
    }
    this.state = 2, this.stopEmitter.fire(this.file), this.dispose();
  }
  setStatus(e, t) {
    this.state === 0 && (e === -1 ? this._innerStatus = [t] : this._innerStatus[e] = t, this.statusChangeEmitter.fire(this.status));
  }
};
var xp = class {
  constructor() {
    this.sortOrder = 1;
    this.id = "duration";
    this.label = bc.t("Duration");
    this.description = bc.t("Run for a specific amount of time");
  }
  async onPick(e, t) {
    if (t) return new hv(t * 1e3);
    let n = aW.window.createInputBox();
    n.title = bc.t("Duration of Profile"), n.placeholder = bc.t('Profile duration in seconds, e.g "5"'), this.lastDuration && (n.value = String(this.lastDuration)), n.onDidChangeValue(o => {
      /^[0-9]+$/.test(o) ? Number(o) < 1 ? n.validationMessage = bc.t("Please enter a number greater than 1") : n.validationMessage = void 0 : n.validationMessage = bc.t("Please enter a number");
    });
    let i = await new Promise(o => {
      n.onDidAccept(() => {
        if (n.validationMessage) return o(void 0);
        this.lastDuration = Number(n.value), o(new hv(this.lastDuration * 1e3));
      }), n.onDidHide(() => o(void 0)), n.show();
    });
    return n.dispose(), i;
  }
};
xp = I([(0, sW.injectable)()], xp);
var hv = class {
  constructor(e) {
    this.duration = e;
    this.disposable = new ce();
  }
  attachTo(e) {
    let t = Date.now() + this.duration,
      n = () => e.setStatus(1, `${Math.round((t - Date.now()) / 1e3)}s`),
      i = setTimeout(() => e.stop(), this.duration),
      o = setInterval(n, 1e3);
    n(), this.disposable.callback(() => {
      clearTimeout(i), clearInterval(o);
    });
  }
  dispose() {
    this.disposable.dispose();
  }
};
var J0 = g(ie()),
  cW = g(T());
var Dp = class {
  constructor() {
    this.sortOrder = 0;
    this.id = "manual";
    this.label = J0.t("Manual");
    this.description = J0.t("Run until manually stopped");
  }
  async onPick() {
    return new ah();
  }
};
Dp = I([(0, cW.injectable)()], Dp);
var ah = class {
  dispose() {}
};
var Lp = Symbol("ITerminationConditionFactory");
var Qi = g(ie()),
  Js = g(T()),
  uW = require("os"),
  mv = require("path"),
  Bt = g(require("vscode"));
var One = r => "__pendingTargetId" in r.configuration,
  zs = class {
    constructor(e, t, n, i) {
      this.tracker = e;
      this.fs = t;
      this.sessionStates = n;
      this.terminationConditions = i;
      this.activeSessions = new Map();
      this.disposables = new ce();
      this.disposables.push(Bt.debug.onDidReceiveDebugSessionCustomEvent(o => {
        if (o.event !== "profileStarted") return;
        let s = o.body,
          a = this.activeSessions.get(o.session.id);
        a || (a = new sh(o.session, Dr.ctors.find(c => c.type === s.type) || Dr.ctors[0], new ah()), this.registerSession(a)), a.setFile(s.file);
      }));
    }
    async start(e) {
      let t,
        n = [...this.tracker.getConcreteSessions()].filter(One);
      if (e.sessionId ? t = n.find(u => u.id === e.sessionId) : t = await this.pickSession(n), !t) return;
      let i = t,
        o = this.activeSessions.get(i.id);
      if (o && !(await this.alreadyRunningSession(o))) return;
      let s = await this.pickType(i, e.type);
      if (!s) return;
      let a;
      if (!s.instant && (a = await this.pickTermination(i, e.termination), !a)) return;
      let c = new sh(i, s, a);
      c && (this.registerSession(c, e.onCompleteCommand), await c.start(), s.instant && (await c.stop()));
    }
    async stop(e) {
      let t;
      if (e) t = this.activeSessions.get(e);else {
        let n = await this.pickSession([...this.activeSessions.values()].map(i => i.session));
        t = n && this.activeSessions.get(n.id);
      }
      t && (this.sessionStates.remove(t.session.id), await t.stop());
    }
    dispose() {
      for (let e of this.activeSessions.values()) e.dispose();
      this.activeSessions.clear(), this.disposables.dispose();
    }
    registerSession(e, t) {
      this.activeSessions.set(e.session.id, e), this.sessionStates.add(e.session.id, Qi.t("Profiling")), e.onStatusChange(() => this.updateStatusBar()), e.onStop(n => {
        n && this.openProfileFile(e, t, e.session, n), this.activeSessions.delete(e.session.id), e.dispose(), this.updateStatusBar();
      }), this.updateStatusBar();
    }
    async openProfileFile(e, t, n, i) {
      if (t) return Promise.all([Bt.commands.executeCommand(t, {
        contents: await this.fs.readFile(i, "utf-8"),
        basename: (0, mv.basename)(i) + e.impl.extension
      }), this.fs.unlink(i)]);
      let o = n.workspaceFolder?.uri.fsPath ?? Bt.workspace.workspaceFolders?.[0].uri.fsPath ?? (0, uW.homedir)(),
        s = ty() + e.impl.extension,
        a = Bt.Uri.file((0, mv.join)(o, s));
      await IL(this.fs, i, a.fsPath), await Bt.commands.executeCommand(e.impl.editable ? "vscode.open" : "revealInExplorer", a);
    }
    updateStatusBar() {
      if (this.activeSessions.size === 0) {
        this.statusBarItem?.hide(), Uo(Bt.commands, "jsDebugIsProfiling", !1);
        return;
      }
      this.statusBarItem || (this.statusBarItem = Bt.window.createStatusBarItem(Bt.StatusBarAlignment.Right, 500), this.statusBarItem.command = "extension.js-debug.stopProfile"), Uo(Bt.commands, "jsDebugIsProfiling", !0);
      let e = Qo(this.activeSessions.values());
      e && this.activeSessions.size === 1 ? this.statusBarItem.text = e.status ? Qi.t("{0} Click to Stop Profiling ({1})", "$(loading~spin)", e.status) : Qi.t("{0} Click to Stop Profiling", "$(loading~spin)") : this.statusBarItem.text = Qi.t("{0} Click to Stop Profiling ({1} sessions)", "$(loading~spin)", this.activeSessions.size), this.statusBarItem.show();
    }
    async alreadyRunningSession(e) {
      let t = Qi.t("Yes"),
        n = Qi.t("No");
      return (await Bt.window.showErrorMessage(Qi.t("A profiling session is already running, would you like to stop it and start a new session?"), t, n)) !== t ? !1 : (await this.stop(e.session.id), !0);
    }
    async pickSession(e) {
      if (e.length === 0) return;
      if (e.length === 1) return e[0];
      let t = await Bt.window.showQuickPick(e.map(n => ({
        label: n.name,
        id: n.id
      })));
      return t && e.find(n => n.id === t.id);
    }
    async pickType(e, t) {
      let n = e.configuration;
      if (t) return Dr.ctors.find(o => o.type === t && o.canApplyTo(n));
      let i = await this.pickWithLastDefault(Qi.t("Type of profile"), Dr.ctors.filter(o => o.canApplyTo(n)), this.lastChosenType);
      return i && (this.lastChosenType = i.label), i;
    }
    async pickTermination(e, t) {
      if (t) {
        let i = typeof t == "string" ? {
          type: t
        } : t;
        return this.terminationConditions.find(o => o.id === i.type)?.onPick(e, ...(i.args ?? []));
      }
      let n = await this.pickWithLastDefault(Qi.t("How long to run the profile"), this.terminationConditions, this.lastChosenTermination);
      return n && (this.lastChosenTermination = n.label), n?.onPick(e);
    }
    async pickWithLastDefault(e, t, n) {
      if (t.length <= 1) return t[0];
      let i = Bt.window.createQuickPick();
      i.title = e, i.items = t.slice().sort((s, a) => s.label === n || a.label === n ? s.label === n ? -1 : 1 : (s.sortOrder ?? 0) - (a.sortOrder ?? 0)).map(s => ({
        label: s.label,
        description: s.description,
        alwaysShow: !0
      }));
      let o = await new Promise(s => {
        i.onDidAccept(() => s(i.selectedItems[0]?.label)), i.onDidHide(() => s(void 0)), i.show();
      });
      if (i.dispose(), !!o) return t.find(s => s.label === o);
    }
  };
zs = I([(0, Js.injectable)(), m(0, (0, Js.inject)(Pe)), m(1, (0, Js.inject)(se)), m(2, (0, Js.inject)(Eu)), m(3, (0, Js.multiInject)(Lp))], zs);
var pW = g(T()),
  dW = require("vscode");
var lW = (r, e) => {
  let t = r;
  for (let [n, i] of Object.entries(e)) typeof i == "object" && i ? t[n] = Object.assign(t[n] || {}, i) : t[n] = i;
};
var Tp = class {
  constructor() {
    this.read = re(() => Je(dW.workspace, "debug.javascript.resourceRequestOptions"));
  }
  provideOptions(e) {
    lW(e, this.read() || {});
  }
};
Tp = I([(0, pW.injectable)()], Tp);
var fW = g(T()),
  Y0 = require("vscode");
var $p = class {
  register(e) {
    e.subscriptions.push(ae(Y0.commands, "extension.node-debug.startWithStopOnEntry", () => Y0.commands.executeCommand("workbench.action.debug.start", {
      config: {
        stopOnEntry: !0
      }
    })));
  }
};
$p = I([(0, fW.injectable)()], $p);
var gP = g(ie()),
  Zv = g(T()),
  PW = g(EW()),
  CW = require("url"),
  xt = g(require("vscode"));
var Op = class {
  constructor(e) {
    this.defaultBrowser = e;
    this.enabledTerminals = new WeakSet();
    this.disposable = new ce();
    this.notifiedCantOpenOnWeb = !1;
    this.baseConfiguration = this.readConfig();
    this.disposable.push(xt.workspace.onDidChangeConfiguration(t => {
      t.affectsConfiguration("debug.javascript.debugByLinkOptions") && (this.baseConfiguration = this.readConfig());
    }), xt.window.registerTerminalLinkProvider(this));
  }
  enableHandlingInTerminal(e) {
    this.enabledTerminals.add(e);
  }
  dispose() {
    this.disposable.dispose();
  }
  provideTerminalLinks(e) {
    switch (this.baseConfiguration.enabled) {
      case "off":
        return [];
      case "always":
        break;
      case "on":
      default:
        if (!this.enabledTerminals.has(e.terminal)) return [];
    }
    let t = [],
      n = re(() => {
        if ("cwd" in e.terminal.creationOptions && e.terminal.creationOptions.cwd) {
          let i = xt.workspace.getWorkspaceFolder(typeof e.terminal.creationOptions.cwd == "string" ? xt.Uri.file(e.terminal.creationOptions.cwd) : e.terminal.creationOptions.cwd);
          if (i) return i;
        }
        return xt.workspace.workspaceFolders?.[0];
      });
    for (let i of (0, PW.find)(e.line, "url")) {
      let o = -1;
      for (; (o = e.line.indexOf(i.value, o + 1)) !== -1;) {
        let s;
        try {
          s = new CW.URL(i.href);
        } catch {
          continue;
        }
        s.protocol === "http:" && !i.value.startsWith("http:") && !HH(s.hostname) && (s.protocol = "https:"), !(s.protocol !== "http:" && s.protocol !== "https:") && t.push({
          startIndex: o,
          length: i.value.length,
          tooltip: gP.t("Debug URL"),
          target: s,
          workspaceFolder: n()?.index
        });
      }
    }
    return t;
  }
  async handleTerminalLink(e) {
    (await this.handleTerminalLinkInner(e)) || xt.env.openExternal(xt.Uri.parse(e.target.toString()));
  }
  async handleTerminalLinkInner(e) {
    if (!e.target) return !1;
    let t = e.target;
    if (xt.env.uiKind === xt.UIKind.Web) return this.notifiedCantOpenOnWeb || (xt.window.showInformationMessage(gP.t("We can't launch a browser in debug mode from here. If you want to debug this webpage, open this workspace from VS Code on your desktop.")), this.notifiedCantOpenOnWeb = !0), !1;
    s$(t.hostname) && (t.hostname = "localhost");
    let n = "pwa-chrome";
    try {
      (await this.defaultBrowser.lookup()) === "edge" && (n = "pwa-msedge");
    } catch {}
    let i = e.workspaceFolder !== void 0 ? xt.workspace.workspaceFolders?.[e.workspaceFolder] : void 0;
    return xt.debug.startDebugging(i, {
      ...this.baseConfiguration,
      type: n,
      name: t.toString(),
      request: "launch",
      url: t.toString()
    }), !0;
  }
  readConfig() {
    let e = Je(xt.workspace, "debug.javascript.debugByLinkOptions");
    return typeof e == "boolean" && (e = e ? "on" : "off"), typeof e == "string" ? {
      enabled: e
    } : {
      enabled: "on",
      ...e
    };
  }
};
Op = I([(0, Zv.injectable)(), m(0, (0, Zv.inject)(fl))], Op);
var yP = require("buffer"),
  eI = g(T()),
  Z = g(require("vscode"));
var xW = Object.keys({
  requestWillBeSent: 0,
  responseReceived: 0,
  responseReceivedExtraInfo: 0,
  loadingFailed: 0,
  loadingFinished: 0
});
var Np = class {
  constructor(e) {
    this.debugSessionTracker = e;
    this.disposables = new ce();
    this.activeListeners = new ce();
    this.treeDataChangeEmitter = new Z.EventEmitter();
    this.models = new Map();
    this.onDidChangeTreeData = this.treeDataChangeEmitter.event;
    this.disposables.push(Z.debug.onDidChangeActiveDebugSession(() => {
      this.listenToActiveSession();
    }), this.debugSessionTracker.onSessionEnded(t => {
      this.models.delete(t.id);
    }), Z.debug.onDidReceiveDebugSessionCustomEvent(t => {
      t.event === "networkEvent" && this.models.get(t.session.id)?.append([t.body.event, t.body.data]);
    }), this.debugSessionTracker.onSessionAdded(t => {
      this.isEnabled() && t.customRequest("enableNetworking", {
        mirrorEvents: xW
      }).then(() => {
        this.models.set(t.id, new vP(t)), t === Z.debug.activeDebugSession && this.listenToActiveSession();
      }, () => {});
    }), ae(Z.commands, "extension.js-debug.network.viewRequest", async t => {
      let n = await Z.workspace.openTextDocument(t.fsUri);
      await Z.window.showTextDocument(n);
    }), ae(Z.commands, "extension.js-debug.network.copyUri", async t => {
      await Z.env.clipboard.writeText(t.init.request.url);
    }), ae(Z.commands, "extension.js-debug.network.openBody", async t => {
      let n = await Z.workspace.openTextDocument(t.fsBodyUri);
      await Z.window.showTextDocument(n);
    }), ae(Z.commands, "extension.js-debug.network.openBodyInHex", async t => {
      Z.commands.executeCommand("vscode.openWith", t.fsBodyUri, "hexEditor.hexedit");
    }), ae(Z.commands, "extension.js-debug.network.replayXHR", async t => {
      await t.session.customRequest("networkCall", {
        method: "replayXHR",
        params: {
          requestId: t.id
        }
      });
    }), ae(Z.commands, "extension.js-debug.network.clear", async () => {
      for (let t of this.models.values()) t.clear();
      this.treeDataChangeEmitter.fire();
    }));
  }
  getTreeItem(e) {
    return e.toTreeItem();
  }
  getChildren(e) {
    return !e && this.current ? this.current.allRequests : [];
  }
  register(e) {
    e.subscriptions.push(Z.window.registerTreeDataProvider("jsDebugNetworkTree", this), Z.workspace.registerFileSystemProvider(Ah, new bP(this.debugSessionTracker, this.models), {
      isCaseSensitive: !0,
      isReadonly: !0
    }));
  }
  isEnabled() {
    return Je(Z.workspace, "debug.javascript.enableNetworkView");
  }
  listenToActiveSession() {
    this.activeListeners.clear();
    let e = this.current = Z.debug.activeDebugSession && this.models.get(Z.debug.activeDebugSession.id),
      t = !!e && e.hasRequests;
    e && this.activeListeners.push(e.onDidChange(n => {
      this.treeDataChangeEmitter.fire(n.isNew ? void 0 : n.request), e.hasRequests && !t && (t = !0, Uo(Z.commands, "jsDebugNetworkAvailable", !0));
    })), Uo(Z.commands, "jsDebugNetworkAvailable", t), this.treeDataChangeEmitter.fire(void 0);
  }
};
Np = I([(0, eI.injectable)(), m(0, (0, eI.inject)(Pe))], Np);
var bP = class {
    constructor(e, t) {
      this.tracker = e;
      this.models = t;
      this.changeFileEmitter = new Z.EventEmitter();
      this.onDidChangeFile = this.changeFileEmitter.event;
    }
    watch(e) {
      let [t, n] = e.path.split("/").slice(1),
        i = this.models.get(t);
      return i ? i.onDidChange(({
        request: o,
        isNew: s
      }) => {
        let a = e.with({
          path: `${t}/${o.id}`
        });
        s && !n ? this.changeFileEmitter.fire([{
          type: Z.FileChangeType.Created,
          uri: a
        }]) : n === o.id && this.changeFileEmitter.fire([{
          type: Z.FileChangeType.Changed,
          uri: a
        }]);
      }) : os;
    }
    async stat(e) {
      let [t, n] = e.path.split("/").slice(1),
        i = this.models.get(t);
      if (!i) throw Z.FileSystemError.FileNotFound(e);
      if (!n) return {
        type: Z.FileType.Directory,
        ctime: 0,
        mtime: 0,
        size: 0
      };
      let o = i.getRequest(n);
      if (!o) throw Z.FileSystemError.FileNotFound(e);
      return {
        type: Z.FileType.File,
        ctime: o.ctime,
        mtime: o.mtime,
        size: o.isComplete ? await o.body().then(s => s?.length || 0) : 0
      };
    }
    readDirectory() {
      return [];
    }
    createDirectory() {}
    async readFile(e) {
      let [t, n, i] = e.path.split("/").slice(1),
        o = this.models.get(t)?.getRequest(n);
      if (!o) throw Z.FileSystemError.FileNotFound(e);
      return i === "body" ? o.isComplete ? (await o.body()) || Buffer.from("Body not available") : Buffer.from("Response is still loading...") : Buffer.from(await o.toCurl(this.tracker.getById(t)));
    }
    writeFile() {}
    delete() {}
    rename() {}
  },
  vP = class {
    constructor(e) {
      this.session = e;
      this.requests = new Map();
      this.didChangeEmitter = new Z.EventEmitter();
      this.onDidChange = this.didChangeEmitter.event;
    }
    get allRequests() {
      return [...this.requests.values()];
    }
    get hasRequests() {
      return this.requests.size > 0;
    }
    getRequest(e) {
      return this.requests.get(e);
    }
    clear() {
      this.requests.clear();
    }
    append([e, t]) {
      if (e === "requestWillBeSent") {
        let n = new IP(t, this.session);
        this.requests.set(t.requestId, n), this.didChangeEmitter.fire({
          request: n,
          isNew: !0
        });
      } else if (e === "responseReceived" || e === "loadingFailed" || e === "loadingFinished" || e === "responseReceivedExtraInfo") {
        let n = this.requests.get(t.requestId);
        if (!n) return;
        e === "responseReceived" ? n.response = t.response || {} : e === "loadingFailed" ? n.failed = t : e === "loadingFinished" ? n.finished = t : e === "responseReceivedExtraInfo" && (n.responseExtra = t), n.mtime = Date.now(), this.didChangeEmitter.fire({
          request: n,
          isNew: !1
        });
      } else Lc(e, "unexpected network event");
    }
  },
  IP = class {
    constructor(e, t) {
      this.init = e;
      this.session = t;
      this.ctime = Date.now();
      this.mtime = Date.now();
      this.body = re(async () => {
        try {
          let e = await this.session.customRequest("networkCall", {
            method: "getResponseBody",
            params: {
              requestId: this.init.requestId
            }
          });
          return e.body ? e.base64Encoded ? Buffer.from(e.body, "base64") : Buffer.from(e.body) : this.session.type === "pwa-node" ? Buffer.from("Response body inspection is not supported in Node.js yet.") : void 0;
        } catch {
          return;
        }
      });
    }
    get isComplete() {
      return !!(this.finished || this.failed);
    }
    get id() {
      return this.init.requestId;
    }
    get fsUri() {
      return Z.Uri.from({
        scheme: Ah,
        path: `/${this.session.id}/${this.id}`
      });
    }
    get fsBodyUri() {
      return Z.Uri.from({
        scheme: Ah,
        path: `/${this.session.id}/${this.id}/body`
      });
    }
    toTreeItem() {
      let e;
      this.isComplete ? this.failed ? e = new Z.ThemeIcon("error", new Z.ThemeColor("notebookStatusErrorIcon.foreground")) : this.response && this.response.status >= 400 ? e = new Z.ThemeIcon("warning") : e = new Z.ThemeIcon("check", new Z.ThemeColor("notebookStatusSuccessIcon.foreground")) : e = new Z.ThemeIcon("sync~spin", new Z.ThemeColor("notebookStatusRunningIcon.foreground"));
      let t = "";
      this.failed ? t += `[${this.failed.errorText}] ` : this.response && (t += `[${this.response.status}] `);
      let n, i;
      try {
        let s = new URL(this.init.request.url);
        n = s.host, i = s.pathname;
      } catch {
        i = this.init.request.url;
      }
      t += `${this.init.request.method.toUpperCase()} ${i}`;
      let o = new Z.TreeItem(t, Z.TreeItemCollapsibleState.Collapsed);
      return o.iconPath = e, o.description = n, o.tooltip = this.init.request.url, o.id = this.init.requestId, o.collapsibleState = Z.TreeItemCollapsibleState.None, o;
    }
    async toCurl(e) {
      let t = this.toCurlCommand();
      if (!this.response) return t;
      let n = [t];
      n.push(`< HTTP ${this.responseExtra?.statusCode || this.response.status || "UNKOWN"}`);
      for (let o of Object.entries(this.responseExtra?.headers || this.response.headers || {})) n.push(`< ${o[0]}: ${o[1]}`);
      if (n.push("<"), this.failed && (n.push("", `${this.failed.errorText}`), this.failed.blockedReason ? n.push(`Blocked: ${this.failed.blockedReason}`) : this.failed.corsErrorStatus && n.push(`CORS error: ${this.failed.corsErrorStatus.corsError}`)), !this.isComplete || !e) return n.join(`
`);
      let i = (await this.body()) || Buffer.from("");
      if (!(0, yP.isUtf8)(i)) n.push(`[binary data as base64]: ${i.toString("base64")}`);else {
        let o = i.toString();
        try {
          let s = JSON.parse(o);
          n.push(JSON.stringify(s, null, 2));
        } catch {
          n.push(o);
        }
      }
      return n.join(`
`);
    }
    toCurlCommand() {
      let e = ["curl", "-v"];
      this.init.request.method !== "GET" && e.push(`-X ${this.init.request.method}`);
      for (let [t, n] of Object.entries(this.init.request.headers || {})) e.push(`-H '${t}: ${n}'`);
      if (this.init.request.postDataEntries?.length) {
        let t = this.init.request.postDataEntries.map(i => i.bytes || "").join(""),
          n = Buffer.from(t, "base64");
        e.push((0, yP.isUtf8)(n) ? `-d '${n.toString()}'` : "--data-binary '<data>'");
      }
      return e.push(`'${this.init.request.url}'`), e.join(" ");
    }
  };
var DW = r => {
    r.bind(Pr).toConstantValue(require("vscode")), F2.forEach(e => {
      r.bind(e).toSelf().inSingletonScope(), r.bind(Jb).to(e);
    }), B2.forEach(e => r.bind(Yb).to(e).inSingletonScope()), r.bind(mr).to(_p).inSingletonScope(), r.bind(mr).to(mp).inSingletonScope(), r.bind(mr).to(Zl).inSingletonScope(), r.bind(mr).to(Hc).inSingletonScope(), r.bind(mr).to(gp).inSingletonScope(), r.bind(mr).to($p).inSingletonScope(), r.bind(mr).to(Sp).inSingletonScope(), r.bind(mr).to(Ip).inSingletonScope(), r.bind(mr).to(wp).inSingletonScope(), r.bind(mr).to(Pp).inSingletonScope(), r.bind(mr).to(tp).inSingletonScope(), r.bind(mr).to(Np).inSingletonScope(), r.bind(Bf).to(Ap).inSingletonScope(), r.bind(Pe).toSelf().inSingletonScope().onActivation(We), r.bind(zs).toSelf().inSingletonScope().onActivation(We), r.bind(Hc).toSelf().inSingletonScope(), r.bind(Da).to(vp).inSingletonScope(), r.bind(pc).to(Op).inSingletonScope().onActivation(We), r.bind(Lp).to(xp).inSingletonScope(), r.bind(Lp).to(Dp).inSingletonScope(), r.bind(Lp).to(Cp).inSingletonScope();
  },
  LW = r => {
    r.bind(Gt).to(Lo).onActivation(We), r.bind(ul).to(Tp).inSingletonScope(), r.bind(Iu).to(Ql).inSingletonScope();
  };
var $W = (r, e, t, n) => {
    let i = new nI.Container();
    return i.parent = r, i.bind(be).toConstantValue(e.launchConfig), i.bind(Su).toConstantValue(i), i.bind(Ar).toConstantValue(t), i.bind(Qe).toConstantValue(n), i.bind(Ui).toConstantValue(e), i.bind(uU).toConstantValue(e.targetOrigin()), i.bind(pa).to(za).inSingletonScope(), i.bind(xi).to(Ha).inSingletonScope(), i.bind(NH).to(Hu).inSingletonScope(), i.bind(is).toSelf().inSingletonScope(), e.sourcePathResolver && i.bind(Oe).toConstantValue(e.sourcePathResolver), i.bind(Wa).toSelf(), i.bind(Jg).toDynamicValue(o => o.container.get(Wa).create()).inSingletonScope(), e.parent() && (i.bind(ba).to(ya).inSingletonScope(), i.bind(Di).to(cu).inSingletonScope()), i.bind(vt).to(process.env.DA_TEST_DISABLE_TELEMETRY ? lc : Cr).inSingletonScope().onActivation(We), i.bind(mn).toSelf().inSingletonScope(), i.bind(kt).toSelf().inSingletonScope(), i.bind(gs).toSelf().inSingletonScope(), i.bind(ss).to(Wi).inSingletonScope(), i.bind(fs).toSelf().inSingletonScope(), i.bind(Ju).to(zu).inSingletonScope(), i.bind(bg).to(Ou).inSingletonScope(), i.bind(pn).to(fu).inSingletonScope(), i.bind(jg).to(Ku).inSingletonScope(), i.bind(Hs).to(Gu).inSingletonScope(), i.bind(tg).to(Cu).inSingletonScope().onActivation(We), i.bind(Ot).toSelf(), i.bind(Jr).toSelf(), i.bind(Yr).toSelf(), i.bind(ey).to(Dr).inSingletonScope(), i.bind(ry).to(Qu).inSingletonScope(), i.bind(yg).to(Ru).inSingletonScope().onActivation(We), i;
  },
  kW = r => {
    let e = new nI.Container();
    e.parent = r, e.bind(Su).toConstantValue(e), e.bind(W).to(An).inSingletonScope().onActivation(We), e.bind(pa).to(za).inSingletonScope(), e.bind(vt).to(process.env.DA_TEST_DISABLE_TELEMETRY ? lc : Cr).inSingletonScope().onActivation(We), e.bind(Ii).to(Ii).inSingletonScope(), e.bind(lo).to(lo).inSingletonScope(), e.bind(pl).to(ll).inSingletonScope(), e.bind(su).to(bl).inSingletonScope(), e.bind(Cn).to($l), e.bind(qi).toSelf().inSingletonScope().onActivation(We), e.bind(Xi).toSelf(), e.bind(Gt).to(Zn).onActivation(We), e.bind(Gt).to(Ml).onActivation(We), e.bind(Gt).to(Ol).onActivation(We), e.bind(Gt).to(Wl).onActivation(We), e.bind(zf).to(Gl), e.bind(zf).to(Kl), e.bind(sc).to(Tl).inSingletonScope(), LW(e), e.bind(Gt).to(Bl).onActivation(We), e.bind(ic).toSelf().inSingletonScope().onActivation(We), e.bind(Gt).toService(ic), e.bind(Gt).to(Al).inSingletonScope().onActivation(We), e.bind(Gt).to(Sl).inSingletonScope().onActivation(We), e.bind(Gt).to(_l).inSingletonScope().onActivation(We), e.bind(Gt).to(El).inSingletonScope().onActivation(We), e.bind(Gt).to(En).onActivation(We), e.bind(Gt).toDynamicValue(() => r.get(Gi).createLauncher(e.get(W))).inSingletonScope(), e.isBound(Da) || e.bind(Da).to(Xu).inSingletonScope(), e.bind(n_).to(Pu).inSingletonScope().onActivation(We);
    let t = n => i => new n(i.container.get(YA), i.container.get(se), i.container.get(QA));
    return e.bind(xa).toDynamicValue(t(rI.ChromeBrowserFinder)).inSingletonScope().whenTargetTagged("browser", "chrome"), e.bind(xa).toDynamicValue(t(rI.EdgeBrowserFinder)).inSingletonScope().whenTargetTagged("browser", "edge"), e;
  },
  RW = r => {
    let e = new nI.Container();
    return e.bind(Su).toConstantValue(e), e.bind(Gi).toSelf().inSingletonScope(), e.bind(Qn).toSelf().inSingletonScope(), e.bind(Iu).to(Xl).inSingletonScope(), e.bind(Eu).toConstantValue(new ji()), e.bind(fl).to(dl).inSingletonScope(), e.bind(Ri).toConstantValue(r.storagePath), e.bind(Ca).toConstantValue(r.isVsCode), e.bind(kb).to(Vl), e.bind(Ke).to(ku).inSingletonScope(), e.bind(YA).toConstantValue(process.env), e.bind(QA).toConstantValue(TW.default), e.bind(se).toConstantValue(tI.promises), e.bind(or).toConstantValue(new Nr(tI.promises)), e.bind(Vn).toConstantValue(r.isRemote ? "remote" : "local"), r.context && e.bind(Ue).toConstantValue(r.context), DW(e), e;
  },
  MW = (r, e, t) => {
    r.bind(_f).toConstantValue(GF(e)), r.bind(be).toService(_f), r.bind(gr).to(xl).inSingletonScope(), r.bind(Jc).toConstantValue(t), r.bind(Oe).toDynamicValue(n => n.container.get(gr).create(e, n.container.get(W))).inSingletonScope(), r.bind(or).toConstantValue(Mm.create(e.__remoteFilePrefix, tI.promises, t)), r.bind(wA).to(rs).inSingletonScope().onActivation(We), r.bind(ns).to(pu).inSingletonScope(), r.bind(tt).toSelf().inSingletonScope().onActivation(We), r.bind(xi).to(Ha).inSingletonScope(), r.bind(ga).toSelf().inSingletonScope(), r.bind(ba).to(ya).inSingletonScope(), r.bind(Di).to(au).inSingletonScope();
  };
var VW = g(ie()),
  Wt = g(require("vscode"));
var OW = g(ie()),
  Oo = g(T()),
  wP = g(require("path")),
  ea = g(require("vscode"));
var Ac = class extends Tr {
  constructor(t, n, i, o, s, a) {
    super(t, n, a, s);
    this.extensionContext = i;
    this.fs = o;
    this.telemetryItems = new Map();
  }
  get deferredSocketName() {
    let t = this.extensionContext.environmentVariableCollection.get("VSCODE_INSPECTOR_OPTIONS");
    return t ? new bb({
      VSCODE_INSPECTOR_OPTIONS: t.value
    }).inspectorOptions?.inspectorIpc : void 0;
  }
  getProcessTelemetry(t) {
    return Promise.resolve(t instanceof kl ? this.telemetryItems.get(t.processId()) : void 0);
  }
  resolveParams(t) {
    if (t.type === "node-terminal" && t.request === "launch") return t;
  }
  async launchProgram(t) {
    await this.applyInspectorOptions(this.extensionContext.environmentVariableCollection, t), this.program = new Do(), this.program.stopped.then(n => this.onProgramTerminated(n));
  }
  async refreshVariables() {
    this.run && (await this.applyInspectorOptions(this.extensionContext.environmentVariableCollection, this.run));
  }
  async applyInspectorOptions(t, n) {
    let i;
    try {
      i = await this.resolveNodePath(n.params);
    } catch (c) {
      if (c instanceof $ && c.cause.id === 9229) i = new Xt("node", void 0);else throw c;
    }
    let o = Je(ea.workspace, "debug.javascript.autoAttachFilter"),
      a = (await this.resolveEnvironment(n, i, {
        deferredMode: !0,
        inspectorIpc: this.deferredSocketName ?? n.serverAddress + ".deferred",
        autoAttachMode: o,
        aaPatterns: o === "smart" ? this.readSmartPatterns() : void 0
      })).defined();
    t.persistent = !0, t.description = new ea.MarkdownString(OW.t({
      message: 'Enables Node.js [auto attach]({0}) debugging in "{1}" mode',
      comment: ["{Locked='[auto attach]({0})'}", "the 2nd placeholder is the setting value"],
      args: ["https://code.visualstudio.com/docs/nodejs/nodejs-debugging#_auto-attach", o]
    })), t.prepend("NODE_OPTIONS", a.NODE_OPTIONS), t.append("VSCODE_INSPECTOR_OPTIONS", a.VSCODE_INSPECTOR_OPTIONS);
  }
  readSmartPatterns() {
    let t = Je(ea.workspace, "debug.javascript.autoAttachSmartPattern"),
      n = ea.workspace.workspaceFolders?.length === 1 ? ea.workspace.workspaceFolders[0].uri.fsPath : `{${ea.workspace.workspaceFolders?.map(i => i.uri.fsPath).join(",")}}`;
    return t?.map(i => i.replace("${workspaceFolder}", n)).map(Te);
  }
  async getBootloaderFile(t, n) {
    let i = this.extensionContext.storagePath || this.extensionContext.globalStoragePath;
    if (i.includes(" ") && n.isPreciselyKnown && !n.has(0)) throw new Hh(`The \`node\` version on your PATH is too old (${n.version?.major}), so we cannot enable auto-attach in your environment`, "https://github.com/microsoft/vscode-js-debug/issues/708");
    let o = wP.join(i, "bootloader.js");
    try {
      await this.fs.mkdir(i);
    } catch {}
    await Promise.all([Bw(this.fs, vb, o), Bw(this.fs, mU, wP.join(i, "watchdog.js"))]);
    let s = Te(o);
    return {
      interpolatedPath: s.includes(" ") ? `"${s}"` : s,
      dispose: () => {}
    };
  }
  async spawnForChild(t) {
    if (!this.run) return;
    let n = Number(t.pid ?? "0");
    this.telemetryItems.set(n, t.telemetry);
    let i = await xn.attach({
      ...t,
      ipcAddress: this.run.serverAddress
    });
    i.onEnd(() => {
      this.telemetryItems.delete(n), i.dispose();
    });
  }
  static clearVariables(t) {
    t.environmentVariableCollection.clear();
  }
};
Ac = I([(0, Oo.injectable)(), m(0, (0, Oo.inject)(Cn)), m(1, (0, Oo.inject)(W)), m(2, (0, Oo.inject)(Ue)), m(3, (0, Oo.inject)(se)), m(4, (0, Oo.inject)(gr)), m(5, (0, Oo.inject)(Ke))], Ac);
var Hh = class extends Error {
  constructor(t, n) {
    super(t);
    this.helpLink = n;
  }
};
var BW = g(ie()),
  UW = require("os"),
  ct = g(require("vscode"));
var NW = () => {
  let r,
    e = Ee(),
    t = (n, i) => i === "connect" ? o => {
      e.resolve(o), r = o;
    } : i === "disconnect" ? () => {
      e = Ee(), r = void 0;
    } : async (...o) => (r || (await e.promise))[i](...o);
  return new Proxy({}, {
    get: t
  });
};