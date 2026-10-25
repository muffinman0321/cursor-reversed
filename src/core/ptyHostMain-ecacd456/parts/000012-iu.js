function iu(e) {
  return new Promise((t, i) => {
    let s;
    const r = new Map();
    function n(l, c, h, u, d) {
      const f = r.get(c);
      if (l === e || f) {
        const _ = {
          name: o(h),
          cmd: h,
          pid: l,
          ppid: c,
          load: u,
          mem: d
        };
        r.set(l, _), l === e && (s = _), f && (f.children || (f.children = []), f.children.push(_), f.children.length > 1 && (f.children = f.children.sort((E, g) => E.pid - g.pid)));
      }
    }
    function o(l) {
      const c = /--utility-sub-type=network/i,
        h = /--crashes-directory/i,
        u = /\\pipe\\winpty-control/i,
        d = /conhost\.exe.+--headless/i,
        f = /--type=([a-zA-Z-]+)/;
      if (h.exec(l)) return "electron-crash-reporter";
      if (u.exec(l)) return "winpty-agent";
      if (d.exec(l)) return "conpty-agent";
      let _ = f.exec(l);
      if (_ && _.length === 2) return _[1] === "renderer" ? "window" : _[1] === "utility" ? c.exec(l) ? "utility-network-service" : "utility-process" : _[1] === "extensionHost" ? "extension-host" : _[1] === "utilityHost" ? "utility-host" : _[1];
      const E = /[a-zA-Z-]+\.js/g;
      let g = "";
      do _ = E.exec(l), _ && (g += _ + " "); while (_);
      return g && l.indexOf("node ") < 0 && l.indexOf("node.exe") < 0 ? `electron-nodejs (${g})` : l;
    }
    if (process.platform === "win32") {
      const l = c => c.indexOf("\\\\?\\") === 0 || c.indexOf("\\??\\") === 0 ? c.substring(4) : c.indexOf('"\\\\?\\') === 0 || c.indexOf('"\\??\\') === 0 ? '"' + c.substring(5) : c;
      import("@vscode/windows-process-tree").then(c => {
        c.getProcessList(e, h => {
          if (!h) {
            i(new Error(`Root process ${e} not found`));
            return;
          }
          c.getProcessCpuUsage(h, u => {
            const d = new Map();
            u.forEach(f => {
              const _ = l(f.commandLine || "");
              d.set(f.pid, {
                name: o(_),
                cmd: _,
                pid: f.pid,
                ppid: f.ppid,
                load: f.cpu || 0,
                mem: f.memory || 0
              });
            }), s = d.get(e), s ? (d.forEach(f => {
              const _ = d.get(f.ppid);
              _ && (_.children || (_.children = []), _.children.push(f));
            }), d.forEach(f => {
              f.children && (f.children = f.children.sort((_, E) => _.pid - E.pid));
            }), t(s)) : i(new Error(`Root process ${e} not found`));
          });
        }, c.ProcessDataFlag.CommandLine | c.ProcessDataFlag.Memory);
      });
    } else {
      let l = function () {
        let c = [s];
        const h = [];
        for (; c.length;) {
          const d = c.shift();
          d && (h.push(d.pid), d.children && (c = c.concat(d.children)));
        }
        let u = JSON.stringify(Bt.asFileUri("vs/base/node/cpuUsage.sh").fsPath);
        u += " " + h.join(" "), Ni(u, {}, (d, f, _) => {
          if (d || _) i(d || new Error(_.toString()));else {
            const E = f.toString().split(`
`);
            for (let g = 0; g < h.length; g++) {
              const y = r.get(h[g]);
              y.load = parseFloat(E[g]);
            }
            if (!s) {
              i(new Error(`Root process ${e} not found`));
              return;
            }
            t(s);
          }
        });
      };
      var a = l;
      Ni("which ps", {}, (c, h, u) => {
        if (c || u) {
          if (process.platform !== "linux") i(c || new Error(u.toString()));else {
            const d = JSON.stringify(Bt.asFileUri("vs/base/node/ps.sh").fsPath);
            Ni(d, {}, (f, _, E) => {
              f || E ? i(f || new Error(E.toString())) : (Io(_, n), l());
            });
          }
        } else {
          const d = h.toString().trim();
          Ni(`${d} -ax -o pid=,ppid=,pcpu=,pmem=,command=`, {
            maxBuffer: 1e3 * 1024,
            env: {
              LC_NUMERIC: "en_US.UTF-8"
            }
          }, (_, E, g) => {
            _ || g && !g.includes("screen size is bogus") ? i(_ || new Error(g.toString())) : (Io(E, n), process.platform === "linux" ? l() : s ? t(s) : i(new Error(`Root process ${e} not found`)));
          });
        }
      });
    }
  });
}
function Io(e, t) {
  const i = /^\s*([0-9]+)\s+([0-9]+)\s+([0-9]+\.[0-9]+)\s+([0-9]+\.[0-9]+)\s+(.+)$/,
    s = e.toString().split(`
`);
  for (const r of s) {
    const n = i.exec(r.trim());
    n && n.length === 6 && t(parseInt(n[1]), parseInt(n[2]), n[5], parseFloat(n[3]), parseFloat(n[4]));
  }
}
var Ks = [],
  js = class extends X {
    constructor(e, t) {
      super(), this._pid = e, this._logService = t, this._hasChildProcesses = !1, this._onDidChangeHasChildProcesses = this._register(new k()), this.onDidChangeHasChildProcesses = this._onDidChangeHasChildProcesses.event, this._refreshActiveScheduler = this._register(new gs(() => this._refreshActive(), 1e3)), this._refreshInactiveScheduler = this._register(new gs(() => this._refreshInactive(), 5e3)), this._lastInactiveRefreshTime = -Number.MAX_VALUE;
    }
    set hasChildProcesses(e) {
      this._hasChildProcesses !== e && (this._hasChildProcesses = e, this._logService.debug("ChildProcessMonitor: Has child processes changed", e), this._onDidChangeHasChildProcesses.fire(e));
    }
    get hasChildProcesses() {
      return this._hasChildProcesses;
    }
    handleInput() {
      this._store.isDisposed || this._refreshActiveScheduler.schedule();
    }
    handleOutput() {
      if (this._store.isDisposed || this._refreshInactiveScheduler.isScheduled()) return;
      const e = this._lastInactiveRefreshTime + 5e3 - Date.now();
      e <= 0 ? this._refreshInactive() : this._refreshInactiveScheduler.schedule(e);
    }
    async _refreshActive() {
      if (!this._store.isDisposed) try {
        const e = await iu(this._pid);
        this.hasChildProcesses = this._processContainsChildren(e);
      } catch (e) {
        this._logService.debug("ChildProcessMonitor: Fetching process tree failed", e);
      }
    }
    _refreshInactive() {
      this._lastInactiveRefreshTime = Date.now(), this._refreshActiveScheduler.schedule();
    }
    _processContainsChildren(e) {
      if (!e.children) return !1;
      if (e.children.length === 1) {
        const t = e.children[0];
        let i;
        if (t.cmd.startsWith('"')) i = t.cmd.substring(1, t.cmd.indexOf('"', 1));else {
          const s = t.cmd.indexOf(" ");
          s === -1 ? i = t.cmd : i = t.cmd.substring(0, s);
        }
        return Ks.indexOf(M1(i).name) === -1;
      }
      return e.children.length > 0;
    }
  };
js = v([Be(1, st)], js), p();
var su = ["cmd.exe", "powershell.exe", "pwsh.exe", "bash.exe", "git-cmd.exe", "wsl.exe", "ubuntu.exe", "ubuntu1804.exe", "kali.exe", "debian.exe", "opensuse-42.exe", "sles-12.exe", "julia.exe", "nu.exe", "node.exe"],
  ru = [/^python(\d(\.\d{0,2})?)?\.exe$/],
  Xs,
  Do = class extends X {
    constructor(e) {
      if (super(), this._rootProcessId = e, this._shellTitle = "", this._onShellNameChanged = this._register(new k()), this._onShellTypeChanged = this._register(new k()), !N) throw new Error(`WindowsShellHelper cannot be instantiated on ${y1}`);
      this._startMonitoringShell();
    }
    get shellType() {
      return this._shellType;
    }
    get shellTitle() {
      return this._shellTitle;
    }
    get onShellNameChanged() {
      return this._onShellNameChanged.event;
    }
    get onShellTypeChanged() {
      return this._onShellTypeChanged.event;
    }
    async _startMonitoringShell() {
      this._store.isDisposed || this.checkShell();
    }
    async checkShell() {
      N && (await ze(300), this.getShellName().then(e => {
        const t = this.getShellType(e);
        t !== this._shellType && (this._onShellTypeChanged.fire(t), this._onShellNameChanged.fire(e), this._shellType = t, this._shellTitle = e);
      }));
    }
    traverseTree(e) {
      if (!e) return "";
      if (su.indexOf(e.name) === -1) return e.name;
      for (const i of ru) if (e.name.match(i)) return e.name;
      if (!e.children || e.children.length === 0) return e.name;
      let t = 0;
      for (; t < e.children.length; t++) {
        const i = e.children[t];
        if (!i.children || i.children.length === 0 || i.children[0].name !== "conhost.exe") break;
      }
      return t >= e.children.length ? e.name : this.traverseTree(e.children[t]);
    }
    async getShellName() {
      return this._store.isDisposed ? Promise.resolve("") : this._currentRequest ? this._currentRequest : (Xs || (Xs = await import("@vscode/windows-process-tree")), this._currentRequest = new Promise(e => {
        Xs.getProcessTree(this._rootProcessId, t => {
          const i = this.traverseTree(t);
          this._currentRequest = void 0, e(i);
        });
      }), this._currentRequest);
    }
    getShellType(e) {
      switch (e.toLowerCase()) {
        case "cmd.exe":
          return "cmd";
        case "powershell.exe":
        case "pwsh.exe":
          return "pwsh";
        case "bash.exe":
        case "git-cmd.exe":
          return "gitbash";
        case "julia.exe":
          return "julia";
        case "node.exe":
          return "node";
        case "nu.exe":
          return "nu";
        case "wsl.exe":
        case "ubuntu.exe":
        case "ubuntu1804.exe":
        case "kali.exe":
        case "debian.exe":
        case "opensuse-42.exe":
        case "sles-12.exe":
          return "wsl";
        default:
          return e.match(/python(\d(\.\d{0,2})?)?\.exe/) ? "python" : void 0;
      }
    }
  };
v([bn(500)], Do.prototype, "checkShell", null);
import { spawn as nu } from "node-pty";
var Ro = new Map([["bash", "bash"], ["csh", "csh"], ["fish", "fish"], ["ksh", "ksh"], ["sh", "sh"], ["zsh", "zsh"]]),
  To = new Map([["pwsh", "pwsh"], ["powershell", "pwsh"], ["python", "python"], ["julia", "julia"], ["nu", "nu"], ["node", "node"]]),
  ot = class extends X {
    constructor(e, t, i, s, r, n, o, a, l) {
      super(), this.shellLaunchConfig = e, this._executableEnv = n, this._options = o, this._logService = a, this._productService = l, this.id = 0, this.shouldPersist = !1, this._properties = {
        cwd: "",
        initialCwd: "",
        fixedDimensions: {
          cols: void 0,
          rows: void 0
        },
        title: "",
        shellType: void 0,
        hasChildProcesses: !0,
        resolvedShellLaunchConfig: {},
        overrideDimensions: void 0,
        failedShellIntegrationActivation: !1,
        usedShellIntegrationInjection: void 0,
        shellIntegrationInjectionFailureReason: void 0
      }, this._currentTitle = "", this._titleInterval = null, this._isPtyPaused = !1, this._unacknowledgedCharCount = 0, this._onProcessData = this._register(new k()), this.onProcessData = this._onProcessData.event, this._onProcessReady = this._register(new k()), this.onProcessReady = this._onProcessReady.event, this._onDidChangeProperty = this._register(new k()), this.onDidChangeProperty = this._onDidChangeProperty.event, this._onProcessExit = this._register(new k()), this.onProcessExit = this._onProcessExit.event;
      let c;
      N ? c = vi(this.shellLaunchConfig.executable || "") : c = "xterm-256color", this._initialCwd = t, this._properties.initialCwd = this._initialCwd, this._properties.cwd = this._initialCwd;
      const h = this._options.windowsEnableConpty && process.platform === "win32" && nt() >= 18309,
        u = h && this._options.windowsUseConptyDll;
      this._ptyOptions = {
        name: c,
        cwd: t,
        env: r,
        cols: i,
        rows: s,
        useConpty: h,
        useConptyDll: u,
        conptyInheritCursor: h && !!e.initialText
      }, N && (h && i === 0 && s === 0 && this.shellLaunchConfig.executable?.endsWith("Git\\bin\\bash.exe") && (this._delayedResizer = this._register(new ou()), this._register(this._delayedResizer.onTrigger(d => {
        this._delayedResizer?.dispose(), this._delayedResizer = void 0, d.cols && d.rows && this.resize(d.cols, d.rows);
      }))), this._register(this.onProcessReady(d => {
        this._windowsShellHelper = this._register(new Do(d.pid)), this._register(this._windowsShellHelper.onShellTypeChanged(f => this._onDidChangeProperty.fire({
          type: "shellType",
          value: f
        }))), this._register(this._windowsShellHelper.onShellNameChanged(f => this._onDidChangeProperty.fire({
          type: "title",
          value: f
        })));
      }))), this._register(_e(() => {
        this._titleInterval && (clearInterval(this._titleInterval), this._titleInterval = null);
      })), this._register(_e(() => {
        this._ptyProcess = void 0, this._processStartupComplete = void 0;
      }));
    }
    get exitMessage() {
      return this._exitMessage;
    }
    get currentTitle() {
      return this._windowsShellHelper?.shellTitle || this._currentTitle;
    }
    get shellType() {
      return N ? this._windowsShellHelper?.shellType : Ro.get(this._currentTitle) || To.get(this._currentTitle);
    }
    get hasChildProcesses() {
      return this._childProcessMonitor?.hasChildProcesses || !1;
    }
    async start() {
      const t = (await Promise.all([this._validateCwd(), this._validateExecutable()])).find(s => s !== void 0);
      if (t) return t;
      const i = await Jh(this.shellLaunchConfig, this._options, this._ptyOptions.env, this._logService, this._productService);
      if (i.type === "injection") {
        if (this._onDidChangeProperty.fire({
          type: "usedShellIntegrationInjection",
          value: !0
        }), i.envMixin) for (const [s, r] of Object.entries(i.envMixin)) this._ptyOptions.env ||= {}, this._ptyOptions.env[s] = r;
        if (i.filesToCopy) for (const s of i.filesToCopy) try {
          await Zt.promises.mkdir(Ut(s.dest), {
            recursive: !0
          }), await Zt.promises.copyFile(s.source, s.dest);
        } catch {}
      } else this._onDidChangeProperty.fire({
        type: "failedShellIntegrationActivation",
        value: !0
      }), this._onDidChangeProperty.fire({
        type: "shellIntegrationInjectionFailureReason",
        value: i.reason
      }), this._options.shellIntegration.nonce && (this._ptyOptions.env ||= {}, this._ptyOptions.env.VSCODE_NONCE = this._options.shellIntegration.nonce);
      try {
        const s = i.type === "injection" ? i : void 0;
        return await this.setupPtyProcess(this.shellLaunchConfig, this._ptyOptions, s), s?.newArgs ? {
          injectedArgs: s.newArgs
        } : void 0;
      } catch (s) {
        return this._logService.trace("node-pty.node-pty.IPty#spawn native exception", s), {
          message: `A native exception occurred during launch (${s.message})`
        };
      }
    }
    async _validateCwd() {
      try {
        if (!(await Zt.promises.stat(this._initialCwd)).isDirectory()) return {
          message: w(2290, null, this._initialCwd.toString())
        };
      } catch (e) {
        if (e?.code === "ENOENT") return {
          message: w(2291, null, this._initialCwd.toString())
        };
      }
      this._onDidChangeProperty.fire({
        type: "initialCwd",
        value: this._initialCwd
      });
    }
    async _validateExecutable() {
      const e = this.shellLaunchConfig;
      if (!e.executable) throw new Error("IShellLaunchConfig.executable not set");
      const t = e.cwd instanceof H ? e.cwd.path : e.cwd,
        i = e.env && e.env.PATH ? e.env.PATH.split(Gr) : void 0,
        s = await pc(e.executable, t, i, this._executableEnv);
      if (!s) return {
        message: w(2292, null, e.executable)
      };
      try {
        const r = await Zt.promises.stat(s);
        if (!r.isFile() && !r.isSymbolicLink()) return {
          message: w(2293, null, e.executable)
        };
        e.executable = s;
      } catch (r) {
        if (r?.code !== "EACCES") throw r;
      }
    }
    async setupPtyProcess(e, t, i) {
      const s = i?.newArgs || e.args || [];
      await this._throttleKillSpawn(), this._logService.trace("node-pty.IPty#spawn", e.executable, s, t);
      const r = nu(e.executable, s, t);
      this._ptyProcess = r, this._childProcessMonitor = this._register(new js(r.pid, this._logService)), this._register(this._childProcessMonitor.onDidChangeHasChildProcesses(n => this._onDidChangeProperty.fire({
        type: "hasChildProcesses",
        value: n
      }))), this._processStartupComplete = new Promise(n => {
        this._register(this.onProcessReady(() => n()));
      }), this._register(r.onData(n => {
        this._unacknowledgedCharCount += n.length, !this._isPtyPaused && this._unacknowledgedCharCount > 1e5 && (this._logService.trace(`Flow control: Pause (${this._unacknowledgedCharCount} > 100000)`), this._isPtyPaused = !0, r.pause()), this._logService.trace("node-pty.IPty#onData", n), this._onProcessData.fire(n), this._closeTimeout && this._queueProcessExit(), this._windowsShellHelper?.checkShell(), this._childProcessMonitor?.handleOutput();
      })), this._register(r.onExit(n => {
        this._exitCode = n.exitCode, this._queueProcessExit();
      })), this._sendProcessId(r.pid), this._setupTitlePolling(r);
    }
    _setupTitlePolling(e) {
      setTimeout(() => this._sendProcessTitle(e)), N || (this._titleInterval = setInterval(() => {
        this._currentTitle !== e.process && this._sendProcessTitle(e);
      }, 200));
    }
    _queueProcessExit() {
      this._logService.getLevel() === ie.Trace && this._logService.trace("TerminalProcess#_queueProcessExit", new Error().stack?.replace(/^Error/, "")), this._closeTimeout && clearTimeout(this._closeTimeout), this._closeTimeout = setTimeout(() => {
        this._closeTimeout = void 0, this._kill();
      }, 250);
    }
    async _kill() {
      if (await this._processStartupComplete, !this._store.isDisposed) {
        try {
          this._ptyProcess && (await this._throttleKillSpawn(), this._logService.trace("node-pty.IPty#kill"), this._ptyProcess.kill());
        } catch {}
        this._onProcessExit.fire(this._exitCode || 0), this.dispose();
      }
    }
    async _throttleKillSpawn() {
      if (!(!N || !("useConpty" in this._ptyOptions) || !this._ptyOptions.useConpty) && !this._ptyOptions.useConptyDll) {
        for (; Date.now() - ot._lastKillOrStart < 250;) this._logService.trace("Throttling kill/spawn call"), await ze(250 - (Date.now() - ot._lastKillOrStart) + 50);
        ot._lastKillOrStart = Date.now();
      }
    }
    _sendProcessId(e) {
      this._onProcessReady.fire({
        pid: e,
        cwd: this._initialCwd,
        windowsPty: this.getWindowsPty()
      });
    }
    _sendProcessTitle(e) {
      if (this._store.isDisposed) return;
      this._currentTitle = e.process ?? "", this._onDidChangeProperty.fire({
        type: "title",
        value: this._currentTitle
      });
      let t = this.currentTitle.replace(/ \(figterm\)$/g, "");
      if (N || (t = vi(t)), t.toLowerCase().startsWith("python")) this._onDidChangeProperty.fire({
        type: "shellType",
        value: "python"
      });else if (t.toLowerCase().startsWith("julia")) this._onDidChangeProperty.fire({
        type: "shellType",
        value: "julia"
      });else {
        const i = Ro.get(t) || To.get(t);
        this._onDidChangeProperty.fire({
          type: "shellType",
          value: i
        });
      }
    }
    shutdown(e) {
      this._logService.getLevel() === ie.Trace && this._logService.trace("TerminalProcess#shutdown", new Error().stack?.replace(/^Error/, "")), e && !N ? this._kill() : !this._closeTimeout && !this._store.isDisposed && (this._queueProcessExit(), setTimeout(() => {
        this._closeTimeout && !this._store.isDisposed && (this._closeTimeout = void 0, this._kill());
      }, 5e3));
    }
    input(e, t = !1) {
      this._logService.trace("node-pty.IPty#write", e, t), t ? this._ptyProcess.write(Buffer.from(e, "binary")) : this._ptyProcess.write(e), this._childProcessMonitor?.handleInput();
    }
    sendSignal(e) {
      this._store.isDisposed || !this._ptyProcess || this._ptyProcess.kill(e);
    }
    async processBinary(e) {
      this.input(e, !0);
    }
    async refreshProperty(e) {
      switch (e) {
        case "cwd":
          {
            const t = await this.getCwd();
            return t !== this._properties.cwd && (this._properties.cwd = t, this._onDidChangeProperty.fire({
              type: "cwd",
              value: this._properties.cwd
            })), t;
          }
        case "initialCwd":
          {
            const t = await this.getInitialCwd();
            return t !== this._properties.initialCwd && (this._properties.initialCwd = t, this._onDidChangeProperty.fire({
              type: "initialCwd",
              value: this._properties.initialCwd
            })), t;
          }
        case "title":
          return this.currentTitle;
        default:
          return this.shellType;
      }
    }
    async updateProperty(e, t) {
      e === "fixedDimensions" && (this._properties.fixedDimensions = t);
    }
    resize(e, t) {
      if (!this._store.isDisposed && !(typeof e != "number" || typeof t != "number" || isNaN(e) || isNaN(t)) && this._ptyProcess) {
        if (e = Math.max(e, 1), t = Math.max(t, 1), this._delayedResizer) {
          this._delayedResizer.cols = e, this._delayedResizer.rows = t;
          return;
        }
        this._logService.trace("node-pty.IPty#resize", e, t);
        try {
          this._ptyProcess.resize(e, t);
        } catch (i) {
          if (this._logService.trace("node-pty.IPty#resize exception " + i.message), this._exitCode !== void 0 && i.message !== "ioctl(2) failed, EBADF" && i.message !== "Cannot resize a pty that has already exited") throw i;
        }
      }
    }
    clearBuffer() {
      this._ptyProcess?.clear();
    }
    acknowledgeDataEvent(e) {
      this._unacknowledgedCharCount = Math.max(this._unacknowledgedCharCount - e, 0), this._logService.trace(`Flow control: Ack ${e} chars (unacknowledged: ${this._unacknowledgedCharCount})`), this._isPtyPaused && this._unacknowledgedCharCount < 5e3 && (this._logService.trace(`Flow control: Resume (${this._unacknowledgedCharCount} < 5000)`), this._ptyProcess?.resume(), this._isPtyPaused = !1);
    }
    clearUnacknowledgedChars() {
      this._unacknowledgedCharCount = 0, this._logService.trace("Flow control: Cleared all unacknowledged chars, forcing resume"), this._isPtyPaused && (this._ptyProcess?.resume(), this._isPtyPaused = !1);
    }
    async setUnicodeVersion(e) {}
    getInitialCwd() {
      return Promise.resolve(this._initialCwd);
    }
    async getCwd() {
      if (qe) return new Promise(e => {
        if (!this._ptyProcess) {
          e(this._initialCwd);
          return;
        }
        this._logService.trace("node-pty.IPty#pid"), eu("lsof -OPln -p " + this._ptyProcess.pid + " | grep cwd", {
          env: {
            ...process.env,
            LANG: "en_US.UTF-8"
          }
        }, (t, i, s) => {
          !t && i !== "" ? e(i.substring(i.indexOf("/"), i.length - 1)) : (this._logService.error("lsof did not run successfully, it may not be on the $PATH?", t, i, s), e(this._initialCwd));
        });
      });
      if (pt) {
        if (!this._ptyProcess) return this._initialCwd;
        this._logService.trace("node-pty.IPty#pid");
        try {
          return await Zt.promises.readlink(`/proc/${this._ptyProcess.pid}/cwd`);
        } catch {
          return this._initialCwd;
        }
      }
      return this._initialCwd;
    }
    getWindowsPty() {
      return N ? {
        backend: "useConpty" in this._ptyOptions && this._ptyOptions.useConpty ? "conpty" : "winpty",
        buildNumber: nt()
      } : void 0;
    }
  };
ot._lastKillOrStart = 0, ot = v([Be(7, st), Be(8, tu)], ot);
var ou = class extends X {
  constructor() {
    super(), this._onTrigger = this._register(new k()), this._timeout = setTimeout(() => {
      this._onTrigger.fire({
        rows: this.rows,
        cols: this.cols
      });
    }, 1e3), this._register(_e(() => clearTimeout(this._timeout)));
  }
  get onTrigger() {
    return this._onTrigger.event;
  }
};
p(), p();
var au = class extends X {
  constructor() {
    super(...arguments), this._map = new Map(), this._onDidRemoveCapabilityType = this._register(new k()), this.onDidRemoveCapabilityType = this._onDidRemoveCapabilityType.event, this._onDidAddCapabilityType = this._register(new k()), this.onDidAddCapabilityType = this._onDidAddCapabilityType.event, this._onDidRemoveCapability = this._register(new k()), this.onDidRemoveCapability = this._onDidRemoveCapability.event, this._onDidAddCapability = this._register(new k()), this.onDidAddCapability = this._onDidAddCapability.event;
  }
  get items() {
    return this._map.keys();
  }
  add(e, t) {
    this._map.set(e, t), this._onDidAddCapabilityType.fire(e), this._onDidAddCapability.fire({
      id: e,
      capability: t
    });
  }
  get(e) {
    return this._map.get(e);
  }
  remove(e) {
    const t = this._map.get(e);
    t && (this._map.delete(e), this._onDidRemoveCapabilityType.fire(e), this._onDidRemoveCapability.fire({
      id: e,
      capability: t
    }));
  }
  has(e) {
    return this._map.has(e);
  }
};
p(), p();
var Ao = class sa {
    constructor(t, i) {
      this._xterm = t, this._properties = i;
    }
    get command() {
      return this._properties.command;
    }
    get commandLineConfidence() {
      return this._properties.commandLineConfidence;
    }
    get isTrusted() {
      return this._properties.isTrusted;
    }
    get timestamp() {
      return this._properties.timestamp;
    }
    get duration() {
      return this._properties.duration;
    }
    get promptStartMarker() {
      return this._properties.promptStartMarker;
    }
    get marker() {
      return this._properties.marker;
    }
    get endMarker() {
      return this._properties.endMarker;
    }
    set endMarker(t) {
      this._properties.endMarker = t;
    }
    get executedMarker() {
      return this._properties.executedMarker;
    }
    get aliases() {
      return this._properties.aliases;
    }
    get wasReplayed() {
      return this._properties.wasReplayed;
    }
    get cwd() {
      return this._properties.cwd;
    }
    get exitCode() {
      return this._properties.exitCode;
    }
    get commandStartLineContent() {
      return this._properties.commandStartLineContent;
    }
    get markProperties() {
      return this._properties.markProperties;
    }
    get executedX() {
      return this._properties.executedX;
    }
    get startX() {
      return this._properties.startX;
    }
    dispose() {
      this._properties.promptStartMarker?.dispose(), this._properties.marker?.dispose(), this._properties.endMarker?.dispose(), this._properties.executedMarker?.dispose();
    }
    static deserialize(t, i, s) {
      const r = t.buffer.normal,
        n = i.startLine !== void 0 ? t.registerMarker(i.startLine - (r.baseY + r.cursorY)) : void 0;
      if (!n) return;
      const o = i.promptStartLine !== void 0 ? t.registerMarker(i.promptStartLine - (r.baseY + r.cursorY)) : void 0,
        a = i.endLine !== void 0 ? t.registerMarker(i.endLine - (r.baseY + r.cursorY)) : void 0,
        l = i.executedLine !== void 0 ? t.registerMarker(i.executedLine - (r.baseY + r.cursorY)) : void 0;
      return new sa(t, {
        command: s ? "" : i.command,
        commandLineConfidence: i.commandLineConfidence ?? "low",
        isTrusted: i.isTrusted,
        promptStartMarker: o,
        marker: n,
        startX: i.startX,
        endMarker: a,
        executedMarker: l,
        executedX: i.executedX,
        timestamp: i.timestamp,
        duration: i.duration,
        cwd: i.cwd,
        commandStartLineContent: i.commandStartLineContent,
        exitCode: i.exitCode,
        markProperties: i.markProperties,
        aliases: void 0,
        wasReplayed: !0
      });
    }
    serialize(t) {
      return {
        promptStartLine: this.promptStartMarker?.line,
        startLine: this.marker?.line,
        startX: void 0,
        endLine: this.endMarker?.line,
        executedLine: this.executedMarker?.line,
        executedX: this.executedX,
        command: t ? "" : this.command,
        commandLineConfidence: t ? "low" : this.commandLineConfidence,
        isTrusted: this.isTrusted,
        cwd: this.cwd,
        exitCode: this.exitCode,
        commandStartLineContent: this.commandStartLineContent,
        timestamp: this.timestamp,
        duration: this.duration,
        markProperties: this.markProperties
      };
    }
    extractCommandLine() {
      return Co(this._xterm.buffer.active, this._xterm.cols, this.marker, this.startX, this.executedMarker, this.executedX);
    }
    getOutput() {
      if (!this.executedMarker || !this.endMarker) return;
      const t = this.executedMarker.line,
        i = this.endMarker.line;
      if (t === i) return;
      let s = "",
        r;
      for (let n = t; n < i; n++) {
        if (r = this._xterm.buffer.active.getLine(n), !r) continue;
        const o = (r.isWrapped ? "" : `
`) + r.translateToString(!r.isWrapped);
        s += o;
      }
      return s === "" ? void 0 : s;
    }
    getOutputMatch(t) {
      if (!this.executedMarker || !this.endMarker) return;
      const i = this.endMarker.line;
      if (i === -1) return;
      const s = this._xterm.buffer.active,
        r = Math.max(this.executedMarker.line, 0),
        n = t.lineMatcher,
        o = typeof n == "string" ? 1 : t.length || lu(n),
        a = [];
      let l;
      if (t.anchor === "bottom") for (let c = i - (t.offset || 0); c >= r; c--) {
        let h = c;
        const u = c;
        for (; h >= r && s.getLine(h)?.isWrapped;) h--;
        if (c = h, a.unshift(Mo(s, h, u, this._xterm.cols)), l || (l = a[0].match(n)), a.length >= o) break;
      } else for (let c = r + (t.offset || 0); c < i; c++) {
        const h = c;
        let u = c;
        for (; u + 1 < i && s.getLine(u + 1)?.isWrapped;) u++;
        if (c = u, a.push(Mo(s, h, u, this._xterm.cols)), l || (l = a[a.length - 1].match(n)), a.length >= o) break;
      }
      return l ? {
        regexMatch: l,
        outputLines: a
      } : void 0;
    }
    hasOutput() {
      return !this.executedMarker?.isDisposed && !this.endMarker?.isDisposed && !!(this.executedMarker && this.endMarker && this.executedMarker.line < this.endMarker.line);
    }
    getPromptRowCount() {
      return Oo(this, this._xterm.buffer.active);
    }
    getCommandRowCount() {
      return Uo(this);
    }
  },
  Po = class {
    constructor(e) {
      this._xterm = e;
    }
    dispose() {
      if (this.promptStartMarker?.dispose(), this.commandStartMarker?.dispose(), this.commandLines?.dispose(), this.commandExecutedMarker?.dispose(), this.commandFinishedMarker?.dispose(), this.currentContinuationMarker?.dispose(), this.continuations) for (const e of this.continuations) e.marker.dispose();
    }
    serialize(e) {
      if (this.commandStartMarker) return {
        promptStartLine: this.promptStartMarker?.line,
        startLine: this.commandStartMarker.line,
        startX: this.commandStartX,
        endLine: void 0,
        executedLine: void 0,
        executedX: void 0,
        command: "",
        commandLineConfidence: "low",
        isTrusted: !0,
        cwd: e,
        exitCode: void 0,
        commandStartLineContent: void 0,
        timestamp: 0,
        duration: 0,
        markProperties: void 0
      };
    }
    promoteToFullCommand(e, t, i, s) {
      if (t === void 0 && this.command === void 0 && (this.command = ""), this.command !== void 0 && !this.command.startsWith("\\") || i) return new Ao(this._xterm, {
        command: i ? "" : this.command || "",
        commandLineConfidence: i ? "low" : this.commandLineConfidence || "low",
        isTrusted: !!this.isTrusted,
        promptStartMarker: this.promptStartMarker,
        marker: this.commandStartMarker,
        startX: this.commandStartX,
        endMarker: this.commandFinishedMarker,
        executedMarker: this.commandExecutedMarker,
        executedX: this.commandExecutedX,
        timestamp: Date.now(),
        duration: this.commandDuration || 0,
        cwd: e,
        exitCode: t,
        commandStartLineContent: this.commandStartLineContent,
        markProperties: s
      });
    }
    markExecutedTime() {
      this.commandExecutedTimestamp === void 0 && (this.commandExecutedTimestamp = Date.now());
    }
    markFinishedTime() {
      this.commandDuration === void 0 && this.commandExecutedTimestamp !== void 0 && (this.commandDuration = Date.now() - this.commandExecutedTimestamp);
    }
    extractCommandLine() {
      return Co(this._xterm.buffer.active, this._xterm.cols, this.commandStartMarker, this.commandStartX, this.commandExecutedMarker, this.commandExecutedX);
    }
    getPromptRowCount() {
      return Oo(this, this._xterm.buffer.active);
    }
    getCommandRowCount() {
      return Uo(this);
    }
  };
function Co(e, t, i, s, r, n) {
  if (!i || !r || s === void 0 || n === void 0) return "";
  let o = "";
  for (let a = i.line; a <= r.line; a++) {
    const l = e.getLine(a);
    l && (o += l.translateToString(!0, a === i.line ? s : 0, a === r.line ? n : t));
  }
  return o;
}
function Mo(e, t, i, s) {
  const r = Math.max(2048 / s * 2);
  i = Math.min(i, t + r);
  let n = "";
  for (let o = t; o <= i; o++) {
    const a = e.getLine(o);
    a && (n += a.translateToString(!0, 0, s));
  }
  return n;
}
function lu(e) {
  if (!e.multiline) return 1;
  const t = e.source;
  let i = 1,
    s = t.indexOf("\\n");
  for (; s !== -1;) i++, s = t.indexOf("\\n", s + 1);
  return i;
}
function Oo(e, t) {
  const i = Fi(e) ? e.marker : e.commandStartMarker;
  if (!i || !e.promptStartMarker) return 1;
  let s = 1,
    r = e.promptStartMarker.line;
  for (; r < i.line && (t.getLine(r)?.translateToString(!0) ?? "").length === 0;) r++;
  return s = i.line - r + 1, s;
}
function Uo(e) {
  const t = Fi(e) ? e.marker : e.commandStartMarker,
    i = Fi(e) ? e.executedMarker : e.commandExecutedMarker;
  if (!t || !i) return 1;
  let r = Math.max(i.line, t.line) - t.line + 1;
  return (Fi(e) ? e.executedX : e.commandExecutedX) === 0 && r--, r;
}
function Fi(e) {
  return !!e.hasOutput;
}
p();