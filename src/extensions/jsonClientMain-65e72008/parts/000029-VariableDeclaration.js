var yh = I(Bt => {
  "use strict";

  var pO = Bt && Bt.__createBinding || (Object.create ? (function (n, e, t, r) {
      r === void 0 && (r = t);
      var i = Object.getOwnPropertyDescriptor(e, t);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, r, i);
    }) : (function (n, e, t, r) {
      r === void 0 && (r = t), n[r] = e[t];
    })),
    mh = Bt && Bt.__exportStar || function (n, e) {
      for (var t in n) t !== "default" && !Object.prototype.hasOwnProperty.call(e, t) && pO(e, n, t);
    };
  Object.defineProperty(Bt, "__esModule", {
    value: !0
  });
  Bt.DiagnosticPullMode = Bt.vsdiag = void 0;
  mh(ae(), Bt);
  mh(ye(), Bt);
  var Cv = ed();
  Object.defineProperty(Bt, "vsdiag", {
    enumerable: !0,
    get: function () {
      return Cv.vsdiag;
    }
  });
  Object.defineProperty(Bt, "DiagnosticPullMode", {
    enumerable: !0,
    get: function () {
      return Cv.DiagnosticPullMode;
    }
  });
  mh(gh(), Bt);
});
var Uv = I(dr => {
  "use strict";

  var RO = dr && dr.__createBinding || (Object.create ? (function (n, e, t, r) {
      r === void 0 && (r = t);
      var i = Object.getOwnPropertyDescriptor(e, t);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, r, i);
    }) : (function (n, e, t, r) {
      r === void 0 && (r = t), n[r] = e[t];
    })),
    TO = dr && dr.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    OO = dr && dr.__importStar || (function () {
      var n = function (e) {
        return n = Object.getOwnPropertyNames || function (t) {
          var r = [];
          for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (r[r.length] = i);
          return r;
        }, n(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && RO(t, e, r[i]);
        return TO(t, e), t;
      };
    })();
  Object.defineProperty(dr, "__esModule", {
    value: !0
  });
  dr.terminate = MO;
  var Hv = OO(require("child_process")),
    EO = process.platform === "win32",
    xO = process.platform === "darwin",
    qO = process.platform === "linux";
  function MO(n, e) {
    if (EO) try {
      let t = {
        stdio: ["pipe", "pipe", "ignore"]
      };
      return e && (t.cwd = e), Hv.execFileSync("taskkill", ["/T", "/F", "/PID", n.pid.toString()], t), !0;
    } catch {
      return !1;
    } else if (qO || xO) try {
      let t = n.pid.toString();
      if (!/^\d+$/.test(t)) return !1;
      let r = `
terminateTree() {
	for cpid in $(pgrep -P "$1"); do
		terminateTree "$cpid"
	done
	kill -9 "$1" > /dev/null 2>&1
}

terminateTree "${t}"
`;
      return !Hv.spawnSync("/bin/sh", [], {
        input: r,
        stdio: ["pipe", "inherit", "inherit"]
      }).error;
    } catch {
      return !1;
    } else return n.kill("SIGKILL"), !0;
  }
});
var Kv = I(Ph => {
  "use strict";

  Object.defineProperty(Ph, "__esModule", {
    value: !0
  });
  var Wv = require("util"),
    fr = Vn(),
    Ch = class n extends fr.AbstractMessageBuffer {
      static emptyBuffer = Buffer.allocUnsafe(0);
      constructor(e = "utf-8") {
        super(e);
      }
      emptyBuffer() {
        return n.emptyBuffer;
      }
      fromString(e, t) {
        return Buffer.from(e, t);
      }
      toString(e, t) {
        return e instanceof Buffer ? e.toString(t) : new Wv.TextDecoder(t).decode(e);
      }
      asNative(e, t) {
        return t === void 0 ? e instanceof Buffer ? e : Buffer.from(e) : e instanceof Buffer ? e.slice(0, t) : Buffer.from(e, 0, t);
      }
      allocNative(e) {
        return Buffer.allocUnsafe(e);
      }
    },
    wh = class {
      stream;
      constructor(e) {
        this.stream = e;
      }
      onClose(e) {
        return this.stream.on("close", e), fr.Disposable.create(() => this.stream.off("close", e));
      }
      onError(e) {
        return this.stream.on("error", e), fr.Disposable.create(() => this.stream.off("error", e));
      }
      onEnd(e) {
        return this.stream.on("end", e), fr.Disposable.create(() => this.stream.off("end", e));
      }
      onData(e) {
        return this.stream.on("data", e), fr.Disposable.create(() => this.stream.off("data", e));
      }
    },
    Sh = class {
      stream;
      constructor(e) {
        this.stream = e;
      }
      onClose(e) {
        return this.stream.on("close", e), fr.Disposable.create(() => this.stream.off("close", e));
      }
      onError(e) {
        return this.stream.on("error", e), fr.Disposable.create(() => this.stream.off("error", e));
      }
      onEnd(e) {
        return this.stream.on("end", e), fr.Disposable.create(() => this.stream.off("end", e));
      }
      write(e, t) {
        return new Promise((r, i) => {
          let s = o => {
            o == null ? r() : i(o);
          };
          typeof e == "string" ? this.stream.write(e, t, s) : this.stream.write(e, s);
        });
      }
      end() {
        this.stream.end();
      }
    },
    zv = Object.freeze({
      messageBuffer: Object.freeze({
        create: n => new Ch(n)
      }),
      applicationJson: Object.freeze({
        encoder: Object.freeze({
          name: "application/json",
          encode: (n, e) => {
            try {
              return Promise.resolve(Buffer.from(JSON.stringify(n, void 0, 0), e.charset));
            } catch (t) {
              return Promise.reject(t);
            }
          }
        }),
        decoder: Object.freeze({
          name: "application/json",
          decode: (n, e) => {
            try {
              return n instanceof Buffer ? Promise.resolve(JSON.parse(n.toString(e.charset))) : Promise.resolve(JSON.parse(new Wv.TextDecoder(e.charset).decode(n)));
            } catch (t) {
              return Promise.reject(t);
            }
          }
        })
      }),
      stream: Object.freeze({
        asReadableStream: n => new wh(n),
        asWritableStream: n => new Sh(n)
      }),
      console,
      timer: Object.freeze({
        setTimeout(n, e, ...t) {
          let r = setTimeout(n, e, ...t);
          return {
            dispose: () => clearTimeout(r)
          };
        },
        setImmediate(n, ...e) {
          let t = setImmediate(n, ...e);
          return {
            dispose: () => clearImmediate(t)
          };
        },
        setInterval(n, e, ...t) {
          let r = setInterval(n, e, ...t);
          return {
            dispose: () => clearInterval(r)
          };
        }
      })
    });
  function Dh() {
    return zv;
  }
  (function (n) {
    function e() {
      fr.RAL.install(zv);
    }
    n.install = e;
  })(Dh || (Dh = {}));
  Ph.default = Dh;
});
var qh = I(_e => {
  "use strict";

  var Gv = _e && _e.__createBinding || (Object.create ? (function (n, e, t, r) {
      r === void 0 && (r = t);
      var i = Object.getOwnPropertyDescriptor(e, t);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, r, i);
    }) : (function (n, e, t, r) {
      r === void 0 && (r = t), n[r] = e[t];
    })),
    IO = _e && _e.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    xh = _e && _e.__importStar || (function () {
      var n = function (e) {
        return n = Object.getOwnPropertyNames || function (t) {
          var r = [];
          for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (r[r.length] = i);
          return r;
        }, n(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && Gv(t, e, r[i]);
        return IO(t, e), t;
      };
    })(),
    jO = _e && _e.__exportStar || function (n, e) {
      for (var t in n) t !== "default" && !Object.prototype.hasOwnProperty.call(e, t) && Gv(e, n, t);
    },
    NO = _e && _e.__importDefault || function (n) {
      return n && n.__esModule ? n : {
        default: n
      };
    };
  Object.defineProperty(_e, "__esModule", {
    value: !0
  });
  _e.StreamMessageWriter = _e.StreamMessageReader = _e.SocketMessageWriter = _e.SocketMessageReader = _e.PortMessageWriter = _e.PortMessageReader = _e.IPCMessageWriter = _e.IPCMessageReader = void 0;
  _e.generateRandomPipeName = HO;
  _e.createClientPipeTransport = UO;
  _e.createServerPipeTransport = WO;
  _e.createClientSocketTransport = zO;
  _e.createServerSocketTransport = KO;
  _e.createMessageConnection = VO;
  var zs = NO(Kv());
  zs.default.install();
  var FO = xh(require("path")),
    LO = xh(require("os")),
    AO = xh(require("fs")),
    Bv = require("crypto"),
    Na = require("net"),
    Gt = Vn();
  jO(Vn(), _e);
  var Rh = class extends Gt.AbstractMessageReader {
    process;
    constructor(e) {
      super(), this.process = e;
      let t = this.process;
      t.on("error", r => this.fireError(r)), t.on("close", () => this.fireClose());
    }
    listen(e) {
      return this.process.on("message", e), Gt.Disposable.create(() => this.process.off("message", e));
    }
  };
  _e.IPCMessageReader = Rh;
  var Th = class extends Gt.AbstractMessageWriter {
    process;
    errorCount;
    constructor(e) {
      super(), this.process = e, this.errorCount = 0;
      let t = this.process;
      t.on("error", r => this.fireError(r)), t.on("close", () => this.fireClose);
    }
    write(e) {
      try {
        return typeof this.process.send == "function" && this.process.send(e, void 0, void 0, t => {
          t ? (this.errorCount++, this.handleError(t, e)) : this.errorCount = 0;
        }), Promise.resolve();
      } catch (t) {
        return this.handleError(t, e), Promise.reject(t);
      }
    }
    handleError(e, t) {
      this.errorCount++, this.fireError(e, t, this.errorCount);
    }
    end() {}
  };
  _e.IPCMessageWriter = Th;
  var Oh = class extends Gt.AbstractMessageReader {
    onData;
    constructor(e) {
      super(), this.onData = new Gt.Emitter(), e.on("close", () => this.fireClose), e.on("error", t => this.fireError(t)), e.on("message", t => {
        this.onData.fire(t);
      });
    }
    listen(e) {
      return this.onData.event(e);
    }
  };
  _e.PortMessageReader = Oh;
  var Eh = class extends Gt.AbstractMessageWriter {
    port;
    errorCount;
    constructor(e) {
      super(), this.port = e, this.errorCount = 0, e.on("close", () => this.fireClose()), e.on("error", t => this.fireError(t));
    }
    write(e) {
      try {
        return this.port.postMessage(e), Promise.resolve();
      } catch (t) {
        return this.handleError(t, e), Promise.reject(t);
      }
    }
    handleError(e, t) {
      this.errorCount++, this.fireError(e, t, this.errorCount);
    }
    end() {}
  };
  _e.PortMessageWriter = Eh;
  var si = class extends Gt.ReadableStreamMessageReader {
    constructor(e, t = "utf-8") {
      super((0, zs.default)().stream.asReadableStream(e), t);
    }
  };
  _e.SocketMessageReader = si;
  var oi = class extends Gt.WriteableStreamMessageWriter {
    socket;
    constructor(e, t) {
      super((0, zs.default)().stream.asWritableStream(e), t), this.socket = e;
    }
    dispose() {
      super.dispose(), this.socket.destroy();
    }
  };
  _e.SocketMessageWriter = oi;
  var Ia = class extends Gt.ReadableStreamMessageReader {
    constructor(e, t) {
      super((0, zs.default)().stream.asReadableStream(e), t);
    }
  };
  _e.StreamMessageReader = Ia;
  var ja = class extends Gt.WriteableStreamMessageWriter {
    constructor(e, t) {
      super((0, zs.default)().stream.asWritableStream(e), t);
    }
  };
  _e.StreamMessageWriter = ja;
  var kO = process.env.XDG_RUNTIME_DIR,
    $O = new Map([["linux", 107], ["darwin", 102]]);
  function HO() {
    if (process.platform === "win32") return `\\\\.\\pipe\\lsp-${(0, Bv.randomBytes)(16).toString("hex")}-sock`;
    let n = 32,
      e = 10,
      t = AO.realpathSync(kO ?? LO.tmpdir()),
      r = $O.get(process.platform);
    if (r !== void 0 && (n = Math.min(r - t.length - e, n)), n < 16) throw new Error(`Unable to generate a random pipe name with ${n} characters.`);
    let i = (0, Bv.randomBytes)(Math.floor(n / 2)).toString("hex");
    return FO.join(t, `lsp-${i}.sock`);
  }
  function UO(n, e = "utf-8") {
    let t,
      r = new Promise((i, s) => {
        t = i;
      });
    return new Promise((i, s) => {
      let o = (0, Na.createServer)(a => {
        o.close(), t([new si(a, e), new oi(a, e)]);
      });
      o.on("error", s), o.listen(n, () => {
        o.removeListener("error", s), i({
          onConnected: () => r
        });
      });
    });
  }
  function WO(n, e = "utf-8") {
    let t = (0, Na.createConnection)(n);
    return [new si(t, e), new oi(t, e)];
  }
  function zO(n, e = "utf-8") {
    let t,
      r = new Promise((i, s) => {
        t = i;
      });
    return new Promise((i, s) => {
      let o = (0, Na.createServer)(a => {
        o.close(), t([new si(a, e), new oi(a, e)]);
      });
      o.on("error", s), o.listen(n, "127.0.0.1", () => {
        o.removeListener("error", s), i({
          onConnected: () => r
        });
      });
    });
  }
  function KO(n, e = "utf-8") {
    let t = (0, Na.createConnection)(n, "127.0.0.1");
    return [new si(t, e), new oi(t, e)];
  }
  function BO(n) {
    let e = n;
    return e.read !== void 0 && e.addListener !== void 0;
  }
  function GO(n) {
    let e = n;
    return e.write !== void 0 && e.addListener !== void 0;
  }
  function VO(n, e, t, r) {
    t || (t = Gt.NullLogger);
    let i = BO(n) ? new Ia(n) : n,
      s = GO(e) ? new ja(e) : e;
    return Gt.ConnectionStrategy.is(r) && (r = {
      connectionStrategy: r
    }), (0, Gt.createMessageConnection)(i, s, t, r);
  }
});
var Mh = I(hr => {
  "use strict";

  var XO = hr && hr.__createBinding || (Object.create ? (function (n, e, t, r) {
      r === void 0 && (r = t);
      var i = Object.getOwnPropertyDescriptor(e, t);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, r, i);
    }) : (function (n, e, t, r) {
      r === void 0 && (r = t), n[r] = e[t];
    })),
    Vv = hr && hr.__exportStar || function (n, e) {
      for (var t in n) t !== "default" && !Object.prototype.hasOwnProperty.call(e, t) && XO(e, n, t);
    };
  Object.defineProperty(hr, "__esModule", {
    value: !0
  });
  hr.createProtocolConnection = QO;
  var JO = qh();
  Vv(qh(), hr);
  Vv(ae(), hr);
  function QO(n, e, t, r) {
    return (0, JO.createMessageConnection)(n, e, t, r);
  }
});
var Ks = I((Nq, Xv) => {
  "use strict";

  var YO = typeof process == "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...n) => console.error("SEMVER", ...n) : () => {};
  Xv.exports = YO;
});
var Fa = I((Fq, Jv) => {
  "use strict";

  var ZO = "2.0.0",
    eE = Number.MAX_SAFE_INTEGER || 9007199254740991,
    tE = 16,
    nE = 250,
    rE = ["major", "premajor", "minor", "preminor", "patch", "prepatch", "prerelease"];
  Jv.exports = {
    MAX_LENGTH: 256,
    MAX_SAFE_COMPONENT_LENGTH: tE,
    MAX_SAFE_BUILD_LENGTH: nE,
    MAX_SAFE_INTEGER: eE,
    RELEASE_TYPES: rE,
    SEMVER_SPEC_VERSION: ZO,
    FLAG_INCLUDE_PRERELEASE: 1,
    FLAG_LOOSE: 2
  };
});
var La = I(($n, Qv) => {
  "use strict";

  var {
      MAX_SAFE_COMPONENT_LENGTH: Ih,
      MAX_SAFE_BUILD_LENGTH: iE,
      MAX_LENGTH: sE
    } = Fa(),
    oE = Ks();
  $n = Qv.exports = {};
  var aE = $n.re = [],
    cE = $n.safeRe = [],
    V = $n.src = [],
    uE = $n.safeSrc = [],
    X = $n.t = {},
    lE = 0,
    jh = "[a-zA-Z0-9-]",
    dE = [["\\s", 1], ["\\d", sE], [jh, iE]],
    fE = n => {
      for (let [e, t] of dE) n = n.split(`${e}*`).join(`${e}{0,${t}}`).split(`${e}+`).join(`${e}{1,${t}}`);
      return n;
    },
    fe = (n, e, t) => {
      let r = fE(e),
        i = lE++;
      oE(n, i, e), X[n] = i, V[i] = e, uE[i] = r, aE[i] = new RegExp(e, t ? "g" : void 0), cE[i] = new RegExp(r, t ? "g" : void 0);
    };
  fe("NUMERICIDENTIFIER", "0|[1-9]\\d*");
  fe("NUMERICIDENTIFIERLOOSE", "\\d+");
  fe("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${jh}*`);
  fe("MAINVERSION", `(${V[X.NUMERICIDENTIFIER]})\\.(${V[X.NUMERICIDENTIFIER]})\\.(${V[X.NUMERICIDENTIFIER]})`);
  fe("MAINVERSIONLOOSE", `(${V[X.NUMERICIDENTIFIERLOOSE]})\\.(${V[X.NUMERICIDENTIFIERLOOSE]})\\.(${V[X.NUMERICIDENTIFIERLOOSE]})`);
  fe("PRERELEASEIDENTIFIER", `(?:${V[X.NONNUMERICIDENTIFIER]}|${V[X.NUMERICIDENTIFIER]})`);
  fe("PRERELEASEIDENTIFIERLOOSE", `(?:${V[X.NONNUMERICIDENTIFIER]}|${V[X.NUMERICIDENTIFIERLOOSE]})`);
  fe("PRERELEASE", `(?:-(${V[X.PRERELEASEIDENTIFIER]}(?:\\.${V[X.PRERELEASEIDENTIFIER]})*))`);
  fe("PRERELEASELOOSE", `(?:-?(${V[X.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${V[X.PRERELEASEIDENTIFIERLOOSE]})*))`);
  fe("BUILDIDENTIFIER", `${jh}+`);
  fe("BUILD", `(?:\\+(${V[X.BUILDIDENTIFIER]}(?:\\.${V[X.BUILDIDENTIFIER]})*))`);
  fe("FULLPLAIN", `v?${V[X.MAINVERSION]}${V[X.PRERELEASE]}?${V[X.BUILD]}?`);
  fe("FULL", `^${V[X.FULLPLAIN]}$`);
  fe("LOOSEPLAIN", `[v=\\s]*${V[X.MAINVERSIONLOOSE]}${V[X.PRERELEASELOOSE]}?${V[X.BUILD]}?`);
  fe("LOOSE", `^${V[X.LOOSEPLAIN]}$`);
  fe("GTLT", "((?:<|>)?=?)");
  fe("XRANGEIDENTIFIERLOOSE", `${V[X.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`);
  fe("XRANGEIDENTIFIER", `${V[X.NUMERICIDENTIFIER]}|x|X|\\*`);
  fe("XRANGEPLAIN", `[v=\\s]*(${V[X.XRANGEIDENTIFIER]})(?:\\.(${V[X.XRANGEIDENTIFIER]})(?:\\.(${V[X.XRANGEIDENTIFIER]})(?:${V[X.PRERELEASE]})?${V[X.BUILD]}?)?)?`);
  fe("XRANGEPLAINLOOSE", `[v=\\s]*(${V[X.XRANGEIDENTIFIERLOOSE]})(?:\\.(${V[X.XRANGEIDENTIFIERLOOSE]})(?:\\.(${V[X.XRANGEIDENTIFIERLOOSE]})(?:${V[X.PRERELEASELOOSE]})?${V[X.BUILD]}?)?)?`);
  fe("XRANGE", `^${V[X.GTLT]}\\s*${V[X.XRANGEPLAIN]}$`);
  fe("XRANGELOOSE", `^${V[X.GTLT]}\\s*${V[X.XRANGEPLAINLOOSE]}$`);
  fe("COERCEPLAIN", `(^|[^\\d])(\\d{1,${Ih}})(?:\\.(\\d{1,${Ih}}))?(?:\\.(\\d{1,${Ih}}))?`);
  fe("COERCE", `${V[X.COERCEPLAIN]}(?:$|[^\\d])`);
  fe("COERCEFULL", V[X.COERCEPLAIN] + `(?:${V[X.PRERELEASE]})?(?:${V[X.BUILD]})?(?:$|[^\\d])`);
  fe("COERCERTL", V[X.COERCE], !0);
  fe("COERCERTLFULL", V[X.COERCEFULL], !0);
  fe("LONETILDE", "(?:~>?)");
  fe("TILDETRIM", `(\\s*)${V[X.LONETILDE]}\\s+`, !0);
  $n.tildeTrimReplace = "$1~";
  fe("TILDE", `^${V[X.LONETILDE]}${V[X.XRANGEPLAIN]}$`);
  fe("TILDELOOSE", `^${V[X.LONETILDE]}${V[X.XRANGEPLAINLOOSE]}$`);
  fe("LONECARET", "(?:\\^)");
  fe("CARETTRIM", `(\\s*)${V[X.LONECARET]}\\s+`, !0);
  $n.caretTrimReplace = "$1^";
  fe("CARET", `^${V[X.LONECARET]}${V[X.XRANGEPLAIN]}$`);
  fe("CARETLOOSE", `^${V[X.LONECARET]}${V[X.XRANGEPLAINLOOSE]}$`);
  fe("COMPARATORLOOSE", `^${V[X.GTLT]}\\s*(${V[X.LOOSEPLAIN]})$|^$`);
  fe("COMPARATOR", `^${V[X.GTLT]}\\s*(${V[X.FULLPLAIN]})$|^$`);
  fe("COMPARATORTRIM", `(\\s*)${V[X.GTLT]}\\s*(${V[X.LOOSEPLAIN]}|${V[X.XRANGEPLAIN]})`, !0);
  $n.comparatorTrimReplace = "$1$2$3";
  fe("HYPHENRANGE", `^\\s*(${V[X.XRANGEPLAIN]})\\s+-\\s+(${V[X.XRANGEPLAIN]})\\s*$`);
  fe("HYPHENRANGELOOSE", `^\\s*(${V[X.XRANGEPLAINLOOSE]})\\s+-\\s+(${V[X.XRANGEPLAINLOOSE]})\\s*$`);
  fe("STAR", "(<|>)?=?\\s*\\*");
  fe("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$");
  fe("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
});
var Aa = I((Lq, Yv) => {
  "use strict";

  var hE = Object.freeze({
      loose: !0
    }),
    pE = Object.freeze({}),
    gE = n => n ? typeof n != "object" ? hE : n : pE;
  Yv.exports = gE;
});
var nb = I((Aq, tb) => {
  "use strict";

  var Zv = /^[0-9]+$/,
    eb = (n, e) => {
      if (typeof n == "number" && typeof e == "number") return n === e ? 0 : n < e ? -1 : 1;
      let t = Zv.test(n),
        r = Zv.test(e);
      return t && r && (n = +n, e = +e), n === e ? 0 : t && !r ? -1 : r && !t ? 1 : n < e ? -1 : 1;
    },
    mE = (n, e) => eb(e, n);
  tb.exports = {
    compareIdentifiers: eb,
    rcompareIdentifiers: mE
  };
});
var Bs = I((kq, ib) => {
  "use strict";

  var ka = Ks(),
    {
      MAX_LENGTH: rb,
      MAX_SAFE_INTEGER: $a
    } = Fa(),
    {
      safeRe: Ha,
      t: Ua
    } = La(),
    yE = Aa(),
    {
      compareIdentifiers: Nh
    } = nb(),
    _E = (n, e) => {
      let t = e.split(".");
      if (t.length > n.length) return !1;
      for (let r = 0; r < t.length; r++) if (Nh(n[r], t[r]) !== 0) return !1;
      return !0;
    },
    Fh = class n {
      constructor(e, t) {
        if (t = yE(t), e instanceof n) {
          if (e.loose === !!t.loose && e.includePrerelease === !!t.includePrerelease) return e;
          e = e.version;
        } else if (typeof e != "string") throw new TypeError(`Invalid version. Must be a string. Got type "${typeof e}".`);
        if (e.length > rb) throw new TypeError(`version is longer than ${rb} characters`);
        ka("SemVer", e, t), this.options = t, this.loose = !!t.loose, this.includePrerelease = !!t.includePrerelease;
        let r = e.trim().match(t.loose ? Ha[Ua.LOOSE] : Ha[Ua.FULL]);
        if (!r) throw new TypeError(`Invalid Version: ${e}`);
        if (this.raw = e, this.major = +r[1], this.minor = +r[2], this.patch = +r[3], this.major > $a || this.major < 0) throw new TypeError("Invalid major version");
        if (this.minor > $a || this.minor < 0) throw new TypeError("Invalid minor version");
        if (this.patch > $a || this.patch < 0) throw new TypeError("Invalid patch version");
        r[4] ? this.prerelease = r[4].split(".").map(i => {
          if (/^[0-9]+$/.test(i)) {
            let s = +i;
            if (s >= 0 && s < $a) return s;
          }
          return i;
        }) : this.prerelease = [], this.build = r[5] ? r[5].split(".") : [], this.format();
      }
      format() {
        return this.version = `${this.major}.${this.minor}.${this.patch}`, this.prerelease.length && (this.version += `-${this.prerelease.join(".")}`), this.version;
      }
      toString() {
        return this.version;
      }
      compare(e) {
        if (ka("SemVer.compare", this.version, this.options, e), !(e instanceof n)) {
          if (typeof e == "string" && e === this.version) return 0;
          e = new n(e, this.options);
        }
        return e.version === this.version ? 0 : this.compareMain(e) || this.comparePre(e);
      }
      compareMain(e) {
        return e instanceof n || (e = new n(e, this.options)), this.major < e.major ? -1 : this.major > e.major ? 1 : this.minor < e.minor ? -1 : this.minor > e.minor ? 1 : this.patch < e.patch ? -1 : this.patch > e.patch ? 1 : 0;
      }
      comparePre(e) {
        if (e instanceof n || (e = new n(e, this.options)), this.prerelease.length && !e.prerelease.length) return -1;
        if (!this.prerelease.length && e.prerelease.length) return 1;
        if (!this.prerelease.length && !e.prerelease.length) return 0;
        let t = 0;
        do {
          let r = this.prerelease[t],
            i = e.prerelease[t];
          if (ka("prerelease compare", t, r, i), r === void 0 && i === void 0) return 0;
          if (i === void 0) return 1;
          if (r === void 0) return -1;
          if (r === i) continue;
          return Nh(r, i);
        } while (++t);
      }
      compareBuild(e) {
        e instanceof n || (e = new n(e, this.options));
        let t = 0;
        do {
          let r = this.build[t],
            i = e.build[t];
          if (ka("build compare", t, r, i), r === void 0 && i === void 0) return 0;
          if (i === void 0) return 1;
          if (r === void 0) return -1;
          if (r === i) continue;
          return Nh(r, i);
        } while (++t);
      }
      inc(e, t, r) {
        if (e.startsWith("pre")) {
          if (!t && r === !1) throw new Error("invalid increment argument: identifier is empty");
          if (t) {
            let i = `-${t}`.match(this.options.loose ? Ha[Ua.PRERELEASELOOSE] : Ha[Ua.PRERELEASE]);
            if (!i || i[1] !== t) throw new Error(`invalid identifier: ${t}`);
          }
        }
        switch (e) {
          case "premajor":
            this.prerelease.length = 0, this.patch = 0, this.minor = 0, this.major++, this.inc("pre", t, r);
            break;
          case "preminor":
            this.prerelease.length = 0, this.patch = 0, this.minor++, this.inc("pre", t, r);
            break;
          case "prepatch":
            this.prerelease.length = 0, this.inc("patch", t, r), this.inc("pre", t, r);
            break;
          case "prerelease":
            this.prerelease.length === 0 && this.inc("patch", t, r), this.inc("pre", t, r);
            break;
          case "release":
            if (this.prerelease.length === 0) throw new Error(`version ${this.raw} is not a prerelease`);
            this.prerelease.length = 0;
            break;
          case "major":
            (this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) && this.major++, this.minor = 0, this.patch = 0, this.prerelease = [];
            break;
          case "minor":
            (this.patch !== 0 || this.prerelease.length === 0) && this.minor++, this.patch = 0, this.prerelease = [];
            break;
          case "patch":
            this.prerelease.length === 0 && this.patch++, this.prerelease = [];
            break;
          case "pre":
            {
              let i = Number(r) ? 1 : 0;
              if (this.prerelease.length === 0) this.prerelease = [i];else {
                let s = this.prerelease.length;
                for (; --s >= 0;) typeof this.prerelease[s] == "number" && (this.prerelease[s]++, s = -2);
                if (s === -1) {
                  if (t === this.prerelease.join(".") && r === !1) throw new Error("invalid increment argument: identifier already exists");
                  this.prerelease.push(i);
                }
              }
              if (t) {
                let s = [t, i];
                if (r === !1 && (s = [t]), _E(this.prerelease, t)) {
                  let o = this.prerelease[t.split(".").length];
                  isNaN(o) && (this.prerelease = s);
                } else this.prerelease = s;
              }
              break;
            }
          default:
            throw new Error(`invalid increment argument: ${e}`);
        }
        return this.raw = this.format(), this.build.length && (this.raw += `+${this.build.join(".")}`), this;
      }
    };
  ib.exports = Fh;
});
var ab = I(($q, ob) => {
  "use strict";

  var sb = Bs(),
    vE = (n, e, t = !1) => {
      if (n instanceof sb) return n;
      try {
        return new sb(n, e);
      } catch (r) {
        if (!t) return null;
        throw r;
      }
    };
  ob.exports = vE;
});
var ub = I((Hq, cb) => {
  "use strict";

  var Lh = class {
    constructor() {
      this.max = 1e3, this.map = new Map();
    }
    get(e) {
      let t = this.map.get(e);
      if (t !== void 0) return this.map.delete(e), this.map.set(e, t), t;
    }
    delete(e) {
      return this.map.delete(e);
    }
    set(e, t) {
      if (!this.delete(e) && t !== void 0) {
        if (this.map.size >= this.max) {
          let i = this.map.keys().next().value;
          this.delete(i);
        }
        this.map.set(e, t);
      }
      return this;
    }
  };
  cb.exports = Lh;
});
var ai = I((Uq, db) => {
  "use strict";

  var lb = Bs(),
    bE = (n, e, t) => new lb(n, t).compare(new lb(e, t));
  db.exports = bE;
});
var hb = I((Wq, fb) => {
  "use strict";

  var CE = ai(),
    wE = (n, e, t) => CE(n, e, t) === 0;
  fb.exports = wE;
});
var gb = I((zq, pb) => {
  "use strict";

  var SE = ai(),
    DE = (n, e, t) => SE(n, e, t) !== 0;
  pb.exports = DE;
});
var yb = I((Kq, mb) => {
  "use strict";

  var PE = ai(),
    RE = (n, e, t) => PE(n, e, t) > 0;
  mb.exports = RE;
});
var vb = I((Bq, _b) => {
  "use strict";

  var TE = ai(),
    OE = (n, e, t) => TE(n, e, t) >= 0;
  _b.exports = OE;
});
var Cb = I((Gq, bb) => {
  "use strict";

  var EE = ai(),
    xE = (n, e, t) => EE(n, e, t) < 0;
  bb.exports = xE;
});
var Sb = I((Vq, wb) => {
  "use strict";

  var qE = ai(),
    ME = (n, e, t) => qE(n, e, t) <= 0;
  wb.exports = ME;
});
var Pb = I((Xq, Db) => {
  "use strict";

  var IE = hb(),
    jE = gb(),
    NE = yb(),
    FE = vb(),
    LE = Cb(),
    AE = Sb(),
    kE = (n, e, t, r) => {
      switch (e) {
        case "===":
          return typeof n == "object" && (n = n.version), typeof t == "object" && (t = t.version), n === t;
        case "!==":
          return typeof n == "object" && (n = n.version), typeof t == "object" && (t = t.version), n !== t;
        case "":
        case "=":
        case "==":
          return IE(n, t, r);
        case "!=":
          return jE(n, t, r);
        case ">":
          return NE(n, t, r);
        case ">=":
          return FE(n, t, r);
        case "<":
          return LE(n, t, r);
        case "<=":
          return AE(n, t, r);
        default:
          throw new TypeError(`Invalid operator: ${e}`);
      }
    };
  Db.exports = kE;
});
var Mb = I((Jq, qb) => {
  "use strict";

  var Gs = Symbol("SemVer ANY"),
    $h = class n {
      static get ANY() {
        return Gs;
      }
      constructor(e, t) {
        if (t = Rb(t), e instanceof n) {
          if (e.loose === !!t.loose) return e;
          e = e.value;
        }
        e = e.trim().split(/\s+/).join(" "), kh("comparator", e, t), this.options = t, this.loose = !!t.loose, this.parse(e), this.semver === Gs ? this.value = "" : this.value = this.operator + this.semver.version, kh("comp", this);
      }
      parse(e) {
        let t = this.options.loose ? Tb[Ob.COMPARATORLOOSE] : Tb[Ob.COMPARATOR],
          r = e.match(t);
        if (!r) throw new TypeError(`Invalid comparator: ${e}`);
        this.operator = r[1] !== void 0 ? r[1] : "", this.operator === "=" && (this.operator = ""), r[2] ? this.semver = new Eb(r[2], this.options.loose) : this.semver = Gs;
      }
      toString() {
        return this.value;
      }
      test(e) {
        if (kh("Comparator.test", e, this.options.loose), this.semver === Gs || e === Gs) return !0;
        if (typeof e == "string") try {
          e = new Eb(e, this.options);
        } catch {
          return !1;
        }
        return Ah(e, this.operator, this.semver, this.options);
      }
      intersects(e, t) {
        if (!(e instanceof n)) throw new TypeError("a Comparator is required");
        return this.operator === "" ? this.value === "" ? !0 : new xb(e.value, t).test(this.value) : e.operator === "" ? e.value === "" ? !0 : new xb(this.value, t).test(e.semver) : (t = Rb(t), t.includePrerelease && (this.value === "<0.0.0-0" || e.value === "<0.0.0-0") || !t.includePrerelease && (this.value.startsWith("<0.0.0") || e.value.startsWith("<0.0.0")) ? !1 : !!(this.operator.startsWith(">") && e.operator.startsWith(">") || this.operator.startsWith("<") && e.operator.startsWith("<") || this.semver.version === e.semver.version && this.operator.includes("=") && e.operator.includes("=") || Ah(this.semver, "<", e.semver, t) && this.operator.startsWith(">") && e.operator.startsWith("<") || Ah(this.semver, ">", e.semver, t) && this.operator.startsWith("<") && e.operator.startsWith(">")));
      }
    };
  qb.exports = $h;
  var Rb = Aa(),
    {
      safeRe: Tb,
      t: Ob
    } = La(),
    Ah = Pb(),
    kh = Ks(),
    Eb = Bs(),
    xb = Hh();
});