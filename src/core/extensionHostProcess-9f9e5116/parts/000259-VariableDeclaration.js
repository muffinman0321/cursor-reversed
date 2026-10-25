var Rx = class extends ZS {
  constructor(e, n, a, r) {
    super(e, a, r), this.initData = n, this._initialCandidates = void 0, this._foundRootPorts = new Map(), this._candidateFindingEnabled = !1, oa && n.remote.isRemote && n.remote.authority && (this._proxy.$setRemoteTunnelService(process.pid), this.setInitialCandidates());
  }
  async $registerCandidateFinder(e) {
    if (e && this._candidateFindingEnabled) return;
    this._candidateFindingEnabled = e;
    let n;
    this._initialCandidates && (n = this._initialCandidates, await this._proxy.$onFoundNewCandidates(this._initialCandidates));
    const a = new PMe();
    let r = 0;
    for (; this._candidateFindingEnabled;) {
      const s = new Date().getTime(),
        o = (await this.findCandidatePorts()).filter(m => Im(m.host) || qo(m.host));
      this.logService.trace(`ForwardedPorts: (ExtHostTunnelService) found candidate ports ${o.map(m => m.port).join(", ")}`);
      const i = new Date().getTime() - s;
      this.logService.trace(`ForwardedPorts: (ExtHostTunnelService) candidate port scan took ${i} ms.`), r++ > 3 && a.update(i), (!n || JSON.stringify(n) !== JSON.stringify(o)) && (n = o, await this._proxy.$onFoundNewCandidates(n));
      const l = this.calculateDelay(a.value);
      this.logService.trace(`ForwardedPorts: (ExtHostTunnelService) next candidate port scan in ${l} ms.`), await new Promise(m => setTimeout(() => m(), l));
    }
  }
  calculateDelay(e) {
    return Math.max(e * 20, 2e3);
  }
  async setInitialCandidates() {
    this._initialCandidates = await this.findCandidatePorts(), this.logService.trace(`ForwardedPorts: (ExtHostTunnelService) Initial candidates found: ${this._initialCandidates.map(e => e.port).join(", ")}`);
  }
  async findCandidatePorts() {
    let e = "",
      n = "";
    try {
      e = await mc.promises.readFile("/proc/net/tcp", "utf8"), n = await mc.promises.readFile("/proc/net/tcp6", "utf8");
    } catch {}
    const a = Edt(e, n),
      r = {},
      s = await Pn.readdir("/proc"),
      o = [];
    for (const u of s) {
      const p = Number(u);
      if (!isNaN(p)) {
        try {
          const _ = ea(A.file("/proc"), u);
          if ((await mc.promises.stat(_.fsPath)).isDirectory()) {
            const v = await mc.promises.readlink(ea(_, "cwd").fsPath),
              R = await mc.promises.readFile(ea(_, "cmdline").fsPath, "utf8");
            o.push({
              pid: p,
              cwd: v,
              cmd: R
            });
          }
        } catch {}
        await this.collectProcessSockets(p, r);
      }
    }
    const i = [],
      l = a.filter(u => {
        const p = r[u.socket];
        return p || i.push(u), p;
      }),
      m = Idt(l, r, o);
    let d;
    if (this.logService.trace(`ForwardedPorts: (ExtHostTunnelService) number of possible root ports ${i.length}`), i.length > 0) {
      const u = await new Promise(p => {
        Tdt("ps -F -A -l | grep root", (_, g, v) => {
          p(g);
        });
      });
      this._foundRootPorts = Adt(i, u, this._foundRootPorts), d = Array.from(this._foundRootPorts.values()), this.logService.trace(`ForwardedPorts: (ExtHostTunnelService) heuristic ports ${d.map(p => p.port).join(", ")}`);
    }
    return m.then(u => d ? u.concat(d) : u);
  }
  async collectProcessSockets(e, n) {
    const a = `/proc/${e}/fd`;
    let r;
    try {
      r = await mc.promises.readdir(a);
    } catch {
      return;
    }
    const s = 64;
    for (let o = 0; o < r.length; o += s) await Promise.all(r.slice(o, o + s).map(async i => {
      try {
        const l = await mc.promises.readlink(`${a}/${i}`),
          m = /^socket:\[(\d+)\]$/.exec(l);
        if (m) {
          const d = parseInt(m[1], 10);
          n[d] = {
            pid: e,
            socket: d
          };
        }
      } catch {}
    }));
  }
  makeManagedTunnelFactory(e) {
    return e.tunnelFactory ? e.tunnelFactory : (Oh.setServerRootPath({
      quality: this.initData.quality,
      commit: this.initData.commit
    }, void 0), async n => {
      const a = new Pue({
        commit: this.initData.commit,
        quality: this.initData.quality,
        logService: this.logService,
        ipcLogger: null,
        remoteSocketFactoryService: {
          _serviceBrand: void 0,
          async connect(s, o, i, l) {
            const m = await e.makeConnection();
            return Ndt.connect(m, o, i, l);
          },
          register() {
            throw new Error("not implemented");
          }
        },
        addressProvider: {
          getAddress() {
            return Promise.resolve({
              connectTo: new pO(0),
              connectionToken: e.connectionToken
            });
          }
        },
        signService: this.signService
      }, "localhost", n.remoteAddress.host || "localhost", n.remoteAddress.port, n.localAddressPort);
      await a.waitForReady();
      const r = new w();
      return {
        localAddress: h9(a.localAddress) ?? a.localAddress,
        remoteAddress: {
          port: a.tunnelRemotePort,
          host: a.tunnelRemoteHost
        },
        onDidDispose: r.event,
        dispose: () => {
          a.dispose(), r.fire(), r.dispose();
        }
      };
    });
  }
};
Rx = J([L(0, ze), L(1, Ea), L(2, en), L(3, ym)], Rx);
var Ndt = class TTe extends KW {
  constructor(n, a, r) {
    super(a, r), this.passing = n;
  }
  static connect(n, a, r, s) {
    const o = new ke(),
      i = {
        onClose: o.add(new w()),
        onData: o.add(new w()),
        onEnd: o.add(new w())
      };
    o.add(n.onDidReceiveMessage(m => i.onData.fire($.wrap(m)))), o.add(n.onDidEnd(() => i.onEnd.fire())), o.add(n.onDidClose(m => i.onClose.fire({
      type: 0,
      error: m,
      hadError: !!m
    })));
    const l = new TTe(n, s, i);
    return l._register(o), WW(l, a, r, s, i);
  }
  get connectionOptions() {
    return this.passing.connectionOptions;
  }
  write(n) {
    this.passing.send(n.buffer);
  }
  closeRemote() {
    this.passing.end();
  }
  async drain() {
    await this.passing.drain?.();
  }
};
T();
import * as cc from "fs";
var Mdt = class extends oD {
  constructor() {
    super(...arguments), this._workspaceStorageLock = null;
  }
  async _getWorkspaceStorageURI(e) {
    const n = await super._getWorkspaceStorageURI(e);
    if (n.scheme !== ue.file) return n;
    if (this._environment.skipWorkspaceStorageLock) return this._logService.info(`Skipping acquiring lock for ${n.fsPath}.`), n;
    const a = n.fsPath;
    let r = 0;
    do {
      let s;
      r === 0 ? s = a : s = /[/\\]$/.test(a) ? `${a.substr(0, a.length - 1)}-${r}` : `${a}-${r}`, await Odt(s);
      const o = dn(s, "vscode.lock"),
        i = await Uue(this._logService, o, !1);
      if (i) return this._workspaceStorageLock = i, process.on("exit", () => {
        i.dispose();
      }), A.file(s);
      r++;
    } while (r < 10);
    return n;
  }
  onWillDeactivateAll() {
    this._workspaceStorageLock?.setWillRelease(6e3);
  }
};
async function Odt(e) {
  try {
    await cc.promises.stat(e);
    return;
  } catch {}
  try {
    await cc.promises.mkdir(e, {
      recursive: !0
    });
  } catch {}
}
var Pdt = 1e3,
  Due = 600 * 1e3,
  bdt = class extends pe {
    constructor(e, n) {
      super(), this.logService = e, this.filename = n, this._timer = this._register(new yF()), this._timer.cancelAndSet(async () => {
        const a = await Sx(e, n);
        (!a || a.pid !== process.pid) && (e.info(`Lock '${n}': The lock was lost unexpectedly.`), this._timer.cancel());
        try {
          await cc.promises.utimes(n, new Date(), new Date());
        } catch (r) {
          e.error(r), e.info(`Lock '${n}': Could not update mtime.`);
        }
      }, Pdt);
    }
    dispose() {
      super.dispose();
      try {
        cc.unlinkSync(this.filename);
      } catch {}
    }
    async setWillRelease(e) {
      this.logService.info(`Lock '${this.filename}': Marking the lockfile as scheduled to be released in ${e} ms.`);
      try {
        const n = {
          pid: process.pid,
          willReleaseAt: Date.now() + e
        };
        await Pn.writeFile(this.filename, JSON.stringify(n), {
          flag: "w"
        });
      } catch (n) {
        this.logService.error(n);
      }
    }
  };
async function Uue(e, n, a) {
  try {
    const s = {
      pid: process.pid,
      willReleaseAt: 0
    };
    await Pn.writeFile(n, JSON.stringify(s), {
      flag: "wx"
    });
  } catch (s) {
    e.error(s);
  }
  const r = await Sx(e, n);
  return !r || r.pid !== process.pid ? a ? (e.info(`Lock '${n}': Could not acquire lock, giving up.`), null) : (e.info(`Lock '${n}': Could not acquire lock, checking if the file is stale.`), Udt(e, n)) : (e.info(`Lock '${n}': Lock acquired.`), new bdt(e, n));
}
async function Sx(e, n) {
  let a;
  try {
    a = await cc.promises.readFile(n);
  } catch (r) {
    return e.error(r), null;
  }
  try {
    return JSON.parse(String(a));
  } catch (r) {
    return e.error(r), null;
  }
}
async function yx(e, n) {
  let a;
  try {
    a = await cc.promises.stat(n);
  } catch (r) {
    return e.error(r), 0;
  }
  return a.mtime.getTime();
}
function Ddt(e) {
  try {
    return process.kill(e, 0), !0;
  } catch {
    return !1;
  }
}
async function Udt(e, n) {
  const a = await Sx(e, n);
  if (!a) return e.info(`Lock '${n}': Could not read pid of lock holder.`), ck(e, n);
  if (a.willReleaseAt) {
    let l = a.willReleaseAt - Date.now();
    if (l < 5e3) {
      for (l > 0 ? e.info(`Lock '${n}': The lockfile is scheduled to be released in ${l} ms.`) : e.info(`Lock '${n}': The lockfile is scheduled to have been released.`); l > 0;) {
        if (await qa(Math.min(100, l)), (await yx(e, n)) === 0) return ck(e, n);
        l = a.willReleaseAt - Date.now();
      }
      return ck(e, n);
    }
  }
  if (!Ddt(a.pid)) return e.info(`Lock '${n}': The pid ${a.pid} appears to be gone.`), ck(e, n);
  const r = await yx(e, n),
    s = Date.now() - r;
  if (s <= Due) return e.info(`Lock '${n}': The lock does not look stale, elapsed: ${s} ms, giving up.`), null;
  e.info(`Lock '${n}': The lock looks stale, waiting for 2s.`), await qa(2e3);
  const o = await yx(e, n),
    i = Date.now() - o;
  return i <= Due ? (e.info(`Lock '${n}': The lock does not look stale, elapsed: ${i} ms, giving up.`), null) : (e.info(`Lock '${n}': The lock looks stale even after waiting for 2s.`), ck(e, n));
}
async function ck(e, n) {
  e.info(`Lock '${n}': Deleting a stale lock.`);
  try {
    await cc.promises.unlink(n);
  } catch {}
  return Uue(e, n, !0);
}
T(), T();
async function wdt(e, n, a, r, s) {
  try {
    const o = await import("@vscode/spdlog");
    o.setFlushOn(0);
    const i = await o.createAsyncRotatingLogger(e, n, a, r);
    return s ? i.clearFormatters() : i.setPattern("%Y-%m-%d %H:%M:%S.%e [%l] %v"), i;
  } catch (o) {
    console.error(o);
  }
  return null;
}
function wue(e, n, a) {
  switch (n) {
    case Xn.Trace:
      e.trace(a);
      break;
    case Xn.Debug:
      e.debug(a);
      break;
    case Xn.Info:
      e.info(a);
      break;
    case Xn.Warning:
      e.warn(a);
      break;
    case Xn.Error:
      e.error(a);
      break;
    case Xn.Off:
      break;
    default:
      throw new Error(`Invalid log level ${n}`);
  }
}
function Lue(e, n) {
  switch (n) {
    case Xn.Trace:
      e.setLevel(0);
      break;
    case Xn.Debug:
      e.setLevel(1);
      break;
    case Xn.Info:
      e.setLevel(2);
      break;
    case Xn.Warning:
      e.setLevel(3);
      break;
    case Xn.Error:
      e.setLevel(4);
      break;
    case Xn.Off:
      e.setLevel(6);
      break;
    default:
      throw new Error(`Invalid log level ${n}`);
  }
}
var Ldt = class extends CM {
    constructor(e, n, a, r, s) {
      super(), this.buffer = [], this.setLevel(s), this._loggerCreationPromise = this._createSpdLogLogger(e, n, a, r), this._register(this.onDidChangeLogLevel(o => {
        this._logger && Lue(this._logger, o);
      }));
    }
    async _createSpdLogLogger(e, n, a, r) {
      const s = a ? 6 : 1,
        o = 30 / s * Z8.MB,
        i = await wdt(e, n, o, s, r);
      if (i) {
        this._logger = i, Lue(this._logger, this.getLevel());
        for (const {
          level: l,
          message: m
        } of this.buffer) wue(this._logger, l, m);
        this.buffer = [];
      }
    }
    log(e, n) {
      this._logger ? wue(this._logger, e, n) : this.getLevel() <= e && this.buffer.push({
        level: e,
        message: n
      });
    }
    flush() {
      this._logger ? this.flushLogger() : this._loggerCreationPromise.then(() => this.flushLogger());
    }
    dispose() {
      this._logger ? this.disposeLogger() : this._loggerCreationPromise.then(() => this.disposeLogger()), super.dispose();
    }
    flushLogger() {
      this._logger && this._logger.flush();
    }
    disposeLogger() {
      this._logger && (this._logger.drop(), this._logger = void 0);
    }
  },
  Gdt = class extends v1 {
    doCreateLogger(e, n, a) {
      return e.scheme === ue.file ? new Ldt(a?.name || qn(), e.fsPath, !a?.donotRotate, !!a?.donotUseFormatters, n) : super.doCreateLogger(e, n, a);
    }
    registerLogger(e) {
      super.registerLogger(e), this._proxy.$registerLogger(e);
    }
    deregisterLogger(e) {
      super.deregisterLogger(e), this._proxy.$deregisterLogger(e);
    }
  };
T();
import { homedir as xdt } from "os";
var Bdt = class extends l1 {
  homeDir() {
    return xdt();
  }
};
T(), T();
var Fdt = class extends pe {
    get vscodeService() {
      return this;
    }
    get isDisposed() {
      return this._store.isDisposed;
    }
    constructor(e, n = []) {
      super(), this.logger = new MCe([e, ...n]), e.isDisposed || this._register(e.onDidChangeLogLevel(a => this.setLevel(a)));
    }
    get onDidChangeLogLevel() {
      return this.logger.onDidChangeLogLevel;
    }
    setLevel(e) {
      this.logger.setLevel(e);
    }
    getLevel() {
      return this.logger.getLevel();
    }
    trace(e, ...n) {
      this.logger.trace(e, ...n);
    }
    debug(e, ...n) {
      this.logger.debug(e, ...n);
    }
    info(e, ...n) {
      this.logger.info(e, ...n);
    }
    warn(e, ...n) {
      this.logger.warn(e, ...n);
    }
    error(e, ...n) {
      this.logger.error(e, ...n);
    }
    flush() {
      this.logger.flush();
    }
  },
  Cx = class extends Fdt {
    constructor(e, n, a) {
      const r = a.remote.isRemote ? "remoteexthost" : e ? "workerexthost" : "exthost",
        s = a.remote.isRemote ? h(2921, null) : h(e ? 2922 : 2923, null);
      super(n.createLogger(r, {
        name: s
      }));
    }
  };
Cx = J([L(1, Zc), L(2, Ea)], Cx), T();
import { spawn as qdt } from "child_process";
import { readFile as Hdt } from "fs/promises";
import { homedir as Gue } from "os";
T();
function Vdt(e) {
  const n = new Map(),
    r = e.replace(/\r\n?/g, `
`).split(`
`);
  for (let i of r) {
    if (i = i.trim(), !i || i.startsWith("#")) continue;
    const [l, m] = s(i);
    l && n.set(l, m);
  }
  return n;
  function s(i) {
    i.startsWith("export ") && (i = i.substring(7).trim());
    const l = o(i, p => p === "=" || p === ":");
    if (l === -1) return [null, null];
    const m = i.substring(0, l).trim();
    let d = i.substring(l + 1).trim();
    const u = o(d, p => p === "#");
    if (u !== -1 && (d = d.substring(0, u).trim()), d.length >= 2) {
      const p = d[0],
        _ = d[d.length - 1];
      (p === '"' && _ === '"' || p === "'" && _ === "'" || p === "`" && _ === "`") && (d = d.substring(1, d.length - 1), p === '"' && (d = d.replace(/\\n/g, `
`).replace(/\\r/g, "\r")));
    }
    return [m, d];
  }
  function o(i, l) {
    let m = !1,
      d = "";
    for (let u = 0; u < i.length; u++) {
      const p = i[u];
      if (m) p === d && i[u - 1] !== "\\" && (m = !1);else if (p === '"' || p === "'" || p === "`") m = !0, d = p;else if (l(p)) return u;
    }
    return -1;
  }
}
T();
import { Transform as Wdt } from "stream";
var xue = class extends Wdt {
    constructor(e) {
      if (super(), typeof e == "number") this.splitter = e, this.spitterLen = 1;else {
        const n = Buffer.isBuffer(e) ? e : Buffer.from(e);
        this.splitter = n.length === 1 ? n[0] : n, this.spitterLen = n.length;
      }
    }
    _transform(e, n, a) {
      this.buffer ? this.buffer = Buffer.concat([this.buffer, e]) : this.buffer = e;
      let r = 0;
      for (; r < this.buffer.length;) {
        const s = typeof this.splitter == "number" ? this.buffer.indexOf(this.splitter, r) : oF(this.buffer, this.splitter, r);
        if (s === -1) break;
        this.push(this.buffer.slice(r, s + this.spitterLen)), r = s + this.spitterLen;
      }
      this.buffer = r === this.buffer.length ? void 0 : this.buffer.slice(r), a();
    }
    _flush(e) {
      this.buffer && this.push(this.buffer), e();
    }
  },
  Ix = class extends R1 {
    constructor(e) {
      super(e), this.nodeServers = new Map();
    }
    _startMcp(e, n) {
      n.type === 1 ? this.startNodeMpc(e, n) : super._startMcp(e, n);
    }
    $stopMcp(e) {
      const n = this.nodeServers.get(e);
      n ? (n.abortCtrl.abort(), this.nodeServers.delete(e)) : super.$stopMcp(e);
    }
    $sendMessage(e, n) {
      const a = this.nodeServers.get(e);
      a ? a.child.stdin.write(n + `
`) : super.$sendMessage(e, n);
    }
    async startNodeMpc(e, n) {
      const a = i => this._proxy.$onDidChangeState(e, {
          state: Tr.Kind.Error,
          message: typeof i == "string" ? i : i.message
        }),
        r = {
          ...process.env
        };
      if (n.envFile) try {
        for (const [i, l] of Vdt(await Hdt(n.envFile, "utf-8"))) r[i] = l;
      } catch (i) {
        a(`Failed to read envFile '${n.envFile}': ${i.message}`);
        return;
      }
      for (const [i, l] of Object.entries(n.env)) r[i] = l === null ? void 0 : String(l);
      const s = new AbortController();
      let o;
      try {
        const i = n.cwd ? A.revive(n.cwd).fsPath : Gue(),
          {
            executable: l,
            args: m,
            shell: d
          } = await $dt(n.command, n.args, i, r);
        this._proxy.$onDidPublishLog(e, Xn.Debug, `Server command line: ${l} ${m.join(" ")}`), o = qdt(l, m, {
          stdio: "pipe",
          cwd: n.cwd ? A.revive(n.cwd).fsPath : Gue(),
          signal: s.signal,
          env: r,
          shell: d
        });
      } catch (i) {
        a(i), s.abort();
        return;
      }
      this._proxy.$onDidChangeState(e, {
        state: Tr.Kind.Starting
      }), o.stdout.pipe(new xue(`
`)).on("data", i => this._proxy.$onDidReceiveMessage(e, i.toString())), o.stdin.on("error", a), o.stdout.on("error", a), o.stderr.pipe(new xue(`
`)).on("data", i => this._proxy.$onDidPublishLog(e, Xn.Warning, `[server stderr] ${i.toString().trimEnd()}`)), o.on("spawn", () => this._proxy.$onDidChangeState(e, {
        state: Tr.Kind.Running
      })), o.on("error", i => {
        s.signal.aborted ? this._proxy.$onDidChangeState(e, {
          state: Tr.Kind.Stopped
        }) : a(i);
      }), o.on("exit", i => i === 0 || s.signal.aborted ? this._proxy.$onDidChangeState(e, {
        state: Tr.Kind.Stopped
      }) : this._proxy.$onDidChangeState(e, {
        state: Tr.Kind.Error,
        message: `Process exited with code ${i}`
      })), this.nodeServers.set(e, {
        abortCtrl: s,
        child: o
      });
    }
  };
Ix = J([L(0, ze)], Ix);
var Kdt = /\.(bat|cmd)$/i,
  $dt = async (e, n, a, r) => {
    if (process.platform !== "win32") return {
      executable: e,
      args: n,
      shell: !1
    };
    const s = await A1(e, a, void 0, r);
    if (s && Kdt.test(s)) {
      const o = i => i.includes(" ") ? `"${i}"` : i;
      return {
        executable: o(s),
        args: n.map(o),
        shell: !0
      };
    }
    return {
      executable: e,
      args: n,
      shell: !1
    };
  };
T();
var zdt = class {
  onProcessSpawned(e) {
    global._cursor_onProcessSpawned && global._cursor_onProcessSpawned(e);
  }
};
T(), T(), T(), T();
function Ax(e) {
  const n = e || process.env,
    {
      ELECTRON_RUN_AS_NODE: a,
      ...r
    } = n;
  return r;
}
var Ydt = ["SSH_AUTH_SOCK", "DBUS_SESSION_BUS_ADDRESS", "XDG_RUNTIME_DIR", "WAYLAND_DISPLAY"];
function Bue(e) {
  const n = {
    ...e
  };
  for (const a of Ydt) delete n[a];
  return n;
}
T(), T(), T();
import { monitorEventLoopDelay as jdt, performance as Xdt } from "node:perf_hooks";
var Nx = {
    eventLoopDelayP95Ms: 0,
    eventLoopUtilization: 0
  },
  Jdt = {
    monitorEventLoopDelay: jdt,
    eventLoopUtilization: () => Xdt.eventLoopUtilization(),
    now: () => Date.now()
  },
  ju,
  Mx = 0;
function Qdt() {
  Mx++, ju === void 0 && (ju = new Zdt());
  const e = ju;
  let n = !1;
  return {
    isUnderPressure: () => e.isUnderPressure(),
    formatSuppressionSection: () => e.formatSuppressionSection(),
    dispose: () => {
      n || (n = !0, Mx--, Mx === 0 && ju !== void 0 && (ju.dispose(), ju = void 0));
    }
  };
}
var Zdt = class {
    constructor(e = Jdt) {
      this.deps = e, this.lastEventLoopUtilization = this.deps.eventLoopUtilization(), this.eventLoopMonitor = this.deps.monitorEventLoopDelay({
        resolution: 20
      }), this.lastEventLoopUtilization = this.deps.eventLoopUtilization(), this.eventLoopMonitor.enable(), this.sample(), this.sampleTimer = setInterval(() => {
        this.sample();
      }, 250), this.sampleTimer.unref?.();
    }
    eventLoopMonitor;
    sampleTimer;
    lastEventLoopUtilization;
    latestSnapshot = Nx;
    dispose() {
      this.sampleTimer !== void 0 && (clearInterval(this.sampleTimer), this.sampleTimer = void 0, this.eventLoopMonitor.disable(), this.latestSnapshot = Nx, this.lastEventLoopUtilization = this.deps.eventLoopUtilization());
    }
    isUnderPressure() {
      return this.latestSnapshot.eventLoopDelayP95Ms >= 50 || this.latestSnapshot.eventLoopUtilization >= .7;
    }
    formatSuppressionSection() {
      const e = this.latestSnapshot,
        n = [`event loop delay p95 ${e.eventLoopDelayP95Ms.toFixed(1)}ms (threshold 50ms)`, `event loop utilization ${(e.eventLoopUtilization * 100).toFixed(1)}% (threshold ${(.7 * 100).toFixed(1)}%)`].join(", "),
        a = this.getPressureTriggerReasons(e);
      return `event loop pressure gate enabled; ${a.length > 0 ? `event loop under pressure (${a.join(", ")})` : "event loop not under pressure"}; event loop metrics: ${n}`;
    }
    getPressureTriggerReasons(e) {
      const n = [];
      return e.eventLoopDelayP95Ms >= 50 && n.push(`event loop delay p95 ${e.eventLoopDelayP95Ms.toFixed(1)}ms >= 50ms`), e.eventLoopUtilization >= .7 && n.push(`event loop utilization ${(e.eventLoopUtilization * 100).toFixed(1)}% >= ${(.7 * 100).toFixed(1)}%`), n;
    }
    sample() {
      const e = this.deps.now();
      if (!Number.isFinite(e)) {
        this.latestSnapshot = Nx;
        return;
      }
      this.latestSnapshot = {
        eventLoopDelayP95Ms: this.computeEventLoopDelayP95Ms(),
        eventLoopUtilization: this.computeEventLoopUtilization()
      };
    }
    computeEventLoopDelayP95Ms() {
      const e = this.eventLoopMonitor.percentile(95);
      if (this.eventLoopMonitor.reset(), !Number.isFinite(e)) return 0;
      const n = e / 1e6;
      return Math.max(0, n - 20);
    }
    computeEventLoopUtilization() {
      const e = this.deps.eventLoopUtilization(),
        n = e.active - this.lastEventLoopUtilization.active,
        a = e.idle - this.lastEventLoopUtilization.idle,
        r = n + a;
      return this.lastEventLoopUtilization = e, r <= 0 || !Number.isFinite(r) ? 0 : n / r;
    }
  },
  bI = {
    windowMs: 6e4,
    minimumThresholdCharsPerSecond: 64 * 1024,
    thresholdCharsPerSecondWithoutPressure: 2 * 1024 * 1024,
    minChars: 256 * 1024
  },
  dc = 1e3,
  eut = class {
    bucketChars;
    bucketStarts;
    totalChars = 0;
    outputSuppressed = !1;
    noticeSent = !1;
    windowMs;
    minimumThresholdCharsPerSecond;
    thresholdCharsPerSecondWithoutPressure;
    minChars;
    eventLoopPressureTracker;
    disposed = !1;
    constructor(e) {
      this.windowMs = e?.windowMs ?? bI.windowMs, this.minimumThresholdCharsPerSecond = e?.minimumThresholdCharsPerSecond ?? bI.minimumThresholdCharsPerSecond, this.thresholdCharsPerSecondWithoutPressure = e?.thresholdCharsPerSecondWithoutPressure ?? bI.thresholdCharsPerSecondWithoutPressure, this.minChars = e?.minChars ?? bI.minChars, this.eventLoopPressureTracker = e?.eventLoopPressureTracker;
      const n = Math.ceil(this.windowMs / dc) + 1;
      this.bucketChars = new Uint32Array(n), this.bucketStarts = new Float64Array(n);
    }
    record(e, n = Date.now()) {
      if (this.disposed) return {
        shouldForward: !this.outputSuppressed,
        noticeJustTriggered: !1,
        charsPerSecond: 0,
        thresholdCharsPerSecond: this.minimumThresholdCharsPerSecond
      };
      this.recordChars(e, n);
      const a = this.getEventLoopPressureTracker().isUnderPressure(),
        r = this.getCharsInWindow(n),
        s = this.getAverageCharsPerSecond(n),
        o = this.getPeakBucketCharsPerSecond(n),
        i = Math.max(s, o),
        l = r >= this.minChars,
        m = l && i >= this.thresholdCharsPerSecondWithoutPressure,
        d = l && a && s >= this.minimumThresholdCharsPerSecond,
        u = m ? this.thresholdCharsPerSecondWithoutPressure : a ? this.minimumThresholdCharsPerSecond : this.thresholdCharsPerSecondWithoutPressure,
        p = m ? i : s;
      !this.outputSuppressed && (m || d) && (this.outputSuppressed = !0);
      const _ = this.outputSuppressed && !this.noticeSent;
      return _ && (this.noticeSent = !0, console.warn("[OutputSuppressionController] Suppressing shell output:", nut({
        charsInWindow: r,
        charsPerSecond: p,
        minChars: this.minChars,
        triggeredThresholdCharsPerSecond: u,
        suppressWithoutPressure: m,
        eventLoopPressureTracker: this.getEventLoopPressureTracker()
      }))), {
        shouldForward: !this.outputSuppressed,
        noticeJustTriggered: _,
        charsPerSecond: p,
        thresholdCharsPerSecond: u
      };
    }
    reset() {
      this.disposed || (this.bucketChars.fill(0), this.bucketStarts.fill(0), this.totalChars = 0, this.outputSuppressed = !1, this.noticeSent = !1);
    }
    dispose() {
      this.disposed || (this.disposed = !0, this.eventLoopPressureTracker?.dispose(), this.eventLoopPressureTracker = void 0);
    }
    getEventLoopPressureTracker() {
      return this.eventLoopPressureTracker === void 0 && (this.eventLoopPressureTracker = Qdt()), this.eventLoopPressureTracker;
    }
    recordChars(e, n) {
      if (this.prune(n), e <= 0) return;
      const a = Math.floor(n / dc) * dc,
        r = Math.floor(a / dc) % this.bucketChars.length;
      this.bucketStarts[r] !== a && (this.totalChars -= this.bucketChars[r], this.bucketStarts[r] = a, this.bucketChars[r] = 0), this.bucketChars[r] += e, this.totalChars += e;
    }
    getAverageCharsPerSecond(e) {
      if (this.prune(e), this.totalChars === 0) return 0;
      const n = e - this.windowMs;
      let a = e;
      for (let s = 0; s < this.bucketStarts.length; s++) this.bucketChars[s] > 0 && this.bucketStarts[s] >= n && (a = Math.min(a, this.bucketStarts[s]));
      const r = Math.max(dc, Math.min(this.windowMs, e - a + dc));
      return this.totalChars / (r / 1e3);
    }
    getPeakBucketCharsPerSecond(e) {
      this.prune(e);
      const n = e - this.windowMs;
      let a = 0;
      for (let r = 0; r < this.bucketChars.length; r++) this.bucketStarts[r] >= n && (a = Math.max(a, this.bucketChars[r]));
      return a / (dc / 1e3);
    }
    getCharsInWindow(e) {
      return this.prune(e), this.totalChars;
    }
    prune(e) {
      const n = e - this.windowMs;
      for (let a = 0; a < this.bucketStarts.length; a++) this.bucketStarts[a] !== 0 && this.bucketStarts[a] < n && (this.totalChars -= this.bucketChars[a], this.bucketStarts[a] = 0, this.bucketChars[a] = 0);
    }
  };
function nut(e) {
  const a = `volume thresholds met (${[`output volume ${e.charsInWindow} chars in window >= min ${e.minChars}`, `output rate ${Math.round(e.charsPerSecond)} chars/s >= threshold ${e.triggeredThresholdCharsPerSecond} chars/s`].join("; ")})`,
    r = e.suppressWithoutPressure ? "event loop pressure gate bypassed due to extreme output rate" : e.eventLoopPressureTracker.formatSuppressionSection();
  return `${a}; ${r}`;
}
T();
import { delimiter as Fue, dirname as aut, isAbsolute as tut } from "node:path";
var uc;
function rut(e) {
  if (!e) throw new Error("configureRipgrepPath: path must not be empty");
  uc = e;
}
function que(e) {
  const n = Object.keys(e).filter(a => a.toLowerCase() === "path");
  if (n.length !== 0) return process.platform === "win32" ? n.find(a => a === "Path") ?? n[0] : n.find(a => a === "PATH") ?? n[0];
}
function sut(e) {
  const n = que(e);
  return n !== void 0 ? e[n] ?? "" : "";
}
function out(e, n) {
  const a = que(e) ?? (process.platform === "win32" ? "Path" : "PATH"),
    r = {
      ...e
    };
  for (const s of Object.keys(r)) s !== a && s.toLowerCase() === "path" && delete r[s];
  return r[a] = n, r;
}
function iut(e, n) {
  const a = aut(n);
  if (!a || a === ".") return e;
  const r = sut(e).split(Fue).filter(Boolean),
    s = [a, ...r.filter(o => o !== a)].join(Fue);
  return out(e, s);
}
function Hue(e) {
  return !uc || !tut(uc) ? e : {
    ...iut(e, uc),
    CURSOR_RIPGREP_PATH: uc
  };
}
function Vue() {
  if (!uc) throw new Error("Ripgrep path not configured. Call configureRipgrepPath() at startup.");
  return uc;
}
T();
var lut = process.platform === "win32";
function Ox(e) {
  return lut ? !1 : !!e?.SUDO_ASKPASS;
}
var mut = "alias sudo='sudo -A'";
function Px(e) {
  return Ox(e) ? `${mut}; ` : "";
}
function Wue(e) {
  const n = [];
  let a = 0;
  for (; a < e.length;) {
    const r = a === 0 || e.slice(Math.max(0, a - 2), a) === "&&" || e.slice(Math.max(0, a - 2), a) === "||" || e[a - 1] === "|" || e[a - 1] === ";",
      s = Math.max(0, a - 10),
      o = e.slice(s, a),
      i = /(?:&&|\|\||[|;])\s*$/.test(o) || a === 0 && /^\s*$/.test(o);
    if ((r || i) && e.slice(a, a + 4) === "sudo") {
      const l = a + 4;
      if (l >= e.length || /\s/.test(e[l])) {
        let m = l;
        for (; m < e.length && /\s/.test(e[m]);) m++;
        let d = !1;
        if (m < e.length && e[m] === "-") {
          let u = m + 1;
          for (; u < e.length && /[^\s]/.test(e[u]);) u++;
          const p = e.slice(m, u);
          d = /^-[a-zA-Z]*A[a-zA-Z]*$/.test(p);
        }
        d ? (n.push("sudo"), a = l) : (n.push("sudo -A"), a = l);
        continue;
      }
    }
    n.push(e[a]), a++;
  }
  return n.join("");
}
T(), T();
import { randomBytes as cut } from "node:crypto";
import { lstatSync as dut, mkdirSync as uut } from "node:fs";
import { tmpdir as Kue } from "node:os";
import { join as Fn, resolve as put } from "node:path";
var _ut = "cursor-sandbox-cache";
function Tut() {
  return cut(16).toString("hex");
}
var bx;
function gut() {
  return bx || (bx = Tut()), bx;
}
function kut(e, n) {
  const a = dut(e);
  return a.isDirectory() && a.uid === n && (a.mode & 18) === 0;
}
function vut(e) {
  try {
    uut(e, {
      mode: 448
    });
  } catch (n) {
    if (n.code !== "EEXIST") throw n;
  }
}
function hut(e) {
  return fut(e, {
    create: !0
  });
}
function fut(e, {
  create: n
}) {
  const a = process.getuid?.();
  if (a === void 0) return;
  const r = Fn(Kue(), `cursor-sandbox-${BFe(put(e))}`);
  try {
    for (const s of [r, Fn(r, "tmp")]) if (n && vut(s), !kut(s, a)) return;
    return r;
  } catch {
    return;
  }
}
var Dx = 'builtin eval "${__CURSOR_SANDBOX_TEMP_RESTORE:-}" 2>/dev/null; ';
function Eut(e) {
  const n = Fn(e, "tmp");
  return {
    TMPDIR: n,
    TMP: n,
    TEMP: n,
    TMPPREFIX: Fn(n, "sh-")
  };
}
function Ux(e = Fn(Kue(), _ut, gut())) {
  return {
    NPM_CONFIG_CACHE: Fn(e, "npm"),
    PNPM_STORE_PATH: Fn(e, "pnpm-store"),
    GOCACHE: Fn(e, "go-build"),
    GOMODCACHE: Fn(e, "go-mod"),
    CARGO_TARGET_DIR: Fn(e, "cargo-target"),
    PIP_CACHE_DIR: Fn(e, "pip"),
    UV_CACHE_DIR: Fn(e, "uv"),
    BUN_INSTALL_CACHE_DIR: Fn(e, "bun"),
    YARN_CACHE_FOLDER: Fn(e, "yarn"),
    npm_config_devdir: Fn(e, "node-gyp"),
    PLAYWRIGHT_BROWSERS_PATH: Fn(e, "playwright"),
    PUPPETEER_CACHE_DIR: Fn(e, "puppeteer"),
    TURBO_CACHE_DIR: Fn(e, "turbo"),
    GRADLE_USER_HOME: Fn(e, "gradle"),
    CONDA_PKGS_DIRS: Fn(e, "conda"),
    POETRY_CACHE_DIR: Fn(e, "poetry"),
    GEM_SPEC_CACHE: Fn(e, "gem-specs"),
    BUNDLE_PATH: Fn(e, "bundle"),
    COMPOSER_HOME: Fn(e, "composer"),
    HOMEBREW_CACHE: Fn(e, "homebrew"),
    CYPRESS_CACHE_FOLDER: Fn(e, "cypress"),
    NX_CACHE_DIRECTORY: Fn(e, "nx"),
    NUGET_PACKAGES: Fn(e, "nuget"),
    CCACHE_DIR: Fn(e, "ccache"),
    CP_HOME_DIR: Fn(e, "cocoapods")
  };
}
T();
import { existsSync as Rut, lstatSync as $ue, statSync as zue } from "node:fs";
import "node:fs/promises";
import Yue from "node:os";
import { join as jue } from "node:path";