var yv = T(dr => {
  "use strict";

  var ZT = dr && dr.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    eO = dr && dr.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    tO = dr && dr.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && ZT(t, e, r[i]);
        return eO(t, e), t;
      };
    })();
  Object.defineProperty(dr, "__esModule", {
    value: !0
  });
  dr.terminate = sO;
  var _v = tO(require("child_process")),
    nO = process.platform === "win32",
    rO = process.platform === "darwin",
    iO = process.platform === "linux";
  function sO(n, e) {
    if (nO) try {
      let t = {
        stdio: ["pipe", "pipe", "ignore"]
      };
      return e && (t.cwd = e), _v.execFileSync("taskkill", ["/T", "/F", "/PID", n.pid.toString()], t), !0;
    } catch {
      return !1;
    } else if (iO || rO) try {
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
      return !_v.spawnSync("/bin/sh", [], {
        input: r,
        stdio: ["pipe", "inherit", "inherit"]
      }).error;
    } catch {
      return !1;
    } else return n.kill("SIGKILL"), !0;
  }
});
var Cv = T(yh => {
  "use strict";

  Object.defineProperty(yh, "__esModule", {
    value: !0
  });
  var vv = require("util"),
    fr = Gn(),
    ph = class n extends fr.AbstractMessageBuffer {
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
        return e instanceof Buffer ? e.toString(t) : new vv.TextDecoder(t).decode(e);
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
    mh = class {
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
    bv = Object.freeze({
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
              return n instanceof Buffer ? Promise.resolve(JSON.parse(n.toString(e.charset))) : Promise.resolve(JSON.parse(new vv.TextDecoder(e.charset).decode(n)));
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
  function _h() {
    return bv;
  }
  (function (n) {
    function e() {
      fr.RAL.install(bv);
    }
    n.install = e;
  })(_h || (_h = {}));
  yh.default = _h;
});
var Sh = T(_e => {
  "use strict";

  var Dv = _e && _e.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    oO = _e && _e.__setModuleDefault || (Object.create ? (function (n, e) {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && Dv(t, e, r[i]);
        return oO(t, e), t;
      };
    })(),
    aO = _e && _e.__exportStar || function (n, e) {
      for (var t in n) t !== "default" && !Object.prototype.hasOwnProperty.call(e, t) && Dv(e, n, t);
    },
    cO = _e && _e.__importDefault || function (n) {
      return n && n.__esModule ? n : {
        default: n
      };
    };
  Object.defineProperty(_e, "__esModule", {
    value: !0
  });
  _e.StreamMessageWriter = _e.StreamMessageReader = _e.SocketMessageWriter = _e.SocketMessageReader = _e.PortMessageWriter = _e.PortMessageReader = _e.IPCMessageWriter = _e.IPCMessageReader = void 0;
  _e.generateRandomPipeName = pO;
  _e.createClientPipeTransport = gO;
  _e.createServerPipeTransport = mO;
  _e.createClientSocketTransport = _O;
  _e.createServerSocketTransport = yO;
  _e.createMessageConnection = CO;
  var Hs = cO(Cv());
  Hs.default.install();
  var uO = Dh(require("path")),
    lO = Dh(require("os")),
    dO = Dh(require("fs")),
    wv = require("crypto"),
    Ea = require("net"),
    Gt = Gn();
  aO(Gn(), _e);
  var vh = class extends Gt.AbstractMessageReader {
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
  _e.IPCMessageReader = vh;
  var bh = class extends Gt.AbstractMessageWriter {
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
  var Ch = class extends Gt.AbstractMessageReader {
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
  _e.PortMessageReader = Ch;
  var wh = class extends Gt.AbstractMessageWriter {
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
  var si = class extends Gt.ReadableStreamMessageReader {
    constructor(e, t = "utf-8") {
      super((0, Hs.default)().stream.asReadableStream(e), t);
    }
  };
  _e.SocketMessageReader = si;
  var oi = class extends Gt.WriteableStreamMessageWriter {
    socket;
    constructor(e, t) {
      super((0, Hs.default)().stream.asWritableStream(e), t), this.socket = e;
    }
    dispose() {
      super.dispose(), this.socket.destroy();
    }
  };
  _e.SocketMessageWriter = oi;
  var Ta = class extends Gt.ReadableStreamMessageReader {
    constructor(e, t) {
      super((0, Hs.default)().stream.asReadableStream(e), t);
    }
  };
  _e.StreamMessageReader = Ta;
  var Oa = class extends Gt.WriteableStreamMessageWriter {
    constructor(e, t) {
      super((0, Hs.default)().stream.asWritableStream(e), t);
    }
  };
  _e.StreamMessageWriter = Oa;
  var fO = process.env.XDG_RUNTIME_DIR,
    hO = new Map([["linux", 107], ["darwin", 102]]);
  function pO() {
    if (process.platform === "win32") return `\\\\.\\pipe\\lsp-${(0, wv.randomBytes)(16).toString("hex")}-sock`;
    let n = 32,
      e = 10,
      t = dO.realpathSync(fO ?? lO.tmpdir()),
      r = hO.get(process.platform);
    if (r !== void 0 && (n = Math.min(r - t.length - e, n)), n < 16) throw new Error(`Unable to generate a random pipe name with ${n} characters.`);
    let i = (0, wv.randomBytes)(Math.floor(n / 2)).toString("hex");
    return uO.join(t, `lsp-${i}.sock`);
  }
  function gO(n, e = "utf-8") {
    let t,
      r = new Promise((i, s) => {
        t = i;
      });
    return new Promise((i, s) => {
      let o = (0, Ea.createServer)(a => {
        o.close(), t([new si(a, e), new oi(a, e)]);
      });
      o.on("error", s), o.listen(n, () => {
        o.removeListener("error", s), i({
          onConnected: () => r
        });
      });
    });
  }
  function mO(n, e = "utf-8") {
    let t = (0, Ea.createConnection)(n);
    return [new si(t, e), new oi(t, e)];
  }
  function _O(n, e = "utf-8") {
    let t,
      r = new Promise((i, s) => {
        t = i;
      });
    return new Promise((i, s) => {
      let o = (0, Ea.createServer)(a => {
        o.close(), t([new si(a, e), new oi(a, e)]);
      });
      o.on("error", s), o.listen(n, "127.0.0.1", () => {
        o.removeListener("error", s), i({
          onConnected: () => r
        });
      });
    });
  }
  function yO(n, e = "utf-8") {
    let t = (0, Ea.createConnection)(n, "127.0.0.1");
    return [new si(t, e), new oi(t, e)];
  }
  function vO(n) {
    let e = n;
    return e.read !== void 0 && e.addListener !== void 0;
  }
  function bO(n) {
    let e = n;
    return e.write !== void 0 && e.addListener !== void 0;
  }
  function CO(n, e, t, r) {
    t || (t = Gt.NullLogger);
    let i = vO(n) ? new Ta(n) : n,
      s = bO(e) ? new Oa(e) : e;
    return Gt.ConnectionStrategy.is(r) && (r = {
      connectionStrategy: r
    }), (0, Gt.createMessageConnection)(i, s, t, r);
  }
});
var Ph = T(hr => {
  "use strict";

  var wO = hr && hr.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    Sv = hr && hr.__exportStar || function (n, e) {
      for (var t in n) t !== "default" && !Object.prototype.hasOwnProperty.call(e, t) && wO(e, n, t);
    };
  Object.defineProperty(hr, "__esModule", {
    value: !0
  });
  hr.createProtocolConnection = SO;
  var DO = Sh();
  Sv(Sh(), hr);
  Sv(oe(), hr);
  function SO(n, e, t, r) {
    return (0, DO.createMessageConnection)(n, e, t, r);
  }
});
var Us = T((tx, Pv) => {
  "use strict";

  var PO = typeof process == "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...n) => console.error("SEMVER", ...n) : () => {};
  Pv.exports = PO;
});
var qa = T((nx, Rv) => {
  "use strict";

  var RO = "2.0.0",
    TO = Number.MAX_SAFE_INTEGER || 9007199254740991,
    OO = 16,
    EO = 250,
    qO = ["major", "premajor", "minor", "preminor", "patch", "prepatch", "prerelease"];
  Rv.exports = {
    MAX_LENGTH: 256,
    MAX_SAFE_COMPONENT_LENGTH: OO,
    MAX_SAFE_BUILD_LENGTH: EO,
    MAX_SAFE_INTEGER: TO,
    RELEASE_TYPES: qO,
    SEMVER_SPEC_VERSION: RO,
    FLAG_INCLUDE_PRERELEASE: 1,
    FLAG_LOOSE: 2
  };
});
var xa = T((Hn, Tv) => {
  "use strict";

  var {
      MAX_SAFE_COMPONENT_LENGTH: Rh,
      MAX_SAFE_BUILD_LENGTH: xO,
      MAX_LENGTH: MO
    } = qa(),
    IO = Us();
  Hn = Tv.exports = {};
  var NO = Hn.re = [],
    jO = Hn.safeRe = [],
    G = Hn.src = [],
    FO = Hn.safeSrc = [],
    X = Hn.t = {},
    LO = 0,
    Th = "[a-zA-Z0-9-]",
    AO = [["\\s", 1], ["\\d", MO], [Th, xO]],
    kO = n => {
      for (let [e, t] of AO) n = n.split(`${e}*`).join(`${e}{0,${t}}`).split(`${e}+`).join(`${e}{1,${t}}`);
      return n;
    },
    le = (n, e, t) => {
      let r = kO(e),
        i = LO++;
      IO(n, i, e), X[n] = i, G[i] = e, FO[i] = r, NO[i] = new RegExp(e, t ? "g" : void 0), jO[i] = new RegExp(r, t ? "g" : void 0);
    };
  le("NUMERICIDENTIFIER", "0|[1-9]\\d*");
  le("NUMERICIDENTIFIERLOOSE", "\\d+");
  le("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${Th}*`);
  le("MAINVERSION", `(${G[X.NUMERICIDENTIFIER]})\\.(${G[X.NUMERICIDENTIFIER]})\\.(${G[X.NUMERICIDENTIFIER]})`);
  le("MAINVERSIONLOOSE", `(${G[X.NUMERICIDENTIFIERLOOSE]})\\.(${G[X.NUMERICIDENTIFIERLOOSE]})\\.(${G[X.NUMERICIDENTIFIERLOOSE]})`);
  le("PRERELEASEIDENTIFIER", `(?:${G[X.NONNUMERICIDENTIFIER]}|${G[X.NUMERICIDENTIFIER]})`);
  le("PRERELEASEIDENTIFIERLOOSE", `(?:${G[X.NONNUMERICIDENTIFIER]}|${G[X.NUMERICIDENTIFIERLOOSE]})`);
  le("PRERELEASE", `(?:-(${G[X.PRERELEASEIDENTIFIER]}(?:\\.${G[X.PRERELEASEIDENTIFIER]})*))`);
  le("PRERELEASELOOSE", `(?:-?(${G[X.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${G[X.PRERELEASEIDENTIFIERLOOSE]})*))`);
  le("BUILDIDENTIFIER", `${Th}+`);
  le("BUILD", `(?:\\+(${G[X.BUILDIDENTIFIER]}(?:\\.${G[X.BUILDIDENTIFIER]})*))`);
  le("FULLPLAIN", `v?${G[X.MAINVERSION]}${G[X.PRERELEASE]}?${G[X.BUILD]}?`);
  le("FULL", `^${G[X.FULLPLAIN]}$`);
  le("LOOSEPLAIN", `[v=\\s]*${G[X.MAINVERSIONLOOSE]}${G[X.PRERELEASELOOSE]}?${G[X.BUILD]}?`);
  le("LOOSE", `^${G[X.LOOSEPLAIN]}$`);
  le("GTLT", "((?:<|>)?=?)");
  le("XRANGEIDENTIFIERLOOSE", `${G[X.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`);
  le("XRANGEIDENTIFIER", `${G[X.NUMERICIDENTIFIER]}|x|X|\\*`);
  le("XRANGEPLAIN", `[v=\\s]*(${G[X.XRANGEIDENTIFIER]})(?:\\.(${G[X.XRANGEIDENTIFIER]})(?:\\.(${G[X.XRANGEIDENTIFIER]})(?:${G[X.PRERELEASE]})?${G[X.BUILD]}?)?)?`);
  le("XRANGEPLAINLOOSE", `[v=\\s]*(${G[X.XRANGEIDENTIFIERLOOSE]})(?:\\.(${G[X.XRANGEIDENTIFIERLOOSE]})(?:\\.(${G[X.XRANGEIDENTIFIERLOOSE]})(?:${G[X.PRERELEASELOOSE]})?${G[X.BUILD]}?)?)?`);
  le("XRANGE", `^${G[X.GTLT]}\\s*${G[X.XRANGEPLAIN]}$`);
  le("XRANGELOOSE", `^${G[X.GTLT]}\\s*${G[X.XRANGEPLAINLOOSE]}$`);
  le("COERCEPLAIN", `(^|[^\\d])(\\d{1,${Rh}})(?:\\.(\\d{1,${Rh}}))?(?:\\.(\\d{1,${Rh}}))?`);
  le("COERCE", `${G[X.COERCEPLAIN]}(?:$|[^\\d])`);
  le("COERCEFULL", G[X.COERCEPLAIN] + `(?:${G[X.PRERELEASE]})?(?:${G[X.BUILD]})?(?:$|[^\\d])`);
  le("COERCERTL", G[X.COERCE], !0);
  le("COERCERTLFULL", G[X.COERCEFULL], !0);
  le("LONETILDE", "(?:~>?)");
  le("TILDETRIM", `(\\s*)${G[X.LONETILDE]}\\s+`, !0);
  Hn.tildeTrimReplace = "$1~";
  le("TILDE", `^${G[X.LONETILDE]}${G[X.XRANGEPLAIN]}$`);
  le("TILDELOOSE", `^${G[X.LONETILDE]}${G[X.XRANGEPLAINLOOSE]}$`);
  le("LONECARET", "(?:\\^)");
  le("CARETTRIM", `(\\s*)${G[X.LONECARET]}\\s+`, !0);
  Hn.caretTrimReplace = "$1^";
  le("CARET", `^${G[X.LONECARET]}${G[X.XRANGEPLAIN]}$`);
  le("CARETLOOSE", `^${G[X.LONECARET]}${G[X.XRANGEPLAINLOOSE]}$`);
  le("COMPARATORLOOSE", `^${G[X.GTLT]}\\s*(${G[X.LOOSEPLAIN]})$|^$`);
  le("COMPARATOR", `^${G[X.GTLT]}\\s*(${G[X.FULLPLAIN]})$|^$`);
  le("COMPARATORTRIM", `(\\s*)${G[X.GTLT]}\\s*(${G[X.LOOSEPLAIN]}|${G[X.XRANGEPLAIN]})`, !0);
  Hn.comparatorTrimReplace = "$1$2$3";
  le("HYPHENRANGE", `^\\s*(${G[X.XRANGEPLAIN]})\\s+-\\s+(${G[X.XRANGEPLAIN]})\\s*$`);
  le("HYPHENRANGELOOSE", `^\\s*(${G[X.XRANGEPLAINLOOSE]})\\s+-\\s+(${G[X.XRANGEPLAINLOOSE]})\\s*$`);
  le("STAR", "(<|>)?=?\\s*\\*");
  le("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$");
  le("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
});
var Ma = T((rx, Ov) => {
  "use strict";

  var $O = Object.freeze({
      loose: !0
    }),
    HO = Object.freeze({}),
    UO = n => n ? typeof n != "object" ? $O : n : HO;
  Ov.exports = UO;
});
var Mv = T((ix, xv) => {
  "use strict";

  var Ev = /^[0-9]+$/,
    qv = (n, e) => {
      if (typeof n == "number" && typeof e == "number") return n === e ? 0 : n < e ? -1 : 1;
      let t = Ev.test(n),
        r = Ev.test(e);
      return t && r && (n = +n, e = +e), n === e ? 0 : t && !r ? -1 : r && !t ? 1 : n < e ? -1 : 1;
    },
    WO = (n, e) => qv(e, n);
  xv.exports = {
    compareIdentifiers: qv,
    rcompareIdentifiers: WO
  };
});
var Ws = T((sx, Nv) => {
  "use strict";

  var Ia = Us(),
    {
      MAX_LENGTH: Iv,
      MAX_SAFE_INTEGER: Na
    } = qa(),
    {
      safeRe: ja,
      t: Fa
    } = xa(),
    zO = Ma(),
    {
      compareIdentifiers: Oh
    } = Mv(),
    KO = (n, e) => {
      let t = e.split(".");
      if (t.length > n.length) return !1;
      for (let r = 0; r < t.length; r++) if (Oh(n[r], t[r]) !== 0) return !1;
      return !0;
    },
    Eh = class n {
      constructor(e, t) {
        if (t = zO(t), e instanceof n) {
          if (e.loose === !!t.loose && e.includePrerelease === !!t.includePrerelease) return e;
          e = e.version;
        } else if (typeof e != "string") throw new TypeError(`Invalid version. Must be a string. Got type "${typeof e}".`);
        if (e.length > Iv) throw new TypeError(`version is longer than ${Iv} characters`);
        Ia("SemVer", e, t), this.options = t, this.loose = !!t.loose, this.includePrerelease = !!t.includePrerelease;
        let r = e.trim().match(t.loose ? ja[Fa.LOOSE] : ja[Fa.FULL]);
        if (!r) throw new TypeError(`Invalid Version: ${e}`);
        if (this.raw = e, this.major = +r[1], this.minor = +r[2], this.patch = +r[3], this.major > Na || this.major < 0) throw new TypeError("Invalid major version");
        if (this.minor > Na || this.minor < 0) throw new TypeError("Invalid minor version");
        if (this.patch > Na || this.patch < 0) throw new TypeError("Invalid patch version");
        r[4] ? this.prerelease = r[4].split(".").map(i => {
          if (/^[0-9]+$/.test(i)) {
            let s = +i;
            if (s >= 0 && s < Na) return s;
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
        if (Ia("SemVer.compare", this.version, this.options, e), !(e instanceof n)) {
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
          if (Ia("prerelease compare", t, r, i), r === void 0 && i === void 0) return 0;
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
          if (Ia("build compare", t, r, i), r === void 0 && i === void 0) return 0;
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
            let i = `-${t}`.match(this.options.loose ? ja[Fa.PRERELEASELOOSE] : ja[Fa.PRERELEASE]);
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
                if (r === !1 && (s = [t]), KO(this.prerelease, t)) {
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
  Nv.exports = Eh;
});
var Lv = T((ox, Fv) => {
  "use strict";

  var jv = Ws(),
    BO = (n, e, t = !1) => {
      if (n instanceof jv) return n;
      try {
        return new jv(n, e);
      } catch (r) {
        if (!t) return null;
        throw r;
      }
    };
  Fv.exports = BO;
});
var kv = T((ax, Av) => {
  "use strict";

  var qh = class {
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
  Av.exports = qh;
});
var ai = T((cx, Hv) => {
  "use strict";

  var $v = Ws(),
    VO = (n, e, t) => new $v(n, t).compare(new $v(e, t));
  Hv.exports = VO;
});
var Wv = T((ux, Uv) => {
  "use strict";

  var GO = ai(),
    XO = (n, e, t) => GO(n, e, t) === 0;
  Uv.exports = XO;
});
var Kv = T((lx, zv) => {
  "use strict";

  var JO = ai(),
    QO = (n, e, t) => JO(n, e, t) !== 0;
  zv.exports = QO;
});
var Vv = T((dx, Bv) => {
  "use strict";

  var YO = ai(),
    ZO = (n, e, t) => YO(n, e, t) > 0;
  Bv.exports = ZO;
});
var Xv = T((fx, Gv) => {
  "use strict";

  var eE = ai(),
    tE = (n, e, t) => eE(n, e, t) >= 0;
  Gv.exports = tE;
});
var Qv = T((hx, Jv) => {
  "use strict";

  var nE = ai(),
    rE = (n, e, t) => nE(n, e, t) < 0;
  Jv.exports = rE;
});
var Zv = T((px, Yv) => {
  "use strict";

  var iE = ai(),
    sE = (n, e, t) => iE(n, e, t) <= 0;
  Yv.exports = sE;
});
var tb = T((gx, eb) => {
  "use strict";

  var oE = Wv(),
    aE = Kv(),
    cE = Vv(),
    uE = Xv(),
    lE = Qv(),
    dE = Zv(),
    fE = (n, e, t, r) => {
      switch (e) {
        case "===":
          return typeof n == "object" && (n = n.version), typeof t == "object" && (t = t.version), n === t;
        case "!==":
          return typeof n == "object" && (n = n.version), typeof t == "object" && (t = t.version), n !== t;
        case "":
        case "=":
        case "==":
          return oE(n, t, r);
        case "!=":
          return aE(n, t, r);
        case ">":
          return cE(n, t, r);
        case ">=":
          return uE(n, t, r);
        case "<":
          return lE(n, t, r);
        case "<=":
          return dE(n, t, r);
        default:
          throw new TypeError(`Invalid operator: ${e}`);
      }
    };
  eb.exports = fE;
});
var cb = T((mx, ab) => {
  "use strict";

  var zs = Symbol("SemVer ANY"),
    Ih = class n {
      static get ANY() {
        return zs;
      }
      constructor(e, t) {
        if (t = nb(t), e instanceof n) {
          if (e.loose === !!t.loose) return e;
          e = e.value;
        }
        e = e.trim().split(/\s+/).join(" "), Mh("comparator", e, t), this.options = t, this.loose = !!t.loose, this.parse(e), this.semver === zs ? this.value = "" : this.value = this.operator + this.semver.version, Mh("comp", this);
      }
      parse(e) {
        let t = this.options.loose ? rb[ib.COMPARATORLOOSE] : rb[ib.COMPARATOR],
          r = e.match(t);
        if (!r) throw new TypeError(`Invalid comparator: ${e}`);
        this.operator = r[1] !== void 0 ? r[1] : "", this.operator === "=" && (this.operator = ""), r[2] ? this.semver = new sb(r[2], this.options.loose) : this.semver = zs;
      }
      toString() {
        return this.value;
      }
      test(e) {
        if (Mh("Comparator.test", e, this.options.loose), this.semver === zs || e === zs) return !0;
        if (typeof e == "string") try {
          e = new sb(e, this.options);
        } catch {
          return !1;
        }
        return xh(e, this.operator, this.semver, this.options);
      }
      intersects(e, t) {
        if (!(e instanceof n)) throw new TypeError("a Comparator is required");
        return this.operator === "" ? this.value === "" ? !0 : new ob(e.value, t).test(this.value) : e.operator === "" ? e.value === "" ? !0 : new ob(this.value, t).test(e.semver) : (t = nb(t), t.includePrerelease && (this.value === "<0.0.0-0" || e.value === "<0.0.0-0") || !t.includePrerelease && (this.value.startsWith("<0.0.0") || e.value.startsWith("<0.0.0")) ? !1 : !!(this.operator.startsWith(">") && e.operator.startsWith(">") || this.operator.startsWith("<") && e.operator.startsWith("<") || this.semver.version === e.semver.version && this.operator.includes("=") && e.operator.includes("=") || xh(this.semver, "<", e.semver, t) && this.operator.startsWith(">") && e.operator.startsWith("<") || xh(this.semver, ">", e.semver, t) && this.operator.startsWith("<") && e.operator.startsWith(">")));
      }
    };
  ab.exports = Ih;
  var nb = Ma(),
    {
      safeRe: rb,
      t: ib
    } = xa(),
    xh = tb(),
    Mh = Us(),
    sb = Ws(),
    ob = Nh();
});