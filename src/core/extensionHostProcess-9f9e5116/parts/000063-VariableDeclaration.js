var R9 = class extends pe {
  constructor(e, n, a, r, s) {
    super(), this._initData = n, this._logService = a, this._signService = r, this._socketProvider = s, this._sockets = new Map(), this._servers = new Map(), this._tunnelHandshakeLimiter = this._register(new wh(f3e)), this._proxy = e.getProxy(Te.MainThreadSocketConsumer);
  }
  async createTcpConnection(e) {
    const n = await this._socketProvider.tryCreateDirectConnection(e);
    if (n) return n;
    const a = qn();
    await this._proxy.$openSocket(a, e.host, e.port, e.tls);
    const r = new A3e(a, this._proxy);
    return this._sockets.set(a, r), r;
  }
  $notifySocketData(e, n) {
    this._sockets.get(e)?.fireData(n.buffer);
  }
  $notifySocketClose(e, n) {
    const a = this._sockets.get(e);
    a && (a.fireClose(N3e(n)), a.dispose(), this._sockets.delete(e));
  }
  async createTcpServer(e, n) {
    const a = await this._socketProvider.tryCreateDirectServer(e, n);
    if (a) return a;
    const r = qn(),
      s = await this._proxy.$createServer(r, e, n),
      o = new M3e(r, s.localPort, this._proxy);
    return this._servers.set(r, o), o;
  }
  createSocketConsumerTunnelFactory(e, n, a) {
    Oh.setServerRootPath({
      quality: this._initData.quality,
      commit: this._initData.commit
    }, void 0);
    const r = {
      commit: this._initData.commit,
      quality: this._initData.quality,
      logService: this._logService,
      ipcLogger: null,
      remoteSocketFactoryService: {
        _serviceBrand: void 0,
        connect(s, o, i, l) {
          return R3e(E3e, async () => {
            const m = await e();
            return I3e.connect(m, o, i, l);
          });
        },
        register() {
          throw new Error("not implemented");
        }
      },
      addressProvider: {
        getAddress() {
          return Promise.resolve({
            connectTo: new pO(0),
            connectionToken: n
          });
        }
      },
      signService: this._signService
    };
    return async s => {
      const o = s.remoteAddress.host || "localhost",
        i = s.remoteAddress.port,
        l = "127.0.0.1",
        m = s.localAddressPort ?? i;
      let d;
      try {
        d = await this.createTcpServer(l, m);
      } catch (I) {
        if (m === 0 || !y3e(I)) throw I;
        this._logService.trace(`ForwardedPorts: (ExtHostSocketConsumer) ${l}:${m} in use, binding an ephemeral port`), d = await this.createTcpServer(l, 0);
      }
      const u = d.localPort;
      this._logService.trace(`ForwardedPorts: (ExtHostSocketConsumer) TCP server created on ${l}:${u} for ${o}:${i}`);
      const p = new Er(),
        _ = new Map();
      let g = !1,
        v;
      const R = I => {
          g || I === v || (v = I, this._proxy.$setTunnelConnectionError(o, i, I));
        },
        E = new ke();
      E.add(d.onDidAccept(async ({
        connectionId: I
      }) => {
        _.set(I, []);
        try {
          const M = await this._tunnelHandshakeLimiter.queue(async () => {
              if (!_.has(I)) throw new Error("Local connection closed before remote tunnel handshake started");
              try {
                const H = await LV(r, o, i);
                return R(void 0), H;
              } catch (H) {
                throw R(S3e(H, a)), H;
              }
            }),
            N = M.getSocket(),
            U = M.readEntireBuffer();
          if (M.dispose(), U.byteLength > 0 && d.write(I, U.buffer), !_.has(I)) {
            N.end(), N.dispose();
            return;
          }
          const B = new C3e(N);
          p.set(I, B);
          const q = _.get(I);
          if (_.delete(I), q) for (const H of q) N.write($.wrap(H));
          B.listeners.add(N.onData(H => {
            d.write(I, H.buffer);
          })), B.listeners.add(N.onClose(() => {
            p.deleteAndDispose(I), d.closeConnection(I);
          })), B.listeners.add(N.onEnd(() => {
            p.deleteAndDispose(I), d.closeConnection(I);
          }));
        } catch (M) {
          this._logService.error("ForwardedPorts: (ExtHostSocketConsumer) failed to connect tunnel", M), _.delete(I), d.closeConnection(I);
        }
      })), E.add(d.onDidReceiveData(({
        connectionId: I,
        data: M
      }) => {
        const N = p.get(I);
        N ? N.socket.write($.wrap(new Uint8Array(M))) : _.get(I)?.push(new Uint8Array(M));
      })), E.add(d.onDidCloseConnection(({
        connectionId: I
      }) => {
        p.deleteAndDispose(I), _.delete(I);
      }));
      const S = new w(),
        C = h9(`${l}:${u}`) ?? `${l}:${u}`;
      return {
        remoteAddress: {
          port: i,
          host: o
        },
        localAddress: C,
        onDidDispose: S.event,
        dispose: () => {
          p.dispose(), _.clear(), d.close(), E.dispose(), R(void 0), g = !0, S.fire(), S.dispose();
        }
      };
    };
  }
  $notifyServerAccept(e, n) {
    this._servers.get(e)?.fireAccept(n);
  }
  $notifyServerConnectionData(e, n, a) {
    this._servers.get(e)?.fireConnectionData(n, a.buffer);
  }
  $notifyServerConnectionClose(e, n, a) {
    this._servers.get(e)?.fireConnectionClose(n, a);
  }
};
R9 = J([L(0, ze), L(1, Ea), L(2, en), L(3, ym), L(4, g9)], R9);
var C3e = class {
    constructor(e) {
      this.socket = e, this.listeners = new ke();
    }
    dispose() {
      this.listeners.dispose(), this.socket.end(), this.socket.dispose();
    }
  },
  I3e = class F_e extends KW {
    constructor(n, a, r) {
      super(a, r), this._passing = n;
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
      const l = new F_e(n, s, i);
      return l._register(o), WW(l, a, r, s, i);
    }
    get connectionOptions() {
      return this._passing.connectionOptions;
    }
    write(n) {
      this._passing.send(n.buffer);
    }
    closeRemote() {
      this._passing.end();
    }
  },
  A3e = class {
    constructor(e, n) {
      this._socketId = e, this._proxy = n, this._onDidReceiveData = new w(), this.onDidReceiveData = this._onDidReceiveData.event, this._onDidClose = new w(), this.onDidClose = this._onDidClose.event, this._disposed = !1;
    }
    send(e) {
      this._disposed || this._proxy.$notifyWriteSocket(this._socketId, $.wrap(e));
    }
    close() {
      this._disposed || this._proxy.$closeSocket(this._socketId);
    }
    fireData(e) {
      this._onDidReceiveData.fire(e);
    }
    fireClose(e) {
      this._onDidClose.fire(e);
    }
    dispose() {
      this._disposed || (this._disposed = !0, this._onDidReceiveData.dispose(), this._onDidClose.dispose());
    }
  };
function N3e(e) {
  if (!e) return;
  const n = new Error(e.message);
  return e.code && (n.code = e.code), n;
}
var M3e = class {
  constructor(e, n, a) {
    this._serverId = e, this.localPort = n, this._proxy = a, this._onDidAccept = new w(), this.onDidAccept = this._onDidAccept.event, this._onDidReceiveData = new w(), this.onDidReceiveData = this._onDidReceiveData.event, this._onDidCloseConnection = new w(), this.onDidCloseConnection = this._onDidCloseConnection.event;
  }
  write(e, n) {
    this._proxy.$notifyWriteServerConnection(this._serverId, e, $.wrap(n));
  }
  closeConnection(e) {
    this._proxy.$closeServerConnection(this._serverId, e);
  }
  close(e) {
    this._proxy.$closeServer(this._serverId, e);
  }
  fireAccept(e) {
    this._onDidAccept.fire({
      connectionId: e
    });
  }
  fireConnectionData(e, n) {
    this._onDidReceiveData.fire({
      connectionId: e,
      data: n
    });
  }
  fireConnectionClose(e, n) {
    this._onDidCloseConnection.fire({
      connectionId: e,
      error: n
    });
  }
};
T();
var QW = _e("IExtHostCheckoutProvider"),
  S9 = class extends pe {
    constructor(e) {
      super(), this._checkoutProvider = new tr(), this._proxy = e.getProxy(Te.MainThreadCheckoutProvider);
    }
    registerCheckoutProvider(e) {
      const n = this._checkoutProvider.set(e);
      return this._proxy.$registerCheckoutProvider(), de(() => {
        n.dispose(), this._proxy.$unregisterCheckoutProvider();
      });
    }
    async $warmCheckoutBranch(e, n) {
      await (await nn(this._checkoutProvider)).warmCheckoutBranch(e, n);
    }
    async $checkoutBranch(e, n, a, r) {
      const s = await nn(this._checkoutProvider),
        o = {
          resolveConflict: () => this._proxy.$resolveCheckoutConflict(n),
          onNoConflictDetected: () => this._proxy.$notifyCheckoutNoConflict(n)
        };
      await s.checkoutBranch(o, e, a, r);
    }
    async $ensureCurrentBranchPushed(e, n) {
      await (await nn(this._checkoutProvider)).ensureCurrentBranchPushed(e, n);
    }
    async $snapshotAndPushCurrentBranch(e, n) {
      return (await nn(this._checkoutProvider)).snapshotAndPushCurrentBranch(e, n);
    }
    async $hasDirtyWorkingTree(e) {
      return (await nn(this._checkoutProvider)).hasDirtyWorkingTree(e);
    }
  };
S9 = J([L(0, ze)], S9), $e(MD, ND, 1), $e(Zc, v1, 1), $e(PT, HD, 1), $e(Mr, yP, 0), $e(GW, d9, 0), $e(er, Zb, 0), $e(RT, nr, 0), $e(su, UD, 0), $e(m1, wD, 0), $e(TW, Xi, 0), $e(Am, DD, 0), $e(OD, PD, 0), $e(Hd, BMe, 0), $e(_W, qD, 1), $e(m9, k1, 0), $e(rD, uV, 0), $e(i9, o9, 0), $e(js, cD, 0), $e(u9, p9, 0), $e(QS, ZS, 0), $e(LW, wT, 0), $e(_r, $i, 0), $e(yD, HV, 0), $e(Bi, _R, 0), $e(Nm, l1, 0), $e(FW, _9, 0), $e(E1, R1, 0), $e(g9, k9, 0), $e(JW, R9, 0), $e(QW, S9, 0), T(), T();
var y9 = class extends n1 {
  constructor(e, n) {
    super(!0, e, n);
  }
  createTerminal(e, n, a) {
    return this.createTerminalFromOptions({
      name: e,
      shellPath: n,
      shellArgs: a
    });
  }
  createTerminalFromOptions(e, n) {
    const a = new mD(this._proxy, qn(), e, e.name);
    return this._terminals.push(a), a.create(e, this._serializeParentTerminal(e, n)), a.value;
  }
};
y9 = J([L(0, Mr), L(1, ze)], y9), T(), T();
import { promises as ZW } from "fs";
T();
function O3e(e, ...n) {
  const a = n.reduce((o, i) => (o[i] = !0, o), {}),
    r = [/^ELECTRON_.+$/, /^VSCODE_(?!(PORTABLE|SHELL_LOGIN|ENV_REPLACE|ENV_APPEND|ENV_PREPEND)).+$/, /^SNAP(|_.*)$/, /^GDK_PIXBUF_.+$/];
  Object.keys(e).filter(o => !a[o]).forEach(o => {
    for (let i = 0; i < r.length; i++) if (o.search(r[i]) !== -1) {
      delete e[o];
      break;
    }
  });
}
function P3e(e) {
  if (!e) return;
  const n = new Set(["DEBUG", "NODE_OPTIONS", "VSCODE_NODE_OPTIONS", "LD_PRELOAD", "DYLD_INSERT_LIBRARIES"]);
  for (const a of Object.keys(e)) n.has(a.toUpperCase()) && delete e[a];
}
function eK(e = Al) {
  return e.comspec || "cmd.exe";
}
function b3e(e) {
  let n = [],
    a = !1;
  const r = function (s) {
    if (a) {
      n.push(s);
      return;
    }
    (!e.send(s, i => {
      if (i && console.error(i), a = !1, n.length > 0) {
        const l = n.slice(0);
        n = [], l.forEach(m => r(m));
      }
    }) || _n) && (a = !0);
  };
  return {
    send: r
  };
}
async function D3e(e) {
  if (await Pn.exists(e)) {
    let n;
    try {
      n = await ZW.stat(e);
    } catch (a) {
      a.message.startsWith("EACCES") && (n = await ZW.lstat(e));
    }
    return n ? !n.isDirectory() : !1;
  }
  return !1;
}
async function A1(e, n, a, r = Al, s = D3e) {
  if (Sr(e)) return (await s(e)) ? e : void 0;
  if (n === void 0 && (n = Il()), Et(e) !== ".") {
    const l = dn(n, e);
    return (await s(l)) ? l : void 0;
  }
  const i = n5(r, "PATH");
  if (a === void 0 && Ke(i) && (a = i.split(GB)), !(a === void 0 || a.length === 0)) for (const l of a) {
    let m;
    if (Sr(l) ? m = dn(l, e) : m = dn(n, l, e), _n) {
      const u = (n5(r, "PATHEXT") || ".COM;.EXE;.BAT;.CMD").split(";").map(async p => {
        const _ = m + p;
        return (await s(_)) ? _ : void 0;
      });
      for (const p of u) {
        const _ = await p;
        if (_) return _;
      }
    }
    if (await s(m)) return m;
  }
}
import { homedir as U3e } from "os";
var C9 = class extends g1 {
  constructor(e, n, a, r, s, o, i, l, m) {
    super(e, n, a, r, s, o, i, l), this.workspaceService = a, this.variableResolver = m, n.remote.isRemote && n.remote.authority ? this.registerTaskSystem(ue.vscodeRemote, {
      scheme: ue.vscodeRemote,
      authority: n.remote.authority,
      platform: process.platform
    }) : this.registerTaskSystem(ue.file, {
      scheme: ue.file,
      authority: "",
      platform: process.platform
    }), this._proxy.$registerSupportedExecutions(!0, !0, !0);
  }
  async executeTask(e, n) {
    const a = n;
    if (!n.execution && a._id === void 0) throw new Error("Tasks to execute must include an execution");
    if (a._id !== void 0) {
      const r = a9.from(a, this.workspaceService),
        s = await this._proxy.$getTaskExecution(r);
      if (s.task === void 0) throw new Error("Task from execution DTO is undefined");
      const o = await this.getTaskExecution(s, n);
      return this._proxy.$executeTask(r).catch(() => {}), o;
    } else {
      const r = Js.from(n, e);
      if (r === void 0) return Promise.reject(new Error("Task is not valid"));
      us.is(r.execution) && (await this.addCustomExecution(r, n, !1));
      const s = await this.getTaskExecution(await this._proxy.$getTaskExecution(r), n);
      return this._proxy.$executeTask(r).catch(() => {}), s;
    }
  }
  provideTasksInternal(e, n, a, r) {
    const s = [];
    if (r) for (const o of r) {
      this.checkDeprecation(o, a), (!o.definition || !e[o.definition.type]) && this._logService.warn(`The task [${o.source}, ${o.name}] uses an undefined task type. The task will be ignored in the future.`);
      const i = Js.from(o, a.extension);
      i && (s.push(i), us.is(i.execution) && n.push(this.addCustomExecution(i, o, !0)));
    }
    return {
      tasks: s,
      extension: a.extension
    };
  }
  async resolveTaskInternal(e) {
    return e;
  }
  async getAFolder(e) {
    let n = e && e.length > 0 ? e[0] : void 0;
    if (!n) {
      const a = A.file(U3e());
      n = new IP({
        uri: a,
        name: fo(a),
        index: 0
      });
    }
    return {
      uri: n.uri,
      name: n.name,
      index: n.index,
      toResource: () => {
        throw new Error("Not implemented");
      }
    };
  }
  async $resolveVariables(e, n) {
    const a = A.revive(e),
      r = {
        process: void 0,
        variables: Object.create(null)
      },
      s = await this._workspaceProvider.resolveWorkspaceFolder(a),
      o = (await this._workspaceProvider.getWorkspaceFolders2()) ?? [],
      i = await this.variableResolver.getResolver(),
      l = s ? {
        uri: s.uri,
        name: s.name,
        index: s.index,
        toResource: () => {
          throw new Error("Not implemented");
        }
      } : await this.getAFolder(o);
    for (const m of n.variables) r.variables[m] = await i.resolveAsync(l, m);
    if (n.process !== void 0) {
      let m;
      if (n.process.path !== void 0) {
        m = n.process.path.split(GB);
        for (let _ = 0; _ < m.length; _++) m[_] = await i.resolveAsync(l, m[_]);
      }
      const d = await i.resolveAsync(l, n.process.name),
        u = n.process.cwd !== void 0 ? await i.resolveAsync(l, n.process.cwd) : void 0,
        p = await A1(d, u, m);
      p ? r.process = p : Sr(d) ? r.process = d : r.process = dn(u ?? "", d);
    }
    return r;
  }
  async $jsonTasksSupported() {
    return !0;
  }
  async $findExecutable(e, n, a) {
    return A1(e, n, a);
  }
};
C9 = J([L(0, ze), L(1, Ea), L(2, _r), L(3, Am), L(4, er), L(5, js), L(6, en), L(7, PT), L(8, Nm)], C9), T(), T();
import * as iu from "child_process";
T();
var Nvt = _e("externalTerminal"),
  N1 = "Terminal.app",
  nK = h(2017, null),
  I9 = class {
    async getDefaultTerminalForPlatforms() {
      return {
        windows: aK.getDefaultTerminalWindows(),
        linux: await sK.getDefaultTerminalLinuxReady(),
        osx: "xterm"
      };
    }
  },
  A9 = class li extends I9 {
    openTerminal(n, a) {
      return this.spawnTerminal(iu, n, eK(), a);
    }
    spawnTerminal(n, a, r, s) {
      const o = a.windowsExec || li.getDefaultTerminalWindows();
      s && s[1] === ":" && (s = s[0].toUpperCase() + s.substr(1));
      const i = Zn(o, ".exe").toLowerCase();
      if (i === "cmder") return n.spawn(o, s ? [s] : void 0), Promise.resolve(void 0);
      const l = ["/c", "start", "/wait"];
      return o.indexOf(" ") >= 0 && l.push(o), l.push(o), i === "wt" && l.push("-d ."), new Promise((m, d) => {
        const u = lu(process),
          p = n.spawn(r, l, {
            cwd: s,
            env: u,
            detached: !0
          });
        p.on("error", d), p.on("exit", () => m());
      });
    }
    async runInTerminal(n, a, r, s, o) {
      const i = "windowsExec" in o && o.windowsExec ? o.windowsExec : li.getDefaultTerminalWindows(),
        l = await li.getWtExePath();
      return new Promise((m, d) => {
        const u = `"${a} - ${nK}"`,
          p = `"${r.join('" "')}" & pause`,
          _ = Object.assign({}, lu(process), s);
        Object.keys(_).filter(S => _[S] === null).forEach(S => delete _[S]);
        const g = {
          cwd: a,
          env: _,
          windowsVerbatimArguments: !0
        };
        let v, R;
        Zn(i, ".exe") === "wt" ? (v = i, R = ["-d", ".", li.CMD, "/c", p]) : l ? (v = l, R = ["-d", ".", i, "/c", p]) : (v = li.CMD, R = ["/c", "start", u, "/wait", i, "/c", `"${p}"`]), iu.spawn(v, R, g).on("error", S => {
          d(N9(S));
        }), m(void 0);
      });
    }
    static getDefaultTerminalWindows() {
      if (!li._DEFAULT_TERMINAL_WINDOWS) {
        const n = !!process.env.hasOwnProperty("PROCESSOR_ARCHITEW6432");
        li._DEFAULT_TERMINAL_WINDOWS = `${process.env.windir ? process.env.windir : "C:\\Windows"}\\${n ? "Sysnative" : "System32"}\\cmd.exe`;
      }
      return li._DEFAULT_TERMINAL_WINDOWS;
    }
    static async getWtExePath() {
      try {
        return await A1("wt");
      } catch {
        return;
      }
    }
  };
A9.CMD = "cmd.exe", J([FF], A9, "getWtExePath", null);
var aK = A9,
  tK = class q_e extends I9 {
    openTerminal(n, a) {
      return this.spawnTerminal(iu, n, a);
    }
    runInTerminal(n, a, r, s, o) {
      const i = o.osxExec || N1;
      return new Promise((l, m) => {
        if (i === N1 || i === "iTerm.app") {
          const d = i === N1 ? "TerminalHelper" : "iTermHelper",
            p = [Ph.asFileUri(`vs/workbench/contrib/externalTerminal/node/${d}.scpt`).fsPath, "-t", n || nK, "-w", a];
          for (const v of r) p.push("-a"), p.push(v);
          if (s) {
            const v = Object.assign({}, lu(process), s);
            for (const R in v) {
              const E = v[R];
              E === null ? (p.push("-u"), p.push(R)) : (p.push("-e"), p.push(`${R}=${E}`));
            }
          }
          let _ = "";
          const g = iu.spawn(q_e.OSASCRIPT, p);
          g.on("error", v => {
            m(N9(v));
          }), g.stderr.on("data", v => {
            _ += v.toString();
          }), g.on("exit", v => {
            if (v === 0) l(void 0);else if (_) {
              const R = _.split(`
`, 1);
              m(new Error(R[0]));
            } else m(new Error(h(2018, null, d, v)));
          });
        } else m(new Error(h(2019, null, i)));
      });
    }
    spawnTerminal(n, a, r) {
      const s = a.osxExec || N1;
      return new Promise((o, i) => {
        const l = ["-a", s];
        r && l.push(r);
        const m = lu(process),
          d = n.spawn("/usr/bin/open", l, {
            cwd: r,
            env: m
          });
        d.on("error", i), d.on("exit", () => o());
      });
    }
  };
tK.OSASCRIPT = "/usr/bin/osascript";
var w3e = tK,
  rK = class El extends I9 {
    openTerminal(n, a) {
      return this.spawnTerminal(iu, n, a);
    }
    runInTerminal(n, a, r, s, o) {
      const i = o.linuxExec ? Promise.resolve(o.linuxExec) : El.getDefaultTerminalLinuxReady();
      return new Promise((l, m) => {
        const d = [];
        i.then(u => {
          u.indexOf("gnome-terminal") >= 0 ? d.push("-x") : d.push("-e"), d.push("bash"), d.push("-c");
          const p = `${L3e(r)}; echo; read -p "${El.WAIT_MESSAGE}" -n1;`;
          d.push(`''${p}''`);
          const _ = Object.assign({}, lu(process), s);
          Object.keys(_).filter(E => _[E] === null).forEach(E => delete _[E]);
          const g = {
            cwd: a,
            env: _
          };
          let v = "";
          const R = iu.spawn(u, d, g);
          R.on("error", E => {
            m(N9(E));
          }), R.stderr.on("data", E => {
            v += E.toString();
          }), R.on("exit", E => {
            if (E === 0) l(void 0);else if (v) {
              const S = v.split(`
`, 1);
              m(new Error(S[0]));
            } else m(new Error(h(2021, null, u, E)));
          });
        });
      });
    }
    static async getDefaultTerminalLinuxReady() {
      if (!El._DEFAULT_TERMINAL_LINUX_READY) if (!oa) El._DEFAULT_TERMINAL_LINUX_READY = Promise.resolve("xterm");else {
        const n = await Pn.exists("/etc/debian_version");
        El._DEFAULT_TERMINAL_LINUX_READY = new Promise(a => {
          n ? a("x-terminal-emulator") : process.env.DESKTOP_SESSION === "gnome" || process.env.DESKTOP_SESSION === "gnome-classic" ? a("gnome-terminal") : process.env.DESKTOP_SESSION === "kde-plasma" ? a("konsole") : process.env.COLORTERM ? a(process.env.COLORTERM) : process.env.TERM ? a(process.env.TERM) : a("xterm");
        });
      }
      return El._DEFAULT_TERMINAL_LINUX_READY;
    }
    spawnTerminal(n, a, r) {
      const s = a.linuxExec ? Promise.resolve(a.linuxExec) : El.getDefaultTerminalLinuxReady();
      return new Promise((o, i) => {
        s.then(l => {
          const m = lu(process),
            d = n.spawn(l, [], {
              cwd: r,
              env: m
            });
          d.on("error", i), d.on("exit", () => o());
        });
      });
    }
  };
rK.WAIT_MESSAGE = h(2020, null);
var sK = rK;
function lu(e) {
  const n = {
    ...e.env
  };
  return O3e(n), n;
}
function N9(e) {
  return "errno" in e && e.errno === "ENOENT" && "path" in e && typeof e.path == "string" ? new Error(h(2022, null, e.path)) : e;
}
function L3e(e) {
  let n = "";
  for (const a of e) a.indexOf(" ") >= 0 ? n += '"' + a + '"' : n += a, n += " ";
  return n;
}
T(), T();
var oK = class H_e {
  constructor() {
    this.validators = new Map();
  }
  async createNewMessage(n) {
    try {
      const a = await this.getValidator();
      if (a) {
        const r = String(H_e._nextId++);
        return this.validators.set(r, a), {
          id: r,
          data: a.createNewMessage(n)
        };
      }
    } catch {}
    return {
      id: "",
      data: n
    };
  }
  async validate(n, a) {
    if (!n.id) return !0;
    const r = this.validators.get(n.id);
    if (!r) return !1;
    this.validators.delete(n.id);
    try {
      return r.validate(a) === "ok";
    } catch {
      return !1;
    } finally {
      r.dispose?.();
    }
  }
  async sign(n) {
    try {
      return await this.signValue(n);
    } catch {}
    return n;
  }
};
oK._nextId = 1;
var G3e = oK,
  iK = class extends G3e {
    getValidator() {
      return this.vsda().then(e => new e.validator());
    }
    signValue(e) {
      return this.vsda().then(n => new n.signer().sign(e));
    }
    async vsda() {
      const e = "vsda",
        {
          default: n
        } = await import(e);
      return n;
    }
  };
T();
import * as M9 from "child_process";
import * as lK from "net";
var M1 = class sp extends Y6 {
  constructor() {
    super(), this.rawData = Buffer.allocUnsafe(0), this.contentLength = -1;
  }
  connect(n, a) {
    this.outputStream = a, this.rawData = Buffer.allocUnsafe(0), this.contentLength = -1, n.on("data", r => this.handleData(r));
  }
  sendMessage(n) {
    if (this.outputStream) {
      const a = JSON.stringify(n);
      this.outputStream.write(`Content-Length: ${Buffer.byteLength(a, "utf8")}${sp.TWO_CRLF}${a}`, "utf8");
    }
  }
  handleData(n) {
    for (this.rawData = Buffer.concat([this.rawData, n]);;) {
      if (this.contentLength >= 0) {
        if (this.rawData.length >= this.contentLength) {
          const a = this.rawData.toString("utf8", 0, this.contentLength);
          if (this.rawData = this.rawData.slice(this.contentLength), this.contentLength = -1, a.length > 0) try {
            this.acceptMessage(JSON.parse(a));
          } catch (r) {
            this._onError.fire(new Error((r.message || r) + `
` + a));
          }
          continue;
        }
      } else {
        const a = this.rawData.indexOf(sp.TWO_CRLF);
        if (a !== -1) {
          const s = this.rawData.toString("utf8", 0, a).split(sp.HEADER_LINESEPARATOR);
          for (const o of s) {
            const i = o.split(sp.HEADER_FIELDSEPARATOR);
            i[0] === "Content-Length" && (this.contentLength = Number(i[1]));
          }
          this.rawData = this.rawData.slice(a + sp.TWO_CRLF.length);
          continue;
        }
      }
      break;
    }
  }
};
M1.TWO_CRLF = `\r
\r
`, M1.HEADER_LINESEPARATOR = /\r?\n/, M1.HEADER_FIELDSEPARATOR = /: */;
var mK = M1,
  cK = class extends mK {
    startSession() {
      return new Promise((e, n) => {
        let a = !1;
        this.socket = this.createConnection(() => {
          this.connect(this.socket, this.socket), e(), a = !0;
        }), this.socket.on("close", () => {
          a ? this._onError.fire(new Error("connection closed")) : n(new Error("connection closed"));
        }), this.socket.on("error", r => {
          r instanceof AggregateError && (r = r.errors[0]), a ? this._onError.fire(r) : n(r);
        });
      });
    }
    async stopSession() {
      await this.cancelPendingRequests(), this.socket && (this.socket.end(), this.socket = void 0);
    }
  },
  x3e = class extends cK {
    constructor(e) {
      super(), this.adapterServer = e;
    }
    createConnection(e) {
      return lK.createConnection(this.adapterServer.port, this.adapterServer.host || "127.0.0.1", e);
    }
  },
  B3e = class extends cK {
    constructor(e) {
      super(), this.adapterServer = e;
    }
    createConnection(e) {
      return lK.createConnection(this.adapterServer.path, e);
    }
  },
  dK = class Ec extends mK {
    constructor(n, a) {
      super(), this.adapterExecutable = n, this.debugType = a;
    }
    async startSession() {
      const n = this.adapterExecutable.command,
        a = this.adapterExecutable.args,
        r = this.adapterExecutable.options || {};
      try {
        if (n) {
          if (Sr(n)) {
            if (!(await Pn.exists(n))) throw new Error(h(6174, null, n));
          } else n.indexOf("/") < 0 && n.indexOf("\\") < 0;
        } else throw new Error(h(6175, null, this.debugType));
        let s = process.env;
        if (r.env && Object.keys(r.env).length > 0 && (s = Zr(Rn(process.env), r.env)), n === "node") {
          if (Array.isArray(a) && a.length > 0) {
            const o = !!process.env.ELECTRON_RUN_AS_NODE || !!process.versions.electron,
              i = {
                env: s,
                execArgv: o ? ["-e", "delete process.env.ELECTRON_RUN_AS_NODE;require(process.argv[1])"] : [],
                silent: !0
              };
            r.cwd && (i.cwd = r.cwd);
            const l = M9.fork(a[0], a.slice(1), i);
            if (!l.pid) throw new Error(h(6176, null, a[0]));
            this.serverProcess = l;
          } else throw new Error(h(6177, null));
        } else {
          let o = n,
            i = a;
          const l = {
            env: s
          };
          r.cwd && (l.cwd = r.cwd), _n && (n.endsWith(".bat") || n.endsWith(".cmd")) && (l.shell = !0, o = `"${n}"`, i = a.map(m => (m = m.replace(/"/g, '\\"'), `"${m}"`))), this.serverProcess = M9.spawn(o, i, l);
        }
        this.serverProcess.on("error", o => {
          this._onError.fire(o);
        }), this.serverProcess.on("exit", (o, i) => {
          this._onExit.fire(o);
        }), this.serverProcess.stdout.on("close", () => {
          this._onError.fire(new Error("read error"));
        }), this.serverProcess.stdout.on("error", o => {
          this._onError.fire(o);
        }), this.serverProcess.stdin.on("error", o => {
          this._onError.fire(o);
        }), this.serverProcess.stderr.resume(), this.connect(this.serverProcess.stdout, this.serverProcess.stdin);
      } catch (s) {
        this._onError.fire(s);
      }
    }
    async stopSession() {
      return this.serverProcess ? (await this.cancelPendingRequests(), _n ? new Promise((n, a) => {
        const r = M9.exec(`taskkill /F /T /PID ${this.serverProcess.pid}`, function (s, o, i) {
          if (s) return a(s);
        });
        r.on("exit", n), r.on("error", a);
      }) : (this.serverProcess.kill("SIGTERM"), Promise.resolve(void 0))) : Promise.resolve(void 0);
    }
    static extract(n, a) {
      if (!n) return;
      const r = Object.create(null);
      n.runtime && (n.runtime.indexOf("./") === 0 ? r.runtime = dn(a, n.runtime) : r.runtime = n.runtime), n.runtimeArgs && (r.runtimeArgs = n.runtimeArgs), n.program && (Sr(n.program) ? r.program = n.program : r.program = dn(a, n.program)), n.args && (r.args = n.args);
      const s = n;
      return s.win && (r.win = Ec.extract(s.win, a)), s.winx86 && (r.winx86 = Ec.extract(s.winx86, a)), s.windows && (r.windows = Ec.extract(s.windows, a)), s.osx && (r.osx = Ec.extract(s.osx, a)), s.linux && (r.linux = Ec.extract(s.linux, a)), r;
    }
    static platformAdapterExecutable(n, a) {
      let r = Object.create(null);
      a = a.toLowerCase();
      for (const d of n) if (d.contributes) {
        const u = d.contributes.debuggers;
        u && u.length > 0 && u.filter(p => typeof p.type == "string" && yr(p.type, a)).forEach(p => {
          const _ = Ec.extract(p, d.extensionLocation.fsPath);
          r = Zr(r, _, d.isBuiltin);
        });
      }
      let s;
      _n && !process.env.hasOwnProperty("PROCESSOR_ARCHITEW6432") ? s = r.winx86 || r.win || r.windows : _n ? s = r.win || r.windows : Ia ? s = r.osx : oa && (s = r.linux), s = s || r;
      const o = s.program || r.program,
        i = s.args || r.args,
        l = s.runtime || r.runtime,
        m = s.runtimeArgs || r.runtimeArgs;
      if (l) return {
        type: "executable",
        command: l,
        args: (m || []).concat(typeof o == "string" ? [o] : []).concat(i || [])
      };
      if (o) return {
        type: "executable",
        command: o,
        args: i || []
      };
    }
  };
T();
import * as F3e from "child_process";
function q3e(e, n) {
  return new Promise((a, r) => {
    let s = "";
    const o = F3e.spawn(e, n);
    o.pid && o.stdout.on("data", i => {
      s += i.toString();
    }), o.on("error", i => {
      r(i);
    }), o.on("close", i => {
      a(s);
    });
  });
}
async function H3e(e) {
  if (e) if (_n) {
    const n = await import("@vscode/windows-process-tree");
    return new Promise(a => {
      n.getProcessTree(e, r => {
        a(!!r && r.children.length > 0);
      });
    });
  } else return q3e("/usr/bin/pgrep", ["-lP", String(e)]).then(n => {
    const a = n.trim();
    return !(a.length === 0 || a.indexOf(" tmux") >= 0);
  }, n => !0);
  return Promise.resolve(!0);
}
function V3e(e, n, a, r, s) {
  e = e.trim().toLowerCase();
  let o;
  e.indexOf("powershell") >= 0 || e.indexOf("pwsh") >= 0 ? o = 1 : e.indexOf("cmd.exe") >= 0 ? o = 0 : e.indexOf("bash") >= 0 ? o = 2 : _n ? o = 0 : o = 2;
  let i,
    l = " ";
  switch (o) {
    case 1:
      if (i = m => (m = m.replace(/\'/g, "''"), m.length > 0 && m.charAt(m.length - 1) === "\\" ? `'${m}\\'` : `'${m}'`), r) {
        const m = nF(r);
        m && (l += `${m}:; `), l += `cd ${i(r)}; `;
      }
      if (s) for (const m in s) {
        const d = s[m];
        d === null ? l += `Remove-Item env:${m}; ` : l += `\${env:${m}}='${d}'; `;
      }
      if (n.length > 0) {
        const m = n.shift(),
          d = a ? m : i(m);
        l += d[0] === "'" ? `& ${d} ` : `${d} `;
        for (const u of n) l += u === "<" || u === ">" || a ? u : i(u), l += " ";
      }
      break;
    case 0:
      if (i = m => (m = m.replace(/\"/g, '""'), m = m.replace(/([><!^&|])/g, "^$1"), ' "'.split("").some(d => m.includes(d)) || m.length === 0 ? `"${m}"` : m), r) {
        const m = nF(r);
        m && (l += `${m}: && `), l += `cd ${i(r)} && `;
      }
      if (s) {
        l += 'cmd /C "';
        for (const m in s) {
          let d = s[m];
          d === null ? l += `set "${m}=" && ` : (d = d.replace(/[&^|<>]/g, u => `^${u}`), l += `set "${m}=${d}" && `);
        }
      }
      for (const m of n) l += m === "<" || m === ">" || a ? m : i(m), l += " ";
      s && (l += '"');
      break;
    case 2:
      {
        i = d => (d = d.replace(/(["'\\\$!><#()\[\]*&^| ;{}?`])/g, "\\$1"), d.length === 0 ? '""' : d);
        const m = d => /[^\w@%\/+=,.:^-]/.test(d) ? `'${d.replace(/'/g, "'\\''")}'` : d;
        if (r && (l += `cd ${i(r)} ; `), s) {
          l += "/usr/bin/env";
          for (const d in s) {
            const u = s[d];
            u === null ? l += ` -u ${m(d)}` : l += ` ${m(`${d}=${u}`)}`;
          }
          l += " ";
        }
        for (const d of n) l += d === "<" || d === ">" || a ? d : i(d), l += " ";
        break;
      }
  }
  return l;
}