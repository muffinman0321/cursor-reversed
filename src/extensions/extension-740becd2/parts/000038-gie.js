function gie(r) {
  return !lj || mie(r) && !!r.stack?.includes(Hie);
}
var lj = !1;
function pj() {
  lj = !0;
}
var uI = class {
  constructor(e, t, n, i) {
    this._delegate = e;
    this._rootServices = n;
    this._disposables = new ce();
    this._serviceTree = new WeakMap();
    this._root = new _c(void 0);
    this.getLaunchers = re(() => {
      let e = new Set(this._rootServices.getAll(Gt));
      for (let t of e) this._disposables.push(t.onTargetListChanged(() => {
        let n = this.targetList();
        this._attachToNewTargets(n, t), this._terminateOrphanThreads(n);
      }));
      return e;
    });
    this._dap = t.dap(), this._targetOrigin = i, this._disposables.callback(() => YH(n)), this._disposables.push(uj(n.get(W), n.get(vt), n.get(Ca))), t.attachTelemetry(n.get(vt));
    let o = this._dap,
      s = 0,
      a;
    o.on("initialize", async c => {
      this._rootServices.bind(Er).toConstantValue(c);
      let u = vh.capabilities();
      return c.clientID === "vscode" && pj(), setTimeout(() => o.initialized({}), 0), u;
    }), o.on("setExceptionBreakpoints", async () => ({})), o.on("setBreakpoints", async c => (c.breakpoints?.length && n.get(tt).notifyHadBreakpoint(), {
      breakpoints: c.breakpoints?.map(() => ({
        id: ++s,
        verified: !1,
        message: dj.t("Unbound breakpoint")
      })) ?? []
    })), o.on("configurationDone", async () => ({})), o.on("threads", async () => ({
      threads: []
    })), o.on("loadedSources", async () => ({
      sources: []
    })), o.on("breakpointLocations", () => Promise.resolve({
      breakpoints: []
    })), o.on("attach", async c => (await this.boot(c, o), {})), o.on("launch", async c => (await this.boot(c, o), {})), o.on("pause", async () => ({})), o.on("terminate", () => this._terminateRoot(!0)), o.on("disconnect", c => this._disconnectRoot(c)), o.on("restart", async ({
      arguments: c
    }) => (await this._restart(c), {})), o.on("startSelfProfile", async ({
      file: c
    }) => (a?.dispose(), a = new aI(c), await a.start(), {})), o.on("stopSelfProfile", async () => (a && (await a.stop(), a.dispose(), a = void 0), {}));
  }
  async _terminateRoot(e) {
    return this._root.state = 1, await Promise.all([...this.getLaunchers()].map(t => t.terminate(e))), await this._root.waitUntilChildrenAre(2), this._root.state = 2, {};
  }
  async _disconnectRoot(e) {
    return this._root.state < 1 && (await this._terminateRoot(e.terminateDebuggee)), this._rootServices.get(vt).flush(), await this._root.waitUntilChildrenAre(3), this._root.state = 3, {};
  }
  async boot(e, t) {
    return this._boot(jo(e, this._rootServices.get(Vn)), t);
  }
  async _boot(e, t) {
    yie(t), this.reportBootTelemetry(e), MW(this._rootServices, e, t), this._rootServices.get(W).setup(LL(t, e.trace));
    let n = e.timeout > 0 ? Pt.withTimeout(e.timeout) : new Pt();
    e.rootPath && (e.rootPath = Un(e.rootPath)), this._launchParams = e;
    let i = await Promise.all([...this.getLaunchers()].map(o => this._launch(o, e, n.token)));
    return Promise.all(i.map(o => o.terminated)).then(o => {
      let s = o.find(ot);
      this._markTargetAsTerminated(this._root, {
        restart: !!s?.restart
      });
    }), {};
  }
  reportBootTelemetry(e) {
    let t = jo({
        type: e.type,
        request: e.request,
        name: "<string>",
        __workspaceFolder: "<workspace>"
      }),
      n = (i, o) => typeof i == "string" ? o && t[o] === i ? i : "<string>" : i instanceof Array ? i.map(s => n(s)) : i && typeof i == "object" ? ro(i, s => n(s)) : i;
    this._rootServices.get(vt).report("launch", {
      type: e.type,
      request: e.request,
      os: `${lI.platform()} ${lI.arch()}`,
      nodeVersion: process.version,
      adapterVersion: na,
      parameters: ro(e, n)
    });
  }
  async _restart(e) {
    let t;
    if (e) {
      let n = this._rootServices.get(_f);
      t = jo({
        __workspaceFolder: n.__workspaceFolder,
        ...e
      }, this._rootServices.get(Vn)), n.update(t);
    }
    await Promise.all([...this.getLaunchers()].map(n => n.restart(t)));
  }
  async _launch(e, t, n) {
    return (await this.captureLaunch(e, t, n)).blockSessionTermination ? {
      terminated: new Promise(o => {
        let s = this._disposables.push(e.onTerminated(a => {
          s.dispose(), o(a);
        }));
      })
    } : {
      terminated: Promise.resolve(void 0)
    };
  }
  async captureLaunch(e, t, n) {
    let i = e.constructor.name,
      o;
    try {
      o = await e.launch(t, {
        telemetryReporter: this._rootServices.get(vt),
        cancellationToken: n,
        targetOrigin: this._targetOrigin,
        dap: this._dap
      });
    } catch (s) {
      throw this._rootServices.get(W).warn("runtime.launch", "Launch returned error", {
        error: s,
        wasCancelled: n.isCancellationRequested,
        name: i
      }), s;
    }
    return o.blockSessionTermination && this._rootServices.get(W).info("runtime.launch", "Launched successfully", {
      name: i
    }), o;
  }
  dispose() {
    this._disposables.dispose(), this._terminateOrphanThreads([]);
  }
  targetList() {
    let e = [];
    for (let t of this.getLaunchers()) e.push(...t.targetList());
    return e;
  }
  async attach(e, t) {
    if (!this._launchParams) throw new Error("Cannot launch before params have been set");
    let n = e.value;
    if (!n.canAttach()) return;
    let i = await n.attach();
    if (!i) return;
    let o = await this._delegate.acquireDap(n),
      s = o.dap(),
      a = this._launchParams;
    this._asyncStackPolicy || (this._asyncStackPolicy = oj(a.showAsyncStacks));
    let c = n.parent(),
      u = c && this._serviceTree.get(c) || this._rootServices,
      l = $W(u, n, s, i);
    o.attachTelemetry(l.get(vt)), this._serviceTree.set(n, u);
    let p = new vh(s, this._asyncStackPolicy, a, l),
      d = p.createThread(i, n);
    "inspectUri" in a && !!a.inspectUri && this.attachDotnetDebuggerEvent(i, this._rootServices.get(vt), this._rootServices.get(Ca));
    let h = async () => (await p.launchBlocker(), n.runIfWaitingForDebugger(), e.threadData.resolve({
      thread: d,
      debugAdapter: p
    }), {});
    s.on("disconnect", H => this._disconnectTarget(e, H)), s.on("terminate", () => this._terminateTarget(e)), s.on("restart", async () => (n.canRestart() ? n.restart() : await this._restart(), Promise.resolve({}))), (await this._delegate.initAdapter(p, n, t)) ? h() : (s.on("attach", h), s.on("launch", h)), await n.afterBind();
  }
  attachDotnetDebuggerEvent(e, t, n) {
    e.DotnetDebugger.on("reportBlazorDebugError", i => {
      t.report("blazorDebugError", {
        exceptionType: i.exceptionType,
        "!error": i.error,
        error: n ? void 0 : i.error
      });
    });
  }
  _attachToNewTargets(e, t) {
    for (let n of e.values()) {
      if (!n.waitingForDebugger() || _c.targetNodes.has(n)) continue;
      let i = n.parent(),
        o = i ? _c.targetNodes.get(i) : this._root;
      if (!o) throw new Error(`Got target with unknown parent: ${n.name()}`);
      let s = new _c(n);
      o.add(s), this.attach(s, t);
    }
  }
  async _terminateOrphanThreads(e, t) {
    let n = [...this._root.all()].filter(i => !e.includes(i.value));
    return Promise.all(n.map(i => this._markTargetAsTerminated(i, t)));
  }
  async _markTargetAsTerminated(e, t = {}) {
    if (e.state >= 1) return await e.waitUntil(2), {};
    if (e.state = 1, fj(e)) {
      let n = await e.threadData.promise;
      await n.thread.dispose(), n.debugAdapter.dap.terminated(t), n.debugAdapter.dispose();
    } else this._dap.terminated(t);
    return await e.waitUntilChildrenAre(2), e.state = 2, {};
  }
  async _terminateTarget(e) {
    return e.state >= 3 ? {} : (e.value.canStop() ? e.value.stop() : this._terminateRoot(!0), await e.waitUntil(2), {});
  }
  async _disconnectTarget(e, t) {
    if (e.state >= 3) return {};
    e.state < 1 && (t.terminateDebuggee !== !0 && e.value.canDetach() ? await e.value.detach() : e.value.canStop() ? e.value.stop() : this._terminateRoot(t.terminateDebuggee)), await e.waitUntil(2), await e.waitUntilChildrenAre(3), e.state = 3, queueMicrotask(() => this._delegate.releaseDap(e.value));
    let n = e.value.parent();
    return (n ? _c.targetNodes.get(n) : this._root)?.remove(e), {};
  }
};
function yie(r) {
  $h && r.output({
    category: "console",
    output: `Note: Using the "preview" debug extension
`
  });
}
var fj = r => !!r.value,
  _c = class r {
    constructor(e) {
      this.value = e;
      this.threadData = Ee();
      this._state = 0;
      this._children = new Set();
      this._stateChangeEmitter = new D();
      e && r.targetNodes.set(e, this);
    }
    static {
      this.targetNodes = new WeakMap();
    }
    get state() {
      return this._state;
    }
    set state(e) {
      e > this._state && (this._state = e, this._stateChangeEmitter.fire(e));
    }
    add(e) {
      this._children.add(e);
    }
    remove(e) {
      this._children.delete(e);
    }
    async waitUntil(e) {
      return this._state >= e ? Promise.resolve() : new Promise(t => {
        let n = this._stateChangeEmitter.event(i => {
          i >= e && (n.dispose(), t());
        });
      });
    }
    async waitUntilChildrenAre(e) {
      await Promise.all([...this._children].map(t => t.waitUntil(e)));
    }
    *all() {
      fj(this) && (yield this);
      for (let e of this._children) yield* e.all();
    }
  };
var pI = class {
    constructor(e, t, n, i, o) {
      this.debugSession = e;
      this.logger = n;
      this.sessionStates = i;
      this.parent = o;
      this.subscriptions = new ce();
      t instanceof zc ? this.connection = t : (t.setLogger(n), this.connection = new zc(t, this.logger));
    }
    listenToTarget(e) {
      this.subscriptions.push(e.onNameChanged(() => this.setName(e)), this.sessionStates.onAdd(([t]) => t === this.debugSession.id && this.setName(e)), this.sessionStates.onRemove(([t]) => t === this.debugSession.id && this.setName(e))), this.setName(e);
    }
    dispose() {
      this.subscriptions.dispose();
    }
    setName(e) {
      let t = this.sessionStates.get(this.debugSession.id),
        n = e.name();
      this.parent instanceof Wp && (n = `${this.parent.debugSession.name}: ${n}`), this.debugSession.name = t ? `${n} (${t})` : n;
    }
  },
  Wp = class extends pI {
    constructor(t, n, i) {
      super(t, n, i.get(W), i.get(Eu));
      this.debugSession = t;
      this.services = i;
      this.connection.attachTelemetry(i.get(vt));
    }
    get binder() {
      return this._binder;
    }
    createBinder(t) {
      this._binder = new uI(t, this.connection, this.services, new hb(this.debugSession.id));
    }
    dispose() {
      super.dispose(), this._binder?.dispose?.();
    }
  },
  dI = class {
    constructor(e, t) {
      this.globalContainer = e;
      this.sessionLauncher = t;
      this._disposables = [];
      this._sessions = new Map();
      this._pendingTarget = new Map();
      this._sessionForTarget = new Map();
      this._sessionForTargetCallbacks = new Map();
    }
    terminate(e) {
      let t = this._sessions.get(e.id);
      this._sessions.delete(e.id), t && t.dispose();
    }
    hasPendingTargetId(e) {
      return this._pendingTarget.has(e);
    }
    createNewRootSession(e, t) {
      let n = new Wp(e, t, kW(this.globalContainer));
      return n.createBinder(this), this._sessions.set(e.id, n), n;
    }
    createNewChildSession(e, t, n) {
      let i = this._pendingTarget.get(t);
      if (!i) throw new Error(`Cannot find target ${t}`);
      let {
          target: o,
          parent: s
        } = i,
        a = new pI(e, n, s.logger, s.sessionStates, s);
      this._pendingTarget.delete(t), a.debugSession.name = o.name(), a.listenToTarget(o);
      let c = this._sessionForTargetCallbacks.get(o);
      return this._sessionForTargetCallbacks.delete(o), c?.fulfill?.(a), this._sessions.set(e.id, a), a;
    }
    async acquireDap(e) {
      return (await this.getOrLaunchSession(e)).connection;
    }
    getOrLaunchSession(e) {
      let t = this._sessionForTarget.get(e);
      if (t) return t;
      let n = new Promise(async (i, o) => {
        let s,
          a = e.parent();
        if (a ? s = await this.getOrLaunchSession(a) : s = this._sessions.get(e.targetOrigin().id), !s) throw new Error("Expected to get a parent debug session for target");
        this._pendingTarget.set(e.id(), {
          target: e,
          parent: s
        }), this._sessionForTargetCallbacks.set(e, {
          fulfill: i,
          reject: o
        });
        let c = s.debugSession.configuration,
          u = {
            type: c.type === "pwa-extensionHost" ? "pwa-chrome" : c.type,
            name: e.name(),
            request: s.debugSession.configuration.request,
            __pendingTargetId: e.id(),
            preRestartTask: c.preRestartTask ?? c.postDebugTask,
            postRestartTask: c.postRestartTask ?? c.preLaunchTask
          };
        this.sessionLauncher.launch(s, e, u);
      });
      return this._sessionForTarget.set(e, n), n;
    }
    initAdapter(e, t, n) {
      return Promise.resolve(!1);
    }
    releaseDap(e) {
      this._sessionForTarget.delete(e);
      let t = this._sessionForTargetCallbacks.get(e);
      t && t.reject(new Error("Target gone")), this._sessionForTargetCallbacks.delete(e);
    }
    dispose() {
      for (let e of this._sessions.values()) e.dispose();
      this._sessions.clear(), this._pendingTarget.clear(), this._sessionForTarget.clear(), this._sessionForTargetCallbacks.clear();
      for (let e of this._disposables) e.dispose();
      this._disposables = [];
    }
  };
var fI = class {
  constructor(e, t, n = "127.0.0.1") {
    this.host = n;
    this.disposables = [];
    this.servers = new Map();
    this.sessionManager = new dI(e, t), this.portLeaseTracker = e.get(Ke), this.disposables.push(this.sessionManager);
  }
  createDebugServer(e, t) {
    return e.configuration.__pendingTargetId ? this.createChildDebugServer(e) : this.createRootDebugServer(e, t);
  }
  createRootDebugServer(e, t) {
    return this.innerCreateServer(e, n => this.sessionManager.createNewRootSession(e, n), t);
  }
  createRootDebugSessionFromStreams(e, t, n) {
    let i = new bh(t, n);
    return this.sessionManager.createNewRootSession(e, i);
  }
  createChildDebugServer(e, t) {
    return this.innerCreateServer(e, n => this.sessionManager.createNewChildSession(e, e.configuration.__pendingTargetId, n), t);
  }
  async innerCreateServer(e, t, n) {
    let i = Ee(),
      o = a => {
        let c = new bh(a, a),
          u = t(c);
        i.resolve(u.connection);
      },
      s = n === void 0 ? await new Promise((a, c) => {
        let u = Nm(),
          l = mj.createServer(o).on("error", c).on("close", () => hj.promises.unlink(u).catch(() => {})).listen(u, () => a(l));
      }) : await _M(this.portLeaseTracker, o, n, this.host);
    return this.servers.set(e.id, s), {
      server: s,
      connectionPromise: i.promise
    };
  }
  terminate(e) {
    this.sessionManager.terminate(e), this.servers.get(e.id)?.close(), this.servers.delete(e.id);
  }
  dispose() {
    this.sessionManager.dispose();
  }
};
var PP = class {
    launch(e, t, n) {
      ta.debug.startDebugging(e.debugSession.workspaceFolder, {
        ...n,
        ...t.supplementalConfig,
        serverReadyAction: e.debugSession.configuration.serverReadyAction,
        __parentId: e.debugSession.id
      }, {
        parentSession: e.debugSession,
        consoleMode: ta.DebugConsoleMode.MergeWithParent,
        noDebug: e.debugSession.configuration.noDebug,
        compact: e instanceof Wp,
        lifecycleManagedByParent: !t.independentLifeycle
      });
    }
  },
  hI = class {
    constructor(e) {
      this.sessionServerManager = new fI(e, new PP());
    }
    async createDebugAdapterDescriptor(e) {
      let t = process.env.JS_DEBUG_USE_LOCAL_DAP_PORT;
      if (t) return new ta.DebugAdapterServer(+t);
      let n = await this.sessionServerManager.createDebugServer(e);
      return new ta.DebugAdapterNamedPipeServer(n.server.address());
    }
    terminate(e) {
      this.sessionServerManager.terminate(e);
    }
    dispose() {
      this.sessionServerManager.dispose();
    }
  };
function bie(r) {
  _t.l10n.bundle && Hj.config({
    contents: _t.l10n.bundle
  });
  let e = RW({
    storagePath: process.platform === "win32" ? (0, gj.tmpdir)() : r.storagePath || r.extensionPath,
    isVsCode: !0,
    isRemote: !!process.env.JS_DEBUG_USE_COMPANION || _t.extensions.getExtension(XP)?.extensionKind === _t.ExtensionKind.Workspace,
    context: r
  });
  r.subscriptions.push(ae(_t.commands, "extension.js-debug.npmScript", N2), ae(_t.commands, "extension.js-debug.pickNodeProcess", M0), ae(_t.commands, "extension.pwa-node-debug.attachNodeProcess", S2), ae(_t.commands, "extension.js-debug.toggleSkippingFile", tj));
  let t = e.getAll(Jb);
  for (let s of t) {
    let a = s;
    r.subscriptions.push(_t.debug.registerDebugConfigurationProvider(s.type, a));
    let c = Gp.get(s.type);
    c && r.subscriptions.push(_t.debug.registerDebugConfigurationProvider(c, a));
  }
  let n = e.getAll(Yb);
  for (let s of n) _t.debug.registerDebugConfigurationProvider(s.type, s, _t.DebugConfigurationProviderTriggerKind !== void 0 ? s.triggerKind : void 0);
  let i = new hI(e);
  r.subscriptions.push(...[...yI].map(s => _t.debug.registerDebugAdapterDescriptorFactory(s, i))), r.subscriptions.push(_t.debug.onDidTerminateDebugSession(s => i.terminate(s))), r.subscriptions.push(i);
  let o = e.get(Pe);
  o.attach(), XW(r), zW(r, o), jW(r, e.get(Gi), e), JW(r, e), qW(r, e.get(Gi), e), ZW(r, o), YW(r, o), e.getAll(mr).forEach(s => s.register(r));
}
function vie() {}
0 && (module.exports = {
  activate,
  deactivate
});