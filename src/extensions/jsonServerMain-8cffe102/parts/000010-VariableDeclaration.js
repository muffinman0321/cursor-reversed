var Jc = B(ie => {
  "use strict";

  var Lp = ie && ie.__createBinding || (Object.create ? (function (e, t, n, r) {
      r === void 0 && (r = n);
      var i = Object.getOwnPropertyDescriptor(t, n);
      (!i || ("get" in i ? !t.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return t[n];
        }
      }), Object.defineProperty(e, r, i);
    }) : (function (e, t, n, r) {
      r === void 0 && (r = n), e[r] = t[n];
    })),
    Ob = ie && ie.__setModuleDefault || (Object.create ? (function (e, t) {
      Object.defineProperty(e, "default", {
        enumerable: !0,
        value: t
      });
    }) : function (e, t) {
      e.default = t;
    }),
    zc = ie && ie.__importStar || (function () {
      var e = function (t) {
        return e = Object.getOwnPropertyNames || function (n) {
          var r = [];
          for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && (r[r.length] = i);
          return r;
        }, e(t);
      };
      return function (t) {
        if (t && t.__esModule) return t;
        var n = {};
        if (t != null) for (var r = e(t), i = 0; i < r.length; i++) r[i] !== "default" && Lp(n, t, r[i]);
        return Ob(n, t), n;
      };
    })(),
    Rb = ie && ie.__exportStar || function (e, t) {
      for (var n in e) n !== "default" && !Object.prototype.hasOwnProperty.call(t, n) && Lp(t, e, n);
    },
    Mb = ie && ie.__importDefault || function (e) {
      return e && e.__esModule ? e : {
        default: e
      };
    };
  Object.defineProperty(ie, "__esModule", {
    value: !0
  });
  ie.StreamMessageWriter = ie.StreamMessageReader = ie.SocketMessageWriter = ie.SocketMessageReader = ie.PortMessageWriter = ie.PortMessageReader = ie.IPCMessageWriter = ie.IPCMessageReader = void 0;
  ie.generateRandomPipeName = qb;
  ie.createClientPipeTransport = Ib;
  ie.createServerPipeTransport = Lb;
  ie.createClientSocketTransport = Fb;
  ie.createServerSocketTransport = $b;
  ie.createMessageConnection = Ub;
  var Ir = Mb(qp());
  Ir.default.install();
  var Nb = zc(ge("path")),
    Cb = zc(ge("os")),
    jb = zc(ge("fs")),
    Ip = ge("crypto"),
    So = ge("net"),
    it = jt();
  Rb(jt(), ie);
  var Wc = class extends it.AbstractMessageReader {
    process;
    constructor(t) {
      super(), this.process = t;
      let n = this.process;
      n.on("error", r => this.fireError(r)), n.on("close", () => this.fireClose());
    }
    listen(t) {
      return this.process.on("message", t), it.Disposable.create(() => this.process.off("message", t));
    }
  };
  ie.IPCMessageReader = Wc;
  var Uc = class extends it.AbstractMessageWriter {
    process;
    errorCount;
    constructor(t) {
      super(), this.process = t, this.errorCount = 0;
      let n = this.process;
      n.on("error", r => this.fireError(r)), n.on("close", () => this.fireClose);
    }
    write(t) {
      try {
        return typeof this.process.send == "function" && this.process.send(t, void 0, void 0, n => {
          n ? (this.errorCount++, this.handleError(n, t)) : this.errorCount = 0;
        }), Promise.resolve();
      } catch (n) {
        return this.handleError(n, t), Promise.reject(n);
      }
    }
    handleError(t, n) {
      this.errorCount++, this.fireError(t, n, this.errorCount);
    }
    end() {}
  };
  ie.IPCMessageWriter = Uc;
  var Hc = class extends it.AbstractMessageReader {
    onData;
    constructor(t) {
      super(), this.onData = new it.Emitter(), t.on("close", () => this.fireClose), t.on("error", n => this.fireError(n)), t.on("message", n => {
        this.onData.fire(n);
      });
    }
    listen(t) {
      return this.onData.event(t);
    }
  };
  ie.PortMessageReader = Hc;
  var Bc = class extends it.AbstractMessageWriter {
    port;
    errorCount;
    constructor(t) {
      super(), this.port = t, this.errorCount = 0, t.on("close", () => this.fireClose()), t.on("error", n => this.fireError(n));
    }
    write(t) {
      try {
        return this.port.postMessage(t), Promise.resolve();
      } catch (n) {
        return this.handleError(n, t), Promise.reject(n);
      }
    }
    handleError(t, n) {
      this.errorCount++, this.fireError(t, n, this.errorCount);
    }
    end() {}
  };
  ie.PortMessageWriter = Bc;
  var bn = class extends it.ReadableStreamMessageReader {
    constructor(t, n = "utf-8") {
      super((0, Ir.default)().stream.asReadableStream(t), n);
    }
  };
  ie.SocketMessageReader = bn;
  var vn = class extends it.WriteableStreamMessageWriter {
    socket;
    constructor(t, n) {
      super((0, Ir.default)().stream.asWritableStream(t), n), this.socket = t;
    }
    dispose() {
      super.dispose(), this.socket.destroy();
    }
  };
  ie.SocketMessageWriter = vn;
  var wo = class extends it.ReadableStreamMessageReader {
    constructor(t, n) {
      super((0, Ir.default)().stream.asReadableStream(t), n);
    }
  };
  ie.StreamMessageReader = wo;
  var Do = class extends it.WriteableStreamMessageWriter {
    constructor(t, n) {
      super((0, Ir.default)().stream.asWritableStream(t), n);
    }
  };
  ie.StreamMessageWriter = Do;
  var Eb = process.env.XDG_RUNTIME_DIR,
    Ab = new Map([["linux", 107], ["darwin", 102]]);
  function qb() {
    if (process.platform === "win32") return `\\\\.\\pipe\\lsp-${(0, Ip.randomBytes)(16).toString("hex")}-sock`;
    let e = 32,
      t = 10,
      n = jb.realpathSync(Eb ?? Cb.tmpdir()),
      r = Ab.get(process.platform);
    if (r !== void 0 && (e = Math.min(r - n.length - t, e)), e < 16) throw new Error(`Unable to generate a random pipe name with ${e} characters.`);
    let i = (0, Ip.randomBytes)(Math.floor(e / 2)).toString("hex");
    return Nb.join(n, `lsp-${i}.sock`);
  }
  function Ib(e, t = "utf-8") {
    let n,
      r = new Promise((i, o) => {
        n = i;
      });
    return new Promise((i, o) => {
      let s = (0, So.createServer)(a => {
        s.close(), n([new bn(a, t), new vn(a, t)]);
      });
      s.on("error", o), s.listen(e, () => {
        s.removeListener("error", o), i({
          onConnected: () => r
        });
      });
    });
  }
  function Lb(e, t = "utf-8") {
    let n = (0, So.createConnection)(e);
    return [new bn(n, t), new vn(n, t)];
  }
  function Fb(e, t = "utf-8") {
    let n,
      r = new Promise((i, o) => {
        n = i;
      });
    return new Promise((i, o) => {
      let s = (0, So.createServer)(a => {
        s.close(), n([new bn(a, t), new vn(a, t)]);
      });
      s.on("error", o), s.listen(e, "127.0.0.1", () => {
        s.removeListener("error", o), i({
          onConnected: () => r
        });
      });
    });
  }
  function $b(e, t = "utf-8") {
    let n = (0, So.createConnection)(e, "127.0.0.1");
    return [new bn(n, t), new vn(n, t)];
  }
  function Vb(e) {
    let t = e;
    return t.read !== void 0 && t.addListener !== void 0;
  }
  function Wb(e) {
    let t = e;
    return t.write !== void 0 && t.addListener !== void 0;
  }
  function Ub(e, t, n, r) {
    n || (n = it.NullLogger);
    let i = Vb(e) ? new wo(e) : e,
      o = Wb(t) ? new Do(t) : t;
    return it.ConnectionStrategy.is(r) && (r = {
      connectionStrategy: r
    }), (0, it.createMessageConnection)(i, o, n, r);
  }
});
var Gc = B(Vt => {
  "use strict";

  var Hb = Vt && Vt.__createBinding || (Object.create ? (function (e, t, n, r) {
      r === void 0 && (r = n);
      var i = Object.getOwnPropertyDescriptor(t, n);
      (!i || ("get" in i ? !t.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return t[n];
        }
      }), Object.defineProperty(e, r, i);
    }) : (function (e, t, n, r) {
      r === void 0 && (r = n), e[r] = t[n];
    })),
    Fp = Vt && Vt.__exportStar || function (e, t) {
      for (var n in e) n !== "default" && !Object.prototype.hasOwnProperty.call(t, n) && Hb(t, e, n);
    };
  Object.defineProperty(Vt, "__esModule", {
    value: !0
  });
  Vt.createProtocolConnection = zb;
  var Bb = Jc();
  Fp(Jc(), Vt);
  Fp(De(), Vt);
  function zb(e, t, n, r) {
    return (0, Bb.createMessageConnection)(e, t, n, r);
  }
});
var Lr = B(Be => {
  "use strict";

  var Jb = Be && Be.__createBinding || (Object.create ? (function (e, t, n, r) {
      r === void 0 && (r = n);
      var i = Object.getOwnPropertyDescriptor(t, n);
      (!i || ("get" in i ? !t.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return t[n];
        }
      }), Object.defineProperty(e, r, i);
    }) : (function (e, t, n, r) {
      r === void 0 && (r = n), e[r] = t[n];
    })),
    Vp = Be && Be.__exportStar || function (e, t) {
      for (var n in e) n !== "default" && !Object.prototype.hasOwnProperty.call(t, n) && Jb(t, e, n);
    };
  Object.defineProperty(Be, "__esModule", {
    value: !0
  });
  Be.ProposedFeatures = Be.NotebookDocuments = Be.TextDocuments = Be.SemanticTokensBuilder = void 0;
  var Gb = yc();
  Object.defineProperty(Be, "SemanticTokensBuilder", {
    enumerable: !0,
    get: function () {
      return Gb.SemanticTokensBuilder;
    }
  });
  Vp(De(), Be);
  var Xb = wc();
  Object.defineProperty(Be, "TextDocuments", {
    enumerable: !0,
    get: function () {
      return Xb.TextDocuments;
    }
  });
  var Zb = Pc();
  Object.defineProperty(Be, "NotebookDocuments", {
    enumerable: !0,
    get: function () {
      return Zb.NotebookDocuments;
    }
  });
  Vp(Mc(), Be);
  var $p;
  (function (e) {
    e.all = {
      __brand: "features"
    };
  })($p || (Be.ProposedFeatures = $p = {}));
});
var Xp = B(Ge => {
  "use strict";

  var Bp = Ge && Ge.__createBinding || (Object.create ? (function (e, t, n, r) {
      r === void 0 && (r = n);
      var i = Object.getOwnPropertyDescriptor(t, n);
      (!i || ("get" in i ? !t.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return t[n];
        }
      }), Object.defineProperty(e, r, i);
    }) : (function (e, t, n, r) {
      r === void 0 && (r = n), e[r] = t[n];
    })),
    Qb = Ge && Ge.__setModuleDefault || (Object.create ? (function (e, t) {
      Object.defineProperty(e, "default", {
        enumerable: !0,
        value: t
      });
    }) : function (e, t) {
      e.default = t;
    }),
    zp = Ge && Ge.__importStar || (function () {
      var e = function (t) {
        return e = Object.getOwnPropertyNames || function (n) {
          var r = [];
          for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && (r[r.length] = i);
          return r;
        }, e(t);
      };
      return function (t) {
        if (t && t.__esModule) return t;
        var n = {};
        if (t != null) for (var r = e(t), i = 0; i < r.length; i++) r[i] !== "default" && Bp(n, t, r[i]);
        return Qb(n, t), n;
      };
    })(),
    Jp = Ge && Ge.__exportStar || function (e, t) {
      for (var n in e) n !== "default" && !Object.prototype.hasOwnProperty.call(t, n) && Bp(t, e, n);
    };
  Object.defineProperty(Ge, "__esModule", {
    value: !0
  });
  Ge.Files = void 0;
  Ge.createConnection = tv;
  var Wp = ge("node:util"),
    Xc = zp(Qr()),
    Yb = Mc(),
    Fr = zp(jp()),
    _n = Gc();
  Jp(Gc(), Ge);
  Jp(Lr(), Ge);
  var Up;
  (function (e) {
    e.uriToFilePath = Fr.uriToFilePath, e.resolveGlobalNodePath = Fr.resolveGlobalNodePath, e.resolveGlobalYarnPath = Fr.resolveGlobalYarnPath, e.resolve = Fr.resolve, e.resolveModulePath = Fr.resolveModulePath;
  })(Up || (Ge.Files = Up = {}));
  var Hp;
  function Po() {
    if (Hp !== void 0) try {
      Hp.end();
    } catch {}
  }
  var rr = !1,
    Gp;
  function Kb() {
    let e = "--clientProcessId";
    function t(n) {
      try {
        let r = parseInt(n);
        isNaN(r) || (Gp = setInterval(() => {
          try {
            process.kill(r, 0);
          } catch {
            Po(), process.exit(rr ? 0 : 1);
          }
        }, 3e3));
      } catch {}
    }
    for (let n = 2; n < process.argv.length; n++) {
      let r = process.argv[n];
      if (r === e && n + 1 < process.argv.length) {
        t(process.argv[n + 1]);
        return;
      } else {
        let i = r.split("=");
        i[0] === e && t(i[1]);
      }
    }
  }
  Kb();
  var ev = {
    initialize: e => {
      let t = e.processId;
      Xc.number(t) && Gp === void 0 && setInterval(() => {
        try {
          process.kill(t, 0);
        } catch {
          process.exit(rr ? 0 : 1);
        }
      }, 3e3);
    },
    get shutdownReceived() {
      return rr;
    },
    set shutdownReceived(e) {
      rr = e;
    },
    exit: e => {
      Po(), process.exit(e);
    }
  };
  function tv(e, t, n, r) {
    let i, o, s, a;
    return e !== void 0 && e.__brand === "features" && (i = e, e = t, t = n, n = r), _n.ConnectionStrategy.is(e) || _n.ConnectionOptions.is(e) ? a = e : (o = e, s = t, a = n), nv(o, s, a, i);
  }
  function nv(e, t, n, r) {
    let i = !1;
    if (!e && !t && process.argv.length > 2) {
      let a,
        p,
        c = process.argv.slice(2);
      for (let l = 0; l < c.length; l++) {
        let x = c[l];
        if (x === "--node-ipc") {
          e = new _n.IPCMessageReader(process), t = new _n.IPCMessageWriter(process);
          break;
        } else if (x === "--stdio") {
          i = !0, e = process.stdin, t = process.stdout;
          break;
        } else if (x === "--socket") {
          a = parseInt(c[l + 1]);
          break;
        } else if (x === "--pipe") {
          p = c[l + 1];
          break;
        } else {
          let f = x.split("=");
          if (f[0] === "--socket") {
            a = parseInt(f[1]);
            break;
          } else if (f[0] === "--pipe") {
            p = f[1];
            break;
          }
        }
      }
      if (a) {
        let l = (0, _n.createServerSocketTransport)(a);
        e = l[0], t = l[1];
      } else if (p) {
        let l = (0, _n.createServerPipeTransport)(p);
        e = l[0], t = l[1];
      }
    }
    let o = "Use arguments of createConnection or set command line parameters: '--node-ipc', '--stdio' or '--socket={number}'";
    if (!e) throw new Error("Connection input stream is not set. " + o);
    if (!t) throw new Error("Connection output stream is not set. " + o);
    if (Xc.func(e.read) && Xc.func(e.on)) {
      let a = e;
      a.on("end", () => {
        Po(), process.exit(rr ? 0 : 1);
      }), a.on("close", () => {
        Po(), process.exit(rr ? 0 : 1);
      });
    }
    let s = a => {
      let p = (0, _n.createProtocolConnection)(e, t, a, n);
      return i && rv(a), p;
    };
    return (0, Yb.createConnection)(s, ev, r);
  }
  function rv(e) {
    function t(r) {
      return r.map(i => typeof i == "string" ? i : (0, Wp.inspect)(i)).join(" ");
    }
    let n = new Map();
    console.assert = function (i, ...o) {
      if (!i) if (o.length === 0) e.error("Assertion failed");else {
        let [s, ...a] = o;
        e.error(`Assertion failed: ${s} ${t(a)}`);
      }
    }, console.count = function (i = "default") {
      let o = String(i),
        s = n.get(o) ?? 0;
      s += 1, n.set(o, s), e.log(`${o}: ${o}`);
    }, console.countReset = function (i) {
      i === void 0 ? n.clear() : n.delete(String(i));
    }, console.debug = function (...i) {
      e.log(t(i));
    }, console.dir = function (i, o) {
      e.log((0, Wp.inspect)(i, o));
    }, console.log = function (...i) {
      e.log(t(i));
    }, console.error = function (...i) {
      e.error(t(i));
    }, console.trace = function (...i) {
      let o = new Error().stack.replace(/(.+\n){2}/, ""),
        s = "Trace";
      i.length !== 0 && (s += `: ${t(i)}`), e.log(`${s}
${o}`);
    }, console.warn = function (...i) {
      e.warn(t(i));
    };
  }
});
function ir(e, t) {
  if (t instanceof Error) {
    let n = t;
    return `${e}: ${n.message}
${n.stack}`;
  } else {
    if (typeof t == "string") return `${e}: ${t}`;
    if (t) return `${e}: ${t.toString()}`;
  }
  return e;
}
function an(e, t, n, r, i) {
  return new Promise(o => {
    e.timer.setImmediate(() => {
      if (i.isCancellationRequested) {
        o(xo());
        return;
      }
      return t().then(s => {
        if (i.isCancellationRequested) {
          o(xo());
          return;
        } else o(s);
      }, s => {
        console.error(ir(r, s)), o(n);
      });
    });
  });
}
function wn(e, t, n, r, i) {
  return new Promise(o => {
    e.timer.setImmediate(() => {
      if (i.isCancellationRequested) o(xo());else try {
        let s = t();
        if (i.isCancellationRequested) {
          o(xo());
          return;
        } else o(s);
      } catch (s) {
        console.error(ir(r, s)), o(n);
      }
    });
  });
}
function xo() {
  return console.log("cancelled"), new To.ResponseError(To.LSPErrorCodes.RequestCancelled, "Request cancelled");
}
var To,
  ko = re(() => {
    "use strict";

    To = Xe(Lr());
  });
function Qp(e, t, n, r) {
  let i = {},
    s = [];
  e.onDidChangeContent(c => {
    p(c.document);
  }, void 0, s), e.onDidClose(c => {
    a(c.document), t.sendDiagnostics({
      uri: c.document.uri,
      diagnostics: []
    });
  }, void 0, s);
  function a(c) {
    let l = i[c.uri];
    l && (l.dispose(), delete i[c.uri]);
  }
  function p(c) {
    a(c);
    let l = i[c.uri] = n.timer.setTimeout(async () => {
      if (l === i[c.uri]) try {
        let x = await r(c);
        l === i[c.uri] && t.sendDiagnostics({
          uri: c.uri,
          diagnostics: x
        }), delete i[c.uri];
      } catch (x) {
        t.console.error(ir(`Error while validating ${c.uri}`, x));
      }
    }, 500);
  }
  return {
    requestRefresh: () => {
      e.all().forEach(p);
    },
    dispose: () => {
      s.forEach(l => l.dispose()), s.length = 0;
      let c = Object.keys(i);
      for (let l of c) i[l].dispose(), delete i[l];
    }
  };
}
function Yp(e, t, n, r) {
  function i(a) {
    return {
      kind: Zp.DocumentDiagnosticReportKind.Full,
      items: a
    };
  }
  let o = t.languages.diagnostics.on(async (a, p) => an(n, async () => {
    let c = e.get(a.textDocument.uri);
    return i(c ? await r(c) : []);
  }, i([]), `Error while computing diagnostics for ${a.textDocument.uri}`, p));
  function s() {
    t.languages.diagnostics.refresh();
  }
  return {
    requestRefresh: s,
    dispose: () => {
      o.dispose();
    }
  };
}
var Zp,
  Kp = re(() => {
    "use strict";

    Zp = Xe(Lr());
    ko();
  });
function sr(e, t = !1) {
  let n = e.length,
    r = 0,
    i = "",
    o = 0,
    s = 16,
    a = 0,
    p = 0,
    c = 0,
    l = 0,
    x = 0;
  function f(u, v) {
    let D = 0,
      h = 0;
    for (; D < u || !v;) {
      let d = e.charCodeAt(r);
      if (d >= 48 && d <= 57) h = h * 16 + d - 48;else if (d >= 65 && d <= 70) h = h * 16 + d - 65 + 10;else if (d >= 97 && d <= 102) h = h * 16 + d - 97 + 10;else break;
      r++, D++;
    }
    return D < u && (h = -1), h;
  }
  function _(u) {
    r = u, i = "", o = 0, s = 16, x = 0;
  }
  function y() {
    let u = r;
    if (e.charCodeAt(r) === 48) r++;else for (r++; r < e.length && or(e.charCodeAt(r));) r++;
    if (r < e.length && e.charCodeAt(r) === 46) if (r++, r < e.length && or(e.charCodeAt(r))) for (r++; r < e.length && or(e.charCodeAt(r));) r++;else return x = 3, e.substring(u, r);
    let v = r;
    if (r < e.length && (e.charCodeAt(r) === 69 || e.charCodeAt(r) === 101)) if (r++, (r < e.length && e.charCodeAt(r) === 43 || e.charCodeAt(r) === 45) && r++, r < e.length && or(e.charCodeAt(r))) {
      for (r++; r < e.length && or(e.charCodeAt(r));) r++;
      v = r;
    } else x = 3;
    return e.substring(u, v);
  }
  function w() {
    let u = "",
      v = r;
    for (;;) {
      if (r >= n) {
        u += e.substring(v, r), x = 2;
        break;
      }
      let D = e.charCodeAt(r);
      if (D === 34) {
        u += e.substring(v, r), r++;
        break;
      }
      if (D === 92) {
        if (u += e.substring(v, r), r++, r >= n) {
          x = 2;
          break;
        }
        switch (e.charCodeAt(r++)) {
          case 34:
            u += '"';
            break;
          case 92:
            u += "\\";
            break;
          case 47:
            u += "/";
            break;
          case 98:
            u += "\b";
            break;
          case 102:
            u += "\f";
            break;
          case 110:
            u += `
`;
            break;
          case 114:
            u += "\r";
            break;
          case 116:
            u += "	";
            break;
          case 117:
            let d = f(4, !0);
            d >= 0 ? u += String.fromCharCode(d) : x = 4;
            break;
          default:
            x = 5;
        }
        v = r;
        continue;
      }
      if (D >= 0 && D <= 31) if ($r(D)) {
        u += e.substring(v, r), x = 2;
        break;
      } else x = 6;
      r++;
    }
    return u;
  }
  function S() {
    if (i = "", x = 0, o = r, p = a, l = c, r >= n) return o = n, s = 17;
    let u = e.charCodeAt(r);
    if (Zc(u)) {
      do r++, i += String.fromCharCode(u), u = e.charCodeAt(r); while (Zc(u));
      return s = 15;
    }
    if ($r(u)) return r++, i += String.fromCharCode(u), u === 13 && e.charCodeAt(r) === 10 && (r++, i += `
`), a++, c = r, s = 14;
    switch (u) {
      case 123:
        return r++, s = 1;
      case 125:
        return r++, s = 2;
      case 91:
        return r++, s = 3;
      case 93:
        return r++, s = 4;
      case 58:
        return r++, s = 6;
      case 44:
        return r++, s = 5;
      case 34:
        return r++, i = w(), s = 10;
      case 47:
        let v = r - 1;
        if (e.charCodeAt(r + 1) === 47) {
          for (r += 2; r < n && !$r(e.charCodeAt(r));) r++;
          return i = e.substring(v, r), s = 12;
        }
        if (e.charCodeAt(r + 1) === 42) {
          r += 2;
          let D = n - 1,
            h = !1;
          for (; r < D;) {
            let d = e.charCodeAt(r);
            if (d === 42 && e.charCodeAt(r + 1) === 47) {
              r += 2, h = !0;
              break;
            }
            r++, $r(d) && (d === 13 && e.charCodeAt(r) === 10 && r++, a++, c = r);
          }
          return h || (r++, x = 1), i = e.substring(v, r), s = 13;
        }
        return i += String.fromCharCode(u), r++, s = 16;
      case 45:
        if (i += String.fromCharCode(u), r++, r === n || !or(e.charCodeAt(r))) return s = 16;
      case 48:
      case 49:
      case 50:
      case 51:
      case 52:
      case 53:
      case 54:
      case 55:
      case 56:
      case 57:
        return i += y(), s = 11;
      default:
        for (; r < n && T(u);) r++, u = e.charCodeAt(r);
        if (o !== r) {
          switch (i = e.substring(o, r), i) {
            case "true":
              return s = 8;
            case "false":
              return s = 9;
            case "null":
              return s = 7;
          }
          return s = 16;
        }
        return i += String.fromCharCode(u), r++, s = 16;
    }
  }
  function T(u) {
    if (Zc(u) || $r(u)) return !1;
    switch (u) {
      case 125:
      case 93:
      case 123:
      case 91:
      case 34:
      case 58:
      case 44:
      case 47:
        return !1;
    }
    return !0;
  }
  function m() {
    let u;
    do u = S(); while (u >= 12 && u <= 15);
    return u;
  }
  return {
    setPosition: _,
    getPosition: () => r,
    scan: t ? m : S,
    getToken: () => s,
    getTokenValue: () => i,
    getTokenOffset: () => o,
    getTokenLength: () => r - o,
    getTokenStartLine: () => p,
    getTokenStartCharacter: () => o - l,
    getTokenError: () => x
  };
}
function Zc(e) {
  return e === 32 || e === 9;
}
function $r(e) {
  return e === 10 || e === 13;
}
function or(e) {
  return e >= 48 && e <= 57;
}
var eh,
  Oo = re(() => {
    "use strict";

    (function (e) {
      e[e.lineFeed = 10] = "lineFeed", e[e.carriageReturn = 13] = "carriageReturn", e[e.space = 32] = "space", e[e._0 = 48] = "_0", e[e._1 = 49] = "_1", e[e._2 = 50] = "_2", e[e._3 = 51] = "_3", e[e._4 = 52] = "_4", e[e._5 = 53] = "_5", e[e._6 = 54] = "_6", e[e._7 = 55] = "_7", e[e._8 = 56] = "_8", e[e._9 = 57] = "_9", e[e.a = 97] = "a", e[e.b = 98] = "b", e[e.c = 99] = "c", e[e.d = 100] = "d", e[e.e = 101] = "e", e[e.f = 102] = "f", e[e.g = 103] = "g", e[e.h = 104] = "h", e[e.i = 105] = "i", e[e.j = 106] = "j", e[e.k = 107] = "k", e[e.l = 108] = "l", e[e.m = 109] = "m", e[e.n = 110] = "n", e[e.o = 111] = "o", e[e.p = 112] = "p", e[e.q = 113] = "q", e[e.r = 114] = "r", e[e.s = 115] = "s", e[e.t = 116] = "t", e[e.u = 117] = "u", e[e.v = 118] = "v", e[e.w = 119] = "w", e[e.x = 120] = "x", e[e.y = 121] = "y", e[e.z = 122] = "z", e[e.A = 65] = "A", e[e.B = 66] = "B", e[e.C = 67] = "C", e[e.D = 68] = "D", e[e.E = 69] = "E", e[e.F = 70] = "F", e[e.G = 71] = "G", e[e.H = 72] = "H", e[e.I = 73] = "I", e[e.J = 74] = "J", e[e.K = 75] = "K", e[e.L = 76] = "L", e[e.M = 77] = "M", e[e.N = 78] = "N", e[e.O = 79] = "O", e[e.P = 80] = "P", e[e.Q = 81] = "Q", e[e.R = 82] = "R", e[e.S = 83] = "S", e[e.T = 84] = "T", e[e.U = 85] = "U", e[e.V = 86] = "V", e[e.W = 87] = "W", e[e.X = 88] = "X", e[e.Y = 89] = "Y", e[e.Z = 90] = "Z", e[e.asterisk = 42] = "asterisk", e[e.backslash = 92] = "backslash", e[e.closeBrace = 125] = "closeBrace", e[e.closeBracket = 93] = "closeBracket", e[e.colon = 58] = "colon", e[e.comma = 44] = "comma", e[e.dot = 46] = "dot", e[e.doubleQuote = 34] = "doubleQuote", e[e.minus = 45] = "minus", e[e.openBrace = 123] = "openBrace", e[e.openBracket = 91] = "openBracket", e[e.plus = 43] = "plus", e[e.slash = 47] = "slash", e[e.formFeed = 12] = "formFeed", e[e.tab = 9] = "tab";
    })(eh || (eh = {}));
  });
var ot,
  ar,
  Qc,
  th,
  nh = re(() => {
    "use strict";

    ot = new Array(20).fill(0).map((e, t) => " ".repeat(t)), ar = 200, Qc = {
      " ": {
        "\n": new Array(ar).fill(0).map((e, t) => `
` + " ".repeat(t)),
        "\r": new Array(ar).fill(0).map((e, t) => "\r" + " ".repeat(t)),
        "\r\n": new Array(ar).fill(0).map((e, t) => `\r
` + " ".repeat(t))
      },
      "	": {
        "\n": new Array(ar).fill(0).map((e, t) => `
` + "	".repeat(t)),
        "\r": new Array(ar).fill(0).map((e, t) => "\r" + "	".repeat(t)),
        "\r\n": new Array(ar).fill(0).map((e, t) => `\r
` + "	".repeat(t))
      }
    }, th = [`
`, "\r", `\r
`];
  });
function Kc(e, t, n) {
  let r, i, o, s, a;
  if (t) {
    for (s = t.offset, a = s + t.length, o = s; o > 0 && !Yc(e, o - 1);) o--;
    let D = a;
    for (; D < e.length && !Yc(e, D);) D++;
    i = e.substring(o, D), r = ov(i, n);
  } else i = e, r = 0, o = 0, s = 0, a = e.length;
  let p = sv(n, e),
    c = th.includes(p),
    l = 0,
    x = 0,
    f;
  n.insertSpaces ? f = ot[n.tabSize || 4] ?? cr(ot[1], n.tabSize || 4) : f = "	";
  let _ = f === "	" ? "	" : " ",
    y = sr(i, !1),
    w = !1;
  function S() {
    if (l > 1) return cr(p, l) + cr(f, r + x);
    let D = f.length * (r + x);
    return !c || D > Qc[_][p].length ? p + cr(f, r + x) : D <= 0 ? p : Qc[_][p][D];
  }
  function T() {
    let D = y.scan();
    for (l = 0; D === 15 || D === 14;) D === 14 && n.keepLines ? l += 1 : D === 14 && (l = 1), D = y.scan();
    return w = D === 16 || y.getTokenError() !== 0, D;
  }
  let m = [];
  function u(D, h, d) {
    !w && (!t || h < a && d > s) && e.substring(h, d) !== D && m.push({
      offset: h,
      length: d - h,
      content: D
    });
  }
  let v = T();
  if (n.keepLines && l > 0 && u(cr(p, l), 0, 0), v !== 17) {
    let D = y.getTokenOffset() + o,
      h = f.length * r < 20 && n.insertSpaces ? ot[f.length * r] : cr(f, r);
    u(h, o, D);
  }
  for (; v !== 17;) {
    let D = y.getTokenOffset() + y.getTokenLength() + o,
      h = T(),
      d = "",
      R = !1;
    for (; l === 0 && (h === 12 || h === 13);) {
      let O = y.getTokenOffset() + o;
      u(ot[1], D, O), D = y.getTokenOffset() + y.getTokenLength() + o, R = h === 12, d = R ? S() : "", h = T();
    }
    if (h === 2) v !== 1 && x--, n.keepLines && l > 0 || !n.keepLines && v !== 1 ? d = S() : n.keepLines && (d = ot[1]);else if (h === 4) v !== 3 && x--, n.keepLines && l > 0 || !n.keepLines && v !== 3 ? d = S() : n.keepLines && (d = ot[1]);else {
      switch (v) {
        case 3:
        case 1:
          x++, n.keepLines && l > 0 || !n.keepLines ? d = S() : d = ot[1];
          break;
        case 5:
          n.keepLines && l > 0 || !n.keepLines ? d = S() : d = ot[1];
          break;
        case 12:
          d = S();
          break;
        case 13:
          l > 0 ? d = S() : R || (d = ot[1]);
          break;
        case 6:
          n.keepLines && l > 0 ? d = S() : R || (d = ot[1]);
          break;
        case 10:
          n.keepLines && l > 0 ? d = S() : h === 6 && !R && (d = "");
          break;
        case 7:
        case 8:
        case 9:
        case 11:
        case 2:
        case 4:
          n.keepLines && l > 0 ? d = S() : (h === 12 || h === 13) && !R ? d = ot[1] : h !== 5 && h !== 17 && (w = !0);
          break;
        case 16:
          w = !0;
          break;
      }
      l > 0 && (h === 12 || h === 13) && (d = S());
    }
    h === 17 && (n.keepLines && l > 0 ? d = S() : d = n.insertFinalNewline ? p : "");
    let E = y.getTokenOffset() + o;
    u(d, D, E), v = h;
  }
  return m;
}
function cr(e, t) {
  let n = "";
  for (let r = 0; r < t; r++) n += e;
  return n;
}
function ov(e, t) {
  let n = 0,
    r = 0,
    i = t.tabSize || 4;
  for (; n < e.length;) {
    let o = e.charAt(n);
    if (o === ot[1]) r++;else if (o === "	") r += i;else break;
    n++;
  }
  return Math.floor(r / i);
}
function sv(e, t) {
  for (let n = 0; n < t.length; n++) {
    let r = t.charAt(n);
    if (r === "\r") return n + 1 < t.length && t.charAt(n + 1) === `
` ? `\r
` : "\r";
    if (r === `
`) return `
`;
  }
  return e && e.eol || `
`;
}
function Yc(e, t) {
  return `\r
`.indexOf(e.charAt(t)) !== -1;
}
var eu = re(() => {
  "use strict";

  Oo();
  nh();
});
function rh(e, t = [], n = Ro.DEFAULT) {
  let r = null,
    i = [],
    o = [];
  function s(p) {
    Array.isArray(i) ? i.push(p) : r !== null && (i[r] = p);
  }
  return ih(e, {
    onObjectBegin: () => {
      let p = {};
      s(p), o.push(i), i = p, r = null;
    },
    onObjectProperty: p => {
      r = p;
    },
    onObjectEnd: () => {
      i = o.pop();
    },
    onArrayBegin: () => {
      let p = [];
      s(p), o.push(i), i = p, r = null;
    },
    onArrayEnd: () => {
      i = o.pop();
    },
    onLiteralValue: s,
    onError: (p, c, l) => {
      t.push({
        error: p,
        offset: c,
        length: l
      });
    }
  }, n), i[0];
}
function tu(e) {
  if (!e.parent || !e.parent.children) return [];
  let t = tu(e.parent);
  if (e.parent.type === "property") {
    let n = e.parent.children[0].value;
    t.push(n);
  } else if (e.parent.type === "array") {
    let n = e.parent.children.indexOf(e);
    n !== -1 && t.push(n);
  }
  return t;
}
function Mo(e) {
  switch (e.type) {
    case "array":
      return e.children.map(Mo);
    case "object":
      let t = Object.create(null);
      for (let n of e.children) {
        let r = n.children[1];
        r && (t[n.children[0].value] = Mo(r));
      }
      return t;
    case "null":
    case "string":
    case "number":
    case "boolean":
      return e.value;
    default:
      return;
  }
}
function cv(e, t, n = !1) {
  return t >= e.offset && t < e.offset + e.length || n && t === e.offset + e.length;
}
function nu(e, t, n = !1) {
  if (cv(e, t, n)) {
    let r = e.children;
    if (Array.isArray(r)) for (let i = 0; i < r.length && r[i].offset <= t; i++) {
      let o = nu(r[i], t, n);
      if (o) return o;
    }
    return e;
  }
}
function ih(e, t, n = Ro.DEFAULT) {
  let r = sr(e, !1),
    i = [],
    o = 0;
  function s(j) {
    return j ? () => o === 0 && j(r.getTokenOffset(), r.getTokenLength(), r.getTokenStartLine(), r.getTokenStartCharacter()) : () => !0;
  }
  function a(j) {
    return j ? N => o === 0 && j(N, r.getTokenOffset(), r.getTokenLength(), r.getTokenStartLine(), r.getTokenStartCharacter()) : () => !0;
  }
  function p(j) {
    return j ? N => o === 0 && j(N, r.getTokenOffset(), r.getTokenLength(), r.getTokenStartLine(), r.getTokenStartCharacter(), () => i.slice()) : () => !0;
  }
  function c(j) {
    return j ? () => {
      o > 0 ? o++ : j(r.getTokenOffset(), r.getTokenLength(), r.getTokenStartLine(), r.getTokenStartCharacter(), () => i.slice()) === !1 && (o = 1);
    } : () => !0;
  }
  function l(j) {
    return j ? () => {
      o > 0 && o--, o === 0 && j(r.getTokenOffset(), r.getTokenLength(), r.getTokenStartLine(), r.getTokenStartCharacter());
    } : () => !0;
  }
  let x = c(t.onObjectBegin),
    f = p(t.onObjectProperty),
    _ = l(t.onObjectEnd),
    y = c(t.onArrayBegin),
    w = l(t.onArrayEnd),
    S = p(t.onLiteralValue),
    T = a(t.onSeparator),
    m = s(t.onComment),
    u = a(t.onError),
    v = n && n.disallowComments,
    D = n && n.allowTrailingComma;
  function h() {
    for (;;) {
      let j = r.scan();
      switch (r.getTokenError()) {
        case 4:
          d(14);
          break;
        case 5:
          d(15);
          break;
        case 3:
          d(13);
          break;
        case 1:
          v || d(11);
          break;
        case 2:
          d(12);
          break;
        case 6:
          d(16);
          break;
      }
      switch (j) {
        case 12:
        case 13:
          v ? d(10) : m();
          break;
        case 16:
          d(1);
          break;
        case 15:
        case 14:
          break;
        default:
          return j;
      }
    }
  }
  function d(j, N = [], q = []) {
    if (u(j), N.length + q.length > 0) {
      let L = r.getToken();
      for (; L !== 17;) {
        if (N.indexOf(L) !== -1) {
          h();
          break;
        } else if (q.indexOf(L) !== -1) break;
        L = h();
      }
    }
  }
  function R(j) {
    let N = r.getTokenValue();
    return j ? S(N) : (f(N), i.push(N)), h(), !0;
  }
  function E() {
    switch (r.getToken()) {
      case 11:
        let j = r.getTokenValue(),
          N = Number(j);
        isNaN(N) && (d(2), N = 0), S(N);
        break;
      case 7:
        S(null);
        break;
      case 8:
        S(!0);
        break;
      case 9:
        S(!1);
        break;
      default:
        return !1;
    }
    return h(), !0;
  }
  function O() {
    return r.getToken() !== 10 ? (d(3, [], [2, 5]), !1) : (R(!1), r.getToken() === 6 ? (T(":"), h(), C() || d(4, [], [2, 5])) : d(5, [], [2, 5]), i.pop(), !0);
  }
  function P() {
    x(), h();
    let j = !1;
    for (; r.getToken() !== 2 && r.getToken() !== 17;) {
      if (r.getToken() === 5) {
        if (j || d(4, [], []), T(","), h(), r.getToken() === 2 && D) break;
      } else j && d(6, [], []);
      O() || d(4, [], [2, 5]), j = !0;
    }
    return _(), r.getToken() !== 2 ? d(7, [2], []) : h(), !0;
  }
  function g() {
    y(), h();
    let j = !0,
      N = !1;
    for (; r.getToken() !== 4 && r.getToken() !== 17;) {
      if (r.getToken() === 5) {
        if (N || d(4, [], []), T(","), h(), r.getToken() === 4 && D) break;
      } else N && d(6, [], []);
      j ? (i.push(0), j = !1) : i[i.length - 1]++, C() || d(4, [], [4, 5]), N = !0;
    }
    return w(), j || i.pop(), r.getToken() !== 4 ? d(8, [4], []) : h(), !0;
  }
  function C() {
    switch (r.getToken()) {
      case 3:
        return g();
      case 1:
        return P();
      case 10:
        return R(!0);
      default:
        return E();
    }
  }
  return h(), r.getToken() === 17 ? n.allowEmptyContent ? !0 : (d(4, [], []), !1) : C() ? (r.getToken() !== 17 && d(9, [], []), !0) : (d(4, [], []), !1);
}
var Ro,
  ru = re(() => {
    "use strict";

    Oo();
    (function (e) {
      e.DEFAULT = {
        allowTrailingComma: !1
      };
    })(Ro || (Ro = {}));
  });
var oh = re(() => {
  "use strict";

  eu();
  ru();
});
function ph(e, t, n) {
  return Kc(e, t, n);
}