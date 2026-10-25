var Vi = class {
  constructor(e, t, n, i, o) {
    this.storagePath = e;
    this.logger = t;
    this.pathResolver = n;
    this.initializeParams = i;
    this.fs = o;
    this._disposables = new ce();
    this._onTerminatedEmitter = new D();
    this.onTerminated = this._onTerminatedEmitter.event;
    this._onTargetListChangedEmitter = new D();
    this.onTargetListChanged = this._onTargetListChangedEmitter.event;
    this._terminatedCts = new Pt();
  }
  dispose() {
    this._disposables.dispose();
  }
  async launchBrowser({
    runtimeExecutable: e,
    trace: t,
    includeDefaultArgs: n,
    includeLaunchArgs: i,
    runtimeArgs: o,
    userDataDir: s,
    env: a,
    cwd: c,
    port: u,
    url: l,
    file: p,
    inspectUri: d,
    webRoot: f,
    cleanUp: h,
    launchUnelevated: H
  }, b, A, L, F) {
    let X = await this.findBrowserPath(e || "stable"),
      B;
    return typeof s == "string" ? B = wl.resolve(s) : s && (B = wl.resolve(wl.join(this.storagePath, o?.includes("--headless") ? ".headless-profile" : ".profile"))), Ff.mkdirSync(this.storagePath, {
      recursive: !0
    }), B && (Ff.mkdirSync(B, {
      recursive: !0
    }), B = Ff.realpathSync(B)), await $3(b, X, this.logger, L, this.initializeParams, A, {
      onStdout: V => b.output({
        category: "stdout",
        output: V
      }),
      onStderr: V => b.output({
        category: "stderr",
        output: V
      }),
      dumpio: typeof t == "boolean" ? t : t.stdio,
      cleanUp: h,
      hasUserNavigation: !!(l || p),
      cwd: c || f || void 0,
      env: wt.merge(wt.processEnv(), a),
      args: o || [],
      userDataDir: B,
      connection: u || (d ? 0 : "pipe"),
      launchUnelevated: H,
      ignoreDefaultArgs: !n,
      includeLaunchArgs: i,
      url: l,
      inspectUri: d,
      promisedPort: F
    });
  }
  getFilterForTarget(e) {
    return ou(ts(e, ["about:blank"]));
  }
  async doLaunch(e, t) {
    let n;
    try {
      n = await this.launchBrowser(e, t.dap, t.cancellationToken, t.telemetryReporter);
    } catch (u) {
      throw new $(aA(u));
    }
    let i = new Pt(this._terminatedCts.token);
    n.process.onExit(() => this.fireTerminatedEvent());
    let o = () => n.canReconnect && !i.token.isCancellationRequested,
      s = async u => {
        if (this._targetManager?.dispose(), this._targetManager = void 0, this._onTargetListChangedEmitter.fire(), o() && (await he(1e3), o())) {
          t.dap.output({
            category: "stderr",
            output: O3.t("Browser connection failed, will retry: {0}", u?.message || "Connection closed")
          });
          try {
            return await he(2e3), await a();
          } catch {}
        }
        n.process.kill(), this.fireTerminatedEvent();
      },
      a = async () => {
        if (!i.token.isCancellationRequested) try {
          let u = await n.createConnection(i.token),
            l = await this.launchCdp(e, n, u, {
              ...t,
              cancellationToken: i.token
            });
          await this.finishLaunch(l, e), u.onDisconnected(() => s());
        } catch (u) {
          if (o()) return s(u);
          throw n.process.kill(), new $(aA(u));
        }
      },
      c = t.cancellationToken.onCancellationRequested(() => i.cancel());
    try {
      await a();
    } finally {
      c.dispose();
    }
  }
  async launchCdp(e, t, n, i) {
    if (this._connectionForTest = n, this._targetManager = await Ds.connect(n, t.process, this.pathResolver, e, this.logger, i.telemetryReporter, i.targetOrigin), !this._targetManager) throw new $(Hd());
    this._targetManager.serviceWorkerModel.onDidChange(() => this._onTargetListChangedEmitter.fire()), this._targetManager.frameModel.onFrameNavigated(() => this._onTargetListChangedEmitter.fire()), this._disposables.push(this._targetManager), this._targetManager.onTargetAdded(() => {
      this._onTargetListChangedEmitter.fire();
    }), this._targetManager.onTargetRemoved(() => {
      this._onTargetListChangedEmitter.fire();
    });
    let o = this.getFilterForTarget(e),
      s = await Ni(this._targetManager.waitForMainTarget(o), i.cancellationToken, "Could not attach to main target");
    if (!s) throw new $(Qm());
    return s;
  }
  async finishLaunch(e, t) {
    if ("skipNavigateForTest" in t) return;
    let n;
    if (t.file) {
      let i = wl.resolve(t.webRoot || t.rootPath || "", t.file),
        o = Math.min(i.includes("#") ? i.indexOf("#") : 1 / 0, i.includes("?") ? i.indexOf("?") : 1 / 0);
      isFinite(o) && !(await Fr(this.fs, i)) ? n = we(i.slice(0, o)) + i.slice(o) : n = we(i);
    } else n = t.url;
    n && (await e.cdp().Page.navigate({
      url: n
    }));
  }
  async launch(e, t) {
    let n = this.resolveParams(e);
    return n ? (await this.doLaunch(n, t), {
      blockSessionTermination: !0
    }) : {
      blockSessionTermination: !1
    };
  }
  async terminate() {
    this._targetManager ? await this._targetManager.closeBrowser() : this.fireTerminatedEvent();
  }
  async restart() {
    for (let e of this.targetList()) e.type() === "page" && e.restart();
  }
  async findBrowserByExe(e, t) {
    return t === "*" ? ((await e.findWhere(i => i.quality === "stable")) || (await e.findAll())[0])?.path : (0, M3.isQuality)(t) ? (await e.findWhere(n => n.quality === t))?.path : t;
  }
  targetList() {
    let e = this._targetManager;
    return e ? e.targetList() : [];
  }
  connectionForTest() {
    return this._connectionForTest;
  }
  fireTerminatedEvent() {
    this._terminatedCts.token.isCancellationRequested || (this._terminatedCts.cancel(), this._onTerminatedEmitter.fire({
      code: 0,
      killed: !0
    }));
  }
};
Vi = I([(0, ks.injectable)(), m(0, (0, ks.inject)(Ri)), m(1, (0, ks.inject)(W)), m(2, (0, ks.inject)(Oe)), m(3, (0, ks.inject)(Er)), m(4, (0, ks.inject)(se))], Vi);
var ic = class extends Vi {
  constructor(t, n, i, o, s, a) {
    super(t, n, s, a, o);
    this.browserFinder = i;
  }
  resolveParams(t) {
    return t.type === "pwa-chrome" && t.request === "launch" && t.browserLaunchLocation === "workspace" ? t : void 0;
  }
  async findBrowserPath(t) {
    let n = await this.findBrowserByExe(this.browserFinder, t);
    if (!n || !(await uo(this.fs, n))) throw new $(Ym("Chrome", t, (await this.browserFinder.findAll()).map(i => i.quality)));
    return n;
  }
};
ic = I([(0, Jn.injectable)(), m(0, (0, Jn.inject)(Ri)), m(1, (0, Jn.inject)(W)), m(2, (0, Jn.inject)(xa)), m(2, (0, Jn.tagged)("browser", "chrome")), m(3, (0, Jn.inject)(se)), m(4, (0, Jn.inject)(Oe)), m(5, (0, Jn.inject)(Er))], ic);
var N3 = require("crypto"),
  Yn = g(T()),
  F3 = require("net"),
  B3 = require("os"),
  U3 = require("path");
var Zte = ["--do-not-de-elevate"],
  Al = class extends Vi {
    constructor(t, n, i, o, s, a) {
      super(t, n, s, a, o);
      this.browserFinder = i;
    }
    resolveParams(t) {
      return t.type === "pwa-msedge" && t.request === "launch" && t.browserLaunchLocation === "workspace" ? t : void 0;
    }
    launchBrowser(t, n, i, o) {
      return super.launchBrowser({
        ...t,
        runtimeArgs: t.runtimeArgs ?? Zte
      }, n, i, o, t.useWebView ? this.getWebviewPort(t, o) : void 0);
    }
    getFilterForTarget(t) {
      return t.useWebView && t.urlFilter ? ou(ts(t)) : super.getFilterForTarget(t);
    }
    async getWebviewPort(t, n) {
      let i = Ee();
      if (!t.runtimeExecutable) return i.resolve(t.port), i.promise;
      let o = t.runtimeExecutable.split(/\\|\//).pop(),
        s = `VSCode_${(0, N3.randomBytes)(12).toString("base64")}`,
        a = `\\\\.\\pipe\\WebView2\\Debugger\\${o}\\${s}`,
        c = (0, F3.createServer)(u => {
          u.on("data", async l => {
            let p = JSON.parse(l.toString()),
              d = p.devtoolsActivePort || "",
              f = parseInt(d.split(`
`).shift() || ""),
              h = t.port || f;
            i.resolve(h);
            let H = `ws://${t.address}:${h}/devtools/${p.type}/${p.id}`,
              b = await Zr.create(H, Rt),
              A = new bt(b, this.logger, n);
            await A.rootSession().Runtime.runIfWaitingForDebugger({}), A.close();
          });
        });
      return c.on("error", i.reject), c.on("close", () => i.resolve(t.port)), c.listen(a), t.userDataDir = t.userDataDir || (0, U3.join)((0, B3.tmpdir)(), `vscode-js-debug-userdatadir_${t.port}`), t.env = t.env || {}, t.env.WEBVIEW2_USER_DATA_FOLDER = t.userDataDir.toString(), t.env.WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS = `--remote-debugging-port=${t.port}`, t.env.WEBVIEW2_WAIT_FOR_SCRIPT_DEBUGGER = "true", t.env.WEBVIEW2_PIPE_FOR_SCRIPT_DEBUGGER = s, i.promise;
    }
    async findBrowserPath(t) {
      let n = await this.findBrowserByExe(this.browserFinder, t);
      if (!n || !(await uo(this.fs, n))) throw new $(Ym("Edge", t, (await this.browserFinder.findAll()).map(i => i.quality)));
      return n;
    }
  };
Al = I([(0, Yn.injectable)(), m(0, (0, Yn.inject)(Ri)), m(1, (0, Yn.inject)(W)), m(2, (0, Yn.inject)(xa)), m(2, (0, Yn.tagged)("browser", "edge")), m(3, (0, Yn.inject)(se)), m(4, (0, Yn.inject)(Oe)), m(5, (0, Yn.inject)(Er))], Al);
var _o = g(T());
var W3 = require("crypto"),
  ob = g(T());
var ere = 0,
  qi = class {
    constructor(e) {
      this.portLeaseTracker = e;
      this.teardown = new WeakMap();
    }
    async launch(e, t, n) {
      this.server && this.server.close();
      let i = `/${(0, W3.randomBytes)(20).toString("hex")}`,
        o = this.server = await gg(this.portLeaseTracker, {
          perMessageDeflate: !0,
          host: "127.0.0.1",
          path: i
        }),
        s = ++ere;
      e.launchBrowserInCompanion({
        ...n,
        serverPort: o.address().port,
        path: i,
        launchId: s
      });
      let a = await Ni(new Promise((u, l) => {
          o.once("connection", u), o.once("error", l);
        }), t, "Timed out waiting for browser connection"),
        c = new Zr(a);
      return this.teardown.set(c, () => e.killCompanionBrowser({
        launchId: s
      })), c;
    }
    close(e) {
      this.teardown.get(e)?.();
    }
    dispose() {
      this.server?.close(), this.server = void 0;
    }
  };
qi = I([(0, ob.injectable)(), m(0, (0, ob.inject)(Ke))], qi);
var _l = class extends En {
  constructor(t, n, i, o) {
    super(n, i, o);
    this.helper = t;
  }
  resolveParams(t) {
    return t.request === "attach" && (t.type === "pwa-chrome" || t.type === "pwa-msedge") && t.browserAttachLocation === "ui";
  }
  async acquireConnectionForBrowser(t, n) {
    let i = await this.helper.launch(t.dap, t.cancellationToken, {
      type: n.type === "pwa-chrome" ? "chrome" : "edge",
      params: n,
      attach: {
        host: n.address,
        port: n.port
      }
    });
    return new bt(i, this.logger, t.telemetryReporter);
  }
};
_l = I([(0, _o.injectable)(), m(0, (0, _o.inject)(qi)), m(1, (0, _o.inject)(W)), m(2, (0, _o.inject)(Oe)), m(3, (0, _o.optional)()), m(3, (0, _o.inject)(Pr))], _l);
var So = g(T());
var Sl = class extends Vi {
  constructor(t, n, i, o, s, a) {
    super(t, n, i, o, s);
    this.helper = a;
  }
  resolveParams(t) {
    return (t.type === "pwa-chrome" || t.type === "pwa-msedge") && t.request === "launch" && t.browserLaunchLocation === "ui" ? t : void 0;
  }
  async launchBrowser(t, n, i, o) {
    let s = await this.helper.launch(n, i, {
      type: t.type === "pwa-chrome" ? "chrome" : "edge",
      browserArgs: s0(new Ls(t.runtimeArgs || []), {
        hasUserNavigation: !!t.url,
        ignoreDefaultArgs: !t.includeDefaultArgs
      }).setConnection(t.port || "pipe").toArray(),
      params: t
    });
    return {
      canReconnect: !1,
      createConnection: () => Promise.resolve(new bt(s, this.logger, o)),
      process: {
        onExit: new D().event,
        onError: new D().event,
        transport: () => Promise.resolve(s),
        kill: () => this.helper.close(s)
      }
    };
  }
  async findBrowserPath() {
    throw new Error("not implemented");
  }
};
Sl = I([(0, So.injectable)(), m(0, (0, So.inject)(Ri)), m(1, (0, So.inject)(W)), m(2, (0, So.inject)(Oe)), m(3, (0, So.inject)(Er)), m(4, (0, So.inject)(se)), m(5, (0, So.inject)(qi))], Sl);
var Rs = g(T()),
  z3 = require("net");
var El = class extends En {
  constructor(e, t, n) {
    super(e, t, n);
  }
  resolveParams(e) {
    return e.request === "attach" && e.type === "pwa-msedge" && typeof e.useWebView == "object";
  }
  async acquireConnectionForBrowser(e, t) {
    let {
        getAppContainerProcessTokens: n
      } = await Promise.resolve().then(() => g(X3())),
      i = n(t.useWebView.pipeName);
    if (!i) throw new $(hT());
    let o = i.map(c => (0, z3.connect)(c)),
      s;
    try {
      s = await Ni(Ai(o.map(c => new Promise(u => c.on("error", () => u(void 0)).on("connect", () => u(c))))), e.cancellationToken);
    } finally {
      for (let c of o) c !== s && c.destroy();
    }
    if (!s) throw new $(HT());
    let a = new Sn(this.logger, s);
    return new bt(a, this.logger, e.telemetryReporter);
  }
};
El = I([(0, Rs.injectable)(), m(0, (0, Rs.inject)(W)), m(1, (0, Rs.inject)(Oe)), m(2, (0, Rs.optional)()), m(2, (0, Rs.inject)(Pr))], El);
var Dl = g(T()),
  cU = require("net");
var en = g(T());
var Bf = Symbol("ILinkedBreakpointLocation");
var rU = g(require("path"));
var Wf = g(T()),
  Os = g(require("path")),
  tU = require("url");
var J3 = require("fs"),
  Eo = g(require("path"));
function ab(r, e) {
  return r ? (r.endsWith("/") || (r += "/"), r + e) : e;
}
async function cb(r, e, t, n, i) {
  e = nt(e) || e;
  let o;
  if (r) {
    if (_r(r)) o = nt(r);else if (sr(r)) o = (await n(r, t, i)) || r;else if (Eo.isAbsolute(e)) o = are(e, r);else {
      let s = vA(e) || "/",
        a = await n(s, t, i),
        c = Eo.dirname(a);
      o = Go(c, r);
    }
    i.verbose("sourcemap.parsing", "resolved sourceRoot", {
      sourceRoot: r,
      absSourceRoot: o
    });
  } else if (Eo.isAbsolute(e)) o = Eo.dirname(e), i.verbose("sourcemap.parsing", "no sourceRoot specified, using script dirname", {
    absSourceRoot: o
  });else {
    let s = vA(e) || "/placeholder.js",
      a = await n(s, t, i);
    o = a ? Eo.dirname(a) : "", i.verbose("sourcemap.parsing", "no sourceRoot specified, using webRoot + script path dirname", {
      absSourceRoot: o
    });
  }
  return o = a$(o), o = pt(o), o;
}
var Uf = async (r, e, t) => {
    if (!r || !r.startsWith("/")) return "";
    let n = Object.keys(e).sort((i, o) => o.length - i.length);
    for (let i of n) {
      if (!i) continue;
      let o = e[i];
      if (i[0] !== "/" && (t.verbose("sourcemap.parsing", `Keys should be absolute: ${i}`), i = "/" + i), ore(i, r)) return sre(i, o, r);
    }
    return "";
  },
  Y3 = (r, e) => async (t, n, i) => {
    if (process.platform === "win32" && /^[a-z]:/i.test(t)) return t;
    let o = await ru(r, Eo.dirname(e), "package.json");
    if (!o) return Uf(t, n, i);
    let s = await Uf(t, BP(n, a => a.length >= o.length), i);
    return process.platform !== "win32" && t !== "/" && !s && (await J3.promises.stat(t).catch(() => {}))?.isDirectory() ? t : s || o;
  };
function ore(r, e) {
  return r === e ? !0 : (r.endsWith("/") || (r += "/"), e.startsWith(r));
}
function sre(r, e, t) {
  let n = decodeURIComponent(t.substring(r.length));
  return n ? Go(e, n) : e;
}
function are(r, e) {
  return Br(Eo.dirname(r), e);
}
var eU = g(Md()),
  Cl = g(require("path"));
var pb = "*",
  Q3 = new RegExp(fr(pb), "g"),
  ub = "?:" + pb,
  cre = new RegExp(fr(ub), "g"),
  a0 = (r, e) => {
    let t = e.match(r);
    return r.lastIndex = 0, t ? t.length : 0;
  },
  Z3 = new RegExp(`${fr(ub)}|${fr(pb)}`, "g"),
  lb = class {
    constructor(e, t) {
      this.logger = t;
      this.replacers = [];
      let n = Object.keys(e).sort((i, o) => o.replace(ub, "*").length - i.replace(ub, "*").length);
      for (let i of n) {
        let o = e[i];
        if (!o.includes("*") && /\$[0-9'`&]/.test(o)) {
          this.replacers.push([new RegExp(`^${i}$`, "i"), o]);
          continue;
        }
        let s = Te(i),
          a = `"${s}": "${o}"`,
          c = a0(Q3, s) - a0(cre, s);
        if (c > 1) {
          t.warn("runtime.sourcemap", `Warning: only one asterisk allowed in a sourceMapPathOverrides entry - ${a}`);
          continue;
        }
        if (a0(Q3, o) > c) {
          t.warn("runtime.sourcemap", `The right side of a sourceMapPathOverrides entry must have 0 or 1 asterisks - ${a}}`);
          continue;
        }
        let u = "^",
          l = 0;
        for (Z3.lastIndex = 0;;) {
          let p = Z3.exec(s);
          if (u += fr(s.slice(l, p?.index), "/"), !p) break;
          p[0] === pb ? u += "(.*?)" : u += ".*?", l = p.index + p[0].length;
        }
        c === 0 && (u += "([\\/\\\\].*)?", o += "*"), this.replacers.push([new RegExp(u + "$", "i"), o.replace(/\$/g, "$$$$").replace(/\*/, "$1")]);
      }
    }
    apply(e) {
      let t = Te(e);
      for (let [n, i] of this.replacers) {
        let o = t.replace(n, i);
        if (o !== t) return this.logger.verbose("runtime.sourcemap", `SourceMap: mapping ${e} => ${o}, via sourceMapPathOverrides entry - ${n.toString()}`), Go(o);
      }
      return e;
    }
  };
var ure = /\x00/,
  Pl = class {
    constructor(e, t) {
      this.options = e;
      this.logger = t;
      this.sourceMapOverrides = new lb(this.options.sourceMapOverrides, this.logger);
      this.resolvePatterns = this.options.resolveSourceMapLocations?.map(e => {
        let t = e.startsWith("!") ? "!" : "",
          n = e.slice(t.length).replace(/(?<!\.)\.[^./\\]+$/, ".*");
        if (!sr(n)) return Te(e);
        n = Te(Br(n));
        let i = Ww(this.options.workspaceFolder),
          o = Ww(n),
          s = 0;
        for (let a = 0; a < i.length && a < o.length && o[a].toLowerCase() === i[a].toLowerCase(); a++) s += i[a].length + 1;
        return n = n.slice(0, s).replace(/[\[\]\(\)\{\}\!\*]/g, "\\$&") + n.slice(s), t + n;
      });
    }
    shouldResolveSourceMap({
      sourceMapUrl: e,
      compiledPath: t
    }) {
      if (t.startsWith(Ss)) return !1;
      if (!this.resolvePatterns || this.resolvePatterns.length === 0) return !0;
      let n = nt(e) || qt(e) && t || e;
      if (n.startsWith("webpack-internal:///")) return !0;
      let i = Wm(e) ? !1 : bA(),
        o = this.rebaseRemoteToLocal(n);
      return (0, eU.default)((o !== n ? [n, o] : [n]).map(Te), this.resolvePatterns, {
        dot: !0,
        nocase: !i
      }).length > 0;
    }
    rebaseRemoteToLocal(e) {
      if (!this.options.remoteRoot || !this.options.localRoot || !this.canMapPath(e)) return Cl.resolve(e);
      let t = ld(this.options.remoteRoot, e);
      if (t.startsWith("..")) return "";
      let n = Go(this.options.localRoot, t);
      return n = jw(n), this.logger.verbose("runtime.sourcemap", `Mapped remoteToLocal: ${e} -> ${n}`), Br(n);
    }
    rebaseLocalToRemote(e) {
      if (!this.options.remoteRoot || !this.options.localRoot || !this.canMapPath(e)) return e;
      let t = ld(this.options.localRoot, e),
        n = Go(this.options.remoteRoot, t);
      return n = pt(n, !0), this.logger.verbose("runtime.sourcemap", `Mapped localToRemote: ${e} -> ${n}`), n;
    }
    normalizeSourceMapUrl(e) {
      e = e.replace(ure, "");
      let t = e.lastIndexOf("?");
      return t !== -1 && e.slice(t - 4, t) !== ".vue" && (e = e.slice(0, t)), e;
    }
    canMapPath(e) {
      return Cl.posix.isAbsolute(e) || Cl.win32.isAbsolute(e) || _r(e);
    }
  };
var c0 = "https?:\\/\\/[^\\/]+\\/",
  Ms = class extends Pl {
    constructor(t, n, i, o) {
      super(i, o);
      this.vueMapper = t;
      this.fsUtils = n;
    }
    absolutePathToUrlPath(t) {
      t = Os.normalize(t);
      let {
          baseUrl: n,
          pathMapping: i
        } = this.options,
        o = ["/", i["/"]],
        s = Object.entries(i).sort(([u, l], [p, d]) => d.length - l.length || p.length - u.length).find(([, u]) => Um(u, t)) || o;
      if (!s) return {
        url: we(t),
        needsWildcard: !1
      };
      if (n && _r(n)) return {
        url: iu(t),
        needsWildcard: !1
      };
      let a = es(Os.relative(s[1], t)),
        c = s[0].replace(/\/$|^\//g, "");
      return c && (a = c + "/" + a), !n && !IH(a) ? {
        url: a,
        needsWildcard: !0
      } : {
        url: uH(n, a),
        needsWildcard: !1
      };
    }
    async urlToAbsolutePath({
      url: t,
      map: n
    }) {
      let i = t.indexOf("?");
      return i !== -1 && t.slice(i - 4, i) !== ".vue" && (t = t.slice(0, i)), n ? this.sourceMapSourceToAbsolute(t, n) : this.simpleUrlToAbsolute(t);
    }
    async simpleUrlToAbsolute(t) {
      if (!t) return;
      if (_r(t)) {
        let s = nt(t);
        if (await this.fsUtils.exists(s)) return s;
        let a = c$(t);
        return (await this.fsUtils.exists(a)) ? a : s;
      }
      t = this.sourceMapOverrides.apply(t);
      let n;
      try {
        let s = new tU.URL(t);
        if (!s.pathname || s.pathname === "/" ? n = "index.html" : n = s.pathname, s.protocol === "webpack-internal:") return;
      } catch {
        n = t;
      }
      let i = Os.extname(n),
        o = n.replace(/^\//, "").split(/[\/\\]/);
      for (; o.length > 0;) {
        let s = "/" + o.join("/"),
          a = await Uf(s, this.options.pathMapping, this.logger);
        if (a) {
          if (!i && (await this.fsUtils.exists(a + ".html"))) return a + ".html";
          if (await this.fsUtils.exists(a)) return a;
        }
        o.shift();
      }
    }
    async sourceMapSourceToAbsolute(t, n) {
      if (!this.shouldResolveSourceMap(n.metadata)) return;
      switch (this.vueMapper.getVueHandling(t)) {
        case 2:
          return;
        case 1:
          let a = await this.vueMapper.lookup(t);
          if (a) return pt(a);
          break;
        default:
      }
      t = this.normalizeSourceMapUrl(t);
      let {
          pathMapping: i
        } = this.options,
        o = ab(n.sourceRoot, t),
        s = this.sourceMapOverrides.apply(o);
      if (s !== o) {
        s = pt(s);
        let a = Br(i["/"], "..", "ClientApp", ld(i["/"], s));
        return this.options.clientID === "visualstudio" && o.startsWith("webpack:///") && !(await this.fsUtils.exists(s)) && (await this.fsUtils.exists(a)) ? a : s;
      }
      return _r(t) ? nt(t) : Os.isAbsolute(t) ? pt(t) : Br(await cb(n.sourceRoot, n.metadata.compiledPath, i, Uf, this.logger), t);
    }
    absolutePathToUrlRegexp(t) {
      let n = this.absolutePathToUrlPath(t),
        i = n.url,
        o = i.length;
      i.endsWith("index.html") ? (o = i.length - 10 - 1, i = i.slice(0, o) + "\\/?($|index(\\.html)?)") : i.endsWith(".html") && (o = i.length - 5, i = i.slice(0, o) + "(\\.html)?");
      let s = 0;
      n.needsWildcard && (i = c0 + i, s = c0.length, o += c0.length);
      let a = un(i, [s, o]);
      return n.needsWildcard ? `${un(we(t))}|${a}` : a;
    }
  };
Ms = I([(0, Wf.injectable)(), m(0, (0, Wf.inject)(pl)), m(1, (0, Wf.inject)(or))], Ms);
var db = class extends Ms {
  constructor(t, n, i, o) {
    super(t, n, i, o);
    this.blazorInCodespacesRegexpSubstitution = "$1:\\$2";
    if (this.options.remoteFilePrefix) {
      let s = `\\${rU.default.sep}`,
        a = this.options.remoteFilePrefix.replace(new RegExp(s, "g"), s);
      this.blazorInCodespacesRegexp = new RegExp(`^${a}${s}([A-z])\\$${s}(.*)$`);
    } else this.blazorInCodespacesRegexp = new RegExp("");
  }
  absolutePathToUrlRegexp(t) {
    if (this.options.remoteFilePrefix) {
      let n = t.replace(this.blazorInCodespacesRegexp, this.blazorInCodespacesRegexpSubstitution),
        o = es(n).replace(/^(\w):(.*)$/, "$1$2"),
        s = un(o);
      if (s) {
        let a = `dotnet://.*\\.dll/${s}`;
        return this.logger.verbose("runtime.breakpoints", "absolutePathToUrlRegexp.blazor.remoteFs", {
          absolutePath: t,
          dotnetUrlRegexp: a
        }), a;
      }
    } else {
      let n = we(t),
        i = un(n),
        o = super.absolutePathToUrlRegexp(t);
      return i.includes(o) ? i : `${i}|${o}`;
    }
    return super.absolutePathToUrlRegexp(t);
  }
};
var nU = require("url");
function iU(r) {
  if ("file" in r && r.file) return iu(r.file);
  if (r.url) try {
    let e = new nU.URL(r.url);
    return e.pathname = "/", e.search = "", e.hash = "", e.protocol === "data:" ? void 0 : e.href;
  } catch {}
}
var oc = g(require("path")),
  sU = require("url");
var oU = "node:",
  Po = class r extends Pl {
    constructor(t, n, i, o) {
      super(i, o);
      this.fsUtils = t;
      this.linkedBp = n;
      this.options = i;
      this.logger = o;
    }
    static shouldWarnAboutSymlinks(t) {
      return "runtimeArgs" in t && !t.runtimeArgs?.includes("--preserve-symlinks");
    }
    static getOptions(t) {
      return {
        workspaceFolder: t.__workspaceFolder,
        resolveSourceMapLocations: t.resolveSourceMapLocations,
        basePath: t.cwd,
        sourceMapOverrides: t.sourceMapPathOverrides,
        remoteRoot: t.remoteRoot,
        localRoot: t.localRoot
      };
    }
    derive(t) {
      return new r(this.fsUtils, this.linkedBp, {
        ...this.options,
        ...t
      }, this.logger);
    }
    get resolutionOptions() {
      return this.options;
    }
    async urlToAbsolutePath({
      url: t,
      map: n
    }) {
      if (t = this.normalizeSourceMapUrl(t), t.startsWith(oU) && this.options.basePath) return t = oc.join(this.options.basePath, "lib", t.slice(oU.length)), t.endsWith(".js") || (t += ".js"), t;
      if (n) return this.sourceMapSourceToAbsolute(t, n);
      let i = nt(t);
      if (i) return this.rebaseRemoteToLocal(i);
      if (IH(t)) {
        let s = this.sourceMapOverrides.apply(t);
        t = s === t ? new sU.URL(t).pathname.slice(1) : s;
      } else if (oc.isAbsolute(t)) t = this.sourceMapOverrides.apply(t);else return `<node_internals>/${t}`;
      let o = Br(this.options.basePath ?? "", t);
      return this.rebaseRemoteToLocal(o);
    }
    absolutePathToUrl(t) {
      return we(this.rebaseLocalToRemote(oc.normalize(t)));
    }
    async absolutePathToUrlRegexp(t) {
      let n = t;
      try {
        n = await this.fsUtils.realPath(t);
      } catch {}
      return bH(n, t) ? un(this.absolutePathToUrl(t)) : (this.linkedBp?.warn(), un(this.absolutePathToUrl(t)) + "|" + un(this.absolutePathToUrl(n)));
    }
    async sourceMapSourceToAbsolute(t, n) {
      if (!this.shouldResolveSourceMap(n.metadata)) return;
      let i = ab(n.sourceRoot, t),
        o = this.sourceMapOverrides.apply(i);
      return o !== i ? pt(o) : _r(t) ? nt(t) : !oc.isAbsolute(t) && this.options.basePath ? Br(await cb(this.options.remoteRoot && sr(n.sourceRoot) && this.rebaseRemoteToLocal(n.sourceRoot) || n.sourceRoot, n.metadata.compiledPath, {
        "/": this.options.basePath
      }, Y3(this.fsUtils, n.metadata.compiledPath), this.logger), t) : this.rebaseRemoteToLocal(t) || t;
    }
  };
var gr = Symbol("ISourcePathResolverFactory"),
  Qn = class {
    constructor(e, t) {
      this.fsUtils = e;
      this.linkedBp = t;
    }
    create(e, t) {
      if (e.type === "pwa-node" || e.type === "node-terminal" || e.type === "pwa-extensionHost") return new Po(this.fsUtils, Po.shouldWarnAboutSymlinks(e) ? this.linkedBp : void 0, Po.getOptions(e), t);
      throw new Error(`Not usable for type ${e.type}`);
    }
  };
Qn = I([(0, en.injectable)(), m(0, (0, en.inject)(or)), m(1, (0, en.optional)()), m(1, (0, en.inject)(Bf))], Qn);
var xl = class {
  constructor(e, t, n, i) {
    this.initializeParams = e;
    this.vueMapper = t;
    this.fsUtils = n;
    this.linkedBp = i;
  }
  create(e, t) {
    if (e.type === "pwa-node" || e.type === "node-terminal" || e.type === "pwa-extensionHost") return new Po(this.fsUtils, Po.shouldWarnAboutSymlinks(e) ? this.linkedBp : void 0, Po.getOptions(e), t);
    {
      let n = !!e.inspectUri;
      return new (n ? db : Ms)(this.vueMapper, this.fsUtils, {
        workspaceFolder: e.__workspaceFolder,
        resolveSourceMapLocations: e.resolveSourceMapLocations,
        baseUrl: iU(e),
        localRoot: null,
        remoteRoot: null,
        pathMapping: {
          "/": e.webRoot,
          ...e.pathMapping
        },
        sourceMapOverrides: e.sourceMapPathOverrides,
        clientID: this.initializeParams.clientID,
        remoteFilePrefix: e.__remoteFilePrefix
      }, t);
    }
  }
};
xl = I([(0, en.injectable)(), m(0, (0, en.inject)(Er)), m(1, (0, en.inject)(pl)), m(2, (0, en.inject)(or)), m(3, (0, en.optional)()), m(3, (0, en.inject)(Bf))], xl);
var aU = require("url");
var fb = class extends Ds {
    constructor() {
      super(...arguments);
      this.baseFilter = ts(this.launchParams);
      this.filter = t => {
        let {
          debugWebWorkerExtHost: n,
          debugWebviews: i
        } = this.launchParams;
        return !!(n && (t.type === "worker" && t.title.startsWith("DebugWorkerExtensionHost") || t.type === "page" && t.title.includes("[Extension Development Host]")) || i && t.type === "iframe" && this.baseFilter(t));
      };
    }
    static async connectRenderer(t, n, i, o, s, a) {
      let u = await t.rootSession().Target.attachToBrowserTarget({});
      if (!u) return;
      let l = t.createSession(u.sessionId);
      return new this(t, void 0, l, n, o, s, i, a);
    }
    waitForMainTarget(t) {
      let n = this.launchParams;
      return n.debugWebWorkerExtHost && this._browser.Target.on("targetCreated", this.enqueueLifecycleFn(async ({
        targetInfo: i
      }) => {
        if (!i.url.includes(n.__sessionId)) return;
        let o = await this._browser.Target.attachToTarget({
          targetId: i.targetId,
          flatten: !0
        });
        o && this.attachedToTarget(i, o.sessionId, !1);
      })), super.waitForMainTarget(t);
    }
    attachedToTarget(t, n, i, o) {
      let s = super.attachedToTarget(t, n, i || this.filter(t), o, !1);
      return t.type === "iframe" && s.setComputeNameFn(lre), s;
    }
  },
  lre = r => {
    let e;
    try {
      e = new aU.URL(r.targetInfo.url);
    } catch {
      return;
    }
    switch (e.searchParams.get("purpose")) {
      case "customEditor":
        return `${e.searchParams.get("extensionId")} editor: ${e.host}`;
      case "notebookRenderer":
        return `Notebook Renderer: ${e.host}`;
      default:
        let t = e.searchParams.get("extensionId");
        return `Webview: ${t ? t + " " : ""} ${e.host}`;
    }
  };
var Zn = class extends En {
  constructor(t, n, i) {
    super(t, n);
    this.pathResolverFactory = i;
  }
  async launch(t, n) {
    if (t.type !== "pwa-extensionHost" || t.request !== "attach") return {
      blockSessionTermination: !1
    };
    let i = Zn.debugIdToRendererDebugPort.get(t.__sessionId);
    if (!i) return {
      blockSessionTermination: !1
    };
    let o = jo({
      name: "Webview",
      type: "pwa-chrome",
      request: "attach",
      port: i,
      __workspaceFolder: t.__workspaceFolder,
      urlFilter: "",
      resolveSourceMapLocations: t.resolveSourceMapLocations,
      ...t.rendererDebugOptions
    });
    return o.__sessionId = t.__sessionId, o.debugWebWorkerExtHost = t.debugWebWorkerHost, o.debugWebviews = t.debugWebviews, super.launch(o, n).catch(s => this.logger.error("runtime.exception", "Error in webview attach", {
      err: s
    })), {
      blockSessionTermination: !1
    };
  }
  async acquireConnectionInner(t, n, i) {
    let o = new ce(),
      s = await new Promise((a, c) => {
        let u = (0, cU.createConnection)({
          port: n.port
        }, () => a(u));
        u.on("error", c), o.push(i.onCancellationRequested(() => {
          u.destroy(), c(new Error("connection timed out"));
        }));
      }).finally(() => o.dispose());
    return new bt(new Sn(this.logger, s), this.logger, t);
  }
  async getTargetFilter(t) {
    return t.filter;
  }
  async createTargetManager(t, n, i) {
    return new fb(t, void 0, t.rootSession(), this.pathResolverFactory.create(n, this.logger), this.logger, i.telemetryReporter, n, i.targetOrigin);
  }
};
Zn.debugIdToRendererDebugPort = new Map(), Zn = I([(0, Dl.injectable)(), m(0, (0, Dl.inject)(W)), m(1, (0, Dl.inject)(Oe)), m(2, (0, Dl.inject)(gr))], Zn);
var Ns = class r {
  constructor() {
    this.target = {
      queue: []
    };
  }
  connectTo(e) {
    this.target = {
      logger: e
    };
  }
  info(e, t, n) {
    this.log({
      tag: e,
      timestamp: Date.now(),
      message: t,
      metadata: n,
      level: 1
    });
  }
  verbose(e, t, n) {
    this.log({
      tag: e,
      timestamp: Date.now(),
      message: t,
      metadata: n,
      level: 0
    });
  }
  warn(e, t, n) {
    this.log({
      tag: e,
      timestamp: Date.now(),
      message: t,
      metadata: n,
      level: 2
    });
  }
  error(e, t, n) {
    this.log({
      tag: e,
      timestamp: Date.now(),
      message: t,
      metadata: n,
      level: 3
    });
  }
  fatal(e, t, n) {
    this.log({
      tag: e,
      timestamp: Date.now(),
      message: t,
      metadata: n,
      level: 4
    });
  }
  log(e) {
    this.target && ("queue" in this.target ? this.target.queue.push(e) : this.target.logger.log(e));
  }
  getRecentLogs() {
    return this.target ? "queue" in this.target ? this.target.queue : this.target.logger.getRecentLogs() : [];
  }
  assert(e, t) {
    if (e === !1 || e === void 0 || e === null) {
      if (this.error("runtime.assertion", t, {
        error: new Error("Assertion failed")
      }), process.env.JS_DEBUG_THROW_ASSERTIONS) throw new Error(t);
      debugger;
      return !1;
    }
    return !0;
  }
  setup() {
    throw new Error("A ProxyLogger cannot be setup()");
  }
  dispose() {
    this.target = void 0;
  }
  forTarget() {
    return new r();
  }
};
var uU = Symbol("ITargetOrigin"),
  hb = class {
    constructor(e) {
      this.id = e;
    }
  },
  Ll = class {
    constructor(e) {
      this.id = e;
    }
  };
var mb = class {
  constructor(e, t) {
    this.parentList = e;
    this.logger = t;
    this.targets = new ji();
    this.onTerminatedEmitter = new D();
    this.onTerminated = this.onTerminatedEmitter.event;
    this.onTargetListChanged = this.targets.onChanged;
    e.onAdd(([, n]) => {
      n.parent && this.targets.get(n.parent.id) && this.targets.add(n.id, n.target);
    }), e.onRemove(([n]) => {
      this.targets.remove(n) && !this.targets.size && this.onTerminatedEmitter.fire({
        killed: !0,
        code: 0
      });
    });
  }
  async launch(e, t) {
    if (e.type !== "node-terminal" || e.request !== "attach") return {
      blockSessionTermination: !1
    };
    let n = this.parentList.get(e.delegateId);
    if (n === void 0) return setTimeout(() => this.onTerminatedEmitter.fire({
      killed: !0,
      code: 0
    }), 1), {
      blockSessionTermination: !0
    };
    let i = n.target.targetOrigin();
    if (!(i instanceof Ll)) throw new Error("Expected delegate session to have a mutable target origin");
    let o = n.target.logger;
    if (!(o instanceof Ns)) throw new Error("Expected delegate session to have a proxy logger");
    return i.id = t.targetOrigin.id, o.connectTo(this.logger), setTimeout(() => {
      this.targets.add(e.delegateId, n.target), n.dap.connect(t.dap);
    }, 0), {
      blockSessionTermination: !0
    };
  }
  terminate() {
    for (let e of this.targets.value()) e.stop();
    return Promise.resolve();
  }
  restart() {
    for (let e of this.targets.value()) e.restart();
    return Promise.resolve();
  }
  targetList() {
    return [...this.targets.value()];
  }
  dispose() {
    this.terminate();
  }
};
var lU = g(T());
var pre = 0,
  Gi = class {
    constructor() {
      this.delegateSessions = new ji();
      this.refsByTarget = new WeakMap();
    }
    createLauncher(e) {
      return new mb(this.delegateSessions, e);
    }
    addDelegate(e, t, n) {
      let i = {
        id: pre++,
        target: e,
        dap: t,
        parent: n && this.refsByTarget.get(n)
      };
      return this.refsByTarget.set(e, i), this.delegateSessions.add(i.id, i), i.id;
    }
    removeDelegate(e) {
      let t = this.refsByTarget.get(e);
      t && this.delegateSessions.remove(t.id);
    }
  };
Gi = I([(0, lU.injectable)()], Gi);
var PU = g(T());