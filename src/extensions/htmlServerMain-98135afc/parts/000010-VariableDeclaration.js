var Ud = ne(fe => {
  "use strict";

  var Fb = fe && fe.__createBinding || (Object.create ? (function (t, e, n, i) {
      i === void 0 && (i = n);
      var r = Object.getOwnPropertyDescriptor(e, n);
      (!r || ("get" in r ? !e.__esModule : r.writable || r.configurable)) && (r = {
        enumerable: !0,
        get: function () {
          return e[n];
        }
      }), Object.defineProperty(t, i, r);
    }) : (function (t, e, n, i) {
      i === void 0 && (i = n), t[i] = e[n];
    })),
    bS = fe && fe.__setModuleDefault || (Object.create ? (function (t, e) {
      Object.defineProperty(t, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (t, e) {
      t.default = e;
    }),
    Wd = fe && fe.__importStar || (function () {
      var t = function (e) {
        return t = Object.getOwnPropertyNames || function (n) {
          var i = [];
          for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (i[i.length] = r);
          return i;
        }, t(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var n = {};
        if (e != null) for (var i = t(e), r = 0; r < i.length; r++) i[r] !== "default" && Fb(n, e, i[r]);
        return bS(n, e), n;
      };
    })(),
    wS = fe && fe.__exportStar || function (t, e) {
      for (var n in t) n !== "default" && !Object.prototype.hasOwnProperty.call(e, n) && Fb(e, t, n);
    },
    _S = fe && fe.__importDefault || function (t) {
      return t && t.__esModule ? t : {
        default: t
      };
    };
  Object.defineProperty(fe, "__esModule", {
    value: !0
  });
  fe.StreamMessageWriter = fe.StreamMessageReader = fe.SocketMessageWriter = fe.SocketMessageReader = fe.PortMessageWriter = fe.PortMessageReader = fe.IPCMessageWriter = fe.IPCMessageReader = void 0;
  fe.generateRandomPipeName = AS;
  fe.createClientPipeTransport = xS;
  fe.createServerPipeTransport = kS;
  fe.createClientSocketTransport = ES;
  fe.createServerSocketTransport = MS;
  fe.createMessageConnection = RS;
  var Ms = _S(Sb());
  Ms.default.install();
  var vS = Wd(xt("path")),
    SS = Wd(xt("os")),
    yS = Wd(xt("fs")),
    yb = xt("crypto"),
    Co = xt("net"),
    Tt = bn();
  wS(bn(), fe);
  var Od = class extends Tt.AbstractMessageReader {
    process;
    constructor(e) {
      super(), this.process = e;
      let n = this.process;
      n.on("error", i => this.fireError(i)), n.on("close", () => this.fireClose());
    }
    listen(e) {
      return this.process.on("message", e), Tt.Disposable.create(() => this.process.off("message", e));
    }
  };
  fe.IPCMessageReader = Od;
  var zd = class extends Tt.AbstractMessageWriter {
    process;
    errorCount;
    constructor(e) {
      super(), this.process = e, this.errorCount = 0;
      let n = this.process;
      n.on("error", i => this.fireError(i)), n.on("close", () => this.fireClose);
    }
    write(e) {
      try {
        return typeof this.process.send == "function" && this.process.send(e, void 0, void 0, n => {
          n ? (this.errorCount++, this.handleError(n, e)) : this.errorCount = 0;
        }), Promise.resolve();
      } catch (n) {
        return this.handleError(n, e), Promise.reject(n);
      }
    }
    handleError(e, n) {
      this.errorCount++, this.fireError(e, n, this.errorCount);
    }
    end() {}
  };
  fe.IPCMessageWriter = zd;
  var Nd = class extends Tt.AbstractMessageReader {
    onData;
    constructor(e) {
      super(), this.onData = new Tt.Emitter(), e.on("close", () => this.fireClose), e.on("error", n => this.fireError(n)), e.on("message", n => {
        this.onData.fire(n);
      });
    }
    listen(e) {
      return this.onData.event(e);
    }
  };
  fe.PortMessageReader = Nd;
  var Ld = class extends Tt.AbstractMessageWriter {
    port;
    errorCount;
    constructor(e) {
      super(), this.port = e, this.errorCount = 0, e.on("close", () => this.fireClose()), e.on("error", n => this.fireError(n));
    }
    write(e) {
      try {
        return this.port.postMessage(e), Promise.resolve();
      } catch (n) {
        return this.handleError(n, e), Promise.reject(n);
      }
    }
    handleError(e, n) {
      this.errorCount++, this.fireError(e, n, this.errorCount);
    }
    end() {}
  };
  fe.PortMessageWriter = Ld;
  var Mi = class extends Tt.ReadableStreamMessageReader {
    constructor(e, n = "utf-8") {
      super((0, Ms.default)().stream.asReadableStream(e), n);
    }
  };
  fe.SocketMessageReader = Mi;
  var Ti = class extends Tt.WriteableStreamMessageWriter {
    socket;
    constructor(e, n) {
      super((0, Ms.default)().stream.asWritableStream(e), n), this.socket = e;
    }
    dispose() {
      super.dispose(), this.socket.destroy();
    }
  };
  fe.SocketMessageWriter = Ti;
  var yo = class extends Tt.ReadableStreamMessageReader {
    constructor(e, n) {
      super((0, Ms.default)().stream.asReadableStream(e), n);
    }
  };
  fe.StreamMessageReader = yo;
  var Fo = class extends Tt.WriteableStreamMessageWriter {
    constructor(e, n) {
      super((0, Ms.default)().stream.asWritableStream(e), n);
    }
  };
  fe.StreamMessageWriter = Fo;
  var FS = process.env.XDG_RUNTIME_DIR,
    CS = new Map([["linux", 107], ["darwin", 102]]);
  function AS() {
    if (process.platform === "win32") return `\\\\.\\pipe\\lsp-${(0, yb.randomBytes)(16).toString("hex")}-sock`;
    let t = 32,
      e = 10,
      n = yS.realpathSync(FS ?? SS.tmpdir()),
      i = CS.get(process.platform);
    if (i !== void 0 && (t = Math.min(i - n.length - e, t)), t < 16) throw new Error(`Unable to generate a random pipe name with ${t} characters.`);
    let r = (0, yb.randomBytes)(Math.floor(t / 2)).toString("hex");
    return vS.join(n, `lsp-${r}.sock`);
  }
  function xS(t, e = "utf-8") {
    let n,
      i = new Promise((r, s) => {
        n = r;
      });
    return new Promise((r, s) => {
      let a = (0, Co.createServer)(l => {
        a.close(), n([new Mi(l, e), new Ti(l, e)]);
      });
      a.on("error", s), a.listen(t, () => {
        a.removeListener("error", s), r({
          onConnected: () => i
        });
      });
    });
  }
  function kS(t, e = "utf-8") {
    let n = (0, Co.createConnection)(t);
    return [new Mi(n, e), new Ti(n, e)];
  }
  function ES(t, e = "utf-8") {
    let n,
      i = new Promise((r, s) => {
        n = r;
      });
    return new Promise((r, s) => {
      let a = (0, Co.createServer)(l => {
        a.close(), n([new Mi(l, e), new Ti(l, e)]);
      });
      a.on("error", s), a.listen(t, "127.0.0.1", () => {
        a.removeListener("error", s), r({
          onConnected: () => i
        });
      });
    });
  }
  function MS(t, e = "utf-8") {
    let n = (0, Co.createConnection)(t, "127.0.0.1");
    return [new Mi(n, e), new Ti(n, e)];
  }
  function TS(t) {
    let e = t;
    return e.read !== void 0 && e.addListener !== void 0;
  }
  function DS(t) {
    let e = t;
    return e.write !== void 0 && e.addListener !== void 0;
  }
  function RS(t, e, n, i) {
    n || (n = Tt.NullLogger);
    let r = TS(t) ? new yo(t) : t,
      s = DS(e) ? new Fo(e) : e;
    return Tt.ConnectionStrategy.is(i) && (i = {
      connectionStrategy: i
    }), (0, Tt.createMessageConnection)(r, s, n, i);
  }
});
var qd = ne(Cn => {
  "use strict";

  var IS = Cn && Cn.__createBinding || (Object.create ? (function (t, e, n, i) {
      i === void 0 && (i = n);
      var r = Object.getOwnPropertyDescriptor(e, n);
      (!r || ("get" in r ? !e.__esModule : r.writable || r.configurable)) && (r = {
        enumerable: !0,
        get: function () {
          return e[n];
        }
      }), Object.defineProperty(t, i, r);
    }) : (function (t, e, n, i) {
      i === void 0 && (i = n), t[i] = e[n];
    })),
    Cb = Cn && Cn.__exportStar || function (t, e) {
      for (var n in t) n !== "default" && !Object.prototype.hasOwnProperty.call(e, n) && IS(e, t, n);
    };
  Object.defineProperty(Cn, "__esModule", {
    value: !0
  });
  Cn.createProtocolConnection = OS;
  var PS = Ud();
  Cb(Ud(), Cn);
  Cb(qe(), Cn);
  function OS(t, e, n, i) {
    return (0, PS.createMessageConnection)(t, e, n, i);
  }
});
var Di = ne(mt => {
  "use strict";

  var zS = mt && mt.__createBinding || (Object.create ? (function (t, e, n, i) {
      i === void 0 && (i = n);
      var r = Object.getOwnPropertyDescriptor(e, n);
      (!r || ("get" in r ? !e.__esModule : r.writable || r.configurable)) && (r = {
        enumerable: !0,
        get: function () {
          return e[n];
        }
      }), Object.defineProperty(t, i, r);
    }) : (function (t, e, n, i) {
      i === void 0 && (i = n), t[i] = e[n];
    })),
    xb = mt && mt.__exportStar || function (t, e) {
      for (var n in t) n !== "default" && !Object.prototype.hasOwnProperty.call(e, n) && zS(e, t, n);
    };
  Object.defineProperty(mt, "__esModule", {
    value: !0
  });
  mt.ProposedFeatures = mt.NotebookDocuments = mt.TextDocuments = mt.SemanticTokensBuilder = void 0;
  var NS = hd();
  Object.defineProperty(mt, "SemanticTokensBuilder", {
    enumerable: !0,
    get: function () {
      return NS.SemanticTokensBuilder;
    }
  });
  xb(qe(), mt);
  var LS = md();
  Object.defineProperty(mt, "TextDocuments", {
    enumerable: !0,
    get: function () {
      return LS.TextDocuments;
    }
  });
  var WS = bd();
  Object.defineProperty(mt, "NotebookDocuments", {
    enumerable: !0,
    get: function () {
      return WS.NotebookDocuments;
    }
  });
  xb(Fd(), mt);
  var Ab;
  (function (t) {
    t.all = {
      __brand: "features"
    };
  })(Ab || (mt.ProposedFeatures = Ab = {}));
});
var Pb = ne(bt => {
  "use strict";

  var Tb = bt && bt.__createBinding || (Object.create ? (function (t, e, n, i) {
      i === void 0 && (i = n);
      var r = Object.getOwnPropertyDescriptor(e, n);
      (!r || ("get" in r ? !e.__esModule : r.writable || r.configurable)) && (r = {
        enumerable: !0,
        get: function () {
          return e[n];
        }
      }), Object.defineProperty(t, i, r);
    }) : (function (t, e, n, i) {
      i === void 0 && (i = n), t[i] = e[n];
    })),
    US = bt && bt.__setModuleDefault || (Object.create ? (function (t, e) {
      Object.defineProperty(t, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (t, e) {
      t.default = e;
    }),
    Db = bt && bt.__importStar || (function () {
      var t = function (e) {
        return t = Object.getOwnPropertyNames || function (n) {
          var i = [];
          for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (i[i.length] = r);
          return i;
        }, t(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var n = {};
        if (e != null) for (var i = t(e), r = 0; r < i.length; r++) i[r] !== "default" && Tb(n, e, i[r]);
        return US(n, e), n;
      };
    })(),
    Rb = bt && bt.__exportStar || function (t, e) {
      for (var n in t) n !== "default" && !Object.prototype.hasOwnProperty.call(e, n) && Tb(e, t, n);
    };
  Object.defineProperty(bt, "__esModule", {
    value: !0
  });
  bt.Files = void 0;
  bt.createConnection = jS;
  var kb = xt("node:util"),
    Hd = Db(ha()),
    qS = Fd(),
    Ts = Db(wb()),
    Ri = qd();
  Rb(qd(), bt);
  Rb(Di(), bt);
  var Eb;
  (function (t) {
    t.uriToFilePath = Ts.uriToFilePath, t.resolveGlobalNodePath = Ts.resolveGlobalNodePath, t.resolveGlobalYarnPath = Ts.resolveGlobalYarnPath, t.resolve = Ts.resolve, t.resolveModulePath = Ts.resolveModulePath;
  })(Eb || (bt.Files = Eb = {}));
  var Mb;
  function Ao() {
    if (Mb !== void 0) try {
      Mb.end();
    } catch {}
  }
  var Cr = !1,
    Ib;
  function HS() {
    let t = "--clientProcessId";
    function e(n) {
      try {
        let i = parseInt(n);
        isNaN(i) || (Ib = setInterval(() => {
          try {
            process.kill(i, 0);
          } catch {
            Ao(), process.exit(Cr ? 0 : 1);
          }
        }, 3e3));
      } catch {}
    }
    for (let n = 2; n < process.argv.length; n++) {
      let i = process.argv[n];
      if (i === t && n + 1 < process.argv.length) {
        e(process.argv[n + 1]);
        return;
      } else {
        let r = i.split("=");
        r[0] === t && e(r[1]);
      }
    }
  }
  HS();
  var BS = {
    initialize: t => {
      let e = t.processId;
      Hd.number(e) && Ib === void 0 && setInterval(() => {
        try {
          process.kill(e, 0);
        } catch {
          process.exit(Cr ? 0 : 1);
        }
      }, 3e3);
    },
    get shutdownReceived() {
      return Cr;
    },
    set shutdownReceived(t) {
      Cr = t;
    },
    exit: t => {
      Ao(), process.exit(t);
    }
  };
  function jS(t, e, n, i) {
    let r, s, a, l;
    return t !== void 0 && t.__brand === "features" && (r = t, t = e, e = n, n = i), Ri.ConnectionStrategy.is(t) || Ri.ConnectionOptions.is(t) ? l = t : (s = t, a = e, l = n), $S(s, a, l, r);
  }
  function $S(t, e, n, i) {
    let r = !1;
    if (!t && !e && process.argv.length > 2) {
      let l,
        o,
        c = process.argv.slice(2);
      for (let h = 0; h < c.length; h++) {
        let d = c[h];
        if (d === "--node-ipc") {
          t = new Ri.IPCMessageReader(process), e = new Ri.IPCMessageWriter(process);
          break;
        } else if (d === "--stdio") {
          r = !0, t = process.stdin, e = process.stdout;
          break;
        } else if (d === "--socket") {
          l = parseInt(c[h + 1]);
          break;
        } else if (d === "--pipe") {
          o = c[h + 1];
          break;
        } else {
          let u = d.split("=");
          if (u[0] === "--socket") {
            l = parseInt(u[1]);
            break;
          } else if (u[0] === "--pipe") {
            o = u[1];
            break;
          }
        }
      }
      if (l) {
        let h = (0, Ri.createServerSocketTransport)(l);
        t = h[0], e = h[1];
      } else if (o) {
        let h = (0, Ri.createServerPipeTransport)(o);
        t = h[0], e = h[1];
      }
    }
    let s = "Use arguments of createConnection or set command line parameters: '--node-ipc', '--stdio' or '--socket={number}'";
    if (!t) throw new Error("Connection input stream is not set. " + s);
    if (!e) throw new Error("Connection output stream is not set. " + s);
    if (Hd.func(t.read) && Hd.func(t.on)) {
      let l = t;
      l.on("end", () => {
        Ao(), process.exit(Cr ? 0 : 1);
      }), l.on("close", () => {
        Ao(), process.exit(Cr ? 0 : 1);
      });
    }
    let a = l => {
      let o = (0, Ri.createProtocolConnection)(t, e, l, n);
      return r && VS(l), o;
    };
    return (0, qS.createConnection)(a, BS, i);
  }
  function VS(t) {
    function e(i) {
      return i.map(r => typeof r == "string" ? r : (0, kb.inspect)(r)).join(" ");
    }
    let n = new Map();
    console.assert = function (r, ...s) {
      if (!r) if (s.length === 0) t.error("Assertion failed");else {
        let [a, ...l] = s;
        t.error(`Assertion failed: ${a} ${e(l)}`);
      }
    }, console.count = function (r = "default") {
      let s = String(r),
        a = n.get(s) ?? 0;
      a += 1, n.set(s, a), t.log(`${s}: ${s}`);
    }, console.countReset = function (r) {
      r === void 0 ? n.clear() : n.delete(String(r));
    }, console.debug = function (...r) {
      t.log(e(r));
    }, console.dir = function (r, s) {
      t.log((0, kb.inspect)(r, s));
    }, console.log = function (...r) {
      t.log(e(r));
    }, console.error = function (...r) {
      t.error(e(r));
    }, console.trace = function (...r) {
      let s = new Error().stack.replace(/(.+\n){2}/, ""),
        a = "Trace";
      r.length !== 0 && (a += `: ${e(r)}`), t.log(`${a}
${s}`);
    }, console.warn = function (...r) {
      t.warn(e(r));
    };
  }
});
function Ii(t, e) {
  if (e instanceof Error) {
    let n = e;
    return `${t}: ${n.message}
${n.stack}`;
  } else {
    if (typeof e == "string") return `${t}: ${e}`;
    if (e) return `${t}: ${e.toString()}`;
  }
  return t;
}
function Le(t, e, n, i, r) {
  return new Promise(s => {
    t.timer.setImmediate(() => {
      if (r.isCancellationRequested) {
        s(Ob());
        return;
      }
      return e().then(a => {
        if (r.isCancellationRequested) {
          s(Ob());
          return;
        } else s(a);
      }, a => {
        console.error(Ii(i, a)), s(n);
      });
    });
  });
}
function Ob() {
  return new xo.ResponseError(xo.LSPErrorCodes.RequestCancelled, "Request cancelled");
}
var xo,
  ko = J(() => {
    "use strict";

    xo = He(Di());
  });
var g,
  To,
  Eo,
  zb,
  Nb,
  Mo,
  Lb,
  Wb,
  Ds,
  Rs,
  GS,
  KS,
  Is,
  JS,
  ti,
  Ub,
  YS,
  Bd,
  Gb,
  Kb,
  XS,
  ZS,
  QS,
  ey,
  ty,
  jd,
  qb,
  Ar,
  xr,
  Ps,
  Hb,
  Bb,
  $d,
  Vd,
  ny,
  iy,
  ry,
  sy,
  ay,
  oy,
  ly,
  jb,
  $b,
  cy,
  Vb,
  cn,
  Ee,
  Nt,
  ni = J(() => {
    "use strict";

    (function (t) {
      t[t.Ident = 0] = "Ident", t[t.AtKeyword = 1] = "AtKeyword", t[t.String = 2] = "String", t[t.BadString = 3] = "BadString", t[t.UnquotedString = 4] = "UnquotedString", t[t.Hash = 5] = "Hash", t[t.Num = 6] = "Num", t[t.Percentage = 7] = "Percentage", t[t.Dimension = 8] = "Dimension", t[t.UnicodeRange = 9] = "UnicodeRange", t[t.CDO = 10] = "CDO", t[t.CDC = 11] = "CDC", t[t.Colon = 12] = "Colon", t[t.SemiColon = 13] = "SemiColon", t[t.CurlyL = 14] = "CurlyL", t[t.CurlyR = 15] = "CurlyR", t[t.ParenthesisL = 16] = "ParenthesisL", t[t.ParenthesisR = 17] = "ParenthesisR", t[t.BracketL = 18] = "BracketL", t[t.BracketR = 19] = "BracketR", t[t.Whitespace = 20] = "Whitespace", t[t.Includes = 21] = "Includes", t[t.Dashmatch = 22] = "Dashmatch", t[t.SubstringOperator = 23] = "SubstringOperator", t[t.PrefixOperator = 24] = "PrefixOperator", t[t.SuffixOperator = 25] = "SuffixOperator", t[t.Delim = 26] = "Delim", t[t.EMS = 27] = "EMS", t[t.EXS = 28] = "EXS", t[t.Length = 29] = "Length", t[t.Angle = 30] = "Angle", t[t.Time = 31] = "Time", t[t.Freq = 32] = "Freq", t[t.Exclamation = 33] = "Exclamation", t[t.Resolution = 34] = "Resolution", t[t.Comma = 35] = "Comma", t[t.Charset = 36] = "Charset", t[t.EscapedJavaScript = 37] = "EscapedJavaScript", t[t.BadEscapedJavaScript = 38] = "BadEscapedJavaScript", t[t.Comment = 39] = "Comment", t[t.SingleLineComment = 40] = "SingleLineComment", t[t.EOF = 41] = "EOF", t[t.ContainerQueryLength = 42] = "ContainerQueryLength", t[t.CustomToken = 43] = "CustomToken";
    })(g || (g = {}));
    To = class {
      constructor(e) {
        this.source = e, this.len = e.length, this.position = 0;
      }
      substring(e, n = this.position) {
        return this.source.substring(e, n);
      }
      eos() {
        return this.len <= this.position;
      }
      pos() {
        return this.position;
      }
      goBackTo(e) {
        this.position = e;
      }
      goBack(e) {
        this.position -= e;
      }
      advance(e) {
        this.position += e;
      }
      nextChar() {
        return this.source.charCodeAt(this.position++) || 0;
      }
      peekChar(e = 0) {
        return this.source.charCodeAt(this.position + e) || 0;
      }
      lookbackChar(e = 0) {
        return this.source.charCodeAt(this.position - e) || 0;
      }
      advanceIfChar(e) {
        return e === this.source.charCodeAt(this.position) ? (this.position++, !0) : !1;
      }
      advanceIfChars(e) {
        if (this.position + e.length > this.source.length) return !1;
        let n = 0;
        for (; n < e.length; n++) if (this.source.charCodeAt(this.position + n) !== e[n]) return !1;
        return this.advance(n), !0;
      }
      advanceWhileChar(e) {
        let n = this.position;
        for (; this.position < this.len && e(this.source.charCodeAt(this.position));) this.position++;
        return this.position - n;
      }
    }, Eo = 97, zb = 102, Nb = 122, Mo = 65, Lb = 70, Wb = 90, Ds = 48, Rs = 57, GS = 126, KS = 94, Is = 61, JS = 124, ti = 45, Ub = 95, YS = 37, Bd = 42, Gb = 40, Kb = 41, XS = 60, ZS = 62, QS = 64, ey = 35, ty = 36, jd = 92, qb = 47, Ar = 10, xr = 13, Ps = 12, Hb = 34, Bb = 39, $d = 32, Vd = 9, ny = 59, iy = 58, ry = 123, sy = 125, ay = 91, oy = 93, ly = 44, jb = 46, $b = 33, cy = 63, Vb = 43, cn = {};
    cn[ny] = g.SemiColon;
    cn[iy] = g.Colon;
    cn[ry] = g.CurlyL;
    cn[sy] = g.CurlyR;
    cn[oy] = g.BracketR;
    cn[ay] = g.BracketL;
    cn[Gb] = g.ParenthesisL;
    cn[Kb] = g.ParenthesisR;
    cn[ly] = g.Comma;
    Ee = {};
    Ee.em = g.EMS;
    Ee.ex = g.EXS;
    Ee.px = g.Length;
    Ee.cm = g.Length;
    Ee.mm = g.Length;
    Ee.in = g.Length;
    Ee.pt = g.Length;
    Ee.pc = g.Length;
    Ee.deg = g.Angle;
    Ee.rad = g.Angle;
    Ee.grad = g.Angle;
    Ee.ms = g.Time;
    Ee.s = g.Time;
    Ee.hz = g.Freq;
    Ee.khz = g.Freq;
    Ee["%"] = g.Percentage;
    Ee.fr = g.Percentage;
    Ee.dpi = g.Resolution;
    Ee.dpcm = g.Resolution;
    Ee.cqw = g.ContainerQueryLength;
    Ee.cqh = g.ContainerQueryLength;
    Ee.cqi = g.ContainerQueryLength;
    Ee.cqb = g.ContainerQueryLength;
    Ee.cqmin = g.ContainerQueryLength;
    Ee.cqmax = g.ContainerQueryLength;
    Nt = class {
      constructor() {
        this.stream = new To(""), this.ignoreComment = !0, this.ignoreWhitespace = !0, this.inURL = !1;
      }
      setSource(e) {
        this.stream = new To(e);
      }
      finishToken(e, n, i) {
        return {
          offset: e,
          len: this.stream.pos() - e,
          type: n,
          text: i || this.stream.substring(e)
        };
      }
      substring(e, n) {
        return this.stream.substring(e, e + n);
      }
      pos() {
        return this.stream.pos();
      }
      goBackTo(e) {
        this.stream.goBackTo(e);
      }
      scanUnquotedString() {
        let e = this.stream.pos(),
          n = [];
        return this._unquotedString(n) ? this.finishToken(e, g.UnquotedString, n.join("")) : null;
      }
      scan() {
        let e = this.trivia();
        if (e !== null) return e;
        let n = this.stream.pos();
        return this.stream.eos() ? this.finishToken(n, g.EOF) : this.scanNext(n);
      }
      tryScanUnicode() {
        let e = this.stream.pos();
        if (!this.stream.eos() && this._unicodeRange()) return this.finishToken(e, g.UnicodeRange);
        this.stream.goBackTo(e);
      }
      scanNext(e) {
        if (this.stream.advanceIfChars([XS, $b, ti, ti])) return this.finishToken(e, g.CDO);
        if (this.stream.advanceIfChars([ti, ti, ZS])) return this.finishToken(e, g.CDC);
        let n = [];
        if (this.ident(n)) return this.finishToken(e, g.Ident, n.join(""));
        if (this.stream.advanceIfChar(QS)) if (n = ["@"], this._name(n)) {
          let r = n.join("");
          return r === "@charset" ? this.finishToken(e, g.Charset, r) : this.finishToken(e, g.AtKeyword, r);
        } else return this.finishToken(e, g.Delim);
        if (this.stream.advanceIfChar(ey)) return n = ["#"], this._name(n) ? this.finishToken(e, g.Hash, n.join("")) : this.finishToken(e, g.Delim);
        if (this.stream.advanceIfChar($b)) return this.finishToken(e, g.Exclamation);
        if (this._number()) {
          let r = this.stream.pos();
          if (n = [this.stream.substring(e, r)], this.stream.advanceIfChar(YS)) return this.finishToken(e, g.Percentage);
          if (this.ident(n)) {
            let s = this.stream.substring(r).toLowerCase(),
              a = Ee[s];
            return typeof a < "u" ? this.finishToken(e, a, n.join("")) : this.finishToken(e, g.Dimension, n.join(""));
          }
          return this.finishToken(e, g.Num);
        }
        n = [];
        let i = this._string(n);
        return i !== null ? this.finishToken(e, i, n.join("")) : (i = cn[this.stream.peekChar()], typeof i < "u" ? (this.stream.advance(1), this.finishToken(e, i)) : this.stream.peekChar(0) === GS && this.stream.peekChar(1) === Is ? (this.stream.advance(2), this.finishToken(e, g.Includes)) : this.stream.peekChar(0) === JS && this.stream.peekChar(1) === Is ? (this.stream.advance(2), this.finishToken(e, g.Dashmatch)) : this.stream.peekChar(0) === Bd && this.stream.peekChar(1) === Is ? (this.stream.advance(2), this.finishToken(e, g.SubstringOperator)) : this.stream.peekChar(0) === KS && this.stream.peekChar(1) === Is ? (this.stream.advance(2), this.finishToken(e, g.PrefixOperator)) : this.stream.peekChar(0) === ty && this.stream.peekChar(1) === Is ? (this.stream.advance(2), this.finishToken(e, g.SuffixOperator)) : (this.stream.nextChar(), this.finishToken(e, g.Delim)));
      }
      trivia() {
        for (;;) {
          let e = this.stream.pos();
          if (this._whitespace()) {
            if (!this.ignoreWhitespace) return this.finishToken(e, g.Whitespace);
          } else if (this.comment()) {
            if (!this.ignoreComment) return this.finishToken(e, g.Comment);
          } else return null;
        }
      }
      comment() {
        if (this.stream.advanceIfChars([qb, Bd])) {
          let e = !1,
            n = !1;
          return this.stream.advanceWhileChar(i => n && i === qb ? (e = !0, !1) : (n = i === Bd, !0)), e && this.stream.advance(1), !0;
        }
        return !1;
      }
      _number() {
        let e = 0,
          n = !1,
          i = this.stream.peekChar();
        (i === Vb || i === ti) && e++, this.stream.peekChar(e) === jb && (e++, n = !0);
        let r = this.stream.peekChar(e);
        return r >= Ds && r <= Rs ? (this.stream.advance(e + 1), this.stream.advanceWhileChar(s => s >= Ds && s <= Rs || !n && s === jb), !0) : !1;
      }
      _newline(e) {
        let n = this.stream.peekChar();
        switch (n) {
          case xr:
          case Ps:
          case Ar:
            return this.stream.advance(1), e.push(String.fromCharCode(n)), n === xr && this.stream.advanceIfChar(Ar) && e.push(`
`), !0;
        }
        return !1;
      }
      _escape(e, n) {
        let i = this.stream.peekChar();
        if (i === jd) {
          this.stream.advance(1), i = this.stream.peekChar();
          let r = 0;
          for (; r < 6 && (i >= Ds && i <= Rs || i >= Eo && i <= zb || i >= Mo && i <= Lb);) this.stream.advance(1), i = this.stream.peekChar(), r++;
          if (r > 0) {
            try {
              let s = parseInt(this.stream.substring(this.stream.pos() - r), 16);
              s && e.push(String.fromCharCode(s));
            } catch {}
            return i === $d || i === Vd ? this.stream.advance(1) : this._newline([]), !0;
          }
          if (i !== xr && i !== Ps && i !== Ar) return this.stream.advance(1), e.push(String.fromCharCode(i)), !0;
          if (n) return this._newline(e);
        }
        return !1;
      }
      _stringChar(e, n) {
        let i = this.stream.peekChar();
        return i !== 0 && i !== e && i !== jd && i !== xr && i !== Ps && i !== Ar ? (this.stream.advance(1), n.push(String.fromCharCode(i)), !0) : !1;
      }
      _string(e) {
        if (this.stream.peekChar() === Bb || this.stream.peekChar() === Hb) {
          let n = this.stream.nextChar();
          for (e.push(String.fromCharCode(n)); this._stringChar(n, e) || this._escape(e, !0););
          return this.stream.peekChar() === n ? (this.stream.nextChar(), e.push(String.fromCharCode(n)), g.String) : g.BadString;
        }
        return null;
      }
      _unquotedChar(e) {
        let n = this.stream.peekChar();
        return n !== 0 && n !== jd && n !== Bb && n !== Hb && n !== Gb && n !== Kb && n !== $d && n !== Vd && n !== Ar && n !== Ps && n !== xr ? (this.stream.advance(1), e.push(String.fromCharCode(n)), !0) : !1;
      }
      _unquotedString(e) {
        let n = !1;
        for (; this._unquotedChar(e) || this._escape(e);) n = !0;
        return n;
      }
      _whitespace() {
        return this.stream.advanceWhileChar(n => n === $d || n === Vd || n === Ar || n === Ps || n === xr) > 0;
      }
      _name(e) {
        let n = !1;
        for (; this._identChar(e) || this._escape(e);) n = !0;
        return n;
      }
      ident(e) {
        let n = this.stream.pos();
        if (this._minus(e)) {
          if (this._minus(e) || this._identFirstChar(e) || this._escape(e)) {
            for (; this._identChar(e) || this._escape(e););
            return !0;
          }
        } else if (this._identFirstChar(e) || this._escape(e)) {
          for (; this._identChar(e) || this._escape(e););
          return !0;
        }
        return this.stream.goBackTo(n), !1;
      }
      _identFirstChar(e) {
        let n = this.stream.peekChar();
        return n === Ub || n >= Eo && n <= Nb || n >= Mo && n <= Wb || n >= 128 && n <= 65535 ? (this.stream.advance(1), e.push(String.fromCharCode(n)), !0) : !1;
      }
      _minus(e) {
        let n = this.stream.peekChar();
        return n === ti ? (this.stream.advance(1), e.push(String.fromCharCode(n)), !0) : !1;
      }
      _identChar(e) {
        let n = this.stream.peekChar();
        return n === Ub || n === ti || n >= Eo && n <= Nb || n >= Mo && n <= Wb || n >= Ds && n <= Rs || n >= 128 && n <= 65535 ? (this.stream.advance(1), e.push(String.fromCharCode(n)), !0) : !1;
      }
      _unicodeRange() {
        if (this.stream.advanceIfChar(Vb)) {
          let e = i => i >= Ds && i <= Rs || i >= Eo && i <= zb || i >= Mo && i <= Lb,
            n = this.stream.advanceWhileChar(e) + this.stream.advanceWhileChar(i => i === cy);
          if (n >= 1 && n <= 6) if (this.stream.advanceIfChar(ti)) {
            let i = this.stream.advanceWhileChar(e);
            if (i >= 1 && i <= 6) return !0;
          } else return !0;
        }
        return !1;
      }
    };
  });
function Pe(t, e) {
  if (t.length < e.length) return !1;
  for (let n = 0; n < e.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
function Do(t, e) {
  let n = t.length - e.length;
  return n > 0 ? t.lastIndexOf(e) === n : n === 0 ? t === e : !1;
}
function Jb(t, e, n = 4) {
  let i = Math.abs(t.length - e.length);
  if (i > n) return 0;
  let r = [],
    s = [],
    a,
    l;
  for (a = 0; a < e.length + 1; ++a) s.push(0);
  for (a = 0; a < t.length + 1; ++a) r.push(s);
  for (a = 1; a < t.length + 1; ++a) for (l = 1; l < e.length + 1; ++l) t[a - 1] === e[l - 1] ? r[a][l] = r[a - 1][l - 1] + 1 : r[a][l] = Math.max(r[a - 1][l], r[a][l - 1]);
  return r[t.length][e.length] - Math.sqrt(i);
}
function Gd(t, e = !0) {
  return t ? t.length < 140 ? t : t.slice(0, 140) + (e ? "\u2026" : "") : "";
}
function Yb(t, e) {
  let n = e.exec(t);
  return n && n[0].length ? t.substr(0, t.length - n[0].length) : t;
}
function Kd(t, e) {
  let n = "";
  for (; e > 0;) (e & 1) === 1 && (n += t), t += t, e = e >>> 1;
  return n;
}
var An = J(() => {
  "use strict";
});
function Yo(t, e) {
  let n = null;
  return !t || e < t.offset || e > t.end ? null : (t.accept(i => i.offset === -1 && i.length === -1 ? !0 : i.offset <= e && i.end >= e ? (n ? i.length <= n.length && (n = i) : n = i, !0) : !1), n);
}
function Lr(t, e) {
  let n = Yo(t, e),
    i = [];
  for (; n;) i.unshift(n), n = n.parent;
  return i;
}
function Xb(t) {
  let e = t.findParent(C.Declaration),
    n = e && e.getValue();
  return n && n.encloses(t) ? e : null;
}