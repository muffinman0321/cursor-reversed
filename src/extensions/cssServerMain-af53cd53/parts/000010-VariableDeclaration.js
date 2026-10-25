var Sh = $(ce => {
  "use strict";

  var Nb = ce && ce.__createBinding || (Object.create ? (function (t, e, n, i) {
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
    u2 = ce && ce.__setModuleDefault || (Object.create ? (function (t, e) {
      Object.defineProperty(t, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (t, e) {
      t.default = e;
    }),
    _h = ce && ce.__importStar || (function () {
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
        if (e != null) for (var i = t(e), r = 0; r < i.length; r++) i[r] !== "default" && Nb(n, e, i[r]);
        return u2(n, e), n;
      };
    })(),
    m2 = ce && ce.__exportStar || function (t, e) {
      for (var n in t) n !== "default" && !Object.prototype.hasOwnProperty.call(e, n) && Nb(e, t, n);
    },
    f2 = ce && ce.__importDefault || function (t) {
      return t && t.__esModule ? t : {
        default: t
      };
    };
  Object.defineProperty(ce, "__esModule", {
    value: !0
  });
  ce.StreamMessageWriter = ce.StreamMessageReader = ce.SocketMessageWriter = ce.SocketMessageReader = ce.PortMessageWriter = ce.PortMessageReader = ce.IPCMessageWriter = ce.IPCMessageReader = void 0;
  ce.generateRandomPipeName = y2;
  ce.createClientPipeTransport = v2;
  ce.createServerPipeTransport = F2;
  ce.createClientSocketTransport = C2;
  ce.createServerSocketTransport = x2;
  ce.createMessageConnection = k2;
  var rs = f2(Tb());
  rs.default.install();
  var b2 = _h(bt("path")),
    g2 = _h(bt("os")),
    w2 = _h(bt("fs")),
    zb = bt("crypto"),
    eo = bt("net"),
    yt = cn();
  m2(cn(), ce);
  var fh = class extends yt.AbstractMessageReader {
    process;
    constructor(e) {
      super(), this.process = e;
      let n = this.process;
      n.on("error", i => this.fireError(i)), n.on("close", () => this.fireClose());
    }
    listen(e) {
      return this.process.on("message", e), yt.Disposable.create(() => this.process.off("message", e));
    }
  };
  ce.IPCMessageReader = fh;
  var bh = class extends yt.AbstractMessageWriter {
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
  ce.IPCMessageWriter = bh;
  var gh = class extends yt.AbstractMessageReader {
    onData;
    constructor(e) {
      super(), this.onData = new yt.Emitter(), e.on("close", () => this.fireClose), e.on("error", n => this.fireError(n)), e.on("message", n => {
        this.onData.fire(n);
      });
    }
    listen(e) {
      return this.onData.event(e);
    }
  };
  ce.PortMessageReader = gh;
  var wh = class extends yt.AbstractMessageWriter {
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
  ce.PortMessageWriter = wh;
  var di = class extends yt.ReadableStreamMessageReader {
    constructor(e, n = "utf-8") {
      super((0, rs.default)().stream.asReadableStream(e), n);
    }
  };
  ce.SocketMessageReader = di;
  var hi = class extends yt.WriteableStreamMessageWriter {
    socket;
    constructor(e, n) {
      super((0, rs.default)().stream.asWritableStream(e), n), this.socket = e;
    }
    dispose() {
      super.dispose(), this.socket.destroy();
    }
  };
  ce.SocketMessageWriter = hi;
  var Za = class extends yt.ReadableStreamMessageReader {
    constructor(e, n) {
      super((0, rs.default)().stream.asReadableStream(e), n);
    }
  };
  ce.StreamMessageReader = Za;
  var Qa = class extends yt.WriteableStreamMessageWriter {
    constructor(e, n) {
      super((0, rs.default)().stream.asWritableStream(e), n);
    }
  };
  ce.StreamMessageWriter = Qa;
  var _2 = process.env.XDG_RUNTIME_DIR,
    S2 = new Map([["linux", 107], ["darwin", 102]]);
  function y2() {
    if (process.platform === "win32") return `\\\\.\\pipe\\lsp-${(0, zb.randomBytes)(16).toString("hex")}-sock`;
    let t = 32,
      e = 10,
      n = w2.realpathSync(_2 ?? g2.tmpdir()),
      i = S2.get(process.platform);
    if (i !== void 0 && (t = Math.min(i - n.length - e, t)), t < 16) throw new Error(`Unable to generate a random pipe name with ${t} characters.`);
    let r = (0, zb.randomBytes)(Math.floor(t / 2)).toString("hex");
    return b2.join(n, `lsp-${r}.sock`);
  }
  function v2(t, e = "utf-8") {
    let n,
      i = new Promise((r, s) => {
        n = r;
      });
    return new Promise((r, s) => {
      let a = (0, eo.createServer)(o => {
        a.close(), n([new di(o, e), new hi(o, e)]);
      });
      a.on("error", s), a.listen(t, () => {
        a.removeListener("error", s), r({
          onConnected: () => i
        });
      });
    });
  }
  function F2(t, e = "utf-8") {
    let n = (0, eo.createConnection)(t);
    return [new di(n, e), new hi(n, e)];
  }
  function C2(t, e = "utf-8") {
    let n,
      i = new Promise((r, s) => {
        n = r;
      });
    return new Promise((r, s) => {
      let a = (0, eo.createServer)(o => {
        a.close(), n([new di(o, e), new hi(o, e)]);
      });
      a.on("error", s), a.listen(t, "127.0.0.1", () => {
        a.removeListener("error", s), r({
          onConnected: () => i
        });
      });
    });
  }
  function x2(t, e = "utf-8") {
    let n = (0, eo.createConnection)(t, "127.0.0.1");
    return [new di(n, e), new hi(n, e)];
  }
  function A2(t) {
    let e = t;
    return e.read !== void 0 && e.addListener !== void 0;
  }
  function E2(t) {
    let e = t;
    return e.write !== void 0 && e.addListener !== void 0;
  }
  function k2(t, e, n, i) {
    n || (n = yt.NullLogger);
    let r = A2(t) ? new Za(t) : t,
      s = E2(e) ? new Qa(e) : e;
    return yt.ConnectionStrategy.is(i) && (i = {
      connectionStrategy: i
    }), (0, yt.createMessageConnection)(r, s, n, i);
  }
});
var yh = $(gn => {
  "use strict";

  var M2 = gn && gn.__createBinding || (Object.create ? (function (t, e, n, i) {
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
    Wb = gn && gn.__exportStar || function (t, e) {
      for (var n in t) n !== "default" && !Object.prototype.hasOwnProperty.call(e, n) && M2(e, t, n);
    };
  Object.defineProperty(gn, "__esModule", {
    value: !0
  });
  gn.createProtocolConnection = D2;
  var R2 = Sh();
  Wb(Sh(), gn);
  Wb(Re(), gn);
  function D2(t, e, n, i) {
    return (0, R2.createMessageConnection)(t, e, n, i);
  }
});
var tr = $(rt => {
  "use strict";

  var P2 = rt && rt.__createBinding || (Object.create ? (function (t, e, n, i) {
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
    qb = rt && rt.__exportStar || function (t, e) {
      for (var n in t) n !== "default" && !Object.prototype.hasOwnProperty.call(e, n) && P2(e, t, n);
    };
  Object.defineProperty(rt, "__esModule", {
    value: !0
  });
  rt.ProposedFeatures = rt.NotebookDocuments = rt.TextDocuments = rt.SemanticTokensBuilder = void 0;
  var O2 = Bd();
  Object.defineProperty(rt, "SemanticTokensBuilder", {
    enumerable: !0,
    get: function () {
      return O2.SemanticTokensBuilder;
    }
  });
  qb(Re(), rt);
  var I2 = Kd();
  Object.defineProperty(rt, "TextDocuments", {
    enumerable: !0,
    get: function () {
      return I2.TextDocuments;
    }
  });
  var T2 = Xd();
  Object.defineProperty(rt, "NotebookDocuments", {
    enumerable: !0,
    get: function () {
      return T2.NotebookDocuments;
    }
  });
  qb(ih(), rt);
  var Lb;
  (function (t) {
    t.all = {
      __brand: "features"
    };
  })(Lb || (rt.ProposedFeatures = Lb = {}));
});
var Kb = $(lt => {
  "use strict";

  var Bb = lt && lt.__createBinding || (Object.create ? (function (t, e, n, i) {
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
    z2 = lt && lt.__setModuleDefault || (Object.create ? (function (t, e) {
      Object.defineProperty(t, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (t, e) {
      t.default = e;
    }),
    Vb = lt && lt.__importStar || (function () {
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
        if (e != null) for (var i = t(e), r = 0; r < i.length; r++) i[r] !== "default" && Bb(n, e, i[r]);
        return z2(n, e), n;
      };
    })(),
    Hb = lt && lt.__exportStar || function (t, e) {
      for (var n in t) n !== "default" && !Object.prototype.hasOwnProperty.call(e, n) && Bb(e, t, n);
    };
  Object.defineProperty(lt, "__esModule", {
    value: !0
  });
  lt.Files = void 0;
  lt.createConnection = q2;
  var jb = bt("node:util"),
    vh = Vb(Ps()),
    N2 = ih(),
    ss = Vb(Pb()),
    pi = yh();
  Hb(yh(), lt);
  Hb(tr(), lt);
  var $b;
  (function (t) {
    t.uriToFilePath = ss.uriToFilePath, t.resolveGlobalNodePath = ss.resolveGlobalNodePath, t.resolveGlobalYarnPath = ss.resolveGlobalYarnPath, t.resolve = ss.resolve, t.resolveModulePath = ss.resolveModulePath;
  })($b || (lt.Files = $b = {}));
  var Ub;
  function to() {
    if (Ub !== void 0) try {
      Ub.end();
    } catch {}
  }
  var nr = !1,
    Gb;
  function W2() {
    let t = "--clientProcessId";
    function e(n) {
      try {
        let i = parseInt(n);
        isNaN(i) || (Gb = setInterval(() => {
          try {
            process.kill(i, 0);
          } catch {
            to(), process.exit(nr ? 0 : 1);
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
  W2();
  var L2 = {
    initialize: t => {
      let e = t.processId;
      vh.number(e) && Gb === void 0 && setInterval(() => {
        try {
          process.kill(e, 0);
        } catch {
          process.exit(nr ? 0 : 1);
        }
      }, 3e3);
    },
    get shutdownReceived() {
      return nr;
    },
    set shutdownReceived(t) {
      nr = t;
    },
    exit: t => {
      to(), process.exit(t);
    }
  };
  function q2(t, e, n, i) {
    let r, s, a, o;
    return t !== void 0 && t.__brand === "features" && (r = t, t = e, e = n, n = i), pi.ConnectionStrategy.is(t) || pi.ConnectionOptions.is(t) ? o = t : (s = t, a = e, o = n), j2(s, a, o, r);
  }
  function j2(t, e, n, i) {
    let r = !1;
    if (!t && !e && process.argv.length > 2) {
      let o,
        l,
        c = process.argv.slice(2);
      for (let h = 0; h < c.length; h++) {
        let m = c[h];
        if (m === "--node-ipc") {
          t = new pi.IPCMessageReader(process), e = new pi.IPCMessageWriter(process);
          break;
        } else if (m === "--stdio") {
          r = !0, t = process.stdin, e = process.stdout;
          break;
        } else if (m === "--socket") {
          o = parseInt(c[h + 1]);
          break;
        } else if (m === "--pipe") {
          l = c[h + 1];
          break;
        } else {
          let w = m.split("=");
          if (w[0] === "--socket") {
            o = parseInt(w[1]);
            break;
          } else if (w[0] === "--pipe") {
            l = w[1];
            break;
          }
        }
      }
      if (o) {
        let h = (0, pi.createServerSocketTransport)(o);
        t = h[0], e = h[1];
      } else if (l) {
        let h = (0, pi.createServerPipeTransport)(l);
        t = h[0], e = h[1];
      }
    }
    let s = "Use arguments of createConnection or set command line parameters: '--node-ipc', '--stdio' or '--socket={number}'";
    if (!t) throw new Error("Connection input stream is not set. " + s);
    if (!e) throw new Error("Connection output stream is not set. " + s);
    if (vh.func(t.read) && vh.func(t.on)) {
      let o = t;
      o.on("end", () => {
        to(), process.exit(nr ? 0 : 1);
      }), o.on("close", () => {
        to(), process.exit(nr ? 0 : 1);
      });
    }
    let a = o => {
      let l = (0, pi.createProtocolConnection)(t, e, o, n);
      return r && $2(o), l;
    };
    return (0, N2.createConnection)(a, L2, i);
  }
  function $2(t) {
    function e(i) {
      return i.map(r => typeof r == "string" ? r : (0, jb.inspect)(r)).join(" ");
    }
    let n = new Map();
    console.assert = function (r, ...s) {
      if (!r) if (s.length === 0) t.error("Assertion failed");else {
        let [a, ...o] = s;
        t.error(`Assertion failed: ${a} ${e(o)}`);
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
      t.log((0, jb.inspect)(r, s));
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
function as(t, e) {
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
function Be(t, e, n, i, r) {
  return new Promise(s => {
    t.timer.setImmediate(() => {
      if (r.isCancellationRequested) {
        s(Jb());
        return;
      }
      return e().then(a => {
        if (r.isCancellationRequested) {
          s(Jb());
          return;
        } else s(a);
      }, a => {
        console.error(as(i, a)), s(n);
      });
    });
  });
}
function Jb() {
  return new no.ResponseError(no.LSPErrorCodes.RequestCancelled, "Request cancelled");
}
var no,
  io = Z(() => {
    "use strict";

    no = Ge(tr());
  });
var Yb,
  vt,
  Ft,
  ir = Z(() => {
    "use strict";

    (() => {
      "use strict";

      var t = {
          975: I => {
            function C(x) {
              if (typeof x != "string") throw new TypeError("Path must be a string. Received " + JSON.stringify(x));
            }
            function W(x, k) {
              for (var D, L = "", B = 0, j = -1, te = 0, ae = 0; ae <= x.length; ++ae) {
                if (ae < x.length) D = x.charCodeAt(ae);else {
                  if (D === 47) break;
                  D = 47;
                }
                if (D === 47) {
                  if (!(j === ae - 1 || te === 1)) if (j !== ae - 1 && te === 2) {
                    if (L.length < 2 || B !== 2 || L.charCodeAt(L.length - 1) !== 46 || L.charCodeAt(L.length - 2) !== 46) {
                      if (L.length > 2) {
                        var De = L.lastIndexOf("/");
                        if (De !== L.length - 1) {
                          De === -1 ? (L = "", B = 0) : B = (L = L.slice(0, De)).length - 1 - L.lastIndexOf("/"), j = ae, te = 0;
                          continue;
                        }
                      } else if (L.length === 2 || L.length === 1) {
                        L = "", B = 0, j = ae, te = 0;
                        continue;
                      }
                    }
                    k && (L.length > 0 ? L += "/.." : L = "..", B = 2);
                  } else L.length > 0 ? L += "/" + x.slice(j + 1, ae) : L = x.slice(j + 1, ae), B = ae - j - 1;
                  j = ae, te = 0;
                } else D === 46 && te !== -1 ? ++te : te = -1;
              }
              return L;
            }
            var N = {
              resolve: function () {
                for (var x, k = "", D = !1, L = arguments.length - 1; L >= -1 && !D; L--) {
                  var B;
                  L >= 0 ? B = arguments[L] : (x === void 0 && (x = process.cwd()), B = x), C(B), B.length !== 0 && (k = B + "/" + k, D = B.charCodeAt(0) === 47);
                }
                return k = W(k, !D), D ? k.length > 0 ? "/" + k : "/" : k.length > 0 ? k : ".";
              },
              normalize: function (x) {
                if (C(x), x.length === 0) return ".";
                var k = x.charCodeAt(0) === 47,
                  D = x.charCodeAt(x.length - 1) === 47;
                return (x = W(x, !k)).length !== 0 || k || (x = "."), x.length > 0 && D && (x += "/"), k ? "/" + x : x;
              },
              isAbsolute: function (x) {
                return C(x), x.length > 0 && x.charCodeAt(0) === 47;
              },
              join: function () {
                if (arguments.length === 0) return ".";
                for (var x, k = 0; k < arguments.length; ++k) {
                  var D = arguments[k];
                  C(D), D.length > 0 && (x === void 0 ? x = D : x += "/" + D);
                }
                return x === void 0 ? "." : N.normalize(x);
              },
              relative: function (x, k) {
                if (C(x), C(k), x === k || (x = N.resolve(x)) === (k = N.resolve(k))) return "";
                for (var D = 1; D < x.length && x.charCodeAt(D) === 47; ++D);
                for (var L = x.length, B = L - D, j = 1; j < k.length && k.charCodeAt(j) === 47; ++j);
                for (var te = k.length - j, ae = B < te ? B : te, De = -1, fe = 0; fe <= ae; ++fe) {
                  if (fe === ae) {
                    if (te > ae) {
                      if (k.charCodeAt(j + fe) === 47) return k.slice(j + fe + 1);
                      if (fe === 0) return k.slice(j + fe);
                    } else B > ae && (x.charCodeAt(D + fe) === 47 ? De = fe : fe === 0 && (De = 0));
                    break;
                  }
                  var kt = x.charCodeAt(D + fe);
                  if (kt !== k.charCodeAt(j + fe)) break;
                  kt === 47 && (De = fe);
                }
                var an = "";
                for (fe = D + De + 1; fe <= L; ++fe) fe !== L && x.charCodeAt(fe) !== 47 || (an.length === 0 ? an += ".." : an += "/..");
                return an.length > 0 ? an + k.slice(j + De) : (j += De, k.charCodeAt(j) === 47 && ++j, k.slice(j));
              },
              _makeLong: function (x) {
                return x;
              },
              dirname: function (x) {
                if (C(x), x.length === 0) return ".";
                for (var k = x.charCodeAt(0), D = k === 47, L = -1, B = !0, j = x.length - 1; j >= 1; --j) if ((k = x.charCodeAt(j)) === 47) {
                  if (!B) {
                    L = j;
                    break;
                  }
                } else B = !1;
                return L === -1 ? D ? "/" : "." : D && L === 1 ? "//" : x.slice(0, L);
              },
              basename: function (x, k) {
                if (k !== void 0 && typeof k != "string") throw new TypeError('"ext" argument must be a string');
                C(x);
                var D,
                  L = 0,
                  B = -1,
                  j = !0;
                if (k !== void 0 && k.length > 0 && k.length <= x.length) {
                  if (k.length === x.length && k === x) return "";
                  var te = k.length - 1,
                    ae = -1;
                  for (D = x.length - 1; D >= 0; --D) {
                    var De = x.charCodeAt(D);
                    if (De === 47) {
                      if (!j) {
                        L = D + 1;
                        break;
                      }
                    } else ae === -1 && (j = !1, ae = D + 1), te >= 0 && (De === k.charCodeAt(te) ? --te == -1 && (B = D) : (te = -1, B = ae));
                  }
                  return L === B ? B = ae : B === -1 && (B = x.length), x.slice(L, B);
                }
                for (D = x.length - 1; D >= 0; --D) if (x.charCodeAt(D) === 47) {
                  if (!j) {
                    L = D + 1;
                    break;
                  }
                } else B === -1 && (j = !1, B = D + 1);
                return B === -1 ? "" : x.slice(L, B);
              },
              extname: function (x) {
                C(x);
                for (var k = -1, D = 0, L = -1, B = !0, j = 0, te = x.length - 1; te >= 0; --te) {
                  var ae = x.charCodeAt(te);
                  if (ae !== 47) L === -1 && (B = !1, L = te + 1), ae === 46 ? k === -1 ? k = te : j !== 1 && (j = 1) : k !== -1 && (j = -1);else if (!B) {
                    D = te + 1;
                    break;
                  }
                }
                return k === -1 || L === -1 || j === 0 || j === 1 && k === L - 1 && k === D + 1 ? "" : x.slice(k, L);
              },
              format: function (x) {
                if (x === null || typeof x != "object") throw new TypeError('The "pathObject" argument must be of type Object. Received type ' + typeof x);
                return (function (k, D) {
                  var L = D.dir || D.root,
                    B = D.base || (D.name || "") + (D.ext || "");
                  return L ? L === D.root ? L + B : L + "/" + B : B;
                })(0, x);
              },
              parse: function (x) {
                C(x);
                var k = {
                  root: "",
                  dir: "",
                  base: "",
                  ext: "",
                  name: ""
                };
                if (x.length === 0) return k;
                var D,
                  L = x.charCodeAt(0),
                  B = L === 47;
                B ? (k.root = "/", D = 1) : D = 0;
                for (var j = -1, te = 0, ae = -1, De = !0, fe = x.length - 1, kt = 0; fe >= D; --fe) if ((L = x.charCodeAt(fe)) !== 47) ae === -1 && (De = !1, ae = fe + 1), L === 46 ? j === -1 ? j = fe : kt !== 1 && (kt = 1) : j !== -1 && (kt = -1);else if (!De) {
                  te = fe + 1;
                  break;
                }
                return j === -1 || ae === -1 || kt === 0 || kt === 1 && j === ae - 1 && j === te + 1 ? ae !== -1 && (k.base = k.name = te === 0 && B ? x.slice(1, ae) : x.slice(te, ae)) : (te === 0 && B ? (k.name = x.slice(1, j), k.base = x.slice(1, ae)) : (k.name = x.slice(te, j), k.base = x.slice(te, ae)), k.ext = x.slice(j, ae)), te > 0 ? k.dir = x.slice(0, te - 1) : B && (k.dir = "/"), k;
              },
              sep: "/",
              delimiter: ":",
              win32: null,
              posix: null
            };
            N.posix = N, I.exports = N;
          }
        },
        e = {};
      function n(I) {
        var C = e[I];
        if (C !== void 0) return C.exports;
        var W = e[I] = {
          exports: {}
        };
        return t[I](W, W.exports, n), W.exports;
      }
      n.d = (I, C) => {
        for (var W in C) n.o(C, W) && !n.o(I, W) && Object.defineProperty(I, W, {
          enumerable: !0,
          get: C[W]
        });
      }, n.o = (I, C) => Object.prototype.hasOwnProperty.call(I, C), n.r = I => {
        typeof Symbol < "u" && Symbol.toStringTag && Object.defineProperty(I, Symbol.toStringTag, {
          value: "Module"
        }), Object.defineProperty(I, "__esModule", {
          value: !0
        });
      };
      var i = {};
      let r;
      n.r(i), n.d(i, {
        URI: () => w,
        Utils: () => ht
      }), typeof process == "object" ? r = process.platform === "win32" : typeof navigator == "object" && (r = navigator.userAgent.indexOf("Windows") >= 0);
      let s = /^\w[\w\d+.-]*$/,
        a = /^\//,
        o = /^\/\//;
      function l(I, C) {
        if (!I.scheme && C) throw new Error(`[UriError]: Scheme is missing: {scheme: "", authority: "${I.authority}", path: "${I.path}", query: "${I.query}", fragment: "${I.fragment}"}`);
        if (I.scheme && !s.test(I.scheme)) throw new Error("[UriError]: Scheme contains illegal characters.");
        if (I.path) {
          if (I.authority) {
            if (!a.test(I.path)) throw new Error('[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash ("/") character');
          } else if (o.test(I.path)) throw new Error('[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters ("//")');
        }
      }
      let c = "",
        h = "/",
        m = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/;
      class w {
        static isUri(C) {
          return C instanceof w || !!C && typeof C.authority == "string" && typeof C.fragment == "string" && typeof C.path == "string" && typeof C.query == "string" && typeof C.scheme == "string" && typeof C.fsPath == "string" && typeof C.with == "function" && typeof C.toString == "function";
        }
        scheme;
        authority;
        path;
        query;
        fragment;
        constructor(C, W, N, x, k, D = !1) {
          typeof C == "object" ? (this.scheme = C.scheme || c, this.authority = C.authority || c, this.path = C.path || c, this.query = C.query || c, this.fragment = C.fragment || c) : (this.scheme = (function (L, B) {
            return L || B ? L : "file";
          })(C, D), this.authority = W || c, this.path = (function (L, B) {
            switch (L) {
              case "https":
              case "http":
              case "file":
                B ? B[0] !== h && (B = h + B) : B = h;
            }
            return B;
          })(this.scheme, N || c), this.query = x || c, this.fragment = k || c, l(this, D));
        }
        get fsPath() {
          return S(this, !1);
        }
        with(C) {
          if (!C) return this;
          let {
            scheme: W,
            authority: N,
            path: x,
            query: k,
            fragment: D
          } = C;
          return W === void 0 ? W = this.scheme : W === null && (W = c), N === void 0 ? N = this.authority : N === null && (N = c), x === void 0 ? x = this.path : x === null && (x = c), k === void 0 ? k = this.query : k === null && (k = c), D === void 0 ? D = this.fragment : D === null && (D = c), W === this.scheme && N === this.authority && x === this.path && k === this.query && D === this.fragment ? this : new O(W, N, x, k, D);
        }
        static parse(C, W = !1) {
          let N = m.exec(C);
          return N ? new O(N[2] || c, E(N[4] || c), E(N[5] || c), E(N[7] || c), E(N[9] || c), W) : new O(c, c, c, c, c);
        }
        static file(C) {
          let W = c;
          if (r && (C = C.replace(/\\/g, h)), C[0] === h && C[1] === h) {
            let N = C.indexOf(h, 2);
            N === -1 ? (W = C.substring(2), C = h) : (W = C.substring(2, N), C = C.substring(N) || h);
          }
          return new O("file", W, C, c, c);
        }
        static from(C) {
          let W = new O(C.scheme, C.authority, C.path, C.query, C.fragment);
          return l(W, !0), W;
        }
        toString(C = !1) {
          return _(this, C);
        }
        toJSON() {
          return this;
        }
        static revive(C) {
          if (C) {
            if (C instanceof w) return C;
            {
              let W = new O(C);
              return W._formatted = C.external, W._fsPath = C._sep === y ? C.fsPath : null, W;
            }
          }
          return C;
        }
      }
      let y = r ? 1 : void 0;
      class O extends w {
        _formatted = null;
        _fsPath = null;
        get fsPath() {
          return this._fsPath || (this._fsPath = S(this, !1)), this._fsPath;
        }
        toString(C = !1) {
          return C ? _(this, !0) : (this._formatted || (this._formatted = _(this, !1)), this._formatted);
        }
        toJSON() {
          let C = {
            $mid: 1
          };
          return this._fsPath && (C.fsPath = this._fsPath, C._sep = y), this._formatted && (C.external = this._formatted), this.path && (C.path = this.path), this.scheme && (C.scheme = this.scheme), this.authority && (C.authority = this.authority), this.query && (C.query = this.query), this.fragment && (C.fragment = this.fragment), C;
        }
      }
      let H = {
        58: "%3A",
        47: "%2F",
        63: "%3F",
        35: "%23",
        91: "%5B",
        93: "%5D",
        64: "%40",
        33: "%21",
        36: "%24",
        38: "%26",
        39: "%27",
        40: "%28",
        41: "%29",
        42: "%2A",
        43: "%2B",
        44: "%2C",
        59: "%3B",
        61: "%3D",
        32: "%20"
      };
      function oe(I, C, W) {
        let N,
          x = -1;
        for (let k = 0; k < I.length; k++) {
          let D = I.charCodeAt(k);
          if (D >= 97 && D <= 122 || D >= 65 && D <= 90 || D >= 48 && D <= 57 || D === 45 || D === 46 || D === 95 || D === 126 || C && D === 47 || W && D === 91 || W && D === 93 || W && D === 58) x !== -1 && (N += encodeURIComponent(I.substring(x, k)), x = -1), N !== void 0 && (N += I.charAt(k));else {
            N === void 0 && (N = I.substr(0, k));
            let L = H[D];
            L !== void 0 ? (x !== -1 && (N += encodeURIComponent(I.substring(x, k)), x = -1), N += L) : x === -1 && (x = k);
          }
        }
        return x !== -1 && (N += encodeURIComponent(I.substring(x))), N !== void 0 ? N : I;
      }
      function X(I) {
        let C;
        for (let W = 0; W < I.length; W++) {
          let N = I.charCodeAt(W);
          N === 35 || N === 63 ? (C === void 0 && (C = I.substr(0, W)), C += H[N]) : C !== void 0 && (C += I[W]);
        }
        return C !== void 0 ? C : I;
      }
      function S(I, C) {
        let W;
        return W = I.authority && I.path.length > 1 && I.scheme === "file" ? `//${I.authority}${I.path}` : I.path.charCodeAt(0) === 47 && (I.path.charCodeAt(1) >= 65 && I.path.charCodeAt(1) <= 90 || I.path.charCodeAt(1) >= 97 && I.path.charCodeAt(1) <= 122) && I.path.charCodeAt(2) === 58 ? C ? I.path.substr(1) : I.path[1].toLowerCase() + I.path.substr(2) : I.path, r && (W = W.replace(/\//g, "\\")), W;
      }
      function _(I, C) {
        let W = C ? X : oe,
          N = "",
          {
            scheme: x,
            authority: k,
            path: D,
            query: L,
            fragment: B
          } = I;
        if (x && (N += x, N += ":"), (k || x === "file") && (N += h, N += h), k) {
          let j = k.indexOf("@");
          if (j !== -1) {
            let te = k.substr(0, j);
            k = k.substr(j + 1), j = te.lastIndexOf(":"), j === -1 ? N += W(te, !1, !1) : (N += W(te.substr(0, j), !1, !1), N += ":", N += W(te.substr(j + 1), !1, !0)), N += "@";
          }
          k = k.toLowerCase(), j = k.lastIndexOf(":"), j === -1 ? N += W(k, !1, !0) : (N += W(k.substr(0, j), !1, !0), N += k.substr(j));
        }
        if (D) {
          if (D.length >= 3 && D.charCodeAt(0) === 47 && D.charCodeAt(2) === 58) {
            let j = D.charCodeAt(1);
            j >= 65 && j <= 90 && (D = `/${String.fromCharCode(j + 32)}:${D.substr(3)}`);
          } else if (D.length >= 2 && D.charCodeAt(1) === 58) {
            let j = D.charCodeAt(0);
            j >= 65 && j <= 90 && (D = `${String.fromCharCode(j + 32)}:${D.substr(2)}`);
          }
          N += W(D, !0, !1);
        }
        return L && (N += "?", N += W(L, !1, !1)), B && (N += "#", N += C ? B : oe(B, !1, !1)), N;
      }
      function b(I) {
        try {
          return decodeURIComponent(I);
        } catch {
          return I.length > 3 ? I.substr(0, 3) + b(I.substr(3)) : I;
        }
      }
      let R = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
      function E(I) {
        return I.match(R) ? I.replace(R, C => b(C)) : I;
      }
      var U = n(975);
      let se = U.posix || U,
        Ne = "/";
      var ht;
      (function (I) {
        I.joinPath = function (C, ...W) {
          return C.with({
            path: se.join(C.path, ...W)
          });
        }, I.resolvePath = function (C, ...W) {
          let N = C.path,
            x = !1;
          N[0] !== Ne && (N = Ne + N, x = !0);
          let k = se.resolve(N, ...W);
          return x && k[0] === Ne && !C.authority && (k = k.substring(1)), C.with({
            path: k
          });
        }, I.dirname = function (C) {
          if (C.path.length === 0 || C.path === Ne) return C;
          let W = se.dirname(C.path);
          return W.length === 1 && W.charCodeAt(0) === 46 && (W = ""), C.with({
            path: W
          });
        }, I.basename = function (C) {
          return se.basename(C.path);
        }, I.extname = function (C) {
          return se.extname(C.path);
        };
      })(ht || (ht = {})), Yb = i;
    })();
    ({
      URI: vt,
      Utils: Ft
    } = Yb);
  });