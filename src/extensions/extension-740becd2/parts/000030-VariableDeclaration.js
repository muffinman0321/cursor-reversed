var Yr = class {
  constructor(e) {
    this.cdp = e;
    this.cdp.HeapProfiler.on("addHeapSnapshotChunk", ({
      chunk: t
    }) => this.currentWriter?.stream.write(t));
  }
  static canApplyTo() {
    return !0;
  }
  async start(e, t) {
    return {
      onStop: new D().event,
      onUpdate: new D().event,
      dispose: () => {},
      stop: async () => {
        await this.cdp.HeapProfiler.enable({}), await this.dumpToFile(t), await this.cdp.HeapProfiler.disable({});
      }
    };
  }
  async dumpToFile(e) {
    let {
      stream: t,
      promise: n
    } = this.currentWriter = {
      stream: (0, V1.createWriteStream)(e),
      promise: this.cdp.HeapProfiler.takeHeapSnapshot({})
    };
    await n, t.end(), this.currentWriter = void 0;
  }
};
Yr.type = "memory", Yr.extension = ".heapsnapshot", Yr.label = fS.t("Heap Snapshot"), Yr.description = fS.t("Generates a .heapsnapshot file you can open in VS Code or the Edge/Chrome devtools"), Yr.instant = !0, Yr = I([(0, Qg.injectable)(), m(0, (0, Qg.inject)(Qe))], Yr);
var ey = Symbol("IProfilerFactory"),
  ty = () => {
    let r = new Date();
    return ["vscode-profile", r.getFullYear(), r.getMonth() + 1, r.getDate(), r.getHours(), r.getMinutes(), r.getSeconds()].map(e => String(e).padStart(2, "0")).join("-");
  },
  Dr = class {
    constructor(e) {
      this.container = e;
    }
    get(e) {
      let t = Dr.ctors.find(n => n.type === e);
      if (!t) throw new Error(`Invalid profilter type ${e}`);
      return this.container.get(t);
    }
  };
Dr.ctors = [Ot, Jr, Yr], Dr = I([(0, Zg.injectable)(), m(0, (0, Zg.inject)(Su))], Dr);
var ry = Symbol("IProfileController"),
  Qu = class {
    constructor(e, t, n, i, o) {
      this.cdp = e;
      this.factory = t;
      this.basicCpuProfiler = n;
      this.breakpoints = i;
      this.shutdown = o;
      this.seenConsoleProfileNames = Object.create(null);
    }
    connect(e, t) {
      e.on("startProfile", async n => (await this.start(e, t, n), {})), e.on("stopProfile", () => this.stopProfiling(e)), this.cdp.Profiler.on("consoleProfileStarted", () => {
        e.output({
          output: hS.t("Console profile started") + `
`,
          category: "console"
        });
      }), this.cdp.Profiler.on("consoleProfileFinished", async n => {
        let i = this.saveConsoleProfile(e, n),
          o = this.shutdown.register(0, () => i);
        await i, o.dispose();
      }), t.onPaused(() => this.stopProfiling(e));
    }
    async start(e, t, n) {
      if (this.profile) throw new $(pT());
      this.profile = this.startProfileInner(e, t, n).catch(i => {
        throw this.profile = void 0, i;
      }), await this.profile;
    }
    async saveConsoleProfile(e, t) {
      let n;
      if (t.title) {
        n = t.title.replace(/[\/\\]/g, "-");
        let i = this.seenConsoleProfileNames[t.title] || 0;
        this.seenConsoleProfileNames[t.title] = i + 1, i > 0 && (n += `-${i}`);
      } else n = ty();
      n += Ot.extension, await this.basicCpuProfiler.save(t.profile, n), e.output({
        output: hS.t('CPU profile saved as "{0}" in your workspace folder', n) + `
`,
        category: "console"
      });
    }
    async startProfileInner(e, t, n) {
      let i = !1,
        o;
      if (n.stopAtBreakpoint?.length) {
        let l = new Set(n.stopAtBreakpoint);
        i = !0, o = p => !(p instanceof dn) || l.has(p.dapId);
      } else o = () => !1;
      await this.breakpoints.applyEnabledFilter(o);
      let s = (0, K1.join)((0, G1.tmpdir)(), `vscode-js-profile-${(0, q1.randomBytes)(4).toString("hex")}`),
        a = await this.factory.get(n.type).start(n, s),
        c = {
          file: s,
          profile: a,
          enableFilter: o,
          keptDebuggerOn: i
        };
      a.onUpdate(l => e.profilerStateUpdate({
        label: l,
        running: !0
      })), a.onStop(() => this.disposeProfile(c));
      let u = !!t.pausedDetails();
      return i ? await t.resume() : u && (await this.cdp.Debugger.disable({}), u && t.onResumed()), e.profileStarted({
        file: c.file,
        type: n.type
      }), c;
    }
    async stopProfiling(e) {
      let t = await this.profile?.catch(() => {});
      return !t || !this.profile ? {} : (this.profile = void 0, await t?.profile.stop(), e.profilerStateUpdate({
        label: "",
        running: !1
      }), {});
    }
    async disposeProfile({
      profile: e,
      enableFilter: t,
      keptDebuggerOn: n
    }) {
      n || (await this.cdp.Debugger.enable({})), await this.breakpoints.applyEnabledFilter(void 0, t), e.dispose();
    }
  };
Qu = I([(0, bs.injectable)(), m(0, (0, bs.inject)(Qe)), m(1, (0, bs.inject)(ey)), m(2, (0, bs.inject)(Ot)), m(3, (0, bs.inject)(mn)), m(4, (0, bs.inject)(Hs))], Qu);
var wn = g(T());
var bF = g(X1()),
  vF = require("dns"),
  Ty = g(yF()),
  Xa = g(T());
var ul = Symbol("IRequestOptionsProvider");
var _s = class {
  constructor(e, t) {
    this.fs = e;
    this.options = t;
    this.autoLocalhostPortFallbacks = {};
  }
  async fetch(e, t = Rt, n) {
    try {
      let o = (0, bF.dataUriToBuffer)(e);
      return {
        ok: !0,
        url: e,
        body: new TextDecoder().decode(o.buffer),
        statusCode: 200
      };
    } catch {}
    let i = sr(e) ? e : nt(e);
    if (i) try {
      return {
        ok: !0,
        url: e,
        body: await this.fs.readFile(i, "utf-8"),
        statusCode: 200
      };
    } catch (o) {
      return {
        ok: !1,
        url: e,
        error: o,
        statusCode: 200
      };
    }
    return this.fetchHttp(e, t, n);
  }
  async fetchJson(e, t, n) {
    let i = await this.fetch(e, t, {
      Accept: "application/json",
      ...n
    });
    if (!i.ok) return i;
    try {
      return {
        ...i,
        body: JSON.parse(i.body)
      };
    } catch (o) {
      return {
        ...i,
        ok: !1,
        url: e,
        error: o
      };
    }
  }
  async fetchHttp(e, t, n) {
    let i = new URL(e),
      o = i.protocol !== "http:",
      s = Number(i.port) ?? (o ? 443 : 80),
      a = {
        headers: n,
        followRedirect: !0
      };
    o && (await nu(e)) && (a.rejectUnauthorized = !1), this.options?.provideOptions(a, e);
    let c = i.hostname === "localhost";
    if (c && this.autoLocalhostPortFallbacks[s]) {
      let p = await this.requestHttp(i.toString(), a, t);
      return p.statusCode !== 503 ? p : (delete this.autoLocalhostPortFallbacks[s], this.requestHttp(e, a, t));
    }
    let l = await this.requestHttp(e, a, t);
    if (l.statusCode === 503 && c) {
      let p;
      try {
        p = await vF.promises.lookup(i.hostname);
      } catch {
        return l;
      }
      i.hostname = p.family === 6 ? "127.0.0.1" : "[::1]", l = await this.requestHttp(i.toString(), a, t), l.statusCode !== 503 && (this.autoLocalhostPortFallbacks[s] = i.hostname);
    }
    return l;
  }
  async requestHttp(e, t, n) {
    this.options?.provideOptions(t, e);
    let i = new ce();
    try {
      let o = (0, Ty.default)(e, t);
      i.push(n.onCancellationRequested(() => o.cancel()));
      let s = await o;
      return {
        ok: !0,
        url: e,
        body: s.body,
        statusCode: s.statusCode
      };
    } catch (o) {
      if (!(o instanceof Ty.RequestError)) throw o;
      let s = o.response ? String(o.response?.body) : o.message,
        a = o.response?.statusCode ?? 503;
      return {
        ok: !1,
        body: s,
        statusCode: a,
        url: e,
        error: new Jm(a, e, s)
      };
    } finally {
      i.dispose();
    }
  }
};
_s = I([(0, Xa.injectable)(), m(0, (0, Xa.inject)(se)), m(1, (0, Xa.optional)()), m(1, (0, Xa.inject)(ul))], _s);
var za = class extends _s {
  constructor(t, n, i, o, s) {
    super(t, s);
    this.logger = n;
    this.target = i;
    this.cdp = o;
    this.disposables = new ce();
  }
  dispose() {
    this.disposables.dispose();
  }
  async fetchHttp(t, n, i = {}) {
    let o = await super.fetchHttp(t, n, i);
    return o.ok ? o : (this.logger.info("runtime", "Network load failed, falling back to CDP", {
      url: t,
      res: o
    }), this.fetchOverBrowserNetwork(t, o));
  }
  async fetchOverBrowserNetwork(t, n) {
    if (!this.cdp) return n;
    let i = await this.cdp.Network.loadNetworkResource({
      frameId: this.target?.targetInfo.targetId,
      url: t,
      options: {
        includeCredentials: !0,
        disableCache: !0
      }
    });
    if (!i || !i.resource.success || !i.resource.httpStatusCode || i.resource.httpStatusCode >= 400 || !i.resource.stream) return n;
    let o = Number(i.resource.headers?.["Content-Length"]);
    isNaN(o) && (o = 1 / 0);
    let s = [],
      a = 0;
    for (;;) {
      let c = await this.cdp.IO.read({
        handle: i.resource.stream,
        offset: a
      });
      if (!c) return this.logger.info("runtime", "Stream error encountered in middle, falling back", {
        url: t
      }), n;
      let u = c.base64Encoded ? Buffer.from(c.data, "base64").toString() : c.data;
      if (a += Buffer.byteLength(u, "utf-8"), s.push(u), a >= o) {
        this.cdp.IO.close({
          handle: i.resource.stream
        });
        break;
      }
      if (c.eof) break;
    }
    return {
      ok: !0,
      body: s.join(""),
      statusCode: i.resource.httpStatusCode,
      url: t
    };
  }
};
za = I([(0, wn.injectable)(), m(0, (0, wn.inject)(se)), m(1, (0, wn.inject)(W)), m(2, (0, wn.optional)()), m(2, (0, wn.inject)(Ui)), m(3, (0, wn.optional)()), m(3, (0, wn.inject)(Qe)), m(4, (0, wn.optional)()), m(4, (0, wn.inject)(ul))], za);
var Es = g(T()),
  AF = g(Md());
var Ss = "node:";
function wF(r, e = fr) {
  let t = [];
  for (let n = 0; n < r.length; n++) {
    let i = r[n];
    if (i.startsWith("!")) {
      let o = IF(i.slice(1), e);
      for (let s = 0; s < t.length; s++) t[s] = `^(?!${o.slice(1)})${t[s].slice(1)}`;
    } else t.push(IF(i, e));
  }
  return t.map(n => new RegExp(n, "i"));
}
function IF(r, e = fr) {
  let t = r.split("/"),
    n = [];
  for (let i = 0; i < t.length; i++) {
    let o = t[i];
    if (o === "**") i === 0 ? n.push("(.+/)?") : i === t.length - 1 || n.push(".*/");else {
      if (o.includes("*")) {
        let s = o.split("*");
        n.push(s.map(a => e(a)).join("[^\\/]*"));
      } else n.push(e(o));
      n.push(i < t.length - 1 ? "\\/" : "$");
    }
  }
  return `^${n.join("")}`;
}
function eee(r) {
  let e = /^<node_internals>[\/\\](.*)$/,
    t = r.map(n => {
      n = n.trim();
      let i = e.exec(n);
      return i ? i[1] : null;
    }).filter(ot);
  return t.length > 0 ? t : void 0;
}
function tee(r, e) {
  return e.filter(n => !n.includes("<node_internals>")).map(n => sr(n) ? iu(r.rebaseLocalToRemote(n)) : Te(n)).map(yH);
}
var Wi = class {
  constructor({
    skipFiles: e
  }, t, n, i, o) {
    this.logger = n;
    this.cdp = i;
    this._regexForAuthored = jP(e => wF(e, t => Ed(t, 0, t.length, !0, !0)));
    this._scriptsWithSkipping = new Set();
    this._targetId = o.id(), this._rootTargetId = _F(o).id(), this._isUrlFromSourceMapSkipped = new _i(s => this._normalizeUrl(s)), this._authoredGlobs = tee(t, e), this._nodeInternalsGlobs = eee(e), this._initNodeInternals(o), this._updateSkippedDebounce = qP(500, () => this._updateGeneratedSkippedSources()), e.length && this._updateGeneratedSkippedSources(), Wi.sharedSkipsEmitter.event(s => {
      s.rootTargetId === this._rootTargetId && s.targetId !== this._targetId && this._toggleSkippingFile(s.params);
    });
  }
  setSourceContainer(e) {
    this._sourceContainer = e;
  }
  _testSkipNodeInternal(e) {
    return this._nodeInternalsGlobs ? (e.startsWith(Ss) && (e = e.slice(Ss.length)), (0, AF.default)([e], this._nodeInternalsGlobs).length > 0) : !1;
  }
  _testSkipAuthored(e) {
    return this._regexForAuthored(this._authoredGlobs).some(t => t.test(e));
  }
  _isNodeInternal(e, t) {
    return e.startsWith(Ss) ? !0 : t?.has(e) || /^internal\/.+\.js$/.test(e);
  }
  async _updateGeneratedSkippedSources() {
    let e = this._regexForAuthored(this._authoredGlobs).map(n => n.source),
      t = this._allNodeInternals?.settledValue;
    if (t) {
      e.push(`^(${Ss})?internal\\/`);
      for (let n of t) this._testSkipNodeInternal(n) && e.push(`^(${Ss})?${fr(n)}$`);
    }
    await this.cdp.Debugger.setBlackboxPatterns({
      patterns: e
    });
  }
  _normalizeUrl(e) {
    return Te(e.toLowerCase());
  }
  isScriptSkipped(e) {
    return this._isNodeInternal(e, this._allNodeInternals?.settledValue) ? this._testSkipNodeInternal(e) : (e = this._normalizeUrl(e), this._isUrlFromSourceMapSkipped.get(e) === !0 ? !0 : this._testSkipAuthored(e));
  }
  async _updateSourceWithSkippedSourceMappedSources(e, t) {
    let n = this.isScriptSkipped(e.url),
      i = [],
      o = n;
    for (let a of e.sourceMap.sourceByUrl.values()) {
      let c = this.isScriptSkipped(a.url);
      if (typeof c > "u" && (c = n), c !== o) {
        let [[u], [l]] = await Promise.all([this._sourceContainer.currentSiblingUiLocations({
          source: a,
          lineNumber: 1,
          columnNumber: 1
        }, e), this._sourceContainer.currentSiblingUiLocations({
          source: a,
          lineNumber: 1 / 0,
          columnNumber: 1
        }, e)]);
        u && l ? (i.push({
          lineNumber: u.lineNumber - 1,
          columnNumber: u.columnNumber - 1
        }, {
          lineNumber: l.lineNumber - 1,
          columnNumber: l.columnNumber - 1
        }), o = !o) : this.logger.error("internal", "Could not map script beginning for " + a.sourceReference);
      }
    }
    let s = t;
    i.length || (s = s.filter(a => this._scriptsWithSkipping.has(a.scriptId)), s.forEach(a => this._scriptsWithSkipping.delete(a.scriptId))), s.map(({
      scriptId: a
    }) => this.cdp.Debugger.setBlackboxedRanges({
      scriptId: a,
      positions: i
    }));
  }
  initializeSkippingValueForSource(e) {
    this._initializeSkippingValueForSource(e);
  }
  _initializeSkippingValueForSource(e, t = e.scripts) {
    let n = e.url,
      i = this.isScriptSkipped(n);
    if (!i && e.absolutePath && this._testSkipAuthored(we(e.absolutePath)) && (this.setIsUrlBlackboxSkipped(n, !0), i = !0, this._updateSkippedDebounce()), hr(e)) {
      if (i) for (let o of e.sourceMap.sourceByUrl.values()) this._isUrlFromSourceMapSkipped.set(o.url, !0);
      for (let o of e.sourceMap.sourceByUrl.values()) this._initializeSkippingValueForSource(o, t);
      this._updateSourceWithSkippedSourceMappedSources(e, t);
    }
  }
  async _initNodeInternals(e) {
    if (e.type() !== "node" || !this._nodeInternalsGlobs || this._allNodeInternals) return;
    let t = this._allNodeInternals = Ee(),
      n = await this.cdp.Runtime.evaluate({
        expression: "require('module').builtinModules" + Ye(),
        returnByValue: !0,
        includeCommandLineAPI: !0
      });
    n && !n.exceptionDetails ? t.resolve(new Set(n.result.value.map(i => i + ".js"))) : t.resolve(new Set()), await this._updateGeneratedSkippedSources();
  }
  async _toggleSkippingFile(e) {
    let t;
    e.resource && sr(e.resource) && (t = e.resource);
    let n = {
        path: t,
        sourceReference: e.sourceReference
      },
      i = this._sourceContainer.source(n);
    if (!i) return {};
    let o = !this.isScriptSkipped(i.url);
    if (i instanceof ft) {
      this._isUrlFromSourceMapSkipped.set(i.url, o);
      let s = Array.from(i.compiledToSourceUrl.keys());
      await Promise.all(s.map(a => this._updateSourceWithSkippedSourceMappedSources(a, a.scripts)));
    } else {
      if (hr(i)) for (let s of i.sourceMap.sourceByUrl.values()) this._isUrlFromSourceMapSkipped.set(s.url, o);
      this.setIsUrlBlackboxSkipped(i.url, o), await this._updateGeneratedSkippedSources();
    }
    return {};
  }
  setIsUrlBlackboxSkipped(e, t) {
    let n = e,
      i = `!${n}`,
      o = this._authoredGlobs.filter(s => s !== n && s !== i);
    this._regexForAuthored(o).some(s => s.test(e)) !== t && (o.push(t ? n : i), this._regexForAuthored.clear()), this._authoredGlobs = o;
  }
  async toggleSkippingFile(e) {
    let t = await this._toggleSkippingFile(e);
    return Wi.sharedSkipsEmitter.fire({
      params: e,
      rootTargetId: this._rootTargetId,
      targetId: this._targetId
    }), t;
  }
};
Wi.sharedSkipsEmitter = new D(), Wi = I([(0, Es.injectable)(), m(0, (0, Es.inject)(be)), m(1, (0, Es.inject)(Oe)), m(2, (0, Es.inject)(W)), m(3, (0, Es.inject)(Qe)), m(4, (0, Es.inject)(Ui))], Wi);
function _F(r) {
  let e = r.parent();
  return e ? _F(e) : r;
}
var Af = g(T());
var EF = require("path");
var SF = /^webpack:\/{3}([^/]+?\.vue)(\?[0-9a-z]*)?$/i,
  ree = /^webpack:\/{3}\.\/.+\.vue\?[0-9a-z]+$/i,
  pl = Symbol("IVueFileMapper");
var ll = class {
  constructor(e, t) {
    this.files = e;
    this.search = t;
    this.getMapping = re(async () => {
      let e = new Map();
      return await this.search.streamAllChildren(this.files, t => e.set((0, EF.basename)(t), t)), e;
    });
  }
  async lookup(e) {
    let t = SF.exec(e);
    return t ? (await this.getMapping()).get(t[1]) : void 0;
  }
  getVueHandling(e) {
    return this.files.empty ? 0 : SF.test(e) ? 1 : ree.test(e) ? 2 : 0;
  }
};
ll = I([(0, Af.injectable)(), m(0, (0, Af.inject)(lo)), m(1, (0, Af.inject)(su))], ll);
var ji = class {
  constructor() {
    this.changeEmitter = new D();
    this.addEmitter = new D();
    this.removeEmitter = new D();
    this.targetMap = new Map();
    this.onChanged = this.changeEmitter.event;
    this.onAdd = this.addEmitter.event;
    this.onRemove = this.removeEmitter.event;
  }
  get size() {
    return this.targetMap.size;
  }
  add(e, t) {
    this.targetMap.set(e, t), this.addEmitter.fire([e, t]), this.changeEmitter.fire();
  }
  get(e) {
    return this.targetMap.get(e);
  }
  remove(e) {
    let t = this.targetMap.get(e);
    return t === void 0 ? !1 : (this.targetMap.delete(e), this.removeEmitter.fire([e, t]), this.changeEmitter.fire(), !0);
  }
  value() {
    return this.targetMap.values();
  }
};
var Ja = g(T());
var fl = Symbol("IDefaultBrowserProvider"),
  dl = class {
    constructor(e, t) {
      this.location = e;
      this.vscode = t;
      this.lookup = re(async () => {
        let e;
        return this.location === "remote" && this.vscode ? e = await this.vscode.commands.executeCommand("js-debug-companion.defaultBrowser") : e = (await Promise.resolve().then(() => (jF(), WF)).then(n => n.default())).name, ["chrome", "edge"].find(n => e.toLowerCase().includes(n)) ?? "other";
      });
    }
  };
dl = I([(0, Ja.injectable)(), m(0, (0, Ja.inject)(Vn)), m(1, (0, Ja.optional)()), m(1, (0, Ja.inject)(Pr))], dl);
var qF = g(T()),
  My = g(require("os"));
var Ry = class {
  async setup() {}
  dispose() {}
  write(e) {
    if (e.level > 2) throw new Error(e.message);
    console.log(JSON.stringify(e));
  }
};
var PE = class {
    constructor(e = 512) {
      this.size = e;
      this.items = [];
      this.i = 0;
    }
    write(e) {
      this.items[this.i] = e, this.i = (this.i + 1) % this.size;
    }
    read() {
      return this.items.slice(this.i).concat(this.items.slice(0, this.i));
    }
  },
  An = class {
    constructor() {
      this.logTarget = {
        queue: []
      };
      this.logBuffer = new PE();
    }
    static async test() {
      let e = new An();
      return e.setup({
        sinks: [new Ry()],
        showWelcome: !1
      }), e;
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
    log(e) {
      if (this.logBuffer.write(e), "queue" in this.logTarget) {
        this.logTarget.queue.push(e);
        return;
      }
      for (let t of this.logTarget.sinks) t.write(e);
    }
    getRecentLogs() {
      return this.logBuffer.read();
    }
    dispose() {
      if ("sinks" in this.logTarget) {
        for (let e of this.logTarget.sinks) e.dispose();
        this.logTarget = {
          queue: []
        };
      }
    }
    forTarget() {
      return this;
    }
    async setup(e) {
      if (await Promise.all(e.sinks.map(n => n.setup())), e.showWelcome !== !1) {
        let n = uee();
        for (let i of e.sinks) i.write(n);
      }
      let t = this.logTarget;
      this.logTarget = {
        sinks: e.sinks.slice()
      }, "sinks" in t ? t.sinks.forEach(n => n.dispose()) : t.queue.forEach(n => this.log(n));
    }
  };
An.null = (() => {
  let e = new An();
  return e.setup({
    sinks: []
  }), e;
})(), An = I([(0, qF.injectable)()], An);
var uee = () => ({
  timestamp: Date.now(),
  tag: "runtime.welcome",
  level: 1,
  message: `${Th} v${na} started`,
  metadata: {
    os: `${My.platform()} ${My.arch()}`,
    nodeVersion: process.version,
    adapterVersion: na
  }
});
var _f = Symbol("MutableLaunchConfig"),
  GF = r => {
    let e = new D();
    return new Proxy({}, {
      ownKeys() {
        return Object.keys(r);
      },
      get(t, n) {
        switch (n) {
          case "update":
            return i => {
              r = i, e.fire();
            };
          case "onChange":
            return e.event;
          default:
            return r[n];
        }
      }
    });
  };
var h3 = g(JB()),
  Xy = g(T());
var rc = Symbol("touched"),
  xs;
(c => {
  function r() {
    return {
      children: {},
      [rc]: 1
    };
  }
  c.root = r;
  function e(u, l) {
    return u[rc] = 1, a(u, s(l), 0);
  }
  c.getPath = e;
  function t(u) {
    u[rc] = 1;
  }
  c.touch = t;
  function n(u) {
    u[rc] = 2;
  }
  c.touchAll = n;
  function i(u, l) {
    let p = u.children[l] ??= {
      children: {}
    };
    return p[rc] = 1, p;
  }
  c.getOrMakeChild = i;
  function o(u) {
    if (u[rc]) {
      for (let [l, p] of Object.entries(u.children)) switch (p[rc]) {
        case 1:
          o(p);
          break;
        case 2:
          break;
        default:
          delete u.children[l];
      }
      return u;
    }
  }
  c.prune = o;
  function s(u) {
    let l = u.split(/\/|\\/);
    return l[0] === "" && l.unshift(), l;
  }
  function a(u, l, p) {
    let d = i(u, l[p]);
    return p === l.length - 1 ? d : a(d, l, p + 1);
  }
})(xs ||= {});
var YE = require("fs"),
  QE = g(Md()),
  nc = require("path"),
  f3 = g(d3());
var Gte = /\//g,
  Ky = class {
    constructor(e) {
      this.stat = no(e => YE.promises.lstat(e));
      this.readdir = no(e => YE.promises.readdir(e, {
        withFileTypes: !0
      }));
      this.alreadyProcessedFiles = new Set();
      this.fileEmitter = new D();
      this.onFile = this.fileEmitter.event;
      this.errorEmitter = new D();
      this.onError = this.errorEmitter.event;
      this.processor = e.fileProcessor, this.filter = e.filter, this.ignore = e.ignore.map(i => QE.default.matcher((0, f3.default)(Te(i), {
        cwd: e.cwd
      })));
      let t = (0, nc.isAbsolute)(e.pattern) ? (0, nc.relative)(e.cwd, e.pattern) : e.pattern,
        n = QE.default.parse(Te(t), {
          ignore: e.ignore,
          cwd: e.cwd,
          expand: !0
        });
      this.done = Promise.all(n.map(i => {
        let o = [];
        for (let u = 1; u < i.tokens.length;) {
          let l = u + 1;
          for (; l < i.tokens.length && i.tokens[l].type !== "slash";) l++;
          let p = i.tokens[u];
          p.type === "globstar" ? o.push("**") : l === u + 1 && p.type === "text" ? o.push(p.value) : o.push(new RegExp("^" + i.tokens.slice(u, l).map(d => d.output || d.value).join("") + "$")), u = l + 1;
        }
        let s = o[0] === "**" ? [0, 1] : [0],
          a = xs.getPath(e.cache, e.cwd),
          c = {
            elements: o,
            seen: new Set()
          };
        return Promise.all(s.map(u => this.readSomething(c, u, e.cwd, [], a)));
      })).then(() => {});
    }
    async readSomething(e, t, n, i, o) {
      if (this.alreadyProcessedFiles.has(o)) return;
      let s = `${t}:${n}`;
      if (e.seen.has(s)) return;
      e.seen.add(s);
      let a;
      try {
        a = await this.stat(n);
      } catch (u) {
        this.errorEmitter.fire({
          path: n,
          error: u
        });
        return;
      }
      if (this.alreadyProcessedFiles.has(o)) return;
      let c = o.data;
      if (c && a.mtimeMs === c.mtime) {
        if (c.type === 0) {
          let u = [],
            p = Object.entries(o.children).filter(([, d]) => d.data?.type !== 0).map(([d]) => d);
          for (let [d, f] of Object.entries(o.children)) u.push(f.data !== void 0 ? this.handleDirectoryEntry(e, t, n, {
            name: d,
            type: f.data.type
          }, p, o) : this.stat(n).then(h => this.handleDirectoryEntry(e, t, n, {
            name: d,
            type: h.isFile() ? 1 : 0
          }, p, o), () => {}));
          await Promise.all(u);
        } else c.type === 1 && (this.alreadyProcessedFiles.add(o), this.fileEmitter.fire(c.extracted));
        return;
      }
      a.isDirectory() ? await this.handleDir(e, t, a.mtimeMs, n, o) : (this.alreadyProcessedFiles.add(o), await this.handleFile(a.mtimeMs, n, i, o));
    }
    applyFilterToFile(e, t, n) {
      let i = n.children[e];
      if (this.alreadyProcessedFiles.has(i)) return !1;
      if (!this.filter) return !0;
      let o = i.data?.type === 1 ? i.data.extracted : void 0;
      return xs.touch(i), this.filter(t, o);
    }
    handleDirectoryEntry(e, t, n, i, o, s) {
      let a = n + "/" + i.name,
        c = this.getDirectoryReadDescends(e, t, n, i);
      if (c === void 0) return;
      let u = xs.getOrMakeChild(s, i.name);
      if (!(i.type === 1 && !this.applyFilterToFile(i.name, a, s))) return typeof c == "number" ? this.readSomething(e, t + c, a, o, u) : Promise.all(c.map(l => this.readSomething(e, t + l, a, o, u)));
    }
    getDirectoryReadDescends(e, t, n, i) {
      let o = n + "/" + i.name;
      if (this.ignore.some(c => c(o))) return;
      let s = t === e.elements.length - 1,
        a = e.elements[t];
      if (a === "**") return i.type === 1 ? s ? 0 : this.getDirectoryReadDescends(e, t + 1, n, i) : s ? 0 : [0, 1];
      if ((a instanceof RegExp && a.test(i.name) || a === i.name) && (i.type === 0 ? !s : s)) return 1;
    }
    async handleFile(e, t, n, i) {
      let o = nc.sep === "/" ? t : t.replace(Gte, nc.sep),
        s;
      try {
        s = await this.processor(o, {
          siblings: n,
          mtime: e
        });
      } catch (a) {
        this.errorEmitter.fire({
          path: o,
          error: a
        });
        return;
      }
      i.data = {
        type: 1,
        mtime: e,
        extracted: s
      }, this.fileEmitter.fire(s);
    }
    async handleDir(e, t, n, i, o) {
      let s;
      try {
        s = await this.readdir(i);
      } catch (u) {
        this.errorEmitter.fire({
          path: i,
          error: u
        });
        return;
      }
      let a = [],
        c = s.filter(u => u.isFile()).map(u => u.name);
      for (let u of s) {
        if (u.name.startsWith(".")) continue;
        let l;
        if (u.isDirectory()) l = 0;else if (u.isFile()) l = 1;else continue;
        a.push(this.handleDirectoryEntry(e, t, i, {
          name: u.name,
          type: l
        }, c, o));
      }
      await Promise.all(a), o.data = {
        type: 0,
        mtime: n
      };
    }
  };
var bl = class {
  constructor(e) {
    this.logger = e;
  }
  async streamAllChildren(e, t) {
    let n = [];
    return await this.globForFiles(e, o => n.push(t(pt(o.path)))), (await Promise.all(n)).filter(o => o !== void 0);
  }
  async streamChildrenWithSourcemaps(e) {
    let t = [],
      n = e.lastState || {},
      i = {};
    return await Promise.all([...e.files.explode()].map(async s => {
      let a = JSON.stringify(s),
        c = n[a] || xs.root();
      await this._streamChildrenWithSourcemaps(c, e, t, s);
      let u = xs.prune(c);
      u && (i[a] = u);
    })), this.logger.info("sourcemap.parsing", `turboGlobStream search found ${t.length} files`), {
      values: (await Promise.all(t)).filter(ot),
      state: i
    };
  }
  async _streamChildrenWithSourcemaps(e, t, n, i) {
    let o = new Ky({
      pattern: i.pattern,
      ignore: i.negations,
      cwd: i.cwd,
      cache: e,
      filter: t.filter,
      fileProcessor: (s, a) => l$(s, a).then(c => c && t.processMap(c))
    });
    o.onError(({
      path: s,
      error: a
    }) => {
      this.logger.warn("sourcemap.parsing", "Error parsing source map", {
        error: a,
        path: s
      });
    }), o.onFile(s => s && n.push(t.onProcessedMap(s))), await o.done;
  }
  async globForFiles(e, t) {
    await Promise.all([...e.explode()].map(n => new Promise((i, o) => (0, h3.default)([n.pattern, "!**/*.asar/**"], {
      ignore: n.negations,
      cwd: n.cwd
    }).on("data", t).on("end", i).on("error", o))));
  }
};
bl = I([(0, Xy.injectable)(), m(0, (0, Xy.inject)(W))], bl);
var ib = g(ie()),
  $s = g(T());
var m3 = require("url"),
  H3 = g(require("path"));
var zy = class {
    constructor() {
      this._onFrameAddedEmitter = new D();
      this._onFrameRemovedEmitter = new D();
      this._onFrameNavigatedEmitter = new D();
      this.onFrameAdded = this._onFrameAddedEmitter.event;
      this.onFrameRemoved = this._onFrameRemovedEmitter.event;
      this.onFrameNavigated = this._onFrameNavigatedEmitter.event;
      this._frames = new Map();
    }
    attached(e, t) {
      e.Page.enable({}), e.Page.getResourceTree({}).then(n => {
        this._processCachedResources(e, n ? n.frameTree : void 0, t);
      });
    }
    mainFrame() {
      return this._mainFrame;
    }
    _processCachedResources(e, t, n) {
      t && this._addFramesRecursively(e, t, t.frame.parentId, n), e.Page.on("frameAttached", i => {
        this._frameAttached(e, n, i.frameId, i.parentFrameId);
      }), e.Page.on("frameNavigated", i => {
        this._frameNavigated(e, n, i.frame);
      }), e.Page.on("frameDetached", i => {
        this._frameDetached(e, n, i.frameId);
      });
    }
    _addFrame(e, t, n) {
      let i = new e0(this, e, t, n);
      return this._frames.set(i.id, i), i.isMainFrame() && (this._mainFrame = i), this._onFrameAddedEmitter.fire(i), i;
    }
    _frameAttached(e, t, n, i) {
      let o = this._frames.get(n);
      return o || (o = this._addFrame(e, n, i)), o._ref(t), o;
    }
    _frameNavigated(e, t, n) {
      let i = this._frames.get(n.id);
      i || (i = this._frameAttached(e, t, n.id, n.parentId)), i._navigate(n, t), this._onFrameNavigatedEmitter.fire(i);
    }
    _frameDetached(e, t, n) {
      let i = this._frames.get(n);
      i && i._unref(t);
    }
    frameForId(e) {
      return this._frames.get(e);
    }
    frames() {
      return Array.from(this._frames.values());
    }
    _addFramesRecursively(e, t, n, i) {
      let o = t.frame,
        s = this._frames.get(o.id);
      s ? (s._navigate(o, i), this._onFrameNavigatedEmitter.fire(s)) : (s = this._addFrame(e, o.id, n), s._navigate(o, i));
      for (let a = 0; t.childFrames && a < t.childFrames.length; ++a) this._addFramesRecursively(e, t.childFrames[a], s.id, i);
    }
  },
  e0 = class {
    constructor(e, t, n, i) {
      this._targets = new Set();
      this.cdp = t, this.model = e, this._parentFrameId = i, this.id = n, this._url = "";
    }
    _ref(e) {
      this._targets.add(e);
    }
    _navigate(e, t) {
      this._name = e.name, this._url = e.url, this._securityOrigin = e.securityOrigin, this._unreachableUrl = e.unreachableUrl || "", this._ref(t), this._unrefChildFrames(t);
    }
    name() {
      return this._name || "";
    }
    url() {
      return this._url;
    }
    securityOrigin() {
      return this._securityOrigin;
    }
    unreachableUrl() {
      return this._unreachableUrl;
    }
    isMainFrame() {
      return !this._parentFrameId;
    }
    parentFrame() {
      return this._parentFrameId ? this.model.frameForId(this._parentFrameId) : void 0;
    }
    childFrames() {
      return this.model.frames().filter(e => e._parentFrameId === this.id);
    }
    _unrefChildFrames(e) {
      for (let t of this.childFrames()) t._unref(e);
    }
    _unref(e) {
      this._targets.delete(e), !this._targets.size && (this._unrefChildFrames(e), this.model._frames.delete(this.id), this.model._onFrameRemovedEmitter.fire(this));
    }
    displayName() {
      return this._name ? this._name : Kte(this._url) || `<iframe ${this.id}>`;
    }
  };
function ZE(r, e) {
  return r.length <= e ? r : r.substr(0, e - 1) + "\u2026";
}
function Kte(r) {
  let e;
  try {
    e = new m3.URL(r);
  } catch {
    return ZE(r, 20);
  }
  if (e.protocol === "data") return ZE(r, 20);
  if (e.protocol === "blob" || r === "about:blank") return r;
  let t = H3.basename(e.pathname);
  return t || (t = (e.host || "") + "/"), t === "/" && (t = ZE(r, 20)), t;
}