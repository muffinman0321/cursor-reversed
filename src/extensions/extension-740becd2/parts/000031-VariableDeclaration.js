var g3 = require("url"),
  t0 = class {
    constructor(e) {
      this.versions = new Map();
      this.id = e.registrationId, this.scopeURL = e.scopeURL;
    }
  },
  r0 = class {
    constructor(e, t) {
      this.revisions = [];
      this.registration = e, this.id = t.versionId, this.scriptURL = t.scriptURL, this._targetId = t.targetId, this._status = t.status, this._runningStatus = t.runningStatus;
    }
    addRevision(e) {
      this._targetId && e.targetId && this._targetId !== e.targetId && console.error(`${this._targetId} !== ${e.targetId}`), e.targetId && (this._targetId = e.targetId), this._status = e.status, this._runningStatus = e.runningStatus, this.revisions.unshift(e);
    }
    status() {
      return this._status;
    }
    runningStatus() {
      return this._runningStatus;
    }
    targetId() {
      return this._targetId;
    }
    label() {
      let e = new g3.URL(this.registration.scopeURL),
        t = e.pathname.substr(1);
      t.endsWith("/") && (t = t.substring(0, t.length - 1));
      let n = t || `${e.host}`,
        i = this._status === "activated" ? "" : ` ${this._status}`,
        o = this._runningStatus === "running" ? "" : ` ${this._runningStatus}`;
      return `${n} #${this.id}${i}${o}`;
    }
  },
  Jy = class r {
    constructor(e) {
      this._registrations = new Map();
      this._versions = new Map();
      this._onDidChangeUpdater = new D();
      this.onDidChange = this._onDidChangeUpdater.event;
      this._targets = new Set();
      this._frameModel = e, r._instances.add(this);
    }
    static {
      this._instances = new Set();
    }
    dispose() {
      r._instances.delete(this);
    }
    attached(e) {
      this._targets.add(e), !this._cdp && (this._cdp = e, e.ServiceWorker.enable({}), e.ServiceWorker.on("workerRegistrationUpdated", t => this._workerRegistrationsUpdated(t.registrations)), e.ServiceWorker.on("workerVersionUpdated", t => this._workerVersionsUpdated(t.versions)), r._mode !== "normal" && this.setMode(r._mode));
    }
    async detached(e) {
      this._targets.delete(e);
    }
    version(e) {
      return this._versions.get(e);
    }
    registrations() {
      let e = [],
        t = this._frameModel.frames().map(n => n.url());
      for (let n of this._registrations.values()) for (let i of t) if (i.startsWith(n.scopeURL)) {
        e.push(n);
        break;
      }
      return e;
    }
    registration(e) {
      return this._registrations.get(e);
    }
    _workerVersionsUpdated(e) {
      for (let t of e) {
        let n = this._registrations.get(t.registrationId);
        if (!n) continue;
        let i = n.versions.get(t.versionId);
        i || (i = new r0(n, t), n.versions.set(t.versionId, i)), t.targetId && this._versions.set(t.targetId, i), i.addRevision(t), i.status() === "redundant" && i.runningStatus() === "stopped" && (t.targetId && this._versions.delete(t.targetId), n.versions.delete(i.id));
      }
      this._onDidChangeUpdater.fire();
    }
    _workerRegistrationsUpdated(e) {
      for (let t of e) if (t.isDeleted) {
        if (!this._registrations.has(t.registrationId)) debugger;
        this._registrations.delete(t.registrationId);
      } else {
        if (this._registrations.has(t.registrationId)) return;
        this._registrations.set(t.registrationId, new t0(t));
      }
      this._onDidChangeUpdater.fire();
    }
    static setModeForAll(e) {
      r._mode = e;
      for (let t of r._instances) t.setMode(e);
    }
    setMode(e) {
      if (this._cdp) {
        this._cdp.ServiceWorker.setForceUpdateOnPageLoad({
          forceUpdateOnPageLoad: e === "force"
        });
        for (let t of this._targets.values()) e === "bypass" ? (t.Network.enable({}), t.Network.setBypassServiceWorker({
          bypass: !0
        })) : t.Network.disable({});
      }
    }
    async stopWorker(e) {
      if (!this._cdp) return;
      let t = this.version(e);
      t && (await this._cdp.ServiceWorker.stopWorker({
        versionId: t.id
      }));
    }
  };
var Ds = class {
  constructor(e, t, n, i, o, s, a, c) {
    this.process = t;
    this.logger = o;
    this.telemetry = s;
    this.launchParams = a;
    this._targets = new Map();
    this._detachedTargets = new Set();
    this.frameModel = new zy();
    this.serviceWorkerModel = new Jy(this.frameModel);
    this._lifecycleQueue = Promise.resolve();
    this._onTargetAddedEmitter = new D();
    this._onTargetRemovedEmitter = new D();
    this.onTargetAdded = this._onTargetAddedEmitter.event;
    this.onTargetRemoved = this._onTargetRemovedEmitter.event;
    this._connection = e, this._sourcePathResolver = i, this._browser = n, this._targetOrigin = c, this.serviceWorkerModel.onDidChange(() => {
      for (let u of this._targets.values()) u.type() === "service_worker" && u._onNameChangedEmitter.fire();
    });
  }
  static async connect(e, t, n, i, o, s, a) {
    let u = await e.rootSession().Target.attachToBrowserTarget({});
    if (!u) return;
    let l = e.createSession(u.sessionId);
    return new this(e, t, l, n, o, s, i, a);
  }
  dispose() {
    this.serviceWorkerModel.dispose();
  }
  targetList() {
    return Array.from(this._targets.values()).filter(e => Ad.has(e.type()));
  }
  async getCandiateInfo(e) {
    let t = await this._browser.Target.getTargets({});
    return t ? e ? t.targetInfos.filter(e) : t.targetInfos : [];
  }
  async closeBrowser() {
    if (this.launchParams.request === "launch") {
      if (this.launchParams.cleanUp === "wholeBrowser") await this._browser.Browser.close({}), this.process?.kill();else for (let e of this._targets.values()) await this._browser.Target.closeTarget({
        targetId: e.targetId
      }), this._connection.close();
      this.process = void 0;
    }
  }
  waitForMainTarget(e) {
    let t,
      n = new Promise(o => t = o),
      i = async o => {
        if ([...this._targets.values()].some(c => c.targetId === o.targetId) || this._detachedTargets.has(o.targetId) || e && !e(o)) return;
        let s = this._browser.Target.on("targetInfoChanged", c => {
            c.targetInfo.targetId === o.targetId && (o = c.targetInfo);
          }),
          a;
        try {
          a = await this._browser.Target.attachToTarget({
            targetId: o.targetId,
            flatten: !0
          });
        } finally {
          s.dispose();
        }
        if (!a) {
          t(void 0);
          return;
        }
        t(this.attachedToTarget(o, a.sessionId, !0));
      };
    return this._browser.Target.setDiscoverTargets({
      discover: !0
    }), this._browser.Target.on("targetCreated", this.enqueueLifecycleFn(o => i(o.targetInfo))), this._browser.Target.on("targetInfoChanged", o => this._targetInfoChanged(o.targetInfo, this.enqueueLifecycleFn(i))), this._browser.Target.on("detachedFromTarget", this.enqueueLifecycleFn(async o => {
      o.targetId && (await this._detachedFromTarget(o.sessionId, !1));
    })), n;
  }
  enqueueLifecycleFn(e) {
    return t => this._lifecycleQueue = this._lifecycleQueue.then(() => e(t));
  }
  attachedToTarget(e, t, n, i, o = !0) {
    let s = this._targets.get(t);
    if (s) return s;
    let a = this._connection.createSession(t),
      c = new mH(this, e, a, i, n, this.launchParams, t, this.logger, () => {
        this._connection.disposeSession(t), this._detachedFromTarget(t);
      });
    this._targets.set(t, c), i && i._children.set(e.targetId, c), a.Target.on("attachedToTarget", async l => {
      this.attachedToTarget(l.targetInfo, l.sessionId, l.waitingForDebugger, c);
    }), a.Target.on("detachedFromTarget", async l => {
      l.targetId && this._detachedFromTarget(l.sessionId, !1);
    }), a.Target.setAutoAttach({
      autoAttach: !0,
      waitForDebuggerOnStart: o,
      flatten: !0
    }), a.Network.setCacheDisabled({
      cacheDisabled: this.launchParams.disableNetworkCache
    }).catch(l => this.logger.info("runtime.target", "Error setting network cache state", l)), i || this.retrieveBrowserTelemetry(a);
    let u = e.type;
    return hH.has(u) && this.frameModel.attached(a, e.targetId), this.serviceWorkerModel.attached(a), this._onTargetAddedEmitter.fire(c), !Ad.has(u) || u === "service_worker" ? c.runIfWaitingForDebugger() : u === "page" && o && a.Page.waitForDebugger({}), c;
  }
  async retrieveBrowserTelemetry(e) {
    try {
      let t = await e.Browser.getVersion({});
      if (!t) throw new Error("Undefined return from getVersion()");
      let n = {
        targetCRDPVersion: t.protocolVersion,
        targetRevision: t.revision,
        targetUserAgent: t.userAgent,
        targetV8: t.jsVersion,
        targetVersion: "",
        targetProject: "",
        targetProduct: ""
      };
      this.logger.verbose("runtime.target", "Retrieved browser information", t);
      let i = (t.product || "").split("/");
      i.length === 2 ? (n.targetProject = i[0], n.targetVersion = i[1]) : n.targetProduct = t.product, this.telemetry.report("browserVersion", n);
    } catch (t) {
      this.logger.warn("runtime.target", "Error getting browser telemetry", t);
    }
  }
  async _detachedFromTarget(e, t = !0) {
    let n = this._targets.get(e);
    if (n) {
      this._targets.delete(e), n.parentTarget?._children.delete(e);
      try {
        await n._detached();
      } catch {}
      if (this._onTargetRemovedEmitter.fire(n), t && (this._detachedTargets.add(n.targetId), await this._browser.Target.detachFromTarget({
        sessionId: e
      })), !this._targets.size && this.launchParams.request === "launch") try {
        this.launchParams.cleanUp === "wholeBrowser" ? await this._browser.Browser.close({}) : (await this._browser.Target.closeTarget({
          targetId: n.id()
        }), this._connection.close());
      } catch {}
    }
  }
  async _targetInfoChanged(e, t) {
    let n = [...this._targets.values()].filter(i => i.targetId === e.targetId);
    if (!e.attached || !n.length) return n.length && (await Promise.all(n.map(i => this._detachedFromTarget(i.sessionId, !1)))), t(e);
    for (let i of n) i._updateFromInfo(e);
    for (let i of this._targets.values()) i.targetId !== e.targetId && i._onNameChangedEmitter.fire();
  }
};
var L3 = g(require("child_process")),
  T3 = require("fs");
var Xte = 50,
  Zr = class r {
    constructor(e) {
      this.messageEmitter = new D();
      this.endEmitter = new D();
      this.onMessage = this.messageEmitter.event;
      this.onEnd = this.endEmitter.event;
      this._ws = e, this._ws.addEventListener("message", t => {
        this.messageEmitter.fire([t.data.toString("utf-8"), new gn()]);
      }), this._ws.addEventListener("close", () => {
        this.endEmitter.fire(), this._ws = void 0;
      }), this._ws.addEventListener("error", () => {});
    }
    static async create(e, t, n) {
      let i = !e.startsWith("ws://"),
        o = await nu(e);
      for (;;) {
        let s = Date.now() + Xte;
        try {
          let a = {
              headers: {
                host: n ?? "localhost"
              },
              perMessageDeflate: !1,
              maxPayload: 268435456,
              rejectUnauthorized: !(i && o),
              followRedirects: !0
            },
            c = new gM(e, [], a);
          return await Ni(new Promise((u, l) => {
            c.addEventListener("open", () => u(new r(c))), c.addEventListener("error", p => {
              let d = e === c.url ? e : c.url.replace(/^http(s?):/, "ws$1:");
              if (d === e) {
                l(p.error);
                return;
              }
              this.create(d, t, n).then(u, l);
            });
          }), Pt.withTimeout(2e3, t).token, `Could not open ${e}`).catch(u => {
            throw c.close(), u;
          });
        } catch (a) {
          if (t.isCancellationRequested) throw a;
          let c = s - Date.now();
          c > 0 && (await he(c));
        }
      }
    }
    send(e) {
      this._ws?.send(e);
    }
    dispose() {
      return new Promise(e => {
        if (!this._ws) return e();
        this._ws.addEventListener("close", () => e()), this._ws.close();
      });
    }
  };
var Yy = g(require("path"));
function zte(r) {
  let e = [/^APPLICATION_INSIGHTS_NO_DIAGNOSTIC_CHANNEL$/i, /^ELECTRON_.+$/i, /^GOOGLE_API_KEY$/i, /^VSCODE_.+$/i, /^SNAP(|_.*)$/i, /^GDK_PIXBUF_.+$/i];
  return new wt(r).map((t, n) => e.some(i => i.test(t)) ? void 0 : n);
}
var wt = class r {
  constructor(e) {
    this.defined = re(() => Dc(this.value));
    this.value = e ? FP(e) : {};
  }
  static {
    this.platform = process.platform;
  }
  static {
    this.empty = new r({});
  }
  static {
    this.processEnv = re(() => zte(process.env));
  }
  lookup(e) {
    return r.platform === "win32" ? WP(this.value, e) : this.value[e];
  }
  addToPath(e, t = "append", n = !1) {
    let i = r.platform === "win32" ? "Path" : "PATH",
      o = r.platform === "win32" ? Yy.win32.delimiter : Yy.posix.delimiter,
      s = this.lookup(i);
    return n && !s && (s = `\${env:${i}}`), s ? t === "append" ? s = s + o + e : s = e + o + s : s = e, this.update(i, s);
  }
  addNodeOption(e) {
    let t = this.lookup("NODE_OPTIONS");
    return this.update("NODE_OPTIONS", t ? `${t} ${e}` : e);
  }
  update(e, t) {
    return r.merge(this, {
      [e]: t
    });
  }
  merge(...e) {
    return r.merge(this, ...e);
  }
  map(e) {
    return new r(ro(this.value, (t, n) => e(n, t)));
  }
  static merge(...e) {
    let t = e.map(i => i instanceof r ? i.value : i),
      n = r.platform === "win32" ? UP(...t) : Object.assign({}, ...t);
    return new r(n);
  }
};
var y3 = require("child_process");
var Mf = class r extends Error {
  constructor(t, n, i, o, s) {
    super(`${t} exited with code ${o || -1}: ${n}`);
    this.command = t;
    this.stderr = n;
    this.stdout = i;
    this.code = o;
    this.innerError = s;
  }
  static fromExeca(t) {
    return new r(t.command, t.stderr.toString(), t.stdout.toString(), t.exitCode);
  }
};
function Qy(r, e, t) {
  return new Promise((n, i) => {
    let o = Of(r, e, t?.cwd),
      s = (0, y3.spawn)(o.executable, o.args, {
        ...t,
        cwd: o.cwd,
        shell: o.shell,
        stdio: "pipe"
      }),
      a = [],
      c = [];
    s.stderr.on("data", l => a.push(l)), s.stdout.on("data", l => c.push(l));
    let u = (l, p) => i(new Mf(r, Buffer.concat(a).toString(), Buffer.concat(c).toString(), l, p));
    s.on("error", l => u(void 0, l)), s.on("close", l => l ? u(l) : n({
      stdout: Buffer.concat(c).toString(),
      stderr: Buffer.concat(a).toString()
    }));
  });
}
var Jte = /\.(bat|cmd)$/i,
  Of = (r, e, t) => (process.platform === "win32" && (r = Un(r), t && (t = Un(t.toString())), r.endsWith(".ps1") && (e = ["-File", r, ...e], r = "powershell.exe")), process.platform !== "win32" || !Jte.test(r) ? {
    executable: r,
    args: e,
    shell: !1,
    cwd: t
  } : {
    executable: `"${r}"`,
    args: e.map(n => n.includes(" ") ? `"${n}"` : n),
    shell: !0,
    cwd: t
  });
var b3 = r => {
    let e = {};
    for (let t of r) {
      let n = t.indexOf("=");
      n === -1 ? e[t] = null : e[t.slice(0, n)] = t.slice(n + 1);
    }
    return e;
  },
  Nf = r => {
    let e = [];
    for (let t of Object.keys(r)) {
      let n = r[t];
      n !== void 0 && e.push(n === null ? t : `${t}=${n}`);
    }
    return e;
  },
  vl = class r {
    constructor(e = []) {
      this.args = e;
      this.argMap = re(() => b3(this.args));
    }
    add(e, t = null) {
      return this.newThis(Nf({
        ...this.argMap(),
        [e]: t
      }));
    }
    get(e) {
      let t = this.argMap();
      return t.hasOwnProperty(e) ? t[e] : void 0;
    }
    remove(e) {
      return this.newThis(Nf({
        ...this.argMap(),
        [e]: void 0
      }));
    }
    merge(e) {
      return this.newThis(Nf({
        ...this.argMap(),
        ...(e instanceof r ? e.argMap() : b3(e))
      }));
    }
    filter(e) {
      let t = this.argMap(),
        n = [];
      for (let i of Object.keys(t)) {
        let o = t[i];
        e(i, o) && n.push(o === null ? i : `${i}=${o}`);
      }
      return this.newThis(n);
    }
    toArray() {
      return this.args.slice();
    }
    newThis(e) {
      return new this.constructor(e);
    }
  };
var v3 = "--remote-debugging-port",
  I3 = "--remote-debugging-pipe",
  Ls = class r extends vl {
    static {
      this.default = new r(["--disable-background-networking", "--disable-background-timer-throttling", "--disable-backgrounding-occluded-windows", "--disable-breakpad", "--disable-client-side-phishing-detection", "--disable-default-apps", "--disable-dev-shm-usage", "--disable-renderer-backgrounding", "--disable-sync", "--metrics-recording-only", "--no-first-run", "--no-default-browser-check"]);
    }
    setConnection(e) {
      return new r(Nf({
        ...this.argMap(),
        [I3]: e === "pipe" ? null : void 0,
        [v3]: e !== "pipe" ? String(e) : void 0
      }));
    }
    getSuggestedConnection() {
      let e = this.argMap();
      if (e.hasOwnProperty(I3)) return "pipe";
      let t = e[v3];
      if (t !== void 0) return t && Number(t) || 0;
    }
  };
var n0 = require("url");
function Zy(r, e, t) {
  let n = no(s => {
      if (s) return new n0.URL(s);
      throw new Error(`A valid url wasn't supplied: <${s}>`);
    }),
    i = {
      "url.hostname": () => n(e).hostname,
      "url.port": () => n(e).port,
      browserInspectUri: () => encodeURIComponent(t),
      browserInspectUriPath: () => new n0.URL(t).pathname,
      wsProtocol: () => n(e).protocol === "https:" ? "wss" : "ws"
    };
  return r.replace(/{([^\}]+)}/g, (s, a) => i.hasOwnProperty(a) ? i[a]() : s);
}
var P3 = g(require("readline"));
var w3 = require("stream"),
  Ts = class extends w3.Transform {
    constructor(t) {
      super();
      this.prefix = [];
      this.splitSuffix = Buffer.alloc(0);
      if (typeof t == "string" && t.length === 1) this.splitter = t.charCodeAt(0);else if (typeof t == "number") this.splitter = t;else throw new Error("not implemented here");
    }
    _transform(t, n, i) {
      let o = 0;
      for (; o < t.length;) {
        let s = t.indexOf(this.splitter, o);
        if (s === -1) break;
        let a = t.subarray(o, s),
          c = this.prefix.length || this.splitSuffix.length ? Buffer.concat([...this.prefix, a, this.splitSuffix]) : a;
        this.push(c), this.prefix.length = 0, o = s + 1;
      }
      o < t.length && this.prefix.push(t.subarray(o)), i();
    }
    _flush(t) {
      this.prefix.length && this.push(Buffer.concat([...this.prefix, this.splitSuffix])), t();
    }
  };
var Sn = class {
  constructor(e, t, n) {
    this.logger = e;
    this.pipeWrite = t;
    this.pipeRead = n;
    this.messageEmitter = new D();
    this.endEmitter = new D();
    this.onMessage = this.messageEmitter.event;
    this.onEnd = this.endEmitter.event;
    this.onceEnded = re(() => {
      this.streams && (this.beforeClose(), this.streams.read.removeAllListeners(), this.pipeRead?.destroy(), this.streams.write.removeListener("end", this.onceEnded), this.streams.write.removeListener("error", this.onWriteError), this.streams.write.on("error", () => {}), this.streams.write.end(), this.streams = void 0, this.endEmitter.fire());
    });
    this.onWriteError = e => {
      this.logger.error("internal", "pipeWrite error", {
        error: e
      });
    };
    let i = n || t;
    this.streams = {
      read: i.on("error", o => this.logger.error("internal", "pipeRead error", {
        error: o
      })).pipe(new Ts(0)).on("data", o => this.messageEmitter.fire([o.toString(), new gn()])).on("end", this.onceEnded),
      write: t.on("end", this.onceEnded).on("error", this.onWriteError)
    };
  }
  send(e) {
    this.streams?.write.write(e + "\0");
  }
  dispose() {
    this.onceEnded();
  }
  beforeClose() {}
};
var eb = require("child_process"),
  i0 = require("path");
function zn(r, e, t = "forceful") {
  if (t === "none") return !0;
  if (process.platform === "win32") {
    let n = process.env.WINDIR || "C:\\Windows",
      i = (0, i0.join)(n, "System32", "taskkill.exe");
    try {
      return (0, eb.execSync)(`${i} ${t === "forceful" ? "/F" : ""} /T /PID ${r}`, {
        stdio: "pipe"
      }), !0;
    } catch (o) {
      return e.error("runtime.exception", "Error running taskkill.exe", o), !1;
    }
  } else try {
    let n = (0, i0.join)(__dirname, "./targets/node/terminateProcess.sh"),
      i = (0, eb.spawnSync)("sh", [n, r.toString(), t === "forceful" ? "9" : "15"]);
    return i.stderr && i.status ? (e.error("runtime.exception", "Error running terminateProcess", i), !1) : !0;
  } catch (n) {
    return e.error("runtime.exception", "Error running terminateProcess", n), !1;
  }
}
var S3 = require("fs");
async function o0(r, e, t, n) {
  let i = new _s(S3.promises),
    [o, s] = await Promise.all([A3(i, new URL("/json/version", r), e), n ? A3(i, new URL("/json/list", r), e) : Promise.resolve(void 0)]);
  if (!o.ok) t.verbose("runtime.launch", "Error looking up /json/version", o);else if (o.body.webSocketDebuggerUrl) {
    let a = _3(o.url, o.body.webSocketDebuggerUrl);
    return t.verbose("runtime.launch", "Discovered target URL from /json/version", {
      url: o.body.webSocketDebuggerUrl,
      fixed: a
    }), a;
  }
  if (s) if (!s.ok) t.verbose("runtime.launch", "Error looking up /json/list", s);else {
    let a = _3(s.url, s.body[0].webSocketDebuggerUrl);
    return t.verbose("runtime.launch", "Discovered target URL from /json/list", {
      url: s.body[0].webSocketDebuggerUrl,
      fixed: a
    }), a;
  }
  throw new Error("Could not find any debuggable target");
}
async function A3(r, e, t) {
  if (e.hostname !== "localhost") return r.fetchJson(e.toString(), t, {
    host: "localhost"
  });
  e.hostname = "127.0.0.1";
  let n = e.toString();
  e.hostname = "[::1]";
  let i = e.toString(),
    o = new Pt(t);
  try {
    let s;
    return (await Ai([n, i].map(async c => (s = await r.fetchJson(c, o.token), s.ok && s)))) || s;
  } finally {
    o.cancel();
  }
}
var E3 = r => async (e, t, n) => {
    for (;;) try {
      return await o0(e, t, n, r);
    } catch (i) {
      if (t.isCancellationRequested) throw new Error(`Could not connect to debug target at ${e}: ${i.message}`);
      await he(200);
    }
  },
  Il = E3(!0),
  tb = E3(!1);
function _3(r, e) {
  let t = new URL(r),
    n = new URL(e);
  return n.host = t.host, n.toString();
}
var C3 = async (r, e, t, n) => {
    let i = t.connection === 0 ? await Qte(e, n) : await tb(`http://localhost:${t.connection}`, n, r),
      o = t.inspectUri ? Zy(t.inspectUri, t.url, i) : i;
    for (;;) try {
      return await Zr.create(o, n);
    } catch (s) {
      if (n.isCancellationRequested) throw s;
      await he(200);
    }
  },
  rb = class {
    constructor(e) {
      this.logger = e;
      this.pid = void 0;
      this.onExit = new D().event;
      this.onError = new D().event;
    }
    async transport(e, t) {
      return C3(this.logger, this, e, t);
    }
    kill() {}
  },
  nb = class {
    constructor(e, t) {
      this.cp = e;
      this.logger = t;
      this.pid = void 0;
      this.exitEmitter = new D();
      this.onExit = this.exitEmitter.event;
      this.errorEmitter = new D();
      this.onError = this.errorEmitter.event;
      e.on("exit", n => this.exitEmitter.fire(n || 0)), e.on("error", n => this.errorEmitter.fire(n));
    }
    get stderr() {
      return this.cp.stderr;
    }
    get stdio() {
      return this.cp.stdio;
    }
    async transport(e, t) {
      return e.connection === "pipe" ? new Sn(this.logger, this.cp.stdio[3], this.cp.stdio[4]) : C3(this.logger, this, e, t);
    }
    kill() {
      zn(this.cp.pid, this.logger);
    }
  };
function Qte(r, e) {
  if (!r.stderr) throw new Error("Cannot wait for a websocket for a target that lacks stderr");
  return new Promise((t, n) => {
    let i = P3.createInterface({
        input: r.stderr
      }),
      o = "",
      s = () => u();
    i.on("line", l), i.on("close", s);
    let a = new ce([r.onExit(() => u()), r.onError(u)]),
      c = e.onCancellationRequested(() => {
        p(), n(new Gr(`Timed out after ${c} ms while trying to connect to the browser!`));
      });
    function u(d) {
      p(), n(new Error(["Failed to launch browser!" + (d ? " " + d.message : ""), o, "", "TROUBLESHOOTING: https://github.com/GoogleChrome/puppeteer/blob/master/docs/troubleshooting.md", ""].join(`
`)));
    }
    function l(d) {
      o += d + `
`;
      let f = d.match(/^DevTools listening on (ws:\/\/.*)$/);
      f && (p(), t(f[1]));
    }
    function p() {
      c.dispose(), i.removeListener("line", l), i.removeListener("close", s), a.dispose();
    }
  });
}
async function x3(r, e, t, n) {
  let i = r.launchUnelevatedRequest({
    process: e,
    args: t
  });
  await Ni(i, n, "Could not launch browser unelevated");
}
var D3 = () => {};
async function $3(r, e, t, n, i, o, s = {}) {
  let {
      onStderr: a = D3,
      onStdout: c = D3,
      args: u = [],
      dumpio: l = !1,
      cwd: p = process.cwd(),
      env: d = wt.empty,
      connection: f = "pipe",
      cleanUp: h = "wholeBrowser",
      url: H,
      inspectUri: b
    } = s,
    A = new Ls(u),
    L = A.getSuggestedConnection();
  s.includeLaunchArgs !== !1 ? (A = s0(A, s), L === void 0 && (A = A.setConnection(f), L = f)) : L === void 0 && (L = "pipe");
  let F = ["pipe", "pipe", "pipe"];
  L === "pipe" && (l ? F = ["ignore", "pipe", "pipe", "pipe", "pipe"] : F = ["ignore", "ignore", "ignore", "pipe", "pipe"]);
  let X;
  if (!!(i.supportsLaunchUnelevatedProcessRequest && s.launchUnelevated) && typeof L == "number" && L !== 0) await x3(r, e, A.toArray(), o), X = new rb(t);else {
    t.info("runtime.launch", `Launching Chrome from ${e}`);
    let N = Of(e, A.toArray(), (await uo(T3.promises, p)) ? p : process.cwd()),
      G = L3.spawn(N.executable, N.args, {
        detached: !0,
        env: d.defined(),
        shell: N.shell,
        cwd: N.cwd,
        stdio: F
      });
    if (G.pid === void 0) throw await Promise.race([he(1e3).then(() => new Error("Unable to launch the executable (undefined pid)")), new Promise(ne => G.once("error", ne))]);
    X = new nb(G, t);
  }
  l ? (X.stderr?.on("data", N => a(N.toString())), X.stdout?.on("data", N => c(N.toString()))) : (X.stderr?.resume(), X.stdout?.resume());
  let V = () => {
    h === "wholeBrowser" && X.kill();
  };
  process.on("exit", V), X.onExit(() => process.removeListener("exit", V));
  try {
    if (s.promisedPort) {
      let N;
      L = await Promise.race([s.promisedPort, new Promise((G, ne) => {
        N = X.onExit(ke => {
          ne(new $(bT(ke)));
        });
      })]).finally(() => N.dispose());
    }
    return {
      process: X,
      canReconnect: typeof L == "number",
      createConnection: async N => {
        let G = await X.transport({
          connection: L,
          inspectUri: b || void 0,
          url: H || void 0
        }, N);
        return new bt(G, t, n);
      }
    };
  } catch (N) {
    throw X.kill(), N;
  }
}
function s0(r, e = {}) {
  let {
      userDataDir: t = null,
      ignoreDefaultArgs: n = !1
    } = e,
    i = n === !0 ? new Ls() : Ls.default;
  return n instanceof Array && (i = i.filter(o => !n.includes(o))), t && (i = i.add("--user-data-dir", t)), i = i.merge(r), r.toArray().every(o => o.startsWith("-")) && e.hasUserNavigation && (i = i.add("about:blank")), i;
}
async function k3(r, e, t, n) {
  let {
    browserWSEndpoint: i,
    browserURL: o
  } = r;
  if (i) {
    let s = await Zr.create(i, e);
    return new bt(s, t, n);
  } else if (o) {
    let s = await tb(o, e, t),
      a = r.inspectUri ? Zy(r.inspectUri, r.pageURL, s) : s,
      c = await Zr.create(a, e);
    return new bt(c, t, n);
  }
  throw new Error("Either browserURL or browserWSEndpoint needs to be specified");
}
var En = class {
  constructor(e, t, n) {
    this.logger = e;
    this.pathResolver = t;
    this.vscode = n;
    this._disposables = [];
    this._onTerminatedEmitter = new D();
    this.onTerminated = this._onTerminatedEmitter.event;
    this._onTargetListChangedEmitter = new D();
    this.onTargetListChanged = this._onTargetListChangedEmitter.event;
  }
  dispose() {
    for (let e of this._disposables) e.dispose();
    this._disposables = [], this._attemptTimer && clearTimeout(this._attemptTimer), this._targetManager && this._targetManager.dispose();
  }
  resolveParams(e) {
    return e.request === "attach" && (e.type === "pwa-chrome" || e.type === "pwa-msedge" && typeof e.useWebView != "object") && e.browserAttachLocation === "workspace";
  }
  async launch(e, t) {
    return this.resolveParams(e) ? (this._lastLaunchParams = {
      ...e,
      timeout: 1 / 0
    }, await this.attemptToAttach(this._lastLaunchParams, t), {
      blockSessionTermination: !0
    }) : {
      blockSessionTermination: !1
    };
  }
  _scheduleAttach(e, t) {
    this._attemptTimer = setTimeout(() => {
      this._attemptTimer = void 0, this.attemptToAttach(e, {
        ...t,
        cancellationToken: Rt
      });
    }, 1e3);
  }
  createTargetManager(e, t, n) {
    return Ds.connect(e, void 0, this.pathResolver, t, this.logger, n.telemetryReporter, n.targetOrigin);
  }
  async attemptToAttach(e, t) {
    let n = await this.acquireConnectionForBrowser(t, e);
    this._connection = n, n.onDisconnected(() => {
      this._connection = void 0, this._targetManager && (this._targetManager.dispose(), this._targetManager = void 0, this._onTargetListChangedEmitter.fire()), this._lastLaunchParams === e && e.restart ? this._scheduleAttach(e, t) : this._onTerminatedEmitter.fire({
        killed: !0,
        code: 0
      });
    }, void 0, this._disposables);
    let i = this._targetManager = await this.createTargetManager(n, e, t);
    if (!i) return;
    i.serviceWorkerModel.onDidChange(() => this._onTargetListChangedEmitter.fire()), i.frameModel.onFrameNavigated(() => this._onTargetListChangedEmitter.fire()), i.onTargetAdded(() => {
      this._onTargetListChangedEmitter.fire();
    }), i.onTargetRemoved(() => {
      this._onTargetListChangedEmitter.fire(), i.targetList().length || (this._onTerminatedEmitter.fire({
        killed: !0,
        code: 0
      }), this._connection?.close());
    });
    let o = await Promise.race([i.waitForMainTarget(await this.getTargetFilter(i, e)), he(e.timeout).then(() => {
      throw new $(Qm());
    })]);
    return typeof o == "string" ? o : void 0;
  }
  async getTargetFilter(e, t) {
    let n = ts(t),
      i = ou(n);
    if (t.targetSelection !== "pick") return i;
    let o = await e.getCandiateInfo(i);
    if (o.length === 0) return i;
    if (o.length === 1 || !this.vscode) return c => c.targetId === o[0].targetId;
    let s = ib.t("Select a tab"),
      a = await this.vscode.window.showQuickPick(o.map(c => ({
        label: c.title,
        detail: c.url,
        targetId: c.targetId
      })), {
        matchOnDescription: !0,
        matchOnDetail: !0,
        placeHolder: s
      });
    return a ? c => c.targetId === a.targetId : i;
  }
  async acquireConnectionForBrowser({
    telemetryReporter: e,
    cancellationToken: t
  }, n) {
    for (; this._lastLaunchParams === n;) try {
      return await this.acquireConnectionInner(e, n, t);
    } catch (i) {
      if (t.isCancellationRequested) throw new $(Hd(ib.t("Cannot connect to the target at {0}: {1}", `${n.address}:${n.port}`, i.message)));
      await he(1e3);
    }
    throw new $(Hd(ib.t("Cannot connect to the target at {0}: {1}", `${n.address}:${n.port}`, "Cancelled")));
  }
  async acquireConnectionInner(e, t, n) {
    let i = `http://${t.address}:${t.port}`;
    return await k3({
      browserURL: i,
      inspectUri: t.inspectUri,
      pageURL: t.url
    }, n, this.logger, e);
  }
  async terminate() {
    this._lastLaunchParams = void 0, this._connection?.close();
  }
  async restart() {
    if (this._targetManager) for (let e of this._targetManager.targetList()) e.type() === "page" && !e.name().startsWith("devtools://") && e.restart();
  }
  targetList() {
    let e = this._targetManager;
    return e ? e.targetList() : [];
  }
};
En = I([(0, $s.injectable)(), m(0, (0, $s.inject)(W)), m(1, (0, $s.inject)(Oe)), m(2, (0, $s.optional)()), m(2, (0, $s.inject)(Pr))], En);
var Jn = g(T());
var M3 = g(WI()),
  O3 = g(ie()),
  Ff = g(require("fs")),
  ks = g(T()),
  wl = g(require("path"));