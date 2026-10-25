async function OU(r, e, t, n = Rt) {
  let i = await Bre(r.pid, t);
  if (!i) return [];
  let o = [],
    s = i.children.slice();
  for (; s.length;) {
    let a = s.pop();
    s = s.concat(a.children);
    let {
      port: c
    } = Cb(a.args);
    c && o.push(o0(`http://${r.hostname}:${c}`, n, t, !0).then(u => xn.attach({
      ipcAddress: r.ipcAddress,
      scriptName: "Child Process",
      inspectorURL: u,
      waitForDebugger: !0,
      dynamicAttach: !0,
      pid: String(a.pid),
      openerId: e
    })).catch(u => t.info("internal", "Could not spawn WD for child process", {
      err: u,
      port: c,
      child: a
    })));
  }
  return (await Promise.all(o)).filter(a => !!a);
}
async function Bre(r, e) {
  let t = new Map();
  t.set(0, {
    children: [],
    pid: 0,
    ppid: 0,
    command: "",
    args: ""
  });
  try {
    await Xf.lookup(({
      pid: i,
      ppid: o,
      command: s,
      args: a
    }) => (i !== o && t.set(i, {
      pid: i,
      ppid: o,
      command: s,
      args: a,
      children: []
    }), t), null);
  } catch (i) {
    e.warn("internal", "Error getting child process tree", i);
    return;
  }
  let n = t.values();
  for (let i of n) {
    let o = t.get(i.ppid);
    o && o !== i && o.children.push(i);
  }
  return !isNaN(r) && r > 0 ? t.get(r) : t.get(0);
}
var NU = g(T());
var Xi = class {
  create(e) {
    return e === !1 ? new g0() : e === !0 ? new xb({
      maxAttempts: 1 / 0,
      delay: 1e3
    }) : new xb({
      maxAttempts: e.maxAttempts ?? 1 / 0,
      delay: e.delay ?? 1e3
    });
  }
};
Xi = I([(0, NU.injectable)()], Xi);
var xb = class r {
    constructor(e, t = 0) {
      this.options = e;
      this.attempt = t;
    }
    get delay() {
      return this.options.delay;
    }
    next() {
      return this.attempt === this.options.maxAttempts ? void 0 : new r(this.options, this.attempt + 1);
    }
    reset() {
      return this.attempt ? new r(this.options) : this;
    }
  },
  g0 = class {
    constructor() {
      this.delay = -1;
    }
    next() {}
    reset() {
      return this;
    }
  };
var Bl = class extends Fs {
  constructor(t, n, i, o, s = new Xi()) {
    super(t, n, o, i);
    this.restarters = s;
  }
  resolveParams(t) {
    return t.type === "pwa-node" && t.request === "attach" ? t : void 0;
  }
  async launchProgram(t) {
    let n = async (o, s) => {
        let a = this.program,
          c;
        try {
          t.params.websocketAddress ? c = t.params.websocketAddress : c = await Il(`http://${t.params.address}:${t.params.port}`, s && t.params.timeout > 0 ? Pt.withTimeout(t.params.timeout).token : t.context.cancellationToken, this.logger);
        } catch (p) {
          if (a && a === s) return i(o, a, {
            killed: !1,
            code: 1
          });
          throw p;
        }
        let u = await xn.attach({
            ipcAddress: t.serverAddress,
            scriptName: "Remote Process",
            inspectorURL: c,
            remoteHostHeader: t.params.remoteHostHeader,
            waitForDebugger: !0,
            dynamicAttach: !0
          }),
          l = this.program = new Bs(u);
        l.stopped.then(p => i(o.reset(), l, p));
      },
      i = async (o, s, a) => {
        if (this.program !== s) return;
        if (a.killed) {
          this.onProgramTerminated(a);
          return;
        }
        let c = o.next();
        if (!c) {
          this.onProgramTerminated(a);
          return;
        }
        t.context.dap.output({
          output: FU.t(`Lost connection to debugee, reconnecting in {0}ms\r
`, c.delay)
        });
        let u = new Do();
        this.program = u;
        let l = await Promise.race([he(c.delay), u.stopped]);
        this.program === u && (l ? this.onProgramTerminated(a) : n(c, u));
      };
    return n(this.restarters.create(t.params.restart));
  }
  async terminate(t) {
    await super.terminate(), t && this.telemetry && zn(this.telemetry.processId, this.logger);
  }
  createLifecycle(t, n, i) {
    if (i.openerId) return {};
    let o;
    return {
      initialized: async () => {
        o = this.onFirstInitialize(t, n, i), await o;
      },
      close: () => {
        this.targetList().length && this.program?.stop(), o?.then(s => s.dispose());
      }
    };
  }
  async onFirstInitialize(t, n, i) {
    let o = new Sb();
    await o.startTouchLoop();
    let s = new Xt("node", void 0);
    try {
      s = await this.resolveNodePath(n.params);
    } catch {}
    let [a] = await Promise.all([this.gatherTelemetryFromCdp(t, n), this.setEnvironmentVariables(t, n, o.path, i.targetId, s)]);
    return this.telemetry = a, a && n.params.attachExistingChildren && OU({
      pid: a.processId,
      nodePath: s.path,
      hostname: n.params.address,
      ipcAddress: n.serverAddress
    }, i.targetId, this.logger).catch(c => this.logger.warn("internal", "Error watching child processes", {
      err: c
    })), o;
  }
  async setEnvironmentVariables(t, n, i, o, s) {
    if (!n.params.autoAttachChildProcesses) return;
    if (!(await nu(n.params.address))) {
      this.logger.warn("runtime.target", "Cannot attach to children of remote process");
      return;
    }
    let a = await this.resolveEnvironment(n, s, {
      requireLease: i,
      openerId: o
    });
    return this.appendEnvironmentVariables(t, a);
  }
};
Bl = I([(0, cc.injectable)(), m(0, (0, cc.inject)(Cn)), m(1, (0, cc.inject)(W)), m(2, (0, cc.inject)(gr)), m(3, (0, cc.inject)(Ke))], Bl);
var tn = g(T()),
  jl = require("path");
function Db(r) {
  if (!r.runtimeArgs || r.attachSimplePort) return;
  let e = [];
  for (let t of r.runtimeArgs) /^--inspect-brk(=|$)/.test(t) ? r.stopOnEntry = r.stopOnEntry || !0 : e.push(t);
  r.runtimeArgs = e;
}
var BU = require("os"),
  UU = g(require("path")),
  WU = require("crypto"),
  Ul = require("fs"),
  Lb = class r {
    constructor() {
      this.path = UU.join((0, BU.tmpdir)(), `node-debug-callback-${(0, WU.randomBytes)(8).toString("hex")}`);
      this.disposed = !1;
    }
    static {
      this.pollInterval = 200;
    }
    read(e = r.pollInterval) {
      return this.readPromise ? this.readPromise : (this.readPromise = new Promise((t, n) => {
        let i = setInterval(() => {
          if (this.disposed) {
            clearInterval(i), t(void 0);
            return;
          }
          if ((0, Ul.existsSync)(this.path)) {
            try {
              t(JSON.parse((0, Ul.readFileSync)(this.path, "utf-8")));
            } catch (o) {
              n(o);
            } finally {
              this.dispose();
            }
            clearInterval(i);
          }
        }, e);
      }), this.readPromise);
    }
    dispose() {
      if (!this.disposed) {
        this.disposed = !0;
        try {
          (0, Ul.unlinkSync)(this.path);
        } catch {}
      }
    }
  };
var uc = g(require("path"));
var zf = Symbol("IProgramLauncher"),
  Tb = r => {
    let e = r.program;
    if (e && uc.isAbsolute(e)) {
      let t = uc.relative(r.cwd, e);
      e = uc.isAbsolute(t) ? t : `.${uc.sep}${t}`;
    }
    return e ? [...r.runtimeArgs, e, ..._d(r.args)] : [...r.runtimeArgs, ..._d(r.args)];
  };
var Ure = async (r, e) => {
    if (typeof e.stopOnEntry == "string") return (0, jl.resolve)(e.cwd, e.stopOnEntry);
    if (e.program) return (0, jl.resolve)(e.cwd, e.program);
    for (let t of _d(e.args)) {
      if (t.startsWith("-")) continue;
      let n = (0, jl.resolve)(e.cwd, t);
      if (await r.exists(n)) return n;
    }
  },
  Wl = class extends Tr {
    constructor(t, n, i, o, s, a, c, u, l) {
      super(t, n, l, u);
      this.bpPredictor = i;
      this.launchers = o;
      this.restarters = s;
      this.fsUtils = a;
      this.packageJson = c;
    }
    resolveParams(t) {
      let n;
      if (t.type === "pwa-node" && t.request === "launch" ? n = {
        ...t
      } : "server" in t && t.server && "program" in t.server && (n = {
        ...t.server
      }), !!n) return Db(n), n;
    }
    async launchProgram(t) {
      t.params.program && (t.params.program = await this.tryGetCompiledFile(t.params.program)), this.attachSimplePort = await this.getSimpleAttachPortIfAny(t.params);
      let n = async i => {
        this.program && this.program.stop();
        let o = await this.resolveNodePath(t.params, t.params.runtimeExecutable || void 0),
          s = o.warning;
        s && t.context.dap.output({
          category: "stderr",
          output: s.message
        });
        let a = new Lb(),
          c = await this.resolveEnvironment(t, o, {
            fileCallback: a.path
          });
        this.attachSimplePort ? (t.params.attachSimplePort || t.context.dap.output({
          category: "stderr",
          output: "Using legacy attach mode for --inspect-brk in npm scripts. We recommend removing --inspect-brk, and using `stopOnEntry` in your launch.json if you need it."
        }), c = c.merge({
          NODE_OPTIONS: null
        })) : c = wb(o, c);
        let u = {
            ...t.params,
            env: c.value
          },
          l = "--experimental-network-inspection";
        t.params.experimentalNetworking === "off" || (o.has(2) || t.params.experimentalNetworking === "on") && (u.runtimeArgs = [l, ...u.runtimeArgs]);
        let p = this.launchers.find(f => f.canLaunch(u));
        if (!p) throw new Error("Cannot find an appropriate launcher for the given set of options");
        let d = await p.launchProgram(o.path, u, t.context);
        if (this.attachSimplePort) {
          let f = await xn.attach({
            ipcAddress: t.serverAddress,
            scriptName: "Remote Process",
            inspectorURL: await Il(`http://127.0.0.1:${this.attachSimplePort}`, t.context.cancellationToken, this.logger),
            waitForDebugger: !0,
            dynamicAttach: !0
          });
          d = new Ab(d, new Bs(f));
        } else a.read().then(f => {
          f && d.gotTelemetery(f);
        });
        this.program = d, d.stopped.then(async f => {
          if (a.dispose(), this.program !== d) return;
          if (f.killed || f.code === 0) {
            this.onProgramTerminated(f);
            return;
          }
          let h = i.next();
          if (!h) {
            this.onProgramTerminated(f);
            return;
          }
          await he(h.delay), this.program === d && n(h);
        });
      };
      return n(this.restarters.create(t.params.restart));
    }
    async getSimpleAttachPortIfAny(t) {
      if (t.attachSimplePort) return t.attachSimplePort;
      let n = yU(t.runtimeExecutable, t.runtimeArgs);
      if (!(!n || !(await this.packageJson.getContents())?.scripts?.[n]?.includes("--inspect-brk"))) return t.port ?? 9229;
    }
    createLifecycle(t, n, {
      targetId: i
    }) {
      return {
        initialized: async () => {
          if (this.attachSimplePort && (await this.gatherTelemetryFromCdp(t, n)), !n.params.stopOnEntry) return;
          let o = await Ure(this.fsUtils, n.params);
          if (!o) {
            this.logger.warn("runtime", "Could not resolve program entrypointfrom args");
            return;
          }
          let s = "(?:entryBreakpoint){0}",
            a = we(o),
            c = un(a) + s,
            u = await t.Debugger.setBreakpointByUrl({
              urlRegex: c,
              lineNumber: 0,
              columnNumber: 0
            });
          return u?.breakpointId ? {
            cdpId: u?.breakpointId,
            path: a
          } : void 0;
        },
        close: () => {
          let o = Number(i);
          if (o > 0) try {
            process.kill(o);
          } catch {}
        }
      };
    }
    async tryGetCompiledFile(t) {
      t = pt(t);
      let n = (0, jl.extname)(t);
      if (!n || n === ".js") return t;
      let i = await this.bpPredictor.getPredictionForSource(t);
      if (!i || i.size === 0) return t;
      let o = Qo(i.values());
      return o ? (this.logger.info("runtime.launch", "Updating entrypoint to compiled file", {
        from: t,
        to: o.compiledPath,
        candidates: i.size
      }), o.compiledPath) : t;
    }
  };
Wl = I([(0, tn.injectable)(), m(0, (0, tn.inject)(Cn)), m(1, (0, tn.inject)(W)), m(2, (0, tn.inject)(ba)), m(3, (0, tn.multiInject)(zf)), m(4, (0, tn.inject)(Xi)), m(5, (0, tn.inject)(or)), m(6, (0, tn.inject)(sc)), m(7, (0, tn.inject)(gr)), m(8, (0, tn.inject)(Ke))], Wl);
var ql = g(require("fs")),
  jU = require("fs"),
  $b = g(T()),
  VU = g(require("os")),
  At = g(require("path"));
var kb = Symbol("INvmResolver");
var Vl = class {
  constructor(e = new Nr(jU.promises), t = process.env, n = process.arch, i = process.platform, o = VU.homedir()) {
    this.fsUtils = e;
    this.env = t;
    this.arch = n;
    this.platform = i;
    this.homedir = o;
  }
  async resolveNvmVersionPath(e) {
    let t,
      n = [],
      i = this.parseVersionString(e),
      o = this.env.NVS_HOME;
    if (!o) {
      let s = this.platform === "win32" ? At.join(this.env.LOCALAPPDATA || "", "nvs") : At.join(this.env.HOME || "", ".nvs");
      ql.existsSync(s) && (o = s);
    }
    if (i.nvsFormat || o) {
      if (t = await this.resolveNvs(o, i), !t && i.nvsFormat) throw new $(iA(e, "nvs"));
      n.push("nvs");
    }
    if (!t) if (this.platform === "win32") this.env.NVM_HOME && (t = await this.resolveWindowsNvm(e), n.push("nvm-windows"));else {
      let s = this.env.NVM_DIR || At.join(this.homedir, ".nvm");
      (await this.fsUtils.exists(s)) && (t = await this.resolveUnixNvm(e), n.push("nvm"));
    }
    if (!t) {
      let s = this.platform === "win32" ? this.env.FNM_DIR || At.join(this.env.APPDATA || "", "fnm") : this.env.FNM_DIR || At.join(this.homedir, ".fnm");
      (await this.fsUtils.exists(s)) && (t = await this.resolveFnm(e, s), n.push("fnm"));
    }
    if (!n.length) throw new $(nA());
    if (!t || !(await this.fsUtils.exists(t))) throw new $(iA(e, n.join("/")));
    return {
      directory: t,
      binary: await this.getBinaryInFolder(t)
    };
  }
  async getBinaryInFolder(e) {
    return (await Ai(["node64.exe", "node64"].map(t => this.fsUtils.exists(At.join(e, t))))) ? "node64" : "node";
  }
  async resolveNvs(e, {
    remoteName: t,
    semanticVersion: n,
    arch: i
  }) {
    if (!e) throw new $(oT());
    let o = this.findBinFolderForVersion(At.join(e, t), n, s => ql.existsSync(At.join(s, i)));
    if (o) return this.platform !== "win32" ? At.join(o, i, "bin") : At.join(o, i);
  }
  async resolveUnixNvm(e) {
    let t = this.env.NVM_DIR;
    if (!t) {
      let i = At.join(this.env.HOME || "", ".nvm");
      (await this.fsUtils.exists(i)) && (t = i);
    }
    if (!t) throw new $(nA());
    let n = this.findBinFolderForVersion(At.join(t, "versions", "node"), `v${e}`);
    return n ? At.join(n, "bin") : void 0;
  }
  async resolveWindowsNvm(e) {
    let t = this.env.NVM_HOME;
    if (!t) throw new $(sT());
    return this.findBinFolderForVersion(t, `v${e}`);
  }
  async resolveFnm(e, t) {
    let n = this.findBinFolderForVersion(At.join(t, "node-versions"), `v${e}`);
    if (n) return this.platform === "win32" ? At.join(n, "installation") : At.join(n, "installation", "bin");
  }
  findBinFolderForVersion(e, t, n) {
    if (!ql.existsSync(e)) return;
    let i = ql.readdirSync(e);
    if (i.includes(t)) return At.join(e, t);
    let o = i.filter(s => s.startsWith(`${t}.`)).sort(Wre).filter(s => n ? n(At.join(e, s)) : !0).pop();
    return o ? At.join(e, o) : void 0;
  }
  parseVersionString(e) {
    let n = /^(([\w-]+)\/)?(v?(\d+(\.\d+(\.\d+)?)?))(\/((x86)|(32)|((x)?64)|(arm\w*)|(ppc\w*)))?$/i.exec(e);
    if (!n) throw new Error("Invalid version string: " + e);
    let i = !!(n[2] || n[8]),
      o = n[2] || "node",
      s = n[4] || "",
      a = jre(n[8] || this.arch);
    return {
      nvsFormat: i,
      remoteName: o,
      semanticVersion: s,
      arch: a
    };
  }
};
Vl = I([(0, $b.injectable)(), m(0, (0, $b.inject)(or))], Vl);
var Wre = (r, e) => {
  let t = /([0-9]+)\.([0-9]+)\.([0-9]+)/.exec(r),
    n = /([0-9]+)\.([0-9]+)\.([0-9]+)/.exec(e);
  if (!t || !n) return (n ? -1 : 0) + (t ? 1 : 0);
  let [, i, o, s] = t,
    [, a, c, u] = n;
  return Number(i) - Number(a) || Number(o) - Number(c) || Number(s) - Number(u);
};
function jre(r) {
  switch (r) {
    case "32":
    case "x86":
    case "ia32":
      return "x86";
    case "64":
    case "x64":
    case "amd64":
      return "x64";
    case "arm":
      let e = process.config.variables.arm_version;
      return e ? "armv" + e + "l" : "arm";
    default:
      return r;
  }
}
var qU = require("child_process"),
  Mb = g(T());
var Gl = class {
  constructor(e) {
    this.logger = e;
  }
  canLaunch(e) {
    return e.console === "internalConsole";
  }
  async launchProgram(e, t, n) {
    let {
      executable: i,
      args: o,
      shell: s,
      cwd: a
    } = Of(e, Tb(t), t.cwd);
    n.dap.output({
      category: "console",
      output: [i, ...o].join(" ") + `
`
    });
    let c = (0, qU.spawn)(i, o, {
      shell: s,
      cwd: a,
      env: wt.merge(wt.processEnv(), t.env).defined()
    });
    return t.outputCapture === "console" ? this.discardStdio(n.dap, c) : this.captureStdio(n.dap, c), new _b(c, this.logger, t.killBehavior);
  }
  captureStdio(e, t) {
    t.stdout.pipe(new Rb()).on("data", n => e.output({
      category: "stdout",
      output: n.toString()
    })).resume(), t.stderr.pipe(new Rb()).on("data", n => e.output({
      category: "stderr",
      output: n.toString()
    })).resume();
  }
  discardStdio(e, t) {
    let n = [],
      i = () => {
        n && e.output({
          category: "stderr",
          output: Buffer.concat(n).toString()
        });
      },
      o = Buffer.from("Debugger attached."),
      s = a => {
        a.includes(o) ? (n = void 0, t.stderr.removeListener("data", s)) : n && n.push(a);
      };
    t.stderr.on("data", s), t.on("error", a => {
      i(), e.output({
        category: "stderr",
        output: a.stack || a.message
      });
    }), t.on("exit", a => {
      a !== null && a > 0 && (i(), e.output({
        category: "stderr",
        output: `Process exited with code ${a}\r
`
      }));
    }), t.stdout.resume(), t.stderr.resume();
  }
};
Gl = I([(0, Mb.injectable)(), m(0, (0, Mb.inject)(W))], Gl);
var Rb = class extends Ts {
  constructor() {
    super(3);
    this.etxSpotted = !1;
    this.splitSuffix = Buffer.from(`
`);
  }
  _transform(t, n, i) {
    return !this.etxSpotted && t.includes(3) && (this.etxSpotted = !0), this.etxSpotted ? super._transform(t, n, i) : (this.push(t), i());
  }
};
var Ob = g(T());
var Kl = class {
  constructor(e) {
    this.logger = e;
  }
  canLaunch(e) {
    return e.internalConsoleOptions, e.console !== "internalConsole";
  }
  async launchProgram(e, t, n) {
    let i = {
        kind: t.console === "integratedTerminal" ? "integrated" : "external",
        title: t.name,
        cwd: t.cwd,
        args: [e, ...Tb(t)],
        env: Dc(t.env),
        argsCanBeInterpretedByShell: !Array.isArray(t.args)
      },
      o;
    try {
      o = await this.sendLaunchRequest(i, n);
    } catch (s) {
      throw new $(aT(s.message));
    }
    return new Rl(o, this.logger, t.killBehavior);
  }
  sendLaunchRequest(e, t) {
    return t.dap.runInTerminalRequest(e);
  }
};
Kl = I([(0, Ob.injectable)(), m(0, (0, Ob.inject)(W))], Kl);
var GU = g(T());
var Xl = class {
  getTreatment(e, t) {
    return Promise.resolve(t);
  }
};
Xl = I([(0, GU.injectable)()], Xl);
var KU = g(T());
var lc = class {
  constructor() {
    this.flushEmitter = new D();
    this.onFlush = this.flushEmitter.event;
  }
  report() {}
  reportOperation() {}
  attachDap() {}
  flush() {
    this.flushEmitter.fire();
  }
  dispose() {}
};
lc = I([(0, KU.injectable)()], lc);
var pc = Symbol("ITerminalLinkProvider");
var XU = require("crypto"),
  ei = g(T()),
  zU = require("os"),
  JU = g(require("path")),
  Jf = g(require("vscode"));
var y0 = class {
    constructor(e) {
      this.terminal = e;
      this.stopped = new Promise(t => {
        let n = Jf.window.onDidCloseTerminal(i => {
          i === e && (t({
            code: 0,
            killed: !0
          }), n.dispose());
        });
      });
    }
    gotTelemetery() {}
    stop() {
      return this.terminal.sendText(""), setTimeout(() => this.terminal.dispose(), 1), this.stopped;
    }
  },
  Lo = class extends Tr {
    constructor(t, n, i, o, s, a) {
      super(t, n, s, o);
      this.fs = i;
      this.terminalLinkProvider = a;
      this.terminalCreatedEmitter = new D();
      this.callbackFile = JU.join((0, zU.tmpdir)(), `node-debug-callback-${(0, XU.randomBytes)(8).toString("hex")}`);
      this.onTerminalCreated = this.terminalCreatedEmitter.event;
    }
    async getProcessTelemetry() {
      try {
        return JSON.parse(await this.fs.readFile(this.callbackFile, "utf-8"));
      } catch {
        return;
      }
    }
    resolveParams(t) {
      if (t.type === "node-terminal" && t.request === "launch") return t;
      if (t.type === "pwa-chrome" && t.server && "command" in t.server) return t.server;
    }
    async launchProgram(t) {
      let n;
      try {
        n = await this.resolveNodePath(t.params);
      } catch (a) {
        if (a instanceof $ && a.cause.id === 9230) throw a;
        n = new Xt("node", void 0);
      }
      let i = await this.resolveEnvironment(t, n, {
          fileCallback: this.callbackFile
        }),
        o = await this.createTerminal({
          name: t.params.name,
          cwd: t.params.cwd,
          iconPath: new Jf.ThemeIcon("debug"),
          env: wb(n, i).defined(),
          isTransient: !0
        });
      this.terminalLinkProvider?.enableHandlingInTerminal(o), this.terminalCreatedEmitter.fire(o), o.show();
      let s = this.program = new y0(o);
      t.params.command && (await Promise.race([o.processId, he(1e3)]), o.sendText(t.params.command, !0)), s.stopped.then(a => {
        s === this.program && this.onProgramTerminated(a);
      });
    }
    createTerminal(t) {
      return Promise.resolve(Jf.window.createTerminal(t));
    }
    dispose() {
      super.dispose(), this.fs.unlink(this.callbackFile).catch(() => {});
    }
  };
Lo = I([(0, ei.injectable)(), m(0, (0, ei.inject)(Cn)), m(1, (0, ei.inject)(W)), m(2, (0, ei.inject)(se)), m(3, (0, ei.inject)(gr)), m(4, (0, ei.inject)(Ke)), m(5, (0, ei.optional)()), m(5, (0, ei.inject)(pc))], Lo);
var dc = g(T()),
  Yf = g(f2());
var Ql = class {
  constructor(e, t) {
    t && e instanceof Cr && (this.service = (0, Yf.getExperimentationService)("ms-vscode.js-debug", na, $h ? Yf.TargetPopulation.Insiders : Yf.TargetPopulation.Public, {
      setSharedProperty(n, i) {
        e.setGlobalMetric(n, i);
      },
      postEvent(n, i) {
        e.pushOutput({
          category: "telemetry",
          output: n,
          data: i
        });
      }
    }, t.globalState));
  }
  async getTreatment(e, t) {
    if (!this.service) return t;
    try {
      return await this.service.getTreatmentVariableAsync("vscode", e, !0);
    } catch {
      return t;
    }
  }
};
Ql = I([(0, dc.injectable)(), m(0, (0, dc.inject)(vt)), m(1, (0, dc.optional)()), m(1, (0, dc.inject)(Ue))], Ql);
var zb = g(T()),
  m2 = g(require("vscode"));
var h2 = g(T()),
  zt = g(require("vscode"));
var Pe = class {
  constructor() {
    this._onSessionAddedEmitter = new zt.EventEmitter();
    this._onSessionEndedEmitter = new zt.EventEmitter();
    this._disposables = [];
    this.sessions = new Map();
    this.onSessionAdded = this._onSessionAddedEmitter.event;
    this.onSessionEnded = this._onSessionEndedEmitter.event;
  }
  static isConcreteSession(e) {
    return !!e.configuration.__pendingTargetId;
  }
  static pickSession(e, t) {
    if (e.length < 2) return e[0];
    let n = zt.window.createQuickPick();
    return n.title = t, n.items = e.map(i => ({
      label: i.name,
      id: i.id
    })), n.ignoreFocusOut = !0, new Promise(i => {
      n.onDidAccept(() => i(e.find(o => o.id === n.selectedItems[0]?.id))), n.onDidHide(() => i(void 0)), n.show();
    }).finally(() => n.dispose());
  }
  get isDebugging() {
    return this.sessions.size > 0;
  }
  getById(e) {
    return this.sessions.get(e);
  }
  isRunning(e) {
    return [...this.sessions.values()].includes(e);
  }
  getByName(e) {
    return [...this.sessions.values()].filter(t => t.name === e);
  }
  getConcreteSessions() {
    return [...this.sessions.values()].filter(Pe.isConcreteSession);
  }
  getChildren(e) {
    return [...this.sessions.values()].filter(t => t.configuration.__parentId === e.id);
  }
  attach() {
    zt.debug.onDidStartDebugSession(e => {
      Bo(e.type) && (this.sessions.set(e.id, e), this._onSessionAddedEmitter.fire(e));
    }, void 0, this._disposables), zt.debug.onDidTerminateDebugSession(e => {
      Bo(e.type) && (this.sessions.delete(e.id), this._onSessionEndedEmitter.fire(e));
    }, void 0, this._disposables), zt.debug.onDidReceiveDebugSessionCustomEvent(e => {
      if (Bo(e.session.type)) {
        if (e.event === "revealLocationRequested") {
          let t = e.body,
            n = zt.debug.asDebugSourceUri(e.body.source),
            i = {};
          if (t.line) {
            let o = new zt.Position((t.line || 1) - 1, (t.column || 1) - 1);
            i.selection = new zt.Range(o, o);
          }
          zt.window.showTextDocument(n, i);
        } else if (e.event === "copyRequested") {
          let t = e.body;
          zt.env.clipboard.writeText(t.text);
        }
      }
    }, void 0, this._disposables);
  }
  dispose() {
    for (let e of this._disposables) e.dispose();
    this._disposables = [];
  }
};
Pe = I([(0, h2.injectable)()], Pe);
var Zl = class {
  constructor(e) {
    this.tracker = e;
  }
  register(e) {
    e.subscriptions.push(this.tracker.onSessionEnded(t => {
      let n = t.configuration.cascadeTerminateToConfigurations;
      if (!(!n || !(n instanceof Array))) for (let i of n) for (let o of this.tracker.getByName(i)) m2.debug.stopDebugging(o);
    }));
  }
};
Zl = I([(0, zb.injectable)(), m(0, (0, zb.inject)(Pe))], Zl);
var Jb = Symbol("IDebugConfigurationResolver"),
  Yb = Symbol("IDebugConfigurationProvider");
var op = g(ie()),
  ko = g(T()),
  x2 = require("os"),
  sp = require("path"),
  Zf = g(require("vscode"));
var H2 = g(T()),
  g2 = g(require("vscode"));
var To = class {
  get type() {
    return this.getType();
  }
  get triggerKind() {
    return this.getTriggerKind();
  }
  async provideDebugConfigurations(e, t) {
    try {
      let n = await this.provide(e, t);
      if (!n) return [];
      let i = n instanceof Array ? n : [n],
        o = Gp.get(this.type);
      if (o) for (let s of i) s.type === this.type && (s.type = o);
      return i;
    } catch (n) {
      return g2.window.showErrorMessage(n.message, {
        modal: !0
      }), [];
    }
  }
};
To = I([(0, H2.injectable)()], To);
var tv = g(T()),
  v2 = require("path"),
  $o = g(require("vscode"));
var Qf = g(T()),
  k0 = g(require("vscode"));
var y2 = g(require("vscode")),
  ep = class {
    constructor(e) {
      this.key = e;
    }
    set value(e) {
      e !== this._value && (this._value = e, y2.commands.executeCommand("setContext", this.key, e));
    }
    get value() {
      return this._value;
    }
  };
var b2 = Symbol("Uninitialized"),
  Qb = class {
    constructor(e, t) {
      this.key = e;
      this.defaultValue = t;
      this._value = b2;
    }
    write(e, t) {
      t !== this.read(e) && (this._value = t, e.update(this.key, t));
    }
    read(e) {
      return this._value === b2 && (this._value = e.get(this.key) ?? this.defaultValue), this._value;
    }
  };
var Zb = new Qb("sourceSteppingEnabled", !0),
  tp = class {
    constructor(e, t) {
      this.context = e;
      this.tracker = t;
    }
    register(e) {
      let t = new ep("jsDebugIsMapSteppingDisabled");
      Zb.read(this.context.workspaceState) === !1 && (t.value = !0);
      let n = i => {
        t.value = !i, Zb.write(this.context.workspaceState, i);
        for (let o of this.tracker.getConcreteSessions()) o.customRequest("setSourceMapStepping", {
          enabled: i
        });
      };
      e.subscriptions.push(ae(k0.commands, "extension.js-debug.enableSourceMapStepping", async () => {
        n(!0);
      }), ae(k0.commands, "extension.js-debug.disableSourceMapStepping", async () => {
        n(!1);
      }));
    }
  };
tp = I([(0, Qf.injectable)(), m(0, (0, Qf.inject)(Ue)), m(1, (0, Qf.inject)(Pe))], tp);
var Dn = class {
  constructor(e) {
    this.extensionContext = e;
  }
  get type() {
    return this.getType();
  }
  async resolveDebugConfiguration(e, t, n) {
    if (t.type && (t.type = this.getType()), "__pendingTargetId" in t) return t;
    let i = t;
    i.sourceMaps ??= Zb.read(this.extensionContext.workspaceState);
    try {
      let o = await this.resolveDebugConfigurationAsync(e, i, n);
      return o && this.commonResolution(o, e);
    } catch (o) {
      $o.window.showErrorMessage(o.message, {
        modal: !0
      });
    }
  }
  applyDefaultRuntimeExecutable(e) {
    if (e.runtimeExecutable) return;
    let t = Je($o.workspace, "debug.javascript.defaultRuntimeExecutable"),
      n = t ? t[e.type] : void 0;
    n && (e.runtimeExecutable = n);
  }
  commonResolution(e, t) {
    return e.trace = qw(e.trace, this.extensionContext.logPath), e.__workspaceCachePath = this.extensionContext.storagePath, e.__breakOnConditionalError = Je($o.workspace, "debug.javascript.breakOnConditionalError", t) ?? !1, t ? e.__workspaceFolder = t.uri.fsPath : (e.__workspaceFolder ||= this.getSuggestedWorkspaceFolders(e).filter(ot).filter(n => !n.includes("${workspaceFolder}")).map(n => (0, v2.isAbsolute)(n) ? $o.workspace.getWorkspaceFolder($o.Uri.file(n))?.uri.fsPath : n).find(ot) || $o.workspace.workspaceFolders?.[0]?.uri.fsPath || "", e.__workspaceFolder ? e = xI(e) : e = CI(e)), e;
  }
  getSuggestedWorkspaceFolders(e) {
    return [];
  }
};
Dn = I([(0, tv.injectable)(), m(0, (0, tv.inject)(Ue))], Dn);
var Vs = g(ie()),
  np = require("fs"),
  rp = g(T()),
  it = g(require("path")),
  rn = g(require("vscode"));
var I2 = g(require("vscode"));
function rv(r) {
  I2.debug.activeDebugConsole.appendLine(r);
}
var fc = g(ie()),
  w2 = require("child_process"),
  A2 = require("fs"),
  _2 = require("path"),
  $r = g(require("vscode"));
var lne = 9229;
async function S2() {
  let r = await M0();
  if (!r) return;
  let e = Je($r.workspace, "debug.javascript.pickAndAttachOptions"),
    t = {
      ..._I,
      ...e,
      name: "process",
      processId: r
    };
  await R0(new Nr(A2.promises), t, !0), await $r.debug.startDebugging(t.cwd ? $r.workspace.getWorkspaceFolder($r.Uri.file(t.cwd)) : void 0, t);
}
async function R0(r, e, t = !1) {
  let n = e.processId?.trim(),
    i = n && fne(n);
  if (!i || isNaN(i.pid)) throw new Error(fc.t("Attach to process: '{0}' doesn't look like a process id.", n || "<unknown>"));
  if (i.port || mne(i.pid), e.port = i.port || lne, delete e.processId, t) {
    let o = await pne(r, i.pid);
    o && (e.cwd = o);
  }
}
async function pne(r, e) {
  let t = e && (await Xf.getWorkingDirectory(e));
  if (!t) return $r.workspace.workspaceFolders?.[0].uri.fsPath;
  let n = await ru(r, t, "package.json");
  if (!n) return t;
  let i = $r.workspace.getWorkspaceFolder($r.Uri.file(t));
  return !i || Bm(i.uri.fsPath, n) ? n : i.uri.fsPath;
}
async function M0() {
  try {
    let r = await hne();
    return r ? r.pidAndPort : null;
  } catch (r) {
    return await $r.window.showErrorMessage(fc.t("Process picker failed ({0})", r.message), {
      modal: !0
    }), null;
  }
}
var dne = (r, e) => `${r}:${e ?? ""}`,
  fne = r => {
    let [e, t] = r.split(":");
    return {
      pid: Number(e),
      port: t ? Number(t) : void 0
    };
  };
async function hne() {
  let r = /^(?:node|iojs)(?:$|\b)/i,
    e = 0,
    t = $r.window.createQuickPick();
  t.placeholder = fc.t("Pick the node.js process to attach to"), t.matchOnDescription = !0, t.matchOnDetail = !0, t.busy = !0, t.show();
  let n = !1,
    i = new Promise(s => {
      t.onDidAccept(() => s(t.selectedItems[0])), t.onDidHide(() => s(void 0));
    });
  Xf.lookup((s, a) => {
    if (n) return a;
    process.platform === "win32" && s.command.indexOf("\\??\\") === 0 && (s.command = s.command.replace("\\??\\", ""));
    let c = (0, _2.basename)(s.command, ".exe"),
      {
        port: u
      } = Cb(s.args);
    if (!u && !r.test(c)) return a;
    let l = {
        label: c,
        description: s.args,
        pidAndPort: dne(s.pid, u),
        sortKey: s.date ? s.date : e++,
        detail: u ? fc.t("process id: {0}, debug port: {1} ({2})", s.pid, u, "SIGUSR1") : fc.t("process id: {0} ({1})", s.pid, "SIGUSR1")
      },
      p = a.findIndex(d => d.sortKey < l.sortKey);
    return a.splice(p === -1 ? a.length : p, 0, l), t.items = a, a;
  }, []).then(() => t.busy = !1).catch(s => {
    $r.window.showErrorMessage(`Error listing processes: ${s.message}`), t.dispose();
  });
  let o = await i;
  return n = !0, t.dispose(), o;
}
function mne(r) {
  try {
    if (process.platform === "win32") {
      let e = `node -e process._debugProcess(${r})`;
      (0, w2.execSync)(e);
    } else process.kill(r, "SIGUSR1");
  } catch (e) {
    throw new Error(fc.t("Attach to process: cannot enable debug mode for process '{0}' ({1}).", r, e));
  }
}
var qs = class extends Dn {
  constructor(t, n, i) {
    super(t);
    this.nvmResolver = n;
    this.fsUtils = i;
  }
  async resolveDebugConfigurationWithSubstitutedVariables(t, n) {
    let i = n;
    if (i.type === "pwa-node" && i.request === "attach" && typeof i.processId == "string" && (await R0(this.fsUtils, i)), "port" in i && typeof i.port == "string" && (i.port = Number(i.port)), "attachSimplePort" in i && typeof i.attachSimplePort == "string" && (i.attachSimplePort = Number(i.attachSimplePort)), i.cwd) {
      let o = await Fr(np.promises, i.cwd);
      if (!o) {
        rn.window.showErrorMessage(Vs.t("The configured `cwd` {0} does not exist.", i.cwd), {
          modal: !0
        });
        return;
      }
      if (!o.isDirectory()) {
        rn.window.showErrorMessage(Vs.t("The configured `cwd` {0} is not a folder.", i.cwd), {
          modal: !0
        });
        return;
      }
    }
    return i;
  }
  async resolveDebugConfigurationAsync(t, n, i) {
    if (!n.name && !n.type && !n.request && (n = await N0(t, !0, n), n.request === "launch" && !n.program)) {
      rn.window.showErrorMessage(Vs.t("Cannot find a program to debug"), {
        modal: !0
      });
      return;
    }
    if (n.cwd || (n.cwd = n.localRoot || O0(n.request === "launch" ? n.program : void 0, t)), n.remoteRoot && !n.localRoot && (n.localRoot = "${workspaceFolder}"), n.request === "launch") {
      if (this.applyDefaultRuntimeExecutable(n), n.runtimeExecutable && vH(n.runtimeExecutable) === "deno" && !n.attachSimplePort) {
        let s = await ls();
        n.attachSimplePort = s, n.continueOnAttach ??= !0;
        let a = [`--inspect-brk=127.0.0.1:${s}`, "--allow-all"];
        n.runtimeArgs ? n.runtimeArgs.includes("run") ? n.runtimeArgs = [...n.runtimeArgs, ...a] : n.runtimeArgs = ["run", ...a, ...n.runtimeArgs] : n.runtimeArgs = ["run", ...a];
      }
      let o = n.runtimeVersion;
      if (typeof o == "string" && o !== "default") {
        let {
          directory: s,
          binary: a
        } = await this.nvmResolver.resolveNvmVersionPath(o);
        n.env = new wt(n.env).addToPath(s, "prepend", !0).value, n.runtimeExecutable = !n.runtimeExecutable || n.runtimeExecutable === "node" ? a : n.runtimeExecutable;
      }
      if (n.console === "integratedTerminal" && !n.internalConsoleOptions && (n.internalConsoleOptions = "neverOpen"), n.attachSimplePort === null || n.attachSimplePort === void 0) Db(n);else {
        if (n.attachSimplePort === 0) {
          n.attachSimplePort = await ls(void 0, i);
          let s = `--inspect-brk=${n.attachSimplePort}`;
          n.runtimeArgs = n.runtimeArgs ? [...n.runtimeArgs, s] : [s];
        }
        n.continueOnAttach = !n.stopOnEntry, n.stopOnEntry = !1;
      }
      await Hne(this.fsUtils, t, n);
    }
    return EI(n);
  }
  getType() {
    return "pwa-node";
  }
  getSuggestedWorkspaceFolders(t) {
    return [t.rootPath, t.cwd];
  }
};
qs = I([(0, rp.injectable)(), m(0, (0, rp.inject)(Ue)), m(1, (0, rp.inject)(kb)), m(2, (0, rp.inject)(or))], qs);
function O0(r, e) {
  if (e) return e.uri.fsPath;
  if (rn.workspace.workspaceFolders && rn.workspace.workspaceFolders.length > 0) return rn.workspace.workspaceFolders[0].uri.fsPath;
  if (r) {
    if (r === "${file}") return "${fileDirname}";
    if (it.isAbsolute(r)) return it.dirname(r);
  }
  return "${workspaceFolder}";
}