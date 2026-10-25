var Re = class r {
  constructor(e, t, n) {
    this.major = e;
    this.minor = t;
    this.patch = n;
  }
  static parse(e) {
    let t = e.split(".").map(Number);
    if (t.length !== 3 || t.some(isNaN)) throw new SyntaxError(`Input string '${e}' is not a semver`);
    return new r(t[0], t[1], t[2]);
  }
  static min(e, t) {
    return e.lt(t) ? e : t;
  }
  compare(e) {
    return this.major - e.major || this.minor - e.minor || this.patch - e.patch;
  }
  gt(e) {
    return this.compare(e) > 0;
  }
  gte(e) {
    return this.compare(e) >= 0;
  }
  lt(e) {
    return this.compare(e) < 0;
  }
  lte(e) {
    return this.compare(e) <= 0;
  }
  toString() {
    return `${this.major}.${this.minor}.${this.patch}`;
  }
};
var AU = g(T());
var IU = g(hU()),
  Ki = g(require("fs")),
  ac = g(T()),
  wU = g(require("net")),
  h0 = g(require("os")),
  m0 = g(require("path"));
var yb = class {
  constructor(e, t) {
    this.sessionId = e;
    this.sink = t;
    this.onMessageEmitter = new D();
    this.onEndEmitter = new D();
    this.disposables = new ce();
    this.onMessage = this.onMessageEmitter.event;
    this.onEnd = this.onEndEmitter.event;
    this.disposables.push(t.NodeWorker.on("detachedFromWorker", n => {
      n.sessionId === e && (this.onEndEmitter.fire(), this.dispose());
    }), t.NodeWorker.on("receivedMessageFromWorker", n => {
      n.sessionId === e && this.onMessageEmitter.fire([n.message, new gn()]);
    }));
  }
  send(e) {
    this.sink.NodeWorker.sendMessageToWorker({
      message: e,
      sessionId: this.sessionId
    });
  }
  dispose() {
    this.disposables.isDisposed || (this.disposables.dispose(), this.onEndEmitter.fire());
  }
};
var p0 = ":::",
  bb = class {
    constructor(e) {
      this.processEnv = e;
    }
    get nodeOptions() {
      return this.processEnv.NODE_OPTIONS;
    }
    set nodeOptions(e) {
      e === void 0 ? delete this.processEnv.NODE_OPTIONS : this.processEnv.NODE_OPTIONS = e;
    }
    get inspectorOptions() {
      let e = this.processEnv.VSCODE_INSPECTOR_OPTIONS;
      if (!e) return;
      let t = e.split(p0).find(n => !!n);
      if (t) try {
        return JSON.parse(t);
      } catch {
        return;
      }
    }
    set inspectorOptions(e) {
      e === void 0 ? delete this.processEnv.VSCODE_INSPECTOR_OPTIONS : this.processEnv.VSCODE_INSPECTOR_OPTIONS = JSON.stringify(e);
    }
    unsetForTree() {
      delete this.processEnv.VSCODE_INSPECTOR_OPTIONS;
    }
    updateInspectorOption(e, t) {
      let n = this.inspectorOptions;
      n && (this.inspectorOptions = {
        ...n,
        [e]: t
      });
    }
  };
var d0 = require("path"),
  mU = (0, d0.join)(__dirname, "watchdog.js"),
  vb = (0, d0.join)(__dirname, "bootloader.js");
var qf = g(ie()),
  Pn = g(T()),
  Lr = require("path");
var jf = g(T()),
  HU = require("path");
var sc = Symbol("IPackageJsonProvider"),
  Ib = {
    getPath: () => Promise.resolve(void 0),
    getContents: () => Promise.resolve(void 0)
  },
  Tl = class {
    constructor(e, t) {
      this.fs = e;
      this.config = t;
      this.getPath = re(async () => {
        if (this.config.type !== "pwa-node" || this.config.request !== "launch") return;
        let e = await ru(this.fs, this.config.cwd, "package.json");
        return e ? (0, HU.join)(e, "package.json") : void 0;
      });
      this.getContents = re(async () => {
        let e = await this.getPath();
        if (e) try {
          let t = await this.fs.readFile(e);
          return JSON.parse(t.toString());
        } catch {
          return;
        }
      });
    }
  };
Tl = I([(0, jf.injectable)(), m(0, (0, jf.inject)(or)), m(1, (0, jf.inject)(be))], Tl);
var Cn = Symbol("INodeBinaryProvider");
function wb(r, e) {
  return r.has(1) ? e.addNodeOption("--inspect-publish-uid=http") : e;
}
var Cre = new Set(["npm", "yarn", "pnpm", "tnpm", "cnpm"]),
  gU = r => Cre.has((0, Lr.basename)(r, (0, Lr.extname)(r))),
  yU = (r, e) => {
    if (!(!r || !gU(r))) return e.find(t => !t.startsWith("-") && t !== "run" && t !== "run-script");
  },
  f0 = new Re(12, 0, 0),
  xre = new Re(8, 0, 0),
  Dre = [{
    inclusiveMin: new Re(16, 0, 0),
    inclusiveMax: new Re(16, 3, 99),
    message: qf.t("Some breakpoints might not work in your version of Node.js. We recommend upgrading for the latest bug, performance, and security fixes. Details: https://aka.ms/AAcsvqm")
  }, {
    inclusiveMin: new Re(7, 0, 0),
    inclusiveMax: new Re(8, 99, 99),
    message: qf.t("You're running an outdated version of Node.js. We recommend upgrading for the latest bug, performance, and security fixes.")
  }],
  Xt = class {
    constructor(e, t) {
      this.path = e;
      this.version = t;
      this.capabilities = new Set();
      t === void 0 && (t = f0), t.gte(new Re(12, 0, 0)) && this.capabilities.add(0), t.gte(new Re(12, 6, 0)) && this.capabilities.add(1);
    }
    get isPreciselyKnown() {
      return this.version !== void 0;
    }
    get warning() {
      if (this.version) {
        for (let e of Dre) if (e.inclusiveMax.gte(this.version) && e.inclusiveMin.lte(this.version)) return e;
      }
    }
    has(e, t) {
      return !this.isPreciselyKnown && t !== void 0 ? t : this.capabilities.has(e);
    }
  },
  Vf = class extends $ {
    constructor(t, n) {
      super(lT(t.toString(), n));
      this.version = t;
      this.location = n;
    }
  },
  Lre = ["node", "node64", "electron"],
  Tre = new Map([[11, new Re(12, 0, 0)], [10, new Re(12, 0, 0)], [9, new Re(12, 0, 0)], [8, new Re(12, 0, 0)], [7, new Re(12, 0, 0)], [6, new Re(12, 0, 0)], [5, new Re(10, 0, 0)], [4, new Re(10, 0, 0)], [3, new Re(10, 0, 0)], [2, new Re(8, 0, 0)], [1, new Re(8, 0, 0)]]),
  xo = class {
    constructor(e, t, n) {
      this.logger = e;
      this.fs = t;
      this.packageJson = n;
      this.knownGoodMappings = new Map();
    }
    async resolveAndValidate(e, t = "node", n, i) {
      try {
        return await this.resolveAndValidateInner(e, t, n, i);
      } catch (o) {
        if (!(o instanceof Vf)) throw o;
        if (await this.shouldTryDebuggingAnyway(o)) return new Xt(o.location, o.version instanceof Re ? o.version : void 0);
        throw o;
      }
    }
    shouldTryDebuggingAnyway(e) {
      return Promise.resolve(!1);
    }
    async resolveNodeModulesLocation(e, t, n) {
      if (!(!n || (0, Lr.isAbsolute)(t) || !(0, Lr.isAbsolute)(n))) return ma(n, i => Uw(this.fs, (0, Lr.join)(i, "node_modules", ".bin", t), e));
    }
    async resolveAndValidateInner(e, t, n, i) {
      let o = await this.resolveBinaryLocation(t, e);
      if (o || (o = await this.resolveNodeModulesLocation(e, t, i)), this.logger.info("runtime.launch", "Using binary at", {
        location: o,
        executable: t
      }), !o) throw new $(oA(t, qf.t("path does not exist")));
      if (n) return new Xt(o, new Re(n, 0, 0));
      let s = vH(o);
      if (!Lre.includes(s)) {
        if (gU(o)) {
          let H = await this.packageJson.getPath();
          H && (e = e.addToPath((0, Lr.resolve)((0, Lr.dirname)(H), "node_modules/.bin"), "prepend"));
        }
        try {
          let H = await this.resolveAndValidateInner(e, "node", void 0, i);
          return new Xt(o, H.version);
        } catch (H) {
          if (yT(H, 9230)) throw H;
          return new Xt(o, void 0);
        }
      }
      if (o.startsWith("/snap/")) return new Xt(o, void 0);
      let a = this.knownGoodMappings.get(o);
      if (a) return a;
      let c = await this.getVersionText(o, i);
      if (!c) return new Xt(o, void 0);
      this.logger.info("runtime.launch", "Discovered version", {
        version: c
      });
      let u = /v([0-9]+)\.([0-9]+)\.([0-9]+)/.exec(c);
      if (!u) throw new Vf(c, o);
      let [, l, p, d] = u.map(Number),
        f = new Re(l, p, d);
      if (s === "electron") {
        let H = await this.resolveAndValidate(e);
        f = Re.min(Tre.get(f.major) ?? f0, H.version ?? f0);
      }
      if (f.lt(xre)) throw new Vf(f, o);
      let h = new Xt(o, f);
      return this.knownGoodMappings.set(o, h), h;
    }
    async resolveBinaryLocation(e, t) {
      return e && (0, Lr.isAbsolute)(e) ? await Uw(this.fs, e, t) : await Fm(this.fs, e, t.value);
    }
    async getVersionText(e, t) {
      try {
        let {
          stdout: n
        } = await Qy(e, ["--version"], {
          env: wt.processEnv().defined(),
          cwd: t
        });
        return n.trim();
      } catch (n) {
        throw t && !(await Fr(this.fs, t))?.isDirectory() ? new $(uT(t)) : new $(oA(e, n.message));
      }
    }
  };
xo = I([(0, Pn.injectable)(), m(0, (0, Pn.inject)(W)), m(1, (0, Pn.inject)(se)), m(2, (0, Pn.inject)(sc))], xo);
var $l = class extends xo {
  constructor(t, n, i, o) {
    super(t, n, i);
    this.vscode = o;
  }
  async shouldTryDebuggingAnyway({
    message: t
  }) {
    if (!this.vscode) return !1;
    let n = qf.t("Yes");
    return (await this.vscode.window.showErrorMessage(t, n)) === n;
  }
};
$l = I([m(0, (0, Pn.inject)(W)), m(1, (0, Pn.inject)(se)), m(2, (0, Pn.inject)(sc)), m(3, (0, Pn.optional)()), m(3, (0, Pn.inject)(Pr))], $l);
var bU = require("path");
var kl = class {
  constructor(e, t, n, i, o, s, a = {}, c) {
    this.launchConfig = e;
    this.targetOriginValue = t;
    this.connection = n;
    this.targetInfo = o;
    this.logger = s;
    this.lifecycle = a;
    this._parent = c;
    this._serialize = Promise.resolve(void 0);
    this._attached = !1;
    this._onNameChangedEmitter = new D();
    this._onDisconnectEmitter = new D();
    this.entryBreakpoint = void 0;
    this.onDisconnect = this._onDisconnectEmitter.event;
    this.onNameChanged = this._onNameChangedEmitter.event;
    this.connection = n, this._cdp = i, i.pause(), this._waitingForDebugger = o.type === "waitingForDebugger", o.title ? this._targetName = `${(0, bU.basename)(o.title)} [${o.processId}]` : this._targetName = `[${o.processId}]`, i.Target.on("targetDestroyed", () => this.connection.close()), n.onDisconnected(() => this._disconnected());
  }
  id() {
    return this.targetInfo.targetId;
  }
  processId() {
    return this.targetInfo.processId;
  }
  name() {
    return this._targetName;
  }
  fileName() {
    return this.targetInfo.title;
  }
  type() {
    return "node";
  }
  targetOrigin() {
    return this.targetOriginValue;
  }
  parent() {
    return this._parent;
  }
  async initialize() {
    this.lifecycle.initialized && (this.entryBreakpoint = (await this.lifecycle.initialized(this)) || void 0);
  }
  waitingForDebugger() {
    return this._waitingForDebugger;
  }
  scriptUrlToUrl(e) {
    return e[0] === "/" || process.platform === "win32" && e[1] === ":" && e[2] === "\\" ? we(e) : e;
  }
  supportsCustomBreakpoints() {
    return !1;
  }
  supportsXHRBreakpoints() {
    return !1;
  }
  executionContextName() {
    return this._targetName;
  }
  hasParent() {
    return !!this._parent;
  }
  async runIfWaitingForDebugger() {
    await this._cdp.Runtime.runIfWaitingForDebugger({});
  }
  async _disconnected() {
    this._onDisconnectEmitter.fire();
  }
  canAttach() {
    return !this._attached;
  }
  async attach() {
    return this._serialize = this._serialize.then(async () => {
      if (!this._attached) return this._doAttach();
    }), this._serialize;
  }
  async _doAttach() {
    this._waitingForDebugger = !1, this._attached = !0;
    let e = await this._cdp.Target.attachToTarget({
      targetId: this.targetInfo.targetId
    });
    if (!e) {
      this.logger.info("runtime.launch", "Failed to attach to target", {
        targetId: this.targetInfo.targetId
      });
      return;
    }
    this._cdp.NodeWorker.enable({
      waitForDebuggerOnStart: !0
    }), e && "__dynamicAttach" in e && (await this._cdp.Runtime.enable({}), await this._cdp.Debugger.enable({}));
    let t;
    return this._cdp.Runtime.on("executionContextCreated", n => {
      n.context.auxData && n.context.auxData.isDefault && (t = n.context.id);
    }), this._cdp.Runtime.on("executionContextDestroyed", n => {
      n.executionContextId === t && this.connection.close();
    }), this._cdp;
  }
  async afterBind() {
    this._cdp.resume();
  }
  canDetach() {
    return this._attached;
  }
  async detach() {
    this._serialize = this._serialize.then(async () => {
      this._waitingForDebugger && (await (await this._doAttach())?.Runtime.runIfWaitingForDebugger({})), this._attached && this._doDetach();
    });
  }
  async _doDetach() {
    await Promise.all([this._cdp.Target.detachFromTarget({
      targetId: this.targetInfo.targetId
    }), this._cdp.NodeWorker.disable({})]), this.connection.close(), this._attached = !1;
  }
  canRestart() {
    return !1;
  }
  restart() {}
  canStop() {
    return !0;
  }
  stop() {
    try {
      this.lifecycle.close && this.lifecycle.close(this);
    } finally {
      this.connection.close();
    }
  }
};
var Tr = class {
  constructor(e, t, n, i) {
    this.pathProvider = e;
    this.logger = t;
    this.portLeaseTracker = n;
    this.pathResolverFactory = i;
    this.serverConnections = new Set();
    this.targets = new ji();
    this.onTerminatedEmitter = new D();
    this.onTerminated = this.onTerminatedEmitter.event;
    this.onTargetListChanged = this.targets.onChanged;
    this.bootloaderFile = re(this.getBootloaderFile.bind(this));
  }
  async launch(e, t) {
    let n = this.resolveParams(e);
    if (!n) return {
      blockSessionTermination: !1
    };
    this._stopServer();
    let {
        server: i,
        pipe: o
      } = await this._startServer(t.telemetryReporter),
      s = this.logger.forTarget(),
      a = this.run = {
        server: i,
        serverAddress: o,
        params: n,
        context: t,
        logger: s,
        pathResolver: this.pathResolverFactory.create(n, this.logger)
      };
    return await this.launchProgram(a), {
      blockSessionTermination: !0
    };
  }
  async terminate() {
    this.program ? await this.program.stop() : this.onProgramTerminated({
      code: 0,
      killed: !0
    });
  }
  async restart(e) {
    if (!this.run) return;
    let t = this.program;
    t && (this.program = void 0, await t.stop(), (await Promise.race([he(2e3).then(() => !1), Promise.all([...this.serverConnections].map(i => new Promise(o => i.onDisconnected(o))))])) || (this.logger.warn("runtime.launch", "Timeout waiting for server connections to close"), this.closeAllConnections())), await this.launchProgram({
      ...this.run,
      params: e ? this.resolveParams(e) ?? this.run.params : this.run.params,
      context: {
        ...this.run.context,
        cancellationToken: this.run.params.timeout > 0 ? Pt.withTimeout(this.run.params.timeout).token : Rt
      }
    });
  }
  targetList() {
    return [...this.targets.value()];
  }
  dispose() {
    this._stopServer();
  }
  onProgramTerminated(e) {
    this.onTerminatedEmitter.fire(e), this._stopServer(), this.program = void 0;
  }
  resolveNodePath(e, t = "node") {
    return this.pathProvider.resolveAndValidate(wt.merge(wt.processEnv(), this.getConfiguredEnvironment(e)), t, e.nodeVersionHint, e.cwd);
  }
  getConfiguredEnvironment(e) {
    let t = wt.empty;
    if (e.envFile) try {
      t = t.merge(kre(e.envFile));
    } catch (n) {
      throw new $(cT(n.message));
    }
    return t.merge(e.env);
  }
  async resolveEnvironment({
    params: e,
    serverAddress: t
  }, n, i) {
    let o = this.getConfiguredEnvironment(e),
      s = await this.bootloaderFile(e.cwd, n),
      a = {
        inspectorIpc: t,
        deferredMode: !1,
        waitForDebugger: "",
        execPath: await Fm(Ki.promises, "node", process.env),
        onlyEntrypoint: !e.autoAttachChildProcesses,
        verbose: e.trace === !0 || typeof e.trace == "object" && e.trace.stdio ? !0 : void 0,
        autoAttachMode: "always",
        mandatePortTracking: this.portLeaseTracker.isMandated ? !0 : void 0,
        ...i
      },
      c = {
        NODE_OPTIONS: ` --require ${s.interpolatedPath} `,
        VSCODE_INSPECTOR_OPTIONS: p0 + JSON.stringify(a),
        ELECTRON_RUN_AS_NODE: null
      },
      u = o.lookup("NODE_OPTIONS");
    u && (c.NODE_OPTIONS += ` ${u} `);
    let l = wt.processEnv().lookup("NODE_OPTIONS");
    return l && (c.NODE_OPTIONS += ` ${l}`), o.merge({
      ...c
    });
  }
  createLifecycle(e, t, n) {
    return {};
  }
  async _startServer(e) {
    let t = Nm(),
      n = await new Promise((i, o) => {
        let s = wU.createServer(a => this._startSession(a, e)).on("error", o).listen(t, () => i(s));
      });
    return {
      pipe: t,
      server: n
    };
  }
  _stopServer() {
    this.run?.server.close(), this.run = void 0, this.bootloaderFile.value?.then(e => e.dispose()), this.bootloaderFile.forget(), this.closeAllConnections();
  }
  closeAllConnections() {
    this.serverConnections.forEach(e => e.close()), this.serverConnections.clear();
  }
  async _startSession(e, t) {
    if (!this.run) return;
    let {
      connection: n,
      cdp: i,
      targetInfo: o
    } = await this.acquireTarget(e, t, this.run.logger);
    if (!this.run) {
      e.destroy();
      return;
    }
    o.processId === void 0 && (o.processId = Number(o.targetId));
    let s = new kl(this.run.params, this.run.context.targetOrigin, n, i, o, this.run.logger, this.createLifecycle(i, this.run, o), o.openerId ? this.targets.get(o.openerId) : void 0);
    this.listenToWorkerDomain(i, t, s), this.targets.add(o.targetId, s), s.onDisconnect(() => this.targets.remove(o.targetId));
  }
  async listenToWorkerDomain(e, t, n) {
    e.NodeWorker.on("attachedToWorker", i => {
      let o = new yb(i.sessionId, e),
        s = new Uu(n.launchConfig, {
          attached: !0,
          canAccessOpener: !1,
          type: "node-worker",
          targetId: `${n.id()}-${i.sessionId}`,
          title: i.workerInfo.title,
          url: i.workerInfo.url,
          openerId: n.id()
        }, n, n.targetOrigin(), new bt(o, n.logger, t).rootSession(), n.logger),
        a = new ce();
      a.push(o), a.push(n.onDisconnect(() => a.dispose())), a.push(o.onEnd(() => a.dispose())), a.callback(() => this.targets.remove(s.id())), this.targets.add(s.id(), s);
    });
  }
  async acquireTarget(e, t, n) {
    let i = new bt(new Sn(n, e), n, t);
    this.serverConnections.add(i), i.onDisconnected(() => this.serverConnections.delete(i));
    let o = i.rootSession(),
      {
        targetInfo: s
      } = await new Promise(u => o.Target.on("targetCreated", u)),
      a = s,
      c = this.portLeaseTracker.register(a.processInspectorPort);
    return i.onDisconnected(() => c.dispose()), {
      targetInfo: a,
      cdp: o,
      connection: i,
      logger: n
    };
  }
  async getBootloaderFile(e, t) {
    let n = Te(vb);
    if (!n.includes(" ")) return {
      interpolatedPath: n,
      dispose: () => {}
    };
    if (t.has(0)) return {
      interpolatedPath: `"${n}"`,
      dispose: () => {}
    };
    let i = `require(${JSON.stringify(n)})`;
    if (!h0.tmpdir().includes(" ") || !e) {
      let a = m0.join(h0.tmpdir(), "vscode-js-debug-bootloader.js");
      return await Ki.promises.writeFile(a, i), {
        interpolatedPath: a,
        dispose: () => {}
      };
    }
    let o = ".vscode-js-debug-bootloader.js",
      s = m0.join(e, o);
    return await Ki.promises.writeFile(s, i), {
      interpolatedPath: `./${o}`,
      dispose: () => Ki.unlinkSync(s)
    };
  }
  async gatherTelemetryFromCdp(e, t) {
    for (let n = 0; n < 8; n++) {
      let i = await e.Runtime.evaluate({
        contextId: 1,
        returnByValue: !0,
        expression: "typeof process === 'undefined' || process.pid === undefined ? 'process not defined' : ({ processId: process.pid, nodeVersion: process.version, architecture: process.arch })" + Ye()
      });
      if (!this.program) return;
      if (!i || !i.result.value) {
        this.logger.error("runtime.target", "Undefined result getting telemetry");
        return;
      }
      if (typeof i.result.value != "object") {
        this.logger.info("runtime.target", "Process not yet defined, will retry"), await he(50 * 2 ** n);
        continue;
      }
      let o = i.result.value;
      return t.context.telemetryReporter.report("nodeRuntime", {
        version: o.nodeVersion,
        arch: o.architecture
      }), this.program.gotTelemetery(o), o;
    }
  }
};
Tr = I([(0, ac.injectable)(), m(0, (0, ac.inject)(Cn)), m(1, (0, ac.inject)(W)), m(2, (0, ac.inject)(Ke)), m(3, (0, ac.inject)(gr))], Tr);
function kre(r) {
  if (!Ki.existsSync(r)) return {};
  let e = Rre(Ki.readFileSync(r, "utf8"));
  return IU.parse(Buffer.from(e));
}
function Rre(r) {
  return r && r[0] === "\uFEFF" && (r = r.substr(1)), r;
}
var Mre = ["NODE_OPTIONS", "VSCODE_INSPECTOR_OPTIONS"],
  Fs = class extends Tr {
    async appendEnvironmentVariables(e, t) {
      let n = "typeof process==='undefined'||process.pid===undefined?'process not defined':(()=>{" + Object.entries(t.defined()).map(([i, o]) => {
        let s = JSON.stringify(i);
        return Mre.includes(i) ? `process.env[${s}]=(process.env[${s}]||'')+${JSON.stringify(o)}` : `process.env[${s}]=${JSON.stringify(o)}`;
      }).join(";") + "})()" + Ye();
      for (let i = 0; i < 200; i++) {
        let o = await e.Runtime.evaluate({
          contextId: 1,
          returnByValue: !0,
          expression: n
        });
        if (!o) {
          this.logger.error("runtime.target", "Undefined result setting child environment vars");
          return;
        }
        if (!o.exceptionDetails && o.result.value !== "process not defined") return;
        this.logger.error("runtime.target", "Error setting child environment vars", o), await he(50);
      }
    }
  };
Fs = I([(0, AU.injectable)()], Fs);
var Ab = class {
    constructor(e, t) {
      this.a = e;
      this.b = t;
      this.stopped = Promise.race([this.a.stopped.then(async e => (await this.b.stop()) && e), this.b.stopped.then(async e => (await this.a.stop()) && e)]);
    }
    gotTelemetery(e) {
      this.a.gotTelemetery(e), this.b.gotTelemetery(e);
    }
    async stop() {
      return (await Promise.all([this.a.stop(), this.b.stop()]))[0];
    }
  },
  _b = class {
    constructor(e, t, n) {
      this.child = e;
      this.logger = t;
      this.killBehavior = n;
      this.killed = !1;
      this.stopped = new Promise((i, o) => {
        e.once("exit", s => i({
          killed: this.killed,
          code: s || 0
        })), e.once("error", s => o({
          killed: this.killed,
          code: 1,
          error: s
        }));
      });
    }
    gotTelemetery() {}
    stop() {
      return this.killed = !0, zn(this.child.pid, this.logger, this.killBehavior), this.stopped;
    }
  },
  Do = class {
    constructor() {
      this.stopped = new Promise(e => this.stopDefer = e);
    }
    gotTelemetery(e) {
      this.telemetry = e;
    }
    stop() {
      return this.stopDefer({
        code: 0,
        killed: !0
      }), this.stopped;
    }
  },
  Bs = class extends Do {
    constructor(t) {
      super();
      this.wd = t;
      t.onEnd(n => {
        this.stopDefer(n), this.wd.dispose();
      });
    }
    stop() {
      return this.wd.dispose(), this.stopped;
    }
  },
  Rl = class r {
    constructor(e, t, n) {
      this.terminalResult = e;
      this.logger = t;
      this.killBehavior = n;
      this.didStop = !1;
      this.stopped = new Promise(e => this.onStopped = t => {
        this.didStop = !0, e({
          code: 0,
          killed: t
        });
      });
      e.processId && this.startPollLoop(e.processId);
    }
    static {
      this.terminationPollInterval = 1e3;
    }
    static {
      this.killConfirmInterval = 200;
    }
    gotTelemetery({
      processId: e
    }) {
      if (this.didStop) {
        zn(e, this.logger, this.killBehavior);
        return;
      }
      this.loop || this.startPollLoop(e);
    }
    stop() {
      return this.didStop ? this.stopped : (this.didStop = !0, this.loop ? (zn(this.loop.processId, this.logger, this.killBehavior), this.startPollLoop(this.loop.processId, r.killConfirmInterval)) : this.terminalResult.shellProcessId ? (zn(this.terminalResult.shellProcessId, this.logger, this.killBehavior), this.startPollLoop(this.terminalResult.shellProcessId, r.killConfirmInterval)) : this.onStopped(!0), this.stopped);
    }
    startPollLoop(e, t = r.terminationPollInterval) {
      this.loop && clearInterval(this.loop.timer);
      let n = {
        processId: e,
        timer: setInterval(() => {
          Ore(e) || (clearInterval(n.timer), this.onStopped(!0));
        }, t)
      };
      this.loop = n;
    }
  };
function Ore(r) {
  try {
    return process.kill(r, 0), !0;
  } catch {
    return !1;
  }
}
var EU = g(require("net"));
var _U = require("crypto"),
  SU = () => (0, _U.randomBytes)(12).toString("hex");
var xn = class r {
  constructor(e, t) {
    this.info = e;
    this.server = t;
    this.onEndEmitter = new D();
    this.cts = new Pt();
    this.gracefulExit = !1;
    this.targetAlive = !1;
    this.targetInfo = {
      targetId: this.info.ownId ?? SU(),
      processId: Number(this.info.pid) || 0,
      type: this.info.waitForDebugger ? "waitingForDebugger" : "",
      title: this.info.scriptName,
      url: "file://" + this.info.scriptName,
      openerId: this.info.openerId,
      attached: !0,
      canAccessOpener: !1,
      processInspectorPort: Number(new URL(this.info.inspectorURL).port)
    };
    this.onEnd = this.onEndEmitter.event;
    this.listenToServer();
  }
  get isTargetAlive() {
    return this.targetAlive;
  }
  static async attach(e) {
    let t = await new Promise((i, o) => {
        let s = EU.createConnection(e.ipcAddress, () => i(s));
        s.on("error", o);
      }),
      n = new Sn(An.null, t);
    return new r(e, n);
  }
  listenToServer() {
    let {
      server: e,
      targetInfo: t
    } = this;
    e.send(JSON.stringify({
      method: "Target.targetCreated",
      params: {
        targetInfo: t
      }
    })), e.onMessage(async ([n]) => {
      if (this.target && !n.includes("Target.attachToTarget") && !n.includes("Target.detachFromTarget")) {
        this.target.send(n);
        return;
      }
      let i = await this.execute(n);
      i && e.send(JSON.stringify(i));
    }), e.onEnd(() => {
      this.disposeTarget(), this.onEndEmitter.fire({
        killed: this.gracefulExit,
        code: this.gracefulExit ? 0 : 1
      });
    });
  }
  dispose() {
    this.gracefulExit = !0, this.cts.dispose(!0), this.disposeTarget(), this.server.dispose();
  }
  async execute(e) {
    let t = JSON.parse(e);
    switch (t.method) {
      case "Target.attachToTarget":
        return this.target && this.disposeTarget(), this.target = await this.createTarget(), {
          id: t.id,
          result: {
            sessionId: this.targetInfo.targetId,
            __dynamicAttach: this.info.dynamicAttach ? !0 : void 0
          }
        };
      case "Target.detachFromTarget":
        return this.gracefulExit = !0, this.disposeTarget(), {
          id: t.id,
          result: {}
        };
      default:
        this.target?.send(t);
        return;
    }
  }
  async createTarget() {
    this.gracefulExit = !1;
    let e = await Zr.create(this.info.inspectorURL, this.cts.token, this.info.remoteHostHeader);
    return e.onMessage(([t]) => this.server.send(t)), e.onEnd(() => {
      e && this.server.send(JSON.stringify({
        method: "Target.targetDestroyed",
        params: {
          targetId: this.targetInfo.targetId,
          sessionId: this.targetInfo.targetId
        }
      })), this.targetAlive = !1, this.server.dispose();
    }), e;
  }
  disposeTarget() {
    this.target && (this.target.dispose(), this.target = void 0);
  }
};
var H0 = class extends Bs {
    constructor(t, n) {
      super(t);
      this.logger = n;
      this.stopped.then(() => {
        this.telemetry && zn(this.telemetry.processId, this.logger, "polite");
      });
    }
  },
  Ml = class extends Fs {
    constructor() {
      super(...arguments);
      this.restarting = !1;
    }
    async restart() {
      this.restarting = !0, this.onProgramTerminated({
        code: 0,
        killed: !0,
        restart: !0
      }), this.program?.stop();
    }
    resolveParams(t) {
      return t.type === "pwa-extensionHost" && t.request === "attach" ? t : void 0;
    }
    async launchProgram(t) {
      let n = await Il(`http://localhost:${t.params.port}`, t.context.cancellationToken, this.logger),
        i = await xn.attach({
          ipcAddress: t.serverAddress,
          scriptName: "Extension Host",
          inspectorURL: n,
          waitForDebugger: !0,
          dynamicAttach: !0
        }),
        o = this.program = new H0(i, this.logger);
      this.program.stopped.then(s => {
        o === this.program && this.onProgramTerminated(s);
      });
    }
    createLifecycle(t, n, i) {
      return i.openerId ? {} : {
        initialized: () => this.onFirstInitialize(t, n, i)
      };
    }
    async onFirstInitialize(t, n, i) {
      this.setEnvironmentVariables(t, n, i.targetId);
      let o = await this.gatherTelemetryFromCdp(t, n),
        s = this.program;
      if (o && s) {
        let a = new Rl({
          processId: o.processId
        }, this.logger, "forceful");
        a.stopped.then(() => s.stop()), s.stopped.then(() => {
          this.restarting || a.stop();
        });
      }
    }
    async setEnvironmentVariables(t, n, i) {
      if (!n.params.autoAttachChildProcesses) return;
      let o = await this.resolveEnvironment(n, new Xt("node", Re.parse(process.versions.node)), {
        openerId: i
      });
      return this.appendEnvironmentVariables(t, o.update("ELECTRON_RUN_AS_NODE", null));
    }
  };
Ml = I([(0, PU.injectable)()], Ml);
var Gf = require("fs"),
  CU = g(T());
var Ol = class extends Tr {
  resolveParams(e) {
    return e.type === "pwa-extensionHost" && e.request === "launch" ? e : void 0;
  }
  async launchProgram(e) {
    let t = e.params.port || (await ls()),
      n = await e.context.dap.launchVSCodeRequest({
        args: Nre(e.params, t),
        env: this.getConfiguredEnvironment(e.params).defined(),
        debugRenderer: e.params.debugWebviews || e.params.debugWebWorkerHost
      });
    n.rendererDebugPort && Zn.debugIdToRendererDebugPort.set(e.params.__sessionId, n.rendererDebugPort), this.program = new Do(), this.program.stop();
  }
};
Ol = I([(0, CU.injectable)()], Ol);
var Nre = (r, e) => {
  let t = r.args.map(n => {
    if (n.startsWith("-")) {
      let i = n.split("=", 2);
      return i.length === 2 && ((0, Gf.existsSync)(i[1]) || (0, Gf.existsSync)(i[1] + ".js")) ? {
        prefix: i[0] + "=",
        path: i[1]
      } : {
        prefix: n
      };
    } else {
      try {
        let i = (0, Gf.lstatSync)(n);
        if (i.isDirectory()) return {
          prefix: "--folder-uri=",
          path: n
        };
        if (i.isFile()) return {
          prefix: "--file-uri=",
          path: n
        };
      } catch {}
      return {
        path: n
      };
    }
  });
  return r.noDebug || t.unshift({
    prefix: `--inspect-brk-extensions=${e}`
  }), t.unshift({
    prefix: `--debugId=${r.__sessionId}`
  }), t;
};
var FU = g(ie()),
  cc = g(T());
var xU = require("crypto"),
  Kf = require("fs"),
  DU = require("os"),
  LU = g(require("path")),
  Sb = class r {
    constructor() {
      this.disposed = !1;
      this.path = LU.join((0, DU.tmpdir)(), `node-debug-callback-${(0, xU.randomBytes)(8).toString("hex")}`);
      this.file = Kf.promises.open(this.path, "w");
    }
    static {
      this.updateInterval = 1e3;
    }
    static {
      this.recencyDeadline = 2e3;
    }
    static isValid(e) {
      try {
        let t = (0, Kf.readFileSync)(e);
        return t.length ? t.readDoubleBE() > Date.now() - r.recencyDeadline : !1;
      } catch {
        return !1;
      }
    }
    async startTouchLoop() {
      await this.touch(), this.disposed || (this.updateInterval = setInterval(() => this.touch(), r.updateInterval));
    }
    async touch(e = () => Date.now()) {
      let t = await this.file,
        n = Buffer.alloc(8);
      n.writeDoubleBE(e()), await t.write(n, 0, n.length, 0);
    }
    async dispose() {
      if (!this.disposed) {
        this.disposed = !0, this.updateInterval && clearInterval(this.updateInterval);
        try {
          await (await this.file).close(), await Kf.promises.unlink(this.path);
        } catch {}
      }
    }
  };
var MU = require("fs");
var $U = require("path");
var TU = require("child_process");
var Nl = class {
  constructor(e = TU.spawn) {
    this.spawn = e;
  }
  lookup(e, t) {
    return new Promise((n, i) => {
      let o = this.createProcess(),
        s = this.createParser();
      o.on("error", i), o.stderr.on("error", a => i(`Error finding processes: ${a.toString()}`)), o.stdout.pipe(new Ts(`
`)).on("data", a => {
        let c = s(a.toString());
        c && (t = e(c, t));
      }), o.on("close", (a, c) => {
        a === 0 ? n(t) : c ? i(new Error(`process terminated with signal: ${c}`)) : a && i(new Error(`process terminated with exit code: ${a}`));
      });
    });
  }
};
var Fl = class extends Nl {
  constructor(t) {
    super();
    this.fsUtils = t;
  }
  async getWorkingDirectory(t) {
    try {
      let {
          stdout: n
        } = await Qy("lsof", ["-a", "-dcwd", "-Fn", `-p${t}`]),
        i = n.trim().split(`
`).pop().slice(1);
      return i && (0, $U.isAbsolute)(i) && (await this.fsUtils.exists(i)) ? i : void 0;
    } catch (n) {
      if (n instanceof Mf) return;
      throw n;
    }
  }
  createProcess() {
    return this.spawn("ps", ["-xo", `pid=PID,ppid=PPID,comm=${"a".repeat(256)},command=COMMAND`]);
  }
  createParser() {
    let t;
    return n => {
      if (!t) {
        t = n.indexOf("COMMAND");
        return;
      }
      let i = /^\W*([0-9]+)\W*([0-9]+)\W*/.exec(n);
      if (i) return {
        pid: Number(i[1]),
        ppid: Number(i[2]),
        command: n.slice(i[0].length, t).trim(),
        args: n.slice(t).trim()
      };
    };
  }
};
var Eb = class extends Fl {
  createProcess() {
    return this.spawn("ps", ["-axo", "pid=PID,ppid=PPID,comm:30,command=COMMAND"]);
  }
  createParser() {
    let e = super.createParser();
    return t => {
      let n = e(t);
      if (!n) return;
      let i = n.args.indexOf(n.command);
      if (i === -1) return n;
      for (i = i + n.command.length; i < n.args.length && n.args[i] !== " ";) i++;
      return n.command = n.args.substr(0, i), n.args = n.args.substr(i + 1), n;
    };
  }
};
var kU = require("path");
var Pb = class extends Nl {
  async getWorkingDirectory() {}
  createProcess() {
    let e = (0, kU.join)(process.env.WINDIR || "C:\\Windows", "System32", "wbem", "WMIC.exe");
    return this.spawn(e, ["process", "get", "CommandLine,CreationDate,ParentProcessId,ProcessId"]);
  }
  createParser() {
    let e = /^(.*)\s+([0-9]+)\.[0-9]+[+-][0-9]+\s+([0-9]+)\s+([0-9]+)$/;
    return t => {
      let n = e.exec(t.trim());
      if (!n || n.length !== 5) return;
      let i = Number(n[4]),
        o = Number(n[3]),
        s = Number(n[2]),
        a = n[1].trim();
      if (!isNaN(i) && !isNaN(o) && a) {
        let c = a;
        if (a[0] === '"') {
          let u = a.indexOf('"', 1);
          u > 0 && (c = a.substr(1, u - 1), a = a.substr(u + 2));
        } else {
          let u = a.indexOf(" ");
          u > 0 ? (c = a.substr(0, u), a = a.substr(u + 1)) : a = "";
        }
        return {
          pid: i,
          ppid: o,
          command: c,
          args: a,
          date: s
        };
      }
    };
  }
};
var RU = new Nr(MU.promises),
  Xf = process.platform === "win32" ? new Pb() : process.platform === "darwin" ? new Fl(RU) : new Eb(RU),
  Fre = re(() => {
    let r = ["--inspect(?:-brk)?", "(?:=", ["(?:", ["(?:", "(?<address>\\[[0-9a-f:]*\\]|[0-9]+\\.[0-9]+\\.[0-9]+\\.[0-9]+|(?:[a-z][a-z0-9\\.]*))", "(?::(?<port1>\\d+))?", ")"], "|", "(?<port2>\\d+)?", ")"], ")?"].flat(1 / 0).join("");
    return new RegExp(r, "i");
  });
function Cb(r) {
  let e = /--inspect-port=(\d+)/,
    t,
    n,
    i = Fre().exec(r);
  if (i?.groups) {
    let o = i.groups.port1 || i.groups.port2;
    n = o ? Number(o) : 9229, t = i.groups.address ?? "127.0.0.1";
  }
  return i = e.exec(r), i && i.length === 2 && (t ||= "127.0.0.1", n = parseInt(i[1])), {
    address: t,
    port: n
  };
}