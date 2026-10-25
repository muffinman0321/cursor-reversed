var Pa = E(Jt => {
  "use strict";

  var sO = Jt && Jt.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    uh = Jt && Jt.__exportStar || function (n, e) {
      for (var t in n) t !== "default" && !Object.prototype.hasOwnProperty.call(e, t) && sO(e, n, t);
    };
  Object.defineProperty(Jt, "__esModule", {
    value: !0
  });
  Jt.DiagnosticPullMode = Jt.vsdiag = void 0;
  uh(ue(), Jt);
  uh(ye(), Jt);
  var hv = Vl();
  Object.defineProperty(Jt, "vsdiag", {
    enumerable: !0,
    get: function () {
      return hv.vsdiag;
    }
  });
  Object.defineProperty(Jt, "DiagnosticPullMode", {
    enumerable: !0,
    get: function () {
      return hv.DiagnosticPullMode;
    }
  });
  uh(ch(), Jt);
});
var jv = E(fr => {
  "use strict";

  var oO = fr && fr.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    aO = fr && fr.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    cO = fr && fr.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && oO(t, e, r[i]);
        return aO(t, e), t;
      };
    })();
  Object.defineProperty(fr, "__esModule", {
    value: !0
  });
  fr.terminate = fO;
  var Nv = cO(require("child_process")),
    uO = process.platform === "win32",
    lO = process.platform === "darwin",
    dO = process.platform === "linux";
  function fO(n, e) {
    if (uO) try {
      let t = {
        stdio: ["pipe", "pipe", "ignore"]
      };
      return e && (t.cwd = e), Nv.execFileSync("taskkill", ["/T", "/F", "/PID", n.pid.toString()], t), !0;
    } catch {
      return !1;
    } else if (dO || lO) try {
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
      return !Nv.spawnSync("/bin/sh", [], {
        input: r,
        stdio: ["pipe", "inherit", "inherit"]
      }).error;
    } catch {
      return !1;
    } else return n.kill("SIGKILL"), !0;
  }
});
var Av = E(_h => {
  "use strict";

  Object.defineProperty(_h, "__esModule", {
    value: !0
  });
  var Fv = require("util"),
    hr = Xn(),
    ph = class n extends hr.AbstractMessageBuffer {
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
        return e instanceof Buffer ? e.toString(t) : new Fv.TextDecoder(t).decode(e);
      }
      asNative(e, t) {
        return t === void 0 ? e instanceof Buffer ? e : Buffer.from(e) : e instanceof Buffer ? e.slice(0, t) : Buffer.from(e, 0, t);
      }
      allocNative(e) {
        return Buffer.allocUnsafe(e);
      }
    },
    gh = class {
      stream;
      constructor(e) {
        this.stream = e;
      }
      onClose(e) {
        return this.stream.on("close", e), hr.Disposable.create(() => this.stream.off("close", e));
      }
      onError(e) {
        return this.stream.on("error", e), hr.Disposable.create(() => this.stream.off("error", e));
      }
      onEnd(e) {
        return this.stream.on("end", e), hr.Disposable.create(() => this.stream.off("end", e));
      }
      onData(e) {
        return this.stream.on("data", e), hr.Disposable.create(() => this.stream.off("data", e));
      }
    },
    mh = class {
      stream;
      constructor(e) {
        this.stream = e;
      }
      onClose(e) {
        return this.stream.on("close", e), hr.Disposable.create(() => this.stream.off("close", e));
      }
      onError(e) {
        return this.stream.on("error", e), hr.Disposable.create(() => this.stream.off("error", e));
      }
      onEnd(e) {
        return this.stream.on("end", e), hr.Disposable.create(() => this.stream.off("end", e));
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
    Lv = Object.freeze({
      messageBuffer: Object.freeze({
        create: n => new ph(n)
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
              return n instanceof Buffer ? Promise.resolve(JSON.parse(n.toString(e.charset))) : Promise.resolve(JSON.parse(new Fv.TextDecoder(e.charset).decode(n)));
            } catch (t) {
              return Promise.reject(t);
            }
          }
        })
      }),
      stream: Object.freeze({
        asReadableStream: n => new gh(n),
        asWritableStream: n => new mh(n)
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
  function yh() {
    return Lv;
  }
  (function (n) {
    function e() {
      hr.RAL.install(Lv);
    }
    n.install = e;
  })(yh || (yh = {}));
  _h.default = yh;
});
var Sh = E(_e => {
  "use strict";

  var $v = _e && _e.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    hO = _e && _e.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    Dh = _e && _e.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && $v(t, e, r[i]);
        return hO(t, e), t;
      };
    })(),
    pO = _e && _e.__exportStar || function (n, e) {
      for (var t in n) t !== "default" && !Object.prototype.hasOwnProperty.call(e, t) && $v(e, n, t);
    },
    gO = _e && _e.__importDefault || function (n) {
      return n && n.__esModule ? n : {
        default: n
      };
    };
  Object.defineProperty(_e, "__esModule", {
    value: !0
  });
  _e.StreamMessageWriter = _e.StreamMessageReader = _e.SocketMessageWriter = _e.SocketMessageReader = _e.PortMessageWriter = _e.PortMessageReader = _e.IPCMessageWriter = _e.IPCMessageReader = void 0;
  _e.generateRandomPipeName = CO;
  _e.createClientPipeTransport = wO;
  _e.createServerPipeTransport = DO;
  _e.createClientSocketTransport = SO;
  _e.createServerSocketTransport = PO;
  _e.createMessageConnection = OO;
  var Hs = gO(Av());
  Hs.default.install();
  var mO = Dh(require("path")),
    yO = Dh(require("os")),
    _O = Dh(require("fs")),
    kv = require("crypto"),
    xa = require("net"),
    Qt = Xn();
  pO(Xn(), _e);
  var vh = class extends Qt.AbstractMessageReader {
    process;
    constructor(e) {
      super(), this.process = e;
      let t = this.process;
      t.on("error", r => this.fireError(r)), t.on("close", () => this.fireClose());
    }
    listen(e) {
      return this.process.on("message", e), Qt.Disposable.create(() => this.process.off("message", e));
    }
  };
  _e.IPCMessageReader = vh;
  var bh = class extends Qt.AbstractMessageWriter {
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
  _e.IPCMessageWriter = bh;
  var Ch = class extends Qt.AbstractMessageReader {
    onData;
    constructor(e) {
      super(), this.onData = new Qt.Emitter(), e.on("close", () => this.fireClose), e.on("error", t => this.fireError(t)), e.on("message", t => {
        this.onData.fire(t);
      });
    }
    listen(e) {
      return this.onData.event(e);
    }
  };
  _e.PortMessageReader = Ch;
  var wh = class extends Qt.AbstractMessageWriter {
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
  _e.PortMessageWriter = wh;
  var ii = class extends Qt.ReadableStreamMessageReader {
    constructor(e, t = "utf-8") {
      super((0, Hs.default)().stream.asReadableStream(e), t);
    }
  };
  _e.SocketMessageReader = ii;
  var si = class extends Qt.WriteableStreamMessageWriter {
    socket;
    constructor(e, t) {
      super((0, Hs.default)().stream.asWritableStream(e), t), this.socket = e;
    }
    dispose() {
      super.dispose(), this.socket.destroy();
    }
  };
  _e.SocketMessageWriter = si;
  var Oa = class extends Qt.ReadableStreamMessageReader {
    constructor(e, t) {
      super((0, Hs.default)().stream.asReadableStream(e), t);
    }
  };
  _e.StreamMessageReader = Oa;
  var Ea = class extends Qt.WriteableStreamMessageWriter {
    constructor(e, t) {
      super((0, Hs.default)().stream.asWritableStream(e), t);
    }
  };
  _e.StreamMessageWriter = Ea;
  var vO = process.env.XDG_RUNTIME_DIR,
    bO = new Map([["linux", 107], ["darwin", 102]]);
  function CO() {
    if (process.platform === "win32") return `\\\\.\\pipe\\lsp-${(0, kv.randomBytes)(16).toString("hex")}-sock`;
    let n = 32,
      e = 10,
      t = _O.realpathSync(vO ?? yO.tmpdir()),
      r = bO.get(process.platform);
    if (r !== void 0 && (n = Math.min(r - t.length - e, n)), n < 16) throw new Error(`Unable to generate a random pipe name with ${n} characters.`);
    let i = (0, kv.randomBytes)(Math.floor(n / 2)).toString("hex");
    return mO.join(t, `lsp-${i}.sock`);
  }
  function wO(n, e = "utf-8") {
    let t,
      r = new Promise((i, s) => {
        t = i;
      });
    return new Promise((i, s) => {
      let o = (0, xa.createServer)(a => {
        o.close(), t([new ii(a, e), new si(a, e)]);
      });
      o.on("error", s), o.listen(n, () => {
        o.removeListener("error", s), i({
          onConnected: () => r
        });
      });
    });
  }
  function DO(n, e = "utf-8") {
    let t = (0, xa.createConnection)(n);
    return [new ii(t, e), new si(t, e)];
  }
  function SO(n, e = "utf-8") {
    let t,
      r = new Promise((i, s) => {
        t = i;
      });
    return new Promise((i, s) => {
      let o = (0, xa.createServer)(a => {
        o.close(), t([new ii(a, e), new si(a, e)]);
      });
      o.on("error", s), o.listen(n, "127.0.0.1", () => {
        o.removeListener("error", s), i({
          onConnected: () => r
        });
      });
    });
  }
  function PO(n, e = "utf-8") {
    let t = (0, xa.createConnection)(n, "127.0.0.1");
    return [new ii(t, e), new si(t, e)];
  }
  function RO(n) {
    let e = n;
    return e.read !== void 0 && e.addListener !== void 0;
  }
  function TO(n) {
    let e = n;
    return e.write !== void 0 && e.addListener !== void 0;
  }
  function OO(n, e, t, r) {
    t || (t = Qt.NullLogger);
    let i = RO(n) ? new Oa(n) : n,
      s = TO(e) ? new Ea(e) : e;
    return Qt.ConnectionStrategy.is(r) && (r = {
      connectionStrategy: r
    }), (0, Qt.createMessageConnection)(i, s, t, r);
  }
});
var Ph = E(pr => {
  "use strict";

  var EO = pr && pr.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    Hv = pr && pr.__exportStar || function (n, e) {
      for (var t in n) t !== "default" && !Object.prototype.hasOwnProperty.call(e, t) && EO(e, n, t);
    };
  Object.defineProperty(pr, "__esModule", {
    value: !0
  });
  pr.createProtocolConnection = qO;
  var xO = Sh();
  Hv(Sh(), pr);
  Hv(ue(), pr);
  function qO(n, e, t, r) {
    return (0, xO.createMessageConnection)(n, e, t, r);
  }
});
var Us = E((bq, Uv) => {
  "use strict";

  var MO = typeof process == "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...n) => console.error("SEMVER", ...n) : () => {};
  Uv.exports = MO;
});
var qa = E((Cq, Wv) => {
  "use strict";

  var IO = "2.0.0",
    NO = Number.MAX_SAFE_INTEGER || 9007199254740991,
    jO = 16,
    FO = 250,
    LO = ["major", "premajor", "minor", "preminor", "patch", "prepatch", "prerelease"];
  Wv.exports = {
    MAX_LENGTH: 256,
    MAX_SAFE_COMPONENT_LENGTH: jO,
    MAX_SAFE_BUILD_LENGTH: FO,
    MAX_SAFE_INTEGER: NO,
    RELEASE_TYPES: LO,
    SEMVER_SPEC_VERSION: IO,
    FLAG_INCLUDE_PRERELEASE: 1,
    FLAG_LOOSE: 2
  };
});
var Ma = E((Un, zv) => {
  "use strict";

  var {
      MAX_SAFE_COMPONENT_LENGTH: Rh,
      MAX_SAFE_BUILD_LENGTH: AO,
      MAX_LENGTH: kO
    } = qa(),
    $O = Us();
  Un = zv.exports = {};
  var HO = Un.re = [],
    UO = Un.safeRe = [],
    G = Un.src = [],
    WO = Un.safeSrc = [],
    X = Un.t = {},
    zO = 0,
    Th = "[a-zA-Z0-9-]",
    KO = [["\\s", 1], ["\\d", kO], [Th, AO]],
    BO = n => {
      for (let [e, t] of KO) n = n.split(`${e}*`).join(`${e}{0,${t}}`).split(`${e}+`).join(`${e}{1,${t}}`);
      return n;
    },
    he = (n, e, t) => {
      let r = BO(e),
        i = zO++;
      $O(n, i, e), X[n] = i, G[i] = e, WO[i] = r, HO[i] = new RegExp(e, t ? "g" : void 0), UO[i] = new RegExp(r, t ? "g" : void 0);
    };
  he("NUMERICIDENTIFIER", "0|[1-9]\\d*");
  he("NUMERICIDENTIFIERLOOSE", "\\d+");
  he("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${Th}*`);
  he("MAINVERSION", `(${G[X.NUMERICIDENTIFIER]})\\.(${G[X.NUMERICIDENTIFIER]})\\.(${G[X.NUMERICIDENTIFIER]})`);
  he("MAINVERSIONLOOSE", `(${G[X.NUMERICIDENTIFIERLOOSE]})\\.(${G[X.NUMERICIDENTIFIERLOOSE]})\\.(${G[X.NUMERICIDENTIFIERLOOSE]})`);
  he("PRERELEASEIDENTIFIER", `(?:${G[X.NONNUMERICIDENTIFIER]}|${G[X.NUMERICIDENTIFIER]})`);
  he("PRERELEASEIDENTIFIERLOOSE", `(?:${G[X.NONNUMERICIDENTIFIER]}|${G[X.NUMERICIDENTIFIERLOOSE]})`);
  he("PRERELEASE", `(?:-(${G[X.PRERELEASEIDENTIFIER]}(?:\\.${G[X.PRERELEASEIDENTIFIER]})*))`);
  he("PRERELEASELOOSE", `(?:-?(${G[X.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${G[X.PRERELEASEIDENTIFIERLOOSE]})*))`);
  he("BUILDIDENTIFIER", `${Th}+`);
  he("BUILD", `(?:\\+(${G[X.BUILDIDENTIFIER]}(?:\\.${G[X.BUILDIDENTIFIER]})*))`);
  he("FULLPLAIN", `v?${G[X.MAINVERSION]}${G[X.PRERELEASE]}?${G[X.BUILD]}?`);
  he("FULL", `^${G[X.FULLPLAIN]}$`);
  he("LOOSEPLAIN", `[v=\\s]*${G[X.MAINVERSIONLOOSE]}${G[X.PRERELEASELOOSE]}?${G[X.BUILD]}?`);
  he("LOOSE", `^${G[X.LOOSEPLAIN]}$`);
  he("GTLT", "((?:<|>)?=?)");
  he("XRANGEIDENTIFIERLOOSE", `${G[X.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`);
  he("XRANGEIDENTIFIER", `${G[X.NUMERICIDENTIFIER]}|x|X|\\*`);
  he("XRANGEPLAIN", `[v=\\s]*(${G[X.XRANGEIDENTIFIER]})(?:\\.(${G[X.XRANGEIDENTIFIER]})(?:\\.(${G[X.XRANGEIDENTIFIER]})(?:${G[X.PRERELEASE]})?${G[X.BUILD]}?)?)?`);
  he("XRANGEPLAINLOOSE", `[v=\\s]*(${G[X.XRANGEIDENTIFIERLOOSE]})(?:\\.(${G[X.XRANGEIDENTIFIERLOOSE]})(?:\\.(${G[X.XRANGEIDENTIFIERLOOSE]})(?:${G[X.PRERELEASELOOSE]})?${G[X.BUILD]}?)?)?`);
  he("XRANGE", `^${G[X.GTLT]}\\s*${G[X.XRANGEPLAIN]}$`);
  he("XRANGELOOSE", `^${G[X.GTLT]}\\s*${G[X.XRANGEPLAINLOOSE]}$`);
  he("COERCEPLAIN", `(^|[^\\d])(\\d{1,${Rh}})(?:\\.(\\d{1,${Rh}}))?(?:\\.(\\d{1,${Rh}}))?`);
  he("COERCE", `${G[X.COERCEPLAIN]}(?:$|[^\\d])`);
  he("COERCEFULL", G[X.COERCEPLAIN] + `(?:${G[X.PRERELEASE]})?(?:${G[X.BUILD]})?(?:$|[^\\d])`);
  he("COERCERTL", G[X.COERCE], !0);
  he("COERCERTLFULL", G[X.COERCEFULL], !0);
  he("LONETILDE", "(?:~>?)");
  he("TILDETRIM", `(\\s*)${G[X.LONETILDE]}\\s+`, !0);
  Un.tildeTrimReplace = "$1~";
  he("TILDE", `^${G[X.LONETILDE]}${G[X.XRANGEPLAIN]}$`);
  he("TILDELOOSE", `^${G[X.LONETILDE]}${G[X.XRANGEPLAINLOOSE]}$`);
  he("LONECARET", "(?:\\^)");
  he("CARETTRIM", `(\\s*)${G[X.LONECARET]}\\s+`, !0);
  Un.caretTrimReplace = "$1^";
  he("CARET", `^${G[X.LONECARET]}${G[X.XRANGEPLAIN]}$`);
  he("CARETLOOSE", `^${G[X.LONECARET]}${G[X.XRANGEPLAINLOOSE]}$`);
  he("COMPARATORLOOSE", `^${G[X.GTLT]}\\s*(${G[X.LOOSEPLAIN]})$|^$`);
  he("COMPARATOR", `^${G[X.GTLT]}\\s*(${G[X.FULLPLAIN]})$|^$`);
  he("COMPARATORTRIM", `(\\s*)${G[X.GTLT]}\\s*(${G[X.LOOSEPLAIN]}|${G[X.XRANGEPLAIN]})`, !0);
  Un.comparatorTrimReplace = "$1$2$3";
  he("HYPHENRANGE", `^\\s*(${G[X.XRANGEPLAIN]})\\s+-\\s+(${G[X.XRANGEPLAIN]})\\s*$`);
  he("HYPHENRANGELOOSE", `^\\s*(${G[X.XRANGEPLAINLOOSE]})\\s+-\\s+(${G[X.XRANGEPLAINLOOSE]})\\s*$`);
  he("STAR", "(<|>)?=?\\s*\\*");
  he("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$");
  he("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
});
var Ia = E((wq, Kv) => {
  "use strict";

  var VO = Object.freeze({
      loose: !0
    }),
    GO = Object.freeze({}),
    XO = n => n ? typeof n != "object" ? VO : n : GO;
  Kv.exports = XO;
});
var Xv = E((Dq, Gv) => {
  "use strict";

  var Bv = /^[0-9]+$/,
    Vv = (n, e) => {
      if (typeof n == "number" && typeof e == "number") return n === e ? 0 : n < e ? -1 : 1;
      let t = Bv.test(n),
        r = Bv.test(e);
      return t && r && (n = +n, e = +e), n === e ? 0 : t && !r ? -1 : r && !t ? 1 : n < e ? -1 : 1;
    },
    JO = (n, e) => Vv(e, n);
  Gv.exports = {
    compareIdentifiers: Vv,
    rcompareIdentifiers: JO
  };
});
var Ws = E((Sq, Qv) => {
  "use strict";

  var Na = Us(),
    {
      MAX_LENGTH: Jv,
      MAX_SAFE_INTEGER: ja
    } = qa(),
    {
      safeRe: Fa,
      t: La
    } = Ma(),
    QO = Ia(),
    {
      compareIdentifiers: Oh
    } = Xv(),
    YO = (n, e) => {
      let t = e.split(".");
      if (t.length > n.length) return !1;
      for (let r = 0; r < t.length; r++) if (Oh(n[r], t[r]) !== 0) return !1;
      return !0;
    },
    Eh = class n {
      constructor(e, t) {
        if (t = QO(t), e instanceof n) {
          if (e.loose === !!t.loose && e.includePrerelease === !!t.includePrerelease) return e;
          e = e.version;
        } else if (typeof e != "string") throw new TypeError(`Invalid version. Must be a string. Got type "${typeof e}".`);
        if (e.length > Jv) throw new TypeError(`version is longer than ${Jv} characters`);
        Na("SemVer", e, t), this.options = t, this.loose = !!t.loose, this.includePrerelease = !!t.includePrerelease;
        let r = e.trim().match(t.loose ? Fa[La.LOOSE] : Fa[La.FULL]);
        if (!r) throw new TypeError(`Invalid Version: ${e}`);
        if (this.raw = e, this.major = +r[1], this.minor = +r[2], this.patch = +r[3], this.major > ja || this.major < 0) throw new TypeError("Invalid major version");
        if (this.minor > ja || this.minor < 0) throw new TypeError("Invalid minor version");
        if (this.patch > ja || this.patch < 0) throw new TypeError("Invalid patch version");
        r[4] ? this.prerelease = r[4].split(".").map(i => {
          if (/^[0-9]+$/.test(i)) {
            let s = +i;
            if (s >= 0 && s < ja) return s;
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
        if (Na("SemVer.compare", this.version, this.options, e), !(e instanceof n)) {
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
          if (Na("prerelease compare", t, r, i), r === void 0 && i === void 0) return 0;
          if (i === void 0) return 1;
          if (r === void 0) return -1;
          if (r === i) continue;
          return Oh(r, i);
        } while (++t);
      }
      compareBuild(e) {
        e instanceof n || (e = new n(e, this.options));
        let t = 0;
        do {
          let r = this.build[t],
            i = e.build[t];
          if (Na("build compare", t, r, i), r === void 0 && i === void 0) return 0;
          if (i === void 0) return 1;
          if (r === void 0) return -1;
          if (r === i) continue;
          return Oh(r, i);
        } while (++t);
      }
      inc(e, t, r) {
        if (e.startsWith("pre")) {
          if (!t && r === !1) throw new Error("invalid increment argument: identifier is empty");
          if (t) {
            let i = `-${t}`.match(this.options.loose ? Fa[La.PRERELEASELOOSE] : Fa[La.PRERELEASE]);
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
                if (r === !1 && (s = [t]), YO(this.prerelease, t)) {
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
  Qv.exports = Eh;
});
var eb = E((Pq, Zv) => {
  "use strict";

  var Yv = Ws(),
    ZO = (n, e, t = !1) => {
      if (n instanceof Yv) return n;
      try {
        return new Yv(n, e);
      } catch (r) {
        if (!t) return null;
        throw r;
      }
    };
  Zv.exports = ZO;
});
var nb = E((Rq, tb) => {
  "use strict";

  var xh = class {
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
  tb.exports = xh;
});
var oi = E((Tq, ib) => {
  "use strict";

  var rb = Ws(),
    eE = (n, e, t) => new rb(n, t).compare(new rb(e, t));
  ib.exports = eE;
});
var ob = E((Oq, sb) => {
  "use strict";

  var tE = oi(),
    nE = (n, e, t) => tE(n, e, t) === 0;
  sb.exports = nE;
});
var cb = E((Eq, ab) => {
  "use strict";

  var rE = oi(),
    iE = (n, e, t) => rE(n, e, t) !== 0;
  ab.exports = iE;
});
var lb = E((xq, ub) => {
  "use strict";

  var sE = oi(),
    oE = (n, e, t) => sE(n, e, t) > 0;
  ub.exports = oE;
});
var fb = E((qq, db) => {
  "use strict";

  var aE = oi(),
    cE = (n, e, t) => aE(n, e, t) >= 0;
  db.exports = cE;
});
var pb = E((Mq, hb) => {
  "use strict";

  var uE = oi(),
    lE = (n, e, t) => uE(n, e, t) < 0;
  hb.exports = lE;
});
var mb = E((Iq, gb) => {
  "use strict";

  var dE = oi(),
    fE = (n, e, t) => dE(n, e, t) <= 0;
  gb.exports = fE;
});
var _b = E((Nq, yb) => {
  "use strict";

  var hE = ob(),
    pE = cb(),
    gE = lb(),
    mE = fb(),
    yE = pb(),
    _E = mb(),
    vE = (n, e, t, r) => {
      switch (e) {
        case "===":
          return typeof n == "object" && (n = n.version), typeof t == "object" && (t = t.version), n === t;
        case "!==":
          return typeof n == "object" && (n = n.version), typeof t == "object" && (t = t.version), n !== t;
        case "":
        case "=":
        case "==":
          return hE(n, t, r);
        case "!=":
          return pE(n, t, r);
        case ">":
          return gE(n, t, r);
        case ">=":
          return mE(n, t, r);
        case "<":
          return yE(n, t, r);
        case "<=":
          return _E(n, t, r);
        default:
          throw new TypeError(`Invalid operator: ${e}`);
      }
    };
  yb.exports = vE;
});
var Pb = E((jq, Sb) => {
  "use strict";

  var zs = Symbol("SemVer ANY"),
    Ih = class n {
      static get ANY() {
        return zs;
      }
      constructor(e, t) {
        if (t = vb(t), e instanceof n) {
          if (e.loose === !!t.loose) return e;
          e = e.value;
        }
        e = e.trim().split(/\s+/).join(" "), Mh("comparator", e, t), this.options = t, this.loose = !!t.loose, this.parse(e), this.semver === zs ? this.value = "" : this.value = this.operator + this.semver.version, Mh("comp", this);
      }
      parse(e) {
        let t = this.options.loose ? bb[Cb.COMPARATORLOOSE] : bb[Cb.COMPARATOR],
          r = e.match(t);
        if (!r) throw new TypeError(`Invalid comparator: ${e}`);
        this.operator = r[1] !== void 0 ? r[1] : "", this.operator === "=" && (this.operator = ""), r[2] ? this.semver = new wb(r[2], this.options.loose) : this.semver = zs;
      }
      toString() {
        return this.value;
      }
      test(e) {
        if (Mh("Comparator.test", e, this.options.loose), this.semver === zs || e === zs) return !0;
        if (typeof e == "string") try {
          e = new wb(e, this.options);
        } catch {
          return !1;
        }
        return qh(e, this.operator, this.semver, this.options);
      }
      intersects(e, t) {
        if (!(e instanceof n)) throw new TypeError("a Comparator is required");
        return this.operator === "" ? this.value === "" ? !0 : new Db(e.value, t).test(this.value) : e.operator === "" ? e.value === "" ? !0 : new Db(this.value, t).test(e.semver) : (t = vb(t), t.includePrerelease && (this.value === "<0.0.0-0" || e.value === "<0.0.0-0") || !t.includePrerelease && (this.value.startsWith("<0.0.0") || e.value.startsWith("<0.0.0")) ? !1 : !!(this.operator.startsWith(">") && e.operator.startsWith(">") || this.operator.startsWith("<") && e.operator.startsWith("<") || this.semver.version === e.semver.version && this.operator.includes("=") && e.operator.includes("=") || qh(this.semver, "<", e.semver, t) && this.operator.startsWith(">") && e.operator.startsWith("<") || qh(this.semver, ">", e.semver, t) && this.operator.startsWith("<") && e.operator.startsWith(">")));
      }
    };
  Sb.exports = Ih;
  var vb = Ia(),
    {
      safeRe: bb,
      t: Cb
    } = Ma(),
    qh = _b(),
    Mh = Us(),
    wb = Ws(),
    Db = Nh();
});