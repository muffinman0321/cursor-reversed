var _H = class {
    constructor(e = !1, t = !1) {
      this.verified = e;
      this.hit = t;
    }
  },
  SH = class {
    constructor() {
      this._statisticsById = new Map();
    }
    registerBreakpoints(e) {
      e.forEach(t => {
        t.id !== void 0 && !this._statisticsById.has(t.id) && this._statisticsById.set(t.id, new _H(t.verified, !1));
      });
    }
    registerResolvedBreakpoint(e) {
      this.getStatistics(e).verified = !0;
    }
    registerBreakpointHit(e) {
      this.getStatistics(e).hit = !0;
    }
    getStatistics(e) {
      let t = this._statisticsById.get(e);
      if (t !== void 0) return t;
      {
        let n = new _H();
        return this._statisticsById.set(e, n), n;
      }
    }
    statistics() {
      let e = 0,
        t = 0,
        n = 0;
      for (let i of this._statisticsById.values()) e++, i.hit && n++, i.verified && t++;
      return {
        set: e,
        verified: t,
        hit: n
      };
    }
  };
var gu = g(T());
var B$ = require("crypto"),
  hu = g(T());
var O9 = 0,
  Qe = Symbol("ICdpApi"),
  va = class extends Error {
    constructor(t) {
      super("<<message>>");
      this.method = t;
    }
    setCause(t, n) {
      return this.cause = {
        code: t,
        message: n
      }, this.message = `CDP error ${t} calling method ${this.method}: ${n}`, this.stack = this.stack?.replace("<<message>>", this.message), this;
    }
  },
  bt = class {
    constructor(e, t, n) {
      this.logger = t;
      this.telemetryReporter = n;
      this._connectionId = O9++;
      this._lastId = 1e3;
      this._disposedSessions = new Map();
      this._onDisconnectedEmitter = new D();
      this.waitWrapper = F9();
      this.onDisconnected = this._onDisconnectedEmitter.event;
      this._transport = e, this._transport.onMessage(([i, o]) => this._onMessage(i, o)), this._transport.onEnd(() => this._onTransportClose()), this._sessions = new Map(), this._closed = !1, this._rootSession = new EH(this, "", this.logger), this._sessions.set("", this._rootSession);
    }
    rootSession() {
      return this._rootSession.cdp();
    }
    _send(e, t = {}, n) {
      let i = ++this._lastId,
        o = {
          id: i,
          method: e,
          params: t
        };
      n && (o.sessionId = n);
      let s = JSON.stringify(o);
      return this.logger.verbose("cdp.send", void 0, {
        connectionId: this._connectionId,
        message: o
      }), this._transport.send(s), i;
    }
    _onMessage(e, t) {
      let n = JSON.parse(e),
        i = n;
      n.result && n.result.scriptSource ? i = {
        ...n,
        result: {
          ...n.result,
          scriptSource: "<script source>"
        }
      } : n.method === "Debugger.scriptParsed" && n.params && qt(n.params.sourceMapURL) && (i = {
        ...n,
        params: {
          ...n.params,
          sourceMapURL: "<data source map url>"
        }
      }), this.logger.verbose("cdp.receive", void 0, {
        connectionId: this._connectionId,
        message: i
      });
      let o = this._sessions.get(n.sessionId || "");
      if (!o) {
        let c = this._disposedSessions.get(n.sessionId);
        if (c) {
          let u = (Date.now() - c.getTime()) / 1e3;
          this.logger.warn("internal", `Got message for a session disposed ${u} seconds ago`, {
            sessionId: n.sessionId,
            disposeOn: c
          });
          return;
        } else throw new Error(`Unknown session id: ${n.sessionId} while processing: ${n.method}`);
      }
      let s = n.method,
        a;
      try {
        o._onMessage(n);
      } catch (c) {
        a = c;
      }
      s && this.telemetryReporter.reportOperation("cdpOperation", s, t.elapsed().ms, a);
    }
    _onTransportClose() {
      if (!this._closed) {
        this._closed = !0, this._transport.dispose(), this.logger.info("cdp.receive", "Connection closed", {
          connectionId: this._connectionId
        });
        for (let e of this._sessions.values()) e._onClose();
        this._sessions.clear(), this._onDisconnectedEmitter.fire();
      }
    }
    close() {
      this._onTransportClose();
    }
    isClosed() {
      return this._closed;
    }
    createSession(e) {
      let t = new EH(this, e, this.logger);
      return this._sessions.set(e, t), t.cdp();
    }
    disposeSession(e) {
      let t = this._sessions.get(e);
      t && (t._onClose(), this._disposedSessions.set(t.sessionId(), new Date()), this._sessions.delete(t.sessionId()));
    }
  },
  N9 = +process.version.substring(1).split(".")[0] < 11,
  EH = class {
    constructor(e, t, n) {
      this.logger = n;
      this._queue = [];
      this._prefixListeners = new cd();
      this._directListeners = new cd();
      this.paused = !1;
      this._callbacks = new Map(), this._connection = e, this._sessionId = t, this._cdp = this._createApi();
    }
    pause() {
      this.paused = !0;
    }
    resume() {
      if (!this.paused) return;
      this.paused = !1;
      let e = this._queue;
      this._queue = [], this.logger.verbose("cdp.receive", "Dequeue messages", {
        message: e
      });
      for (let t of e) this._processResponse(t);
    }
    cdp() {
      return this._cdp;
    }
    sessionId() {
      return this._sessionId;
    }
    _createApi() {
      return new Proxy({}, {
        get: (e, t) => t === "pause" ? () => this.pause() : t === "resume" ? () => this.resume() : t === "session" ? this : new Proxy({}, {
          get: (n, i) => {
            if (i !== "then") return i === "on" ? (o, s) => this.on(`${t}.${o}`, s) : o => this.send(`${t}.${i}`, o);
          }
        })
      });
    }
    on(e, t) {
      return this._directListeners.listen(e, t);
    }
    onPrefix(e, t) {
      return this._prefixListeners.listen(e, t);
    }
    send(e, t = {}) {
      return this.sendOrDie(e, t).catch(() => {});
    }
    sendOrDie(e, t = {}) {
      if (!this._connection) return Promise.reject(new va(e).setCause(0, "Connection is closed"));
      let n = this._connection._send(e, t, this._sessionId);
      return new Promise((i, o) => {
        this._callbacks.set(n, {
          resolve: i,
          reject: o,
          from: new va(e),
          method: e
        });
      });
    }
    _onMessage(e) {
      if (this.paused && e.id) {
        this._processResponse(e);
        return;
      }
      if (this._queue.length > 0) {
        this._queue.push(e);
        return;
      }
      if (!N9 && !this.paused) {
        this._processResponse(e);
        return;
      }
      this._queue.push(e), this.paused || this._processQueue();
    }
    _processQueue() {
      this._connection?.waitWrapper(() => {
        if (this.paused) return;
        let e = this._queue.shift();
        e && (this._processResponse(e), this._queue.length && this._processQueue());
      });
    }
    _processResponse(e) {
      if (e.id === void 0) {
        let n = e;
        this._directListeners.emit(n.method, n.params);
        for (let [i, o] of this._prefixListeners.listeners) n.method.startsWith(i) && o.fire(n);
        return;
      }
      let t = this._callbacks.get(e.id);
      t && (this._callbacks.delete(e.id), "error" in e ? t.reject(t.from.setCause(e.error.code, e.error.message)) : "result" in e && t.resolve(e.result));
    }
    async detach() {
      if (!this._connection) throw new Error("Session already detached. Most likely the target has been closed.");
      this._connection._send("Target.detachFromTarget", {}, this._sessionId);
    }
    isClosed() {
      return !this._connection;
    }
    _onClose() {
      for (let e of this._callbacks.values()) e.reject(e.from.setCause(0, "Connection is closed"));
      this._callbacks.clear(), this._connection = void 0;
    }
  };
function F9() {
  if (parseInt(process.versions.node, 10) >= 11) return setImmediate;
  let r = !1,
    e = [],
    t = () => {
      let n = e.shift();
      if (!n) {
        r = !1;
        return;
      }
      setImmediate(t), n();
    };
  return n => {
    e.push(n), r || (r = !0, setImmediate(t));
  };
}
var st = class {
    constructor(e, t) {
      this.lineNumber = e;
      this.columnNumber = t;
    }
    get base0() {
      return this;
    }
    get base1() {
      return new Ze(this.lineNumber + 1, this.columnNumber + 1);
    }
    get base01() {
      return new Wn(this.lineNumber, this.columnNumber + 1);
    }
    compare(e) {
      let t = e.base0;
      return this.lineNumber - t.lineNumber || this.columnNumber - t.columnNumber;
    }
  },
  Ze = class {
    constructor(e, t) {
      this.lineNumber = e;
      this.columnNumber = t;
    }
    get base0() {
      return new st(this.lineNumber - 1, this.columnNumber - 1);
    }
    get base1() {
      return this;
    }
    get base01() {
      return new Wn(this.lineNumber - 1, this.columnNumber);
    }
    compare(e) {
      let t = e.base1;
      return this.lineNumber - t.lineNumber || this.columnNumber - t.columnNumber || 0;
    }
  },
  Wn = class {
    constructor(e, t) {
      this.lineNumber = e;
      this.columnNumber = t;
    }
    get base0() {
      return new st(this.lineNumber - 1, this.columnNumber);
    }
    get base1() {
      return new Ze(this.lineNumber, this.columnNumber + 1);
    }
    get base01() {
      return this;
    }
    compare(e) {
      let t = e.base01;
      return this.lineNumber - t.lineNumber || this.columnNumber - t.columnNumber;
    }
  },
  jr = class r {
    constructor(e, t) {
      this.begin = e;
      this.end = t;
    }
    static {
      this.ZERO = new r(new st(0, 0), new st(0, 0));
    }
    static {
      this.INFINITE = new r(new st(0, 0), new st(1 / 0, 1 / 0));
    }
    static simplify(e) {
      if (e.length === 0) return [];
      let t = e.slice().sort((o, s) => o.begin.compare(s.begin)),
        n = [],
        i = t[0];
      for (let o = 1; o < t.length; o++) {
        let s = t[o];
        i.end.compare(s.begin) >= 0 ? i = new r(i.begin, s.end) : (n.push(i), i = s);
      }
      return n.push(i), n;
    }
    contains(e) {
      return e.compare(this.begin) >= 0 && e.compare(this.end) <= 0;
    }
    toString() {
      let e = this.begin.base0,
        t = this.end.base0;
      return `Range[${e.lineNumber}:${e.columnNumber} -> ${t.lineNumber}:${t.columnNumber}]`;
    }
  };
var du = g(T());
var x$ = g(ie()),
  D$ = require("path"),
  L$ = require("url");
var _$ = require("path"),
  S$ = require("worker_threads");
var Ia = g(I$()),
  PA = require("fs"),
  CA = require("worker_threads");
var Q9 = Buffer.from("(function (exports, require, module, __filename, __dirname) { "),
  Z9 = Buffer.from(`
});`),
  e6 = Buffer.from("(function (exports, require, module, __filename, __dirname, process, global, Buffer) { return function (exports, require, module, __filename, __dirname) { "),
  t6 = Buffer.from(`
}.call(this, exports, require, module, __filename, __dirname); });`),
  r6 = Buffer.from("#!"),
  n6 = Buffer.from("\r")[0],
  i6 = Buffer.from(`
`)[0],
  o6 = (r, e) => r.slice(0, e.length).equals(e),
  w$ = (r, e, t) => {
    let n = e.length === 64 ? Ia.shaHash : Ia.hash;
    if (n(r) === e) return !0;
    if (t) {
      if (o6(r, r6)) {
        let i = r.indexOf(i6);
        return r[i - 1] === n6 && i--, n(r.slice(i)) === e;
      }
      if (n(Buffer.concat([Q9, r, Z9])) === e) return !0;
    }
    return n(Buffer.concat([e6, r, t6])) === e;
  },
  A$ = r => r instanceof Buffer ? r : Buffer.from(r, "utf-8");
async function s6(r) {
  switch (r.type) {
    case 0:
      try {
        let e = await PA.promises.readFile(r.file);
        return {
          id: r.id,
          hash: r.mode === 0 ? (0, Ia.hash)(e) : (0, Ia.shaHash)(e)
        };
      } catch {
        return {
          id: r.id
        };
      }
    case 1:
      try {
        return {
          id: r.id,
          hash: (0, Ia.hash)(A$(r.data))
        };
      } catch {
        return {
          id: r.id
        };
      }
    case 2:
      try {
        let e = await PA.promises.readFile(r.file);
        return {
          id: r.id,
          matches: w$(e, r.expected, r.checkNode)
        };
      } catch {
        return {
          id: r.id,
          matches: !1
        };
      }
    case 3:
      try {
        return {
          id: r.id,
          matches: w$(A$(r.data), r.expected, r.checkNode)
        };
      } catch {
        return {
          id: r.id,
          matches: !1
        };
      }
  }
}
function a6(r) {
  r.on("message", e => {
    s6(e).then(t => r.postMessage(t));
  });
}
CA.parentPort && a6(CA.parentPort);
var $H = class {
  constructor(e = 3, t = (0, _$.join)(__dirname, "hash.js")) {
    this.maxFailures = e;
    this.hasherScriptPath = t;
    this.idCounter = 0;
    this.failureCount = 0;
    this.deferredMap = new Map();
    this.deferCleanup = VP(3e4, () => this.cleanup());
  }
  async hashBytes(e, t) {
    return (await this.send({
      type: 1,
      data: t,
      mode: e,
      id: this.idCounter++
    })).hash;
  }
  async hashFile(e, t) {
    return (await this.send({
      type: 0,
      file: t,
      mode: e,
      id: this.idCounter++
    })).hash;
  }
  async verifyBytes(e, t, n) {
    return (await this.send({
      type: 3,
      data: e,
      id: this.idCounter++,
      expected: t,
      checkNode: n
    })).matches;
  }
  async verifyFile(e, t, n) {
    return (await this.send({
      type: 2,
      file: e,
      id: this.idCounter++,
      expected: t,
      checkNode: n
    })).matches;
  }
  dispose() {
    this.cleanup(), this.deferCleanup.clear();
  }
  send(e) {
    let t = this.getProcess();
    if (!t) throw new Error("hash.js process unexpectedly exited");
    this.deferCleanup();
    let n = Ee();
    return this.deferredMap.set(e.id, {
      deferred: n,
      request: e
    }), t.postMessage(e), n.promise;
  }
  cleanup() {
    this.instance && (this.instance.removeAllListeners("exit"), this.instance.terminate(), this.instance = void 0, this.failureCount = 0);
  }
  getProcess() {
    if (this.instance) return this.instance;
    if (this.failureCount > this.maxFailures) return;
    let e = this.instance = new S$.Worker(this.hasherScriptPath);
    return e.setMaxListeners(1 / 0), e.on("message", t => {
      let n = t,
        i = this.deferredMap.get(n.id);
      i && (i.deferred.resolve(n), this.deferredMap.delete(n.id));
    }), e.on("exit", () => {
      this.instance = void 0, this.failureCount++;
      let t = this.getProcess();
      if (t) {
        this.deferCleanup();
        for (let {
          request: n
        } of this.deferredMap.values()) t.postMessage(n);
      } else {
        for (let {
          deferred: n
        } of this.deferredMap.values()) n.reject(new Error("hash.js process unexpectedly exited"));
        this.deferredMap.clear(), this.deferCleanup.clear();
      }
    }), e;
  }
};
var P$ = require("fs"),
  E$ = new $H();
async function C$(r, e, t) {
  return !r || SL(r) ? void 0 : e ? (typeof t == "string" ? await E$.verifyBytes(t, e, !0) : await E$.verifyFile(r, e, !0)) ? r : void 0 : (await new Nr(P$.promises).exists(r)) ? r : void 0;
}
var wa = class {
  constructor(e, t, n, i, o, s, a, c) {
    this.url = t;
    this.inlineScriptOffset = s;
    this.runtimeScriptOffset = a;
    this.contentHash = c;
    this._scripts = [];
    this.hasBeenAnnounced = !1;
    this.sourceReference = e.getSourceReference(t), this._contentGetter = re(i), this._container = e, this.absolutePath = n || "", this._fqname = this._fullyQualifiedName(), this._name = this._humanName(), this.setSourceMapUrl(o), this._existingAbsolutePath = this.checkContentHash(c);
  }
  get sendLazy() {
    return !this.url;
  }
  checkContentHash(e) {
    return C$(this.absolutePath, this.inlineScriptOffset || this.runtimeScriptOffset ? void 0 : e, this._container._fileContentOverridesForTest.get(this.absolutePath));
  }
  offsetScriptToSource(e) {
    return this.runtimeScriptOffset ? {
      ...e,
      lineNumber: Math.max(1, e.lineNumber - this.runtimeScriptOffset.lineOffset),
      columnNumber: e.columnNumber - this.runtimeScriptOffset.columnOffset
    } : e;
  }
  offsetSourceToScript(e) {
    return this.runtimeScriptOffset ? {
      ...e,
      lineNumber: e.lineNumber + this.runtimeScriptOffset.lineOffset,
      columnNumber: e.columnNumber + this.runtimeScriptOffset.columnOffset
    } : e;
  }
  async equalsDap(e) {
    let t = await this._existingAbsolutePath;
    return t ? !e.sourceReference && t === e.path : e.sourceReference === this.sourceReference;
  }
  setSourceMapUrl(e) {
    if (!e) {
      this.sourceMap = void 0;
      return;
    }
    this.sourceMap = {
      type: 0,
      sourceByUrl: new Map(),
      value: Ee(),
      metadata: e
    };
  }
  addScript(e) {
    this._scripts.push(e);
  }
  filterScripts(e) {
    this._scripts = this._scripts.filter(e);
  }
  get scripts() {
    return this._scripts;
  }
  get getSuggestedMimeType() {
    if (this.url.endsWith(".wat")) return "text/wat";
    if (!/\.[^/]+$/.test(this.url) || this.url.includes("?")) return "text/javascript";
  }
  async content() {
    let e = await this._contentGetter();
    return this.inlineScriptOffset?.lineOffset && (e = `
`.repeat(this.inlineScriptOffset.lineOffset) + e), e;
  }
  async prettyPrint() {
    if (!this._container) return;
    if (Aa(this) && this.sourceMap.metadata.sourceMapUrl.endsWith("-pretty.map")) {
      let c = this.sourceMap.value.settledValue;
      return c && {
        map: c,
        source: [...this.sourceMap.sourceByUrl.values()][0]
      };
    }
    let e = await this.content();
    if (!e) return;
    let t = this.url || `eval://${this.sourceReference}.js`,
      n = t + "-pretty.map",
      o = t.split(/[\/\\]/).pop() + "-pretty.js",
      s = await qT(o, e, t, n);
    if (!s) return;
    this.setSourceMapUrl({
      compiledPath: this.absolutePath,
      sourceMapUrl: ""
    }), this.sourceMap.value.resolve(s);
    let a = this;
    return await this._container._addSourceMapSources(a, s), {
      map: s,
      source: [...a.sourceMap.sourceByUrl.values()][0]
    };
  }
  async toDap() {
    let e = await this._existingAbsolutePath,
      t = {
        name: this._name,
        path: this._fqname,
        sourceReference: this.sourceReference,
        presentationHint: this.blackboxed() ? "deemphasize" : void 0,
        origin: this.blackboxed() ? x$.t("Skipped by skipFiles") : void 0
      };
    return e && (t.sourceReference = 0, t.path = e), this.hasBeenAnnounced || (this.hasBeenAnnounced = !0, this._container.emitLoadedSource(this)), t;
  }
  existingAbsolutePath() {
    return this._existingAbsolutePath;
  }
  async prettyName() {
    let e = await this._existingAbsolutePath;
    return e || this._fqname;
  }
  _humanName() {
    if (sr(this._fqname)) {
      for (let e of this._container.rootPaths) if (Bm(e, this._fqname)) return Te((0, D$.relative)(e, this._fqname));
    }
    return this._fqname;
  }
  _fullyQualifiedName() {
    if (!this.url) return "<eval>/VM" + this.sourceReference;
    if (this.url.endsWith(".repl")) return "repl";
    if (this.absolutePath.startsWith("<node_internals>")) return this.absolutePath;
    if (sr(this.url)) return this.url;
    let e = nt(this.url);
    if (e) return e;
    let t = this.url;
    try {
      let n = [],
        i = new L$.URL(this.url);
      if (i.protocol === "data:") return "<eval>/VM" + this.sourceReference;
      i.hostname && n.push(i.hostname), i.port && n.push("\uA789" + i.port), i.pathname && n.push(/^\/[a-z]:/.test(i.pathname) ? i.pathname.slice(1) : i.pathname);
      let o = i.searchParams?.toString();
      o && n.push("?" + o), t = n.join("");
    } catch {}
    return t.endsWith("/") && (t += "(index)"), this.inlineScriptOffset && (t += `\uA789${this.inlineScriptOffset.lineOffset + 1}:${this.inlineScriptOffset.columnOffset + 1}`), t;
  }
  blackboxed() {
    return this._container.isSourceSkipped(this.url);
  }
};
var Ld;
(n => {
  async function r(i) {
    return i.value.promise;
  }
  n.waitForValue = r;
  function e(i, o) {
    return i.type === 0 && i.value.settledValue ? Promise.resolve(i.value.settledValue) : Promise.race([r(i), he(o)]);
  }
  n.waitForValueWithTimeout = e;
  async function t(i) {
    return await r(i), i.sourceByUrl;
  }
  n.waitForSources = t;
})(Ld ||= {});
var ft = class extends wa {
    constructor() {
      super(...arguments);
      this.compiledToSourceUrl = new Map();
    }
  },
  kH = class extends wa {
    constructor(t, n, i) {
      super(t, n.url, i, () => Promise.resolve("Binary content not shown, see the decompiled WAT file"), void 0, void 0, void 0, void 0);
      this.event = n;
      this.sourceMap = {
        type: 1,
        value: Ee(),
        sourceByUrl: new Map()
      };
    }
    checkContentHash() {
      return Promise.resolve(void 0);
    }
    offsetScriptToSource(t) {
      return t;
    }
    offsetSourceToScript(t) {
      return t;
    }
  },
  hr = r => !!r && r instanceof wa && !!r.sourceMap,
  Aa = r => hr(r) && r.sourceMap.type === 0,
  _a = r => hr(r) && r.sourceMap.type === 1,
  xA = r => !!r && typeof r.getDisassembly == "function";
function T$(r, e) {
  if (!e) return r;
  let {
    lineNumber: t,
    columnNumber: n
  } = r;
  return e && (t += e.lineOffset, t <= 1 && (n += e.columnOffset)), {
    ...r,
    lineNumber: t,
    columnNumber: n
  };
}
function $$(r, e) {
  if (!e) return r;
  let {
    lineNumber: t,
    columnNumber: n
  } = r;
  return e && (t = Math.max(1, t - e.lineOffset), t <= 1 && (n = Math.max(1, n - e.columnOffset))), {
    ...r,
    lineNumber: t,
    columnNumber: n
  };
}
var k$ = r => ({
    lineNumber: r.lineNumber + 1,
    columnNumber: r.columnNumber + 1
  }),
  fo = r => ({
    lineNumber: r.lineNumber - 1,
    columnNumber: r.columnNumber - 1
  });
var R$ = require("worker_threads");
var uu = require("worker_threads");
function DA(r) {
  let e = Si(r),
    t = [],
    n = (s, {
      loc: a
    } = s, {
      loc: c
    } = s) => {
      if (!a || !c) throw new Error("should include locations");
      t.push({
        start: a.start,
        end: c.end,
        depth: o.length
      }), o.push(s);
    },
    i = new Set(),
    o = [];
  return zo(e, {
    enter: s => {
      switch (s.type) {
        case "FunctionDeclaration":
        case "ArrowFunctionExpression":
          n(s, s.params[0] || s.body, s.body), i.add(s.body);
          break;
        case "Program":
          n(s);
          break;
        case "ForStatement":
        case "ForOfStatement":
        case "ForInStatement":
          n(s), i.add(s.body);
          break;
        case "BlockStatement":
          i.has(s) || n(s);
          break;
      }
    },
    leave: s => {
      s === o[o.length - 1] && o.pop();
    }
  }), t;
}
uu.isMainThread || uu.parentPort?.postMessage(DA(uu.workerData));
var lu = class r {
    constructor(e) {
      this.range = e;
    }
    static hydrate(e, t) {
      let n = new r(new jr(new Wn(e[0].start.line, e[0].start.column), new Wn(e[0].end.line, e[0].end.column))),
        i = [n],
        o = 1;
      for (let s = 1; s < e.length; s++) {
        let a = e[s];
        for (; a.depth < o;) o--, i[o].data = t(i[o]);
        let c = new r(new jr(new Wn(a.start.line, a.start.column), new Wn(a.end.line, a.end.column))),
          u = i[o - 1];
        u.children ??= [], u.children.push(c), i[o++] = c;
      }
      for (let s = o - 1; s >= 0; s--) i[s].data = t(i[s]);
      return n;
    }
    search(e) {
      if (this.range.contains(e)) {
        if (!this.children) return this;
        for (let t of this.children) {
          let n = t.search(e);
          if (n) return n;
        }
        return this;
      }
    }
    findDeepest(e, t) {
      if (this.range.contains(e)) {
        if (this.children) for (let n of this.children) {
          let i = n.findDeepest(e, t);
          if (i !== void 0) return i;
        }
        return t(this);
      }
    }
    filterHoist(e) {
      if (this.children) for (let t = 0; t < this.children.length; t++) {
        let n = this.children[t];
        if (n.filterHoist(e), !e(n)) {
          let i = n.children || [];
          this.children.splice(t, 1, ...i), t--;
        }
      }
    }
    forEach(e) {
      e(this), this.children?.forEach(t => t.forEach(e));
    }
    forEachDepthFirst(e) {
      this.children?.forEach(t => t.forEach(e)), e(this);
    }
    toJSON() {
      return {
        range: this.range,
        children: this.children
      };
    }
  },
  c6 = 1024 * 512;
function M$(r, e) {
  return r.length < c6 ? lu.hydrate(DA(r), e) : new Promise((t, n) => {
    let i = new R$.Worker(`${__dirname}/renameWorker.js`, {
      workerData: r
    });
    i.on("message", o => t(lu.hydrate(o, e))), i.on("error", n), i.on("exit", () => n("rename worker exited"));
  });
}
var O$ = /[$a-z_][$0-9A-Z_$]*/iy,
  N$ = async (r, e) => {
    let t = new Zo(r),
      n = new Set(),
      i = e.decodedMappings(),
      o = e.names(),
      s = (u, l, p) => {
        let d = u * 2147483647 | l;
        if (n.has(d)) return;
        n.add(d);
        let f = new st(u, l),
          h = t.convert(f);
        O$.lastIndex = h;
        let H = O$.exec(r);
        if (!H) return;
        let b = H[0];
        if (b !== p) return b;
      },
      c = await M$(r, u => {
        let l = u.range.begin.base0,
          p = u.range.end.base0,
          d;
        for (let f = l.lineNumber; f <= p.lineNumber; f++) {
          let h = i[f];
          if (h) for (let H = 0; H < h.length; H++) {
            let b = h[H];
            if (b.length <= 4) continue;
            let A = f,
              L = b[0];
            if (A === u.range.begin.base0.lineNumber && u.range.begin.base0.columnNumber > L || A === u.range.end.base0.lineNumber && u.range.end.base0.columnNumber < L) continue;
            let F = o[b[4]],
              X = s(A, L, F);
            X && (d ??= [], d.some(B => B.compiled == X) || d.push({
              compiled: X,
              original: F
            }));
          }
        }
        return d;
      });
    return c.filterHoist(u => !!u.data), c;
  };
var ns = Symbol("IRenameProvider"),
  pu = class {
    constructor(e, t, n) {
      this.logger = e;
      this.sourceMapFactory = t;
      this.launchConfig = n;
      this.renames = new Map();
    }
    provideOnStackframe(e) {
      if (!this.launchConfig.sourceMapRenames) return ln.None;
      let t = e.uiLocation();
      return t === void 0 ? ln.None : "then" in t ? t.then(n => this.provideForSource(n?.source)) : this.provideForSource(t?.source);
    }
    provideForSource(e) {
      if (!this.launchConfig.sourceMapRenames || !(e instanceof ft)) return ln.None;
      let t = Qo(e.compiledToSourceUrl.keys());
      if (!t) throw new Error("unreachable");
      if (!Aa(t)) return ln.None;
      let n = this.renames.get(t.url);
      if (n) return n;
      let i = this.sourceMapFactory.load(t.sourceMap.metadata).then(async o => {
        if (!o?.hasNames) return ln.None;
        let s = await t.content();
        return s ? await this.createFromSourceMap(o, s) : ln.None;
      }).catch(() => ln.None);
      return this.renames.set(t.url, i), i;
    }
    async createFromSourceMap(e, t) {
      let n = Date.now(),
        i;
      try {
        i = await N$(t, e);
      } catch (s) {
        return this.logger.info("runtime", `Error parsing content for source tree: ${s}}`, {
          url: e.metadata.compiledPath
        }), ln.None;
      }
      let o = Date.now();
      return this.logger.info("runtime", `renames calculated in ${o - n}ms`, {
        url: e.metadata.compiledPath
      }), new ln(i);
    }
  };
pu = I([(0, du.injectable)(), m(0, (0, du.inject)(W)), m(1, (0, du.inject)(xi)), m(2, (0, du.inject)(be))], pu);
var ln = class r {
  constructor(e) {
    this.renames = e;
  }
  static {
    this.None = new r(new lu(jr.ZERO));
  }
  getOriginalName(e, t) {
    return this.getClosestRename(t, n => n.compiled === e)?.original;
  }
  getCompiledName(e, t) {
    return this.getClosestRename(t, n => n.original === e)?.compiled;
  }
  getClosestRename(e, t) {
    return this.renames.findDeepest(e, n => n.data?.find(t));
  }
};
var ho = "$returnValue",
  u6 = "__js_debug_hoisted_",
  F$ = () => u6 + (0, B$.randomBytes)(8).toString("hex"),
  pn = Symbol("IEvaluator"),
  fu = class {
    constructor(e, t, n) {
      this.cdp = e;
      this.renameProvider = t;
      this.logger = n;
    }
    get hasReturnValue() {
      return !!this.returnValue;
    }
    setReturnedValue(e) {
      this.returnValue = e;
    }
    prepare(e, {
      isInternalScript: t,
      hoist: n,
      renames: i
    } = {}) {
      t !== !1 && (e += Ye());
      let o = new Map();
      o.set(ho, F$());
      for (let c of n ?? []) o.set(c, F$());
      let {
        transformed: s,
        hoisted: a
      } = this.replaceVariableInExpression(e, o, i);
      return a.size ? {
        canEvaluateDirectly: !1,
        invoke: (c, u) => Promise.all([...o].map(async ([l, p]) => {
          (await this.hoistValue(l === ho ? this.returnValue : await u?.(l), p)) || (s = s.replaceAll(p, l));
        })).then(() => this.cdp.Debugger.evaluateOnCallFrame({
          ...c,
          expression: s
        }))
      } : {
        canEvaluateDirectly: !0,
        invoke: c => this.cdp.Debugger.evaluateOnCallFrame({
          ...c,
          expression: s
        })
      };
    }
    async evaluate(e, t = {}) {
      if (!("callFrameId" in e)) return this.cdp.Runtime.evaluate(e);
      let n = {
          ...t
        },
        {
          location: i,
          stackFrame: o
        } = t,
        s;
      if (i) await Promise.all([Promise.resolve(this.renameProvider.provideForSource(i.source)).then(a => {
        n.renames = {
          mapping: a,
          position: i.position
        };
      }), o && this.setupShadowedVariableHoisting(i, o).then(a => {
        a && (s = a.doHoist, n.hoist = [...a.hoistable]);
      })]);else if (o) {
        let a = await this.renameProvider.provideOnStackframe(o);
        n.renames = {
          mapping: a,
          position: o.rawPosition
        };
      }
      return this.prepare(e.expression, n).invoke(e, s);
    }
    async hoistValue(e, t) {
      if (e === void 0) return !1;
      let n = e?.objectId,
        i = `setTimeout(() => { delete globalThis.${t} }, 0)`,
        o;
      return n ? o = await this.cdp.Runtime.callFunctionOn({
        objectId: n,
        functionDeclaration: `function() { globalThis.${t} = this; ${i}; ${Ye()} }`
      }) : o = await this.cdp.Runtime.evaluate({
        expression: `globalThis.${t} = ${JSON.stringify(e?.value)};${i};` + Ye()
      }), !!o && !o.exceptionDetails;
    }
    async setupShadowedVariableHoisting({
      position: e,
      source: t,
      variables: n
    }, i) {
      let {
          scopes: o
        } = await i.scopes(),
        s = await nT(o, async u => u.source && u.line && u.endLine && new jr(new Ze(u.line, u.column || 1), new Ze(u.endLine, u.endColumn || 1 / 0)).contains(e) && (await t.equalsDap(u.source)));
      if (s === -1) return;
      this.logger.verbose("runtime", `Evaluating expression in scope ${o[s].name}`);
      let a = new Set();
      return await Promise.all(o.slice(0, s).map(async u => {
        let l = await n.getVariableNames({
          variablesReference: u.variablesReference
        });
        for (let {
          name: p
        } of l) a.add(p);
      })), {
        hoistable: a,
        doHoist: async u => {
          for (let l = s; l < o.length; l++) return (await n.getVariableNames({
            variablesReference: o[l].variablesReference
          })).find(d => d.name === u)?.remoteObject;
        }
      };
    }
    replaceVariableInExpression(e, t, n) {
      let i = new Set(),
        o = !1,
        s = (p, d) => ({
          type: "ConditionalExpression",
          test: {
            type: "BinaryExpression",
            left: {
              type: "UnaryExpression",
              operator: "typeof",
              prefix: !0,
              argument: {
                type: "Identifier",
                name: p
              }
            },
            operator: "!==",
            right: {
              type: "Literal",
              value: "undefined"
            }
          },
          consequent: {
            type: "Identifier",
            name: p
          },
          alternate: d
        }),
        a = [],
        c = Si(e),
        u = cH(c, {
          enter(p, d) {
            let f = p;
            if (p.type !== "Identifier" || e[f.start - 1] === ".") return;
            let h = t.get(p.name);
            if (h) return i.add(p.name), o = !0, {
              replace: HA(p, d) ? {
                type: "Identifier",
                name: h
              } : s(h, l6)
            };
            let H = n?.mapping.getCompiledName(p.name, n.position);
            if (H) return o = !0, {
              replace: HA(p, d) ? {
                type: "Identifier",
                name: H
              } : s(H, p)
            };
          },
          leave: () => {
            a.pop();
          }
        });
      if (!o) return {
        hoisted: i,
        transformed: e
      };
      let l = c.body[c.body.length - 1].end;
      return {
        hoisted: i,
        transformed: po(u) + e.slice(l)
      };
    }
  };
fu = I([(0, hu.injectable)(), m(0, (0, hu.inject)(Qe)), m(1, (0, hu.inject)(ns)), m(2, (0, hu.inject)(W))], fu);
var l6 = {
  type: "Identifier",
  name: "undefined"
};
var RH = class r {
    static parse(e, t, n, i) {
      t = LA(t, n);
      let o = t && Jo(t);
      if (o) throw new $(Ko(e, o.message));
      let {
        canEvaluateDirectly: s,
        invoke: a
      } = i.prepare(t);
      return new r(s ? t : a);
    }
    constructor(e) {
      typeof e == "function" ? this.invoke = e : this.breakCondition = e;
    }
    async shouldStayPaused(e) {
      return this.invoke ? (await this.invoke({
        callFrameId: e.callFrames[0].callFrameId,
        returnByValue: !0
      }))?.result.value === !0 : Promise.resolve(!0);
    }
  },
  LA = (r, e) => `(()=>{try{return ${r};}catch(e){console.error(\`Breakpoint condition error: \${e.message||e}\`);return ${!!e}}})()`;
var p6 = /^(>|>=|={1,3}|<|<=|%)?\s*([0-9]+)$/,
  mu = class r {
    constructor(e) {
      this.predicate = e;
      this.hits = 0;
      this.breakCondition = void 0;
    }
    shouldStayPaused() {
      return Promise.resolve(this.predicate(++this.hits));
    }
    static parse(e) {
      let t = p6.exec(e);
      if (!t) throw new $(sA(e));
      let [, n = "=", i] = t;
      return new r(d6(e, n, Number(i)));
    }
  },
  d6 = (r, e, t) => {
    switch (e) {
      case "=":
      case "==":
      case "===":
        return n => n === t;
      case ">":
        return n => n > t;
      case ">=":
        return n => n >= t;
      case "<":
        return n => n < t;
      case "<=":
        return n => n <= t;
      case "%":
        return n => n % t === 0;
      default:
        throw new $(sA(r));
    }
  };
var U$ = require("crypto"),
  OH = g(T());
var MH = class {
  constructor(e) {
    this.invoke = e;
    this.breakCondition = void 0;
  }
  async shouldStayPaused(e) {
    return await this.invoke({
      callFrameId: e.callFrames[0].callFrameId
    }), !1;
  }
};
var Sa = class {
  constructor(e, t) {
    this.breakCondition = t;
    let n = t && Jo(t);
    if (n) throw new $(Ko(e, n.message));
  }
  shouldStayPaused() {
    return Promise.resolve(!0);
  }
};