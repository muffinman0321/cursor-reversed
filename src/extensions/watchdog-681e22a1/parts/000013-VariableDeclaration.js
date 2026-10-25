var SS = Symbol("AnyLaunchConfiguration"),
    Ta = {
      type: "",
      name: "",
      request: "",
      trace: !1,
      outputCapture: "console",
      timeout: 1e4,
      timeouts: {},
      showAsyncStacks: !0,
      skipFiles: [],
      smartStep: !0,
      sourceMaps: !0,
      sourceMapRenames: !0,
      pauseForSourceMap: !0,
      resolveSourceMapLocations: null,
      rootPath: "${workspaceFolder}",
      outFiles: ["${workspaceFolder}/**/*.(m|c|)js", "!**/node_modules/**"],
      sourceMapPathOverrides: xa("${workspaceFolder}"),
      enableContentValidation: !0,
      cascadeTerminateToConfigurations: [],
      enableDWARF: !0,
      __workspaceFolder: "",
      __remoteFilePrefix: void 0,
      __breakOnConditionalError: !1,
      customDescriptionGenerator: void 0,
      customPropertiesGenerator: void 0
    },
    $t = {
      ...Ta,
      cwd: "${workspaceFolder}",
      env: {},
      envFile: null,
      pauseForSourceMap: !1,
      sourceMaps: !0,
      localRoot: null,
      remoteRoot: null,
      resolveSourceMapLocations: ["**", "!**/node_modules/**"],
      autoAttachChildProcesses: !0,
      runtimeSourcemapPausePatterns: [],
      skipFiles: ["<node_internals>/**"]
    },
    Lm = {
      ...$t,
      showAsyncStacks: {
        onceBreakpointResolved: 16
      },
      type: "node-terminal",
      request: "launch",
      name: "JavaScript Debug Terminal"
    },
    TS = {
      ...$t,
      type: "node-terminal",
      request: "attach",
      name: Lm.name,
      showAsyncStacks: {
        onceBreakpointResolved: 16
      },
      delegateId: -1
    },
    ES = {
      ...$t,
      type: "pwa-extensionHost",
      name: "Debug Extension",
      request: "launch",
      args: ["--extensionDevelopmentPath=${workspaceFolder}"],
      outFiles: ["${workspaceFolder}/out/**/*.js"],
      resolveSourceMapLocations: ["${workspaceFolder}/**", "!**/node_modules/**"],
      rendererDebugOptions: {},
      runtimeExecutable: "${execPath}",
      autoAttachChildProcesses: !1,
      debugWebviews: !1,
      debugWebWorkerHost: !1,
      __sessionId: ""
    },
    xS = {
      ...$t,
      type: "pwa-node",
      request: "launch",
      program: "",
      cwd: "${workspaceFolder}",
      stopOnEntry: !1,
      console: "internalConsole",
      restart: !1,
      args: [],
      runtimeExecutable: "node",
      runtimeVersion: "default",
      runtimeArgs: [],
      profileStartup: !1,
      attachSimplePort: null,
      experimentalNetworking: "auto",
      killBehavior: "forceful"
    },
    Ea = {
      ...Ta,
      type: "pwa-chrome",
      request: "attach",
      address: "localhost",
      port: 0,
      disableNetworkCache: !0,
      pathMapping: {},
      url: null,
      restart: !1,
      urlFilter: "",
      sourceMapPathOverrides: xa("${webRoot}"),
      webRoot: "${workspaceFolder}",
      server: null,
      browserAttachLocation: "workspace",
      targetSelection: "automatic",
      vueComponentPaths: ["${workspaceFolder}/**/*.vue", "!**/node_modules/**"],
      perScriptSourcemaps: "auto"
    },
    AS = {
      ...Ea,
      type: "pwa-msedge",
      useWebView: !1
    },
    jm = {
      ...Ea,
      type: "pwa-chrome",
      request: "launch",
      cwd: null,
      file: null,
      env: {},
      urlFilter: "*",
      includeDefaultArgs: !0,
      includeLaunchArgs: !0,
      runtimeArgs: null,
      runtimeExecutable: "*",
      userDataDir: !0,
      browserLaunchLocation: "workspace",
      profileStartup: !1,
      cleanUp: "wholeBrowser"
    },
    CS = {
      ...jm,
      type: "pwa-msedge",
      useWebView: !1
    },
    IS = {
      ...$t,
      type: "pwa-node",
      attachExistingChildren: !0,
      address: "localhost",
      port: 9229,
      restart: !1,
      request: "attach",
      continueOnAttach: !1
    };
  function xa(t) {
    return {
      "webpack:///./~/*": `${t}/node_modules/*`,
      "webpack:////*": "/*",
      "webpack://@?:*/?:*/*": `${t}/*`,
      "webpack://?:*/*": `${t}/*`,
      "webpack:///([a-z]):/(.+)": "$1:/$2",
      "meteor://\u{1F4BB}app/*": `${t}/*`,
      "turbopack://[project]/*": "${workspaceFolder}/*"
    };
  }
  var Zn = "js-debug",
    Ii = "1.93.0",
    Fm = "ms-vscode",
    OS = Zn.includes("nightly"),
    NS = `${Fm}.${Zn}`;
  var er = class {
    async setup() {}
    dispose() {}
    write(e) {
      if (e.level > 2) throw new Error(e.message);
      console.log(JSON.stringify(e));
    }
  };
  var Oi = class {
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
    pe = class {
      constructor() {
        this.logTarget = {
          queue: []
        };
        this.logBuffer = new Oi();
      }
      static async test() {
        let e = new pe();
        return e.setup({
          sinks: [new er()],
          showWelcome: !1
        }), e;
      }
      info(e, n, r) {
        this.log({
          tag: e,
          timestamp: Date.now(),
          message: n,
          metadata: r,
          level: 1
        });
      }
      verbose(e, n, r) {
        this.log({
          tag: e,
          timestamp: Date.now(),
          message: n,
          metadata: r,
          level: 0
        });
      }
      warn(e, n, r) {
        this.log({
          tag: e,
          timestamp: Date.now(),
          message: n,
          metadata: r,
          level: 2
        });
      }
      error(e, n, r) {
        this.log({
          tag: e,
          timestamp: Date.now(),
          message: n,
          metadata: r,
          level: 3
        });
      }
      fatal(e, n, r) {
        this.log({
          tag: e,
          timestamp: Date.now(),
          message: n,
          metadata: r,
          level: 4
        });
      }
      assert(e, n) {
        if (e === !1 || e === void 0 || e === null) {
          if (this.error("runtime.assertion", n, {
            error: new Error("Assertion failed")
          }), process.env.JS_DEBUG_THROW_ASSERTIONS) throw new Error(n);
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
        for (let n of this.logTarget.sinks) n.write(e);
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
        if (await Promise.all(e.sinks.map(r => r.setup())), e.showWelcome !== !1) {
          let r = qm();
          for (let i of e.sinks) i.write(r);
        }
        let n = this.logTarget;
        this.logTarget = {
          sinks: e.sinks.slice()
        }, "sinks" in n ? n.sinks.forEach(r => r.dispose()) : n.queue.forEach(r => this.log(r));
      }
    };
  pe.null = (() => {
    let e = new pe();
    return e.setup({
      sinks: []
    }), e;
  })(), pe = bn([(0, Aa.injectable)()], pe);
  var qm = () => ({
    timestamp: Date.now(),
    tag: "runtime.welcome",
    level: 1,
    message: `${Zn} v${Ii} started`,
    metadata: {
      os: `${tr.platform()} ${tr.arch()}`,
      nodeVersion: process.version,
      adapterVersion: Ii
    }
  });
  var ne = class {
    constructor() {
      this._listeners = new Set();
      this.event = (e, n, r) => {
        let i = {
          listener: e,
          thisArg: n
        };
        this._listeners.add(i);
        let o = {
          dispose: () => {
            o.dispose = () => {}, this._listeners.delete(i);
          }
        };
        return r && r.push(o), o;
      };
    }
    get size() {
      return this._listeners.size;
    }
    fire(e) {
      let n = !this._deliveryQueue;
      this._deliveryQueue || (this._deliveryQueue = []);
      for (let r of this._listeners) this._deliveryQueue.push({
        data: r,
        event: e
      });
      if (n) {
        for (let r = 0; r < this._deliveryQueue.length; r++) {
          let {
            data: i,
            event: o
          } = this._deliveryQueue[r];
          i.listener.call(i.thisArg, o);
        }
        this._deliveryQueue = void 0;
      }
    }
    dispose() {
      this._listeners.clear(), this._deliveryQueue && (this._deliveryQueue = []);
    }
  };
  var Ca = Z(xi());
  var St = class {
    constructor() {
      this.flushEmitter = new ne();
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
  St = bn([(0, Ca.injectable)()], St);
  var nr = Z(I("path"));
  function Oa(t, e, n) {
    let r = Ia(t, e, "uncaughtException", n),
      i = Ia(t, e, "unhandledRejection", n);
    return process.addListener("uncaughtException", r), process.addListener("unhandledRejection", i), {
      dispose: () => {
        process.removeListener("uncaughtException", r), process.removeListener("unhandledRejection", i);
      }
    };
  }
  var Ia = (t, e, n, r = !0) => i => {
      Vm(i) && (e.report("error", {
        "!error": i,
        error: r ? void 0 : i,
        exceptionType: n
      }), t.error("runtime.exception", "Unhandled error in debug adapter", i));
    },
    Gm = t => typeof t == "object" && !!t && "stack" in t,
    Wm = nr.dirname(nr.dirname(nr.dirname(__dirname)));
  function Vm(t) {
    var e;
    return !$m || Gm(t) && !!((e = t.stack) != null && e.includes(Wm));
  }
  var $m = !1;
  var Af = Z(I("net"));
  var Tt = class t {
    constructor(e = process.hrtime()) {
      this.value = e;
    }
    get ms() {
      return this.s * 1e3;
    }
    get s() {
      return this.value[0] + this.value[1] / 1e9;
    }
    elapsed() {
      return new t().subtract(this);
    }
    subtract(e) {
      let n = this.value[1] - e.value[1],
        r = this.value[0] - e.value[0];
      return n < 0 && (n += 1e9, r--), new t([r, n]);
    }
  };
  var Na = I("stream"),
    rr = class extends Na.Transform {
      constructor(n) {
        super();
        this.prefix = [];
        this.splitSuffix = Buffer.alloc(0);
        if (typeof n == "string" && n.length === 1) this.splitter = n.charCodeAt(0);else if (typeof n == "number") this.splitter = n;else throw new Error("not implemented here");
      }
      _transform(n, r, i) {
        let o = 0;
        for (; o < n.length;) {
          let s = n.indexOf(this.splitter, o);
          if (s === -1) break;
          let u = n.subarray(o, s),
            c = this.prefix.length || this.splitSuffix.length ? Buffer.concat([...this.prefix, u, this.splitSuffix]) : u;
          this.push(c), this.prefix.length = 0, o = s + 1;
        }
        o < n.length && this.prefix.push(n.subarray(o)), i();
      }
      _flush(n) {
        this.prefix.length && this.push(Buffer.concat([...this.prefix, this.splitSuffix])), n();
      }
    };
  var ir = class {
    constructor(e, n, r) {
      this.logger = e;
      this.pipeWrite = n;
      this.pipeRead = r;
      this.messageEmitter = new ne();
      this.endEmitter = new ne();
      this.onMessage = this.messageEmitter.event;
      this.onEnd = this.endEmitter.event;
      this.onceEnded = Ci(() => {
        var e;
        this.streams && (this.beforeClose(), this.streams.read.removeAllListeners(), (e = this.pipeRead) == null || e.destroy(), this.streams.write.removeListener("end", this.onceEnded), this.streams.write.removeListener("error", this.onWriteError), this.streams.write.on("error", () => {}), this.streams.write.end(), this.streams = void 0, this.endEmitter.fire());
      });
      this.onWriteError = e => {
        this.logger.error("internal", "pipeWrite error", {
          error: e
        });
      };
      let i = r || n;
      this.streams = {
        read: i.on("error", o => this.logger.error("internal", "pipeRead error", {
          error: o
        })).pipe(new rr(0)).on("data", o => this.messageEmitter.fire([o.toString(), new Tt()])).on("end", this.onceEnded),
        write: n.on("end", this.onceEnded).on("error", this.onWriteError)
      };
    }
    send(e) {
      var n;
      (n = this.streams) == null || n.write.write(e + "\0");
    }
    dispose() {
      this.onceEnded();
    }
    beforeClose() {}
  };
  var t_ = Z(Da(), 1),
    n_ = Z(qi(), 1),
    r_ = Z(Wi(), 1),
    Ru = Z(Ji(), 1),
    i_ = Z(Pu(), 1);
  var Mu = Ru.default;
  var nn = class extends Error {
    get cause() {
      return this._cause;
    }
    constructor(e) {
      super("__errorMarker" in e ? e.error.format : e.format), this._cause = "__errorMarker" in e ? e.error : e;
    }
  };
  var Du = t => isFinite(t) ? new Promise(e => setTimeout(e, t)) : new Promise(() => {});
  function ku() {
    let t = null,
      e = null,
      n = !1,
      r,
      i = new Promise((o, s) => {
        t = u => {
          n = !0, r = u, o(u);
        }, e = u => {
          n = !0, s(u);
        };
      });
    return {
      resolve: t,
      reject: e,
      promise: i,
      get settledValue() {
        return r;
      },
      hasSettled: () => n
    };
  }
  var _r = class extends nn {
    constructor(e) {
      super({
        id: 9243,
        format: e,
        showUser: !0
      }), this._cause = {
        id: 9243,
        format: e,
        showUser: !0
      };
    }
  };
  function Bu(t, e, n) {
    if (e.isCancellationRequested) return Promise.reject(new _r(n || "Task cancelled"));
    let r = ku(),
      i = e.onCancellationRequested(r.resolve);
    return Promise.race([r.promise.then(() => {
      throw new _r(n || "Task cancelled");
    }), t.then(o => (i.dispose(), o)).catch(o => {
      throw i.dispose(), o;
    })]);
  }
  var Lu = Object.freeze(function (t, e) {
      let n = setTimeout(t.bind(e), 0);
      return {
        dispose() {
          clearTimeout(n);
        }
      };
    }),
    o_ = Object.freeze({
      isCancellationRequested: !1,
      onCancellationRequested: () => ({
        dispose: () => {}
      })
    }),
    s_ = Object.freeze({
      isCancellationRequested: !0,
      onCancellationRequested: Lu
    }),
    Ot = class t {
      constructor(e) {
        this._token = void 0;
        this._parentListener = void 0;
        this._parentListener = e && e.onCancellationRequested(this.cancel, this);
      }
      static withTimeout(e, n) {
        let r = new t(n),
          i = r._token = new It(),
          o = setTimeout(() => i.cancel(), e);
        return i.onCancellationRequested(() => clearTimeout(o)), r;
      }
      get token() {
        return this._token || (this._token = new It()), this._token;
      }
      cancel() {
        this._token ? this._token instanceof It && this._token.cancel() : this._token = s_;
      }
      dispose(e = !1) {
        e && this.cancel(), this._parentListener && this._parentListener.dispose(), this._token ? this._token instanceof It && this._token.dispose() : this._token = o_;
      }
    },
    It = class {
      constructor() {
        this._isCancelled = !1;
        this._emitter = null;
      }
      cancel() {
        this._isCancelled || (this._isCancelled = !0, this._emitter && (this._emitter.fire(void 0), this.dispose()));
      }
      get isCancellationRequested() {
        return this._isCancelled;
      }
      get onCancellationRequested() {
        return this._isCancelled ? Lu : (this._emitter || (this._emitter = new ne()), this._emitter.event);
      }
      dispose() {
        this._emitter && (this._emitter.dispose(), this._emitter = null);
      }
    };
  var wf = I("dns"),
    dt = Z(I("path")),
    _n = I("url");
  var ju,
    Nt,
    a_,
    rn = class {
      constructor() {
        this._indexes = {
          __proto__: null
        }, this.array = [];
      }
    };
  ju = (t, e) => t._indexes[e], Nt = (t, e) => {
    let n = ju(t, e);
    if (n !== void 0) return n;
    let {
      array: r,
      _indexes: i
    } = t;
    return i[e] = r.push(e) - 1;
  }, a_ = t => {
    let {
      array: e,
      _indexes: n
    } = t;
    if (e.length === 0) return;
    let r = e.pop();
    n[r] = void 0;
  };
  var Fu = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
    qu = new Uint8Array(64),
    Gu = new Uint8Array(128);
  for (let t = 0; t < Fu.length; t++) {
    let e = Fu.charCodeAt(t);
    qu[t] = e, Gu[e] = t;
  }
  var Qi = typeof TextDecoder < "u" ? new TextDecoder() : typeof Buffer < "u" ? {
    decode(t) {
      return Buffer.from(t.buffer, t.byteOffset, t.byteLength).toString();
    }
  } : {
    decode(t) {
      let e = "";
      for (let n = 0; n < t.length; n++) e += String.fromCharCode(t[n]);
      return e;
    }
  };
  function Wu(t) {
    let e = new Int32Array(5),
      n = [],
      r = 0;
    do {
      let i = u_(t, r),
        o = [],
        s = !0,
        u = 0;
      e[0] = 0;
      for (let c = r; c < i; c++) {
        let a;
        c = on(t, c, e, 0);
        let l = e[0];
        l < u && (s = !1), u = l, Uu(t, c, i) ? (c = on(t, c, e, 1), c = on(t, c, e, 2), c = on(t, c, e, 3), Uu(t, c, i) ? (c = on(t, c, e, 4), a = [l, e[1], e[2], e[3], e[4]]) : a = [l, e[1], e[2], e[3]]) : a = [l], o.push(a);
      }
      s || c_(o), n.push(o), r = i + 1;
    } while (r <= t.length);
    return n;
  }
  function u_(t, e) {
    let n = t.indexOf(";", e);
    return n === -1 ? t.length : n;
  }
  function on(t, e, n, r) {
    let i = 0,
      o = 0,
      s = 0;
    do {
      let c = t.charCodeAt(e++);
      s = Gu[c], i |= (s & 31) << o, o += 5;
    } while (s & 32);
    let u = i & 1;
    return i >>>= 1, u && (i = -2147483648 | -i), n[r] += i, e;
  }
  function Uu(t, e, n) {
    return e >= n ? !1 : t.charCodeAt(e) !== 44;
  }
  function c_(t) {
    t.sort(l_);
  }
  function l_(t, e) {
    return t[0] - e[0];
  }
  function vr(t) {
    let e = new Int32Array(5),
      n = 1024 * 16,
      r = n - 36,
      i = new Uint8Array(n),
      o = i.subarray(0, r),
      s = 0,
      u = "";
    for (let c = 0; c < t.length; c++) {
      let a = t[c];
      if (c > 0 && (s === n && (u += Qi.decode(i), s = 0), i[s++] = 59), a.length !== 0) {
        e[0] = 0;
        for (let l = 0; l < a.length; l++) {
          let p = a[l];
          s > r && (u += Qi.decode(o), i.copyWithin(0, r, s), s -= r), l > 0 && (i[s++] = 44), s = sn(i, s, e, p, 0), p.length !== 1 && (s = sn(i, s, e, p, 1), s = sn(i, s, e, p, 2), s = sn(i, s, e, p, 3), p.length !== 4 && (s = sn(i, s, e, p, 4)));
        }
      }
    }
    return u + Qi.decode(i.subarray(0, s));
  }
  function sn(t, e, n, r, i) {
    let o = r[i],
      s = o - n[i];
    n[i] = o, s = s < 0 ? -s << 1 | 1 : s << 1;
    do {
      let u = s & 31;
      s >>>= 5, s > 0 && (u |= 32), t[e++] = qu[u];
    } while (s > 0);
    return e;
  }
  var f_ = /^[\w+.-]+:\/\//,
    d_ = /^([\w+.-]+:)\/\/([^@/#?]*@)?([^:/#?]*)(:\d+)?(\/[^#?]*)?(\?[^#]*)?(#.*)?/,
    p_ = /^file:(?:\/\/((?![a-z]:)[^/#?]*)?)?(\/?[^#?]*)(\?[^#]*)?(#.*)?/i,
    F;
  (function (t) {
    t[t.Empty = 1] = "Empty", t[t.Hash = 2] = "Hash", t[t.Query = 3] = "Query", t[t.RelativePath = 4] = "RelativePath", t[t.AbsolutePath = 5] = "AbsolutePath", t[t.SchemeRelative = 6] = "SchemeRelative", t[t.Absolute = 7] = "Absolute";
  })(F || (F = {}));
  function h_(t) {
    return f_.test(t);
  }
  function g_(t) {
    return t.startsWith("//");
  }
  function Hu(t) {
    return t.startsWith("/");
  }
  function m_(t) {
    return t.startsWith("file:");
  }
  function Vu(t) {
    return /^[.?#]/.test(t);
  }
  function br(t) {
    let e = d_.exec(t);
    return Ku(e[1], e[2] || "", e[3], e[4] || "", e[5] || "/", e[6] || "", e[7] || "");
  }
  function y_(t) {
    let e = p_.exec(t),
      n = e[2];
    return Ku("file:", "", e[1] || "", "", Hu(n) ? n : "/" + n, e[3] || "", e[4] || "");
  }
  function Ku(t, e, n, r, i, o, s) {
    return {
      scheme: t,
      user: e,
      host: n,
      port: r,
      path: i,
      query: o,
      hash: s,
      type: F.Absolute
    };
  }
  function $u(t) {
    if (g_(t)) {
      let n = br("http:" + t);
      return n.scheme = "", n.type = F.SchemeRelative, n;
    }
    if (Hu(t)) {
      let n = br("http://foo.com" + t);
      return n.scheme = "", n.host = "", n.type = F.AbsolutePath, n;
    }
    if (m_(t)) return y_(t);
    if (h_(t)) return br(t);
    let e = br("http://foo.com/" + t);
    return e.scheme = "", e.host = "", e.type = t ? t.startsWith("?") ? F.Query : t.startsWith("#") ? F.Hash : F.RelativePath : F.Empty, e;
  }
  function __(t) {
    if (t.endsWith("/..")) return t;
    let e = t.lastIndexOf("/");
    return t.slice(0, e + 1);
  }
  function v_(t, e) {
    Yu(e, e.type), t.path === "/" ? t.path = e.path : t.path = __(e.path) + t.path;
  }
  function Yu(t, e) {
    let n = e <= F.RelativePath,
      r = t.path.split("/"),
      i = 1,
      o = 0,
      s = !1;
    for (let c = 1; c < r.length; c++) {
      let a = r[c];
      if (!a) {
        s = !0;
        continue;
      }
      if (s = !1, a !== ".") {
        if (a === "..") {
          o ? (s = !0, o--, i--) : n && (r[i++] = a);
          continue;
        }
        r[i++] = a, o++;
      }
    }
    let u = "";
    for (let c = 1; c < i; c++) u += "/" + r[c];
    (!u || s && !u.endsWith("/..")) && (u += "/"), t.path = u;
  }
  function zu(t, e) {
    if (!t && !e) return "";
    let n = $u(t),
      r = n.type;
    if (e && r !== F.Absolute) {
      let o = $u(e),
        s = o.type;
      switch (r) {
        case F.Empty:
          n.hash = o.hash;
        case F.Hash:
          n.query = o.query;
        case F.Query:
        case F.RelativePath:
          v_(n, o);
        case F.AbsolutePath:
          n.user = o.user, n.host = o.host, n.port = o.port;
        case F.SchemeRelative:
          n.scheme = o.scheme;
      }
      s > r && (r = s);
    }
    Yu(n, r);
    let i = n.query + n.hash;
    switch (r) {
      case F.Hash:
      case F.Query:
        return i;
      case F.RelativePath:
        {
          let o = n.path.slice(1);
          return o ? Vu(e || t) && !Vu(o) ? "./" + o + i : o + i : i || ".";
        }
      case F.AbsolutePath:
        return n.path + i;
      default:
        return n.scheme + "//" + n.user + n.host + n.port + n.path + i;
    }
  }
  function Ju(t, e) {
    return e && !e.endsWith("/") && (e += "/"), zu(t, e);
  }
  function b_(t) {
    if (!t) return "";
    let e = t.lastIndexOf("/");
    return t.slice(0, e + 1);
  }
  var Ue = 0,
    tc = 1,
    nc = 2,
    rc = 3,
    w_ = 4,
    ic = 1,
    oc = 2;
  function S_(t, e) {
    let n = Xu(t, 0);
    if (n === t.length) return t;
    e || (t = t.slice());
    for (let r = n; r < t.length; r = Xu(t, r + 1)) t[r] = E_(t[r], e);
    return t;
  }
  function Xu(t, e) {
    for (let n = e; n < t.length; n++) if (!T_(t[n])) return n;
    return t.length;
  }
  function T_(t) {
    for (let e = 1; e < t.length; e++) if (t[e][Ue] < t[e - 1][Ue]) return !1;
    return !0;
  }
  function E_(t, e) {
    return e || (t = t.slice()), t.sort(x_);
  }
  function x_(t, e) {
    return t[Ue] - e[Ue];
  }
  var ut = !1;
  function A_(t, e, n, r) {
    for (; n <= r;) {
      let i = n + (r - n >> 1),
        o = t[i][Ue] - e;
      if (o === 0) return ut = !0, i;
      o < 0 ? n = i + 1 : r = i - 1;
    }
    return ut = !1, n - 1;
  }
  function eo(t, e, n) {
    for (let r = n + 1; r < t.length && t[r][Ue] === e; n = r++);
    return n;
  }
  function sc(t, e, n) {
    for (let r = n - 1; r >= 0 && t[r][Ue] === e; n = r--);
    return n;
  }
  function ac() {
    return {
      lastKey: -1,
      lastNeedle: -1,
      lastIndex: -1
    };
  }
  function uc(t, e, n, r) {
    let {
        lastKey: i,
        lastNeedle: o,
        lastIndex: s
      } = n,
      u = 0,
      c = t.length - 1;
    if (r === i) {
      if (e === o) return ut = s !== -1 && t[s][Ue] === e, s;
      e >= o ? u = s === -1 ? 0 : s : c = s;
    }
    return n.lastKey = r, n.lastNeedle = e, n.lastIndex = A_(t, e, u, c);
  }
  function C_(t, e) {
    let n = e.map(O_);
    for (let r = 0; r < t.length; r++) {
      let i = t[r];
      for (let o = 0; o < i.length; o++) {
        let s = i[o];
        if (s.length === 1) continue;
        let u = s[tc],
          c = s[nc],
          a = s[rc],
          l = n[u],
          p = l[c] || (l[c] = []),
          m = e[u],
          b = eo(p, a, uc(p, a, m, c));
        I_(p, m.lastIndex = b + 1, [a, r, s[Ue]]);
      }
    }
    return n;
  }
  function I_(t, e, n) {
    for (let r = t.length; r > e; r--) t[r] = t[r - 1];
    t[e] = n;
  }
  function O_() {
    return {
      __proto__: null
    };
  }
  var Qu = "`line` must be greater than 0 (lines start at line 1)",
    Zu = "`column` must be greater than or equal to 0 (columns start at column 0)",
    Tr = -1,
    ct = 1,
    ec,
    Fe,
    N_,
    to,
    no,
    ro,
    io,
    P_,
    R_,
    M_,
    D_,
    un = class {
      constructor(e, n) {
        let r = typeof e == "string";
        if (!r && e._decodedMemo) return e;
        let i = r ? JSON.parse(e) : e,
          {
            version: o,
            file: s,
            names: u,
            sourceRoot: c,
            sources: a,
            sourcesContent: l
          } = i;
        this.version = o, this.file = s, this.names = u || [], this.sourceRoot = c, this.sources = a, this.sourcesContent = l;
        let p = Ju(c || "", b_(n));
        this.resolvedSources = a.map(b => Ju(b || "", p));
        let {
          mappings: m
        } = i;
        typeof m == "string" ? (this._encoded = m, this._decoded = void 0) : (this._encoded = void 0, this._decoded = S_(m, r)), this._decodedMemo = ac(), this._bySources = void 0, this._bySourceMemos = void 0;
      }
    };
  (() => {
    ec = e => {
      var n;
      return (n = e._encoded) !== null && n !== void 0 ? n : e._encoded = vr(e._decoded);
    }, Fe = e => e._decoded || (e._decoded = Wu(e._encoded)), N_ = (e, n, r) => {
      let i = Fe(e);
      if (n >= i.length) return null;
      let o = i[n],
        s = Sr(o, e._decodedMemo, n, r, ct);
      return s === -1 ? null : o[s];
    }, to = (e, {
      line: n,
      column: r,
      bias: i
    }) => {
      if (n--, n < 0) throw new Error(Qu);
      if (r < 0) throw new Error(Zu);
      let o = Fe(e);
      if (n >= o.length) return wr(null, null, null, null);
      let s = o[n],
        u = Sr(s, e._decodedMemo, n, r, i || ct);
      if (u === -1) return wr(null, null, null, null);
      let c = s[u];
      if (c.length === 1) return wr(null, null, null, null);
      let {
        names: a,
        resolvedSources: l
      } = e;
      return wr(l[c[tc]], c[nc] + 1, c[rc], c.length === 5 ? a[c[w_]] : null);
    }, ro = (e, {
      source: n,
      line: r,
      column: i,
      bias: o
    }) => t(e, n, r, i, o || Tr, !0), no = (e, {
      source: n,
      line: r,
      column: i,
      bias: o
    }) => t(e, n, r, i, o || ct, !1), io = (e, n) => {
      let r = Fe(e),
        {
          names: i,
          resolvedSources: o
        } = e;
      for (let s = 0; s < r.length; s++) {
        let u = r[s];
        for (let c = 0; c < u.length; c++) {
          let a = u[c],
            l = s + 1,
            p = a[0],
            m = null,
            b = null,
            T = null,
            w = null;
          a.length !== 1 && (m = o[a[1]], b = a[2] + 1, T = a[3]), a.length === 5 && (w = i[a[4]]), n({
            generatedLine: l,
            generatedColumn: p,
            source: m,
            originalLine: b,
            originalColumn: T,
            name: w
          });
        }
      }
    }, P_ = (e, n) => {
      let {
        sources: r,
        resolvedSources: i,
        sourcesContent: o
      } = e;
      if (o == null) return null;
      let s = r.indexOf(n);
      return s === -1 && (s = i.indexOf(n)), s === -1 ? null : o[s];
    }, R_ = (e, n) => {
      let r = new un(Zi(e, []), n);
      return r._decoded = e.mappings, r;
    }, M_ = e => Zi(e, Fe(e)), D_ = e => Zi(e, ec(e));
    function t(e, n, r, i, o, s) {
      if (r--, r < 0) throw new Error(Qu);
      if (i < 0) throw new Error(Zu);
      let {
          sources: u,
          resolvedSources: c
        } = e,
        a = u.indexOf(n);
      if (a === -1 && (a = c.indexOf(n)), a === -1) return s ? [] : an(null, null);
      let p = (e._bySources || (e._bySources = C_(Fe(e), e._bySourceMemos = u.map(ac))))[a][r];
      if (p == null) return s ? [] : an(null, null);
      let m = e._bySourceMemos[a];
      if (s) return k_(p, m, r, i, o);
      let b = Sr(p, m, r, i, o);
      if (b === -1) return an(null, null);
      let T = p[b];
      return an(T[ic] + 1, T[oc]);
    }
  })();
  function Zi(t, e) {
    return {
      version: t.version,
      file: t.file,
      names: t.names,
      sourceRoot: t.sourceRoot,
      sources: t.sources,
      sourcesContent: t.sourcesContent,
      mappings: e
    };
  }
  function wr(t, e, n, r) {
    return {
      source: t,
      line: e,
      column: n,
      name: r
    };
  }
  function an(t, e) {
    return {
      line: t,
      column: e
    };
  }
  function Sr(t, e, n, r, i) {
    let o = uc(t, r, e, n);
    return ut ? o = (i === Tr ? eo : sc)(t, r, o) : i === Tr && o++, o === -1 || o === t.length ? -1 : o;
  }
  function k_(t, e, n, r, i) {
    let o = Sr(t, e, n, r, ct);
    if (!ut && i === Tr && o++, o === -1 || o === t.length) return [];
    let s = ut ? r : t[o][Ue];
    ut || (o = sc(t, s, o));
    let u = eo(t, s, o),
      c = [];
    for (; o <= u; o++) {
      let a = t[o];
      c.push(an(a[ic] + 1, a[oc]));
    }
    return c;
  }
  var dc = 0,
    pc = 1,
    hc = 2,
    gc = 3,
    mc = 4,
    yc = -1,
    _c,
    B_,
    L_,
    j_,
    vc,
    oo,
    F_,
    U_,
    q_,
    cn,
    Er = class {
      constructor({
        file: e,
        sourceRoot: n
      } = {}) {
        this._names = new rn(), this._sources = new rn(), this._sourcesContent = [], this._mappings = [], this.file = e, this.sourceRoot = n;
      }
    };
  _c = (t, e, n, r, i, o, s, u) => cn(!1, t, e, n, r, i, o, s, u), L_ = (t, e, n, r, i, o, s, u) => cn(!0, t, e, n, r, i, o, s, u), B_ = (t, e) => fc(!1, t, e), j_ = (t, e) => fc(!0, t, e), vc = (t, e, n) => {
    let {
      _sources: r,
      _sourcesContent: i
    } = t;
    i[Nt(r, e)] = n;
  }, oo = t => {
    let {
      file: e,
      sourceRoot: n,
      _mappings: r,
      _sources: i,
      _sourcesContent: o,
      _names: s
    } = t;
    return V_(r), {
      version: 3,
      file: e || void 0,
      names: s.array,
      sourceRoot: n || void 0,
      sources: i.array,
      sourcesContent: o,
      mappings: r
    };
  }, F_ = t => {
    let e = oo(t);
    return Object.assign(Object.assign({}, e), {
      mappings: vr(e.mappings)
    });
  }, q_ = t => {
    let e = [],
      {
        _mappings: n,
        _sources: r,
        _names: i
      } = t;
    for (let o = 0; o < n.length; o++) {
      let s = n[o];
      for (let u = 0; u < s.length; u++) {
        let c = s[u],
          a = {
            line: o + 1,
            column: c[dc]
          },
          l,
          p,
          m;
        c.length !== 1 && (l = r.array[c[pc]], p = {
          line: c[hc] + 1,
          column: c[gc]
        }, c.length === 5 && (m = i.array[c[mc]])), e.push({
          generated: a,
          source: l,
          original: p,
          name: m
        });
      }
    }
    return e;
  }, U_ = t => {
    let e = new un(t),
      n = new Er({
        file: e.file,
        sourceRoot: e.sourceRoot
      });
    return lc(n._names, e.names), lc(n._sources, e.sources), n._sourcesContent = e.sourcesContent || e.sources.map(() => null), n._mappings = Fe(e), n;
  }, cn = (t, e, n, r, i, o, s, u, c) => {
    let {
        _mappings: a,
        _sources: l,
        _sourcesContent: p,
        _names: m
      } = e,
      b = G_(a, n),
      T = W_(b, r);
    if (!i) return t && $_(b, T) ? void 0 : cc(b, T, [r]);
    let w = Nt(l, i),
      R = u ? Nt(m, u) : yc;
    if (w === p.length && (p[w] = c != null ? c : null), !(t && H_(b, T, w, o, s, R))) return cc(b, T, u ? [r, w, o, s, R] : [r, w, o, s]);
  };
  function G_(t, e) {
    for (let n = t.length; n <= e; n++) t[n] = [];
    return t[e];
  }
  function W_(t, e) {
    let n = t.length;
    for (let r = n - 1; r >= 0; n = r--) {
      let i = t[r];
      if (e >= i[dc]) break;
    }
    return n;
  }
  function cc(t, e, n) {
    for (let r = t.length; r > e; r--) t[r] = t[r - 1];
    t[e] = n;
  }
  function V_(t) {
    let {
        length: e
      } = t,
      n = e;
    for (let r = n - 1; r >= 0 && !(t[r].length > 0); n = r, r--);
    n < e && (t.length = n);
  }
  function lc(t, e) {
    for (let n = 0; n < e.length; n++) Nt(t, e[n]);
  }
  function $_(t, e) {
    return e === 0 ? !0 : t[e - 1].length === 1;
  }
  function H_(t, e, n, r, i, o) {
    if (e === 0) return !1;
    let s = t[e - 1];
    return s.length === 1 ? !1 : n === s[pc] && r === s[hc] && i === s[gc] && o === (s.length === 5 ? s[mc] : yc);
  }
  function fc(t, e, n) {
    let {
      generated: r,
      source: i,
      original: o,
      name: s,
      content: u
    } = n;
    if (!i) return cn(t, e, r.line - 1, r.column, null, null, null, null, null);
    let c = i;
    return cn(t, e, r.line - 1, r.column, c, o.line - 1, o.column, s, u);
  }
  var {
    stringify: Y_
  } = JSON;
  if (!String.prototype.repeat) throw new Error("String.prototype.repeat is undefined, see https://github.com/davidbonnet/astring#installation");
  if (!String.prototype.endsWith) throw new Error("String.prototype.endsWith is undefined, see https://github.com/davidbonnet/astring#installation");
  var xr = {
      "||": 2,
      "??": 3,
      "&&": 4,
      "|": 5,
      "^": 6,
      "&": 7,
      "==": 8,
      "!=": 8,
      "===": 8,
      "!==": 8,
      "<": 9,
      ">": 9,
      "<=": 9,
      ">=": 9,
      in: 9,
      instanceof: 9,
      "<<": 10,
      ">>": 10,
      ">>>": 10,
      "+": 11,
      "-": 11,
      "*": 12,
      "%": 12,
      "/": 12,
      "**": 13
    },
    lt = 17;
  function Pt(t, e) {
    let {
      generator: n
    } = t;
    if (t.write("("), e != null && e.length > 0) {
      n[e[0].type](e[0], t);
      let {
        length: r
      } = e;
      for (let i = 1; i < r; i++) {
        let o = e[i];
        t.write(", "), n[o.type](o, t);
      }
    }
    t.write(")");
  }
  function Ac(t, e, n, r) {
    let i = t.expressionsPrecedence[e.type];
    if (i === lt) return !0;
    let o = t.expressionsPrecedence[n.type];
    return i !== o ? !r && i === 15 && o === 14 && n.operator === "**" || i < o : i !== 13 && i !== 14 ? !1 : e.operator === "**" && n.operator === "**" ? !r : i === 13 && o === 13 && (e.operator === "??" || n.operator === "??") ? !0 : r ? xr[e.operator] <= xr[n.operator] : xr[e.operator] < xr[n.operator];
  }
  function Ar(t, e, n, r) {
    let {
      generator: i
    } = t;
    Ac(t, e, n, r) ? (t.write("("), i[e.type](e, t), t.write(")")) : i[e.type](e, t);
  }
  function z_(t, e, n, r) {
    let i = e.split(`
`),
      o = i.length - 1;
    if (t.write(i[0].trim()), o > 0) {
      t.write(r);
      for (let s = 1; s < o; s++) t.write(n + i[s].trim() + r);
      t.write(n + i[o].trim());
    }
  }
  function re(t, e, n, r) {
    let {
      length: i
    } = e;
    for (let o = 0; o < i; o++) {
      let s = e[o];
      t.write(n), s.type[0] === "L" ? t.write("// " + s.value.trim() + `
`, s) : (t.write("/*"), z_(t, s.value, n, r), t.write("*/" + r));
    }
  }
  function J_(t) {
    let e = t;
    for (; e != null;) {
      let {
        type: n
      } = e;
      if (n[0] === "C" && n[1] === "a") return !0;
      if (n[0] === "M" && n[1] === "e" && n[2] === "m") e = e.object;else return !1;
    }
  }
  function so(t, e) {
    let {
        generator: n
      } = t,
      {
        declarations: r
      } = e;
    t.write(e.kind + " ");
    let {
      length: i
    } = r;
    if (i > 0) {
      n.VariableDeclarator(r[0], t);
      for (let o = 1; o < i; o++) t.write(", "), n.VariableDeclarator(r[o], t);
    }
  }