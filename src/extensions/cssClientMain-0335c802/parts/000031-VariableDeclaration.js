var Nh = T((_x, fb) => {
  "use strict";

  var hE = /\s+/g,
    jh = class n {
      constructor(e, t) {
        if (t = gE(t), e instanceof n) return e.loose === !!t.loose && e.includePrerelease === !!t.includePrerelease ? e : new n(e.raw, t);
        if (e instanceof Fh) return this.raw = e.value, this.set = [[e]], this.formatted = void 0, this;
        if (this.options = t, this.loose = !!t.loose, this.includePrerelease = !!t.includePrerelease, this.raw = e.trim().replace(hE, " "), this.set = this.raw.split("||").map(r => this.parseRange(r.trim())).filter(r => r.length), !this.set.length) throw new TypeError(`Invalid SemVer Range: ${this.raw}`);
        if (this.set.length > 1) {
          let r = this.set[0];
          if (this.set = this.set.filter(i => !lb(i[0])), this.set.length === 0) this.set = [r];else if (this.set.length > 1) {
            for (let i of this.set) if (i.length === 1 && SE(i[0])) {
              this.set = [i];
              break;
            }
          }
        }
        this.formatted = void 0;
      }
      get range() {
        if (this.formatted === void 0) {
          this.formatted = "";
          for (let e = 0; e < this.set.length; e++) {
            e > 0 && (this.formatted += "||");
            let t = this.set[e];
            for (let r = 0; r < t.length; r++) r > 0 && (this.formatted += " "), this.formatted += t[r].toString().trim();
          }
        }
        return this.formatted;
      }
      format() {
        return this.range;
      }
      toString() {
        return this.range;
      }
      parseRange(e) {
        e = e.replace(DE, "");
        let r = ((this.options.includePrerelease && CE) | (this.options.loose && wE)) + ":" + e,
          i = ub.get(r);
        if (i) return i;
        let s = this.options.loose,
          o = s ? Et[gt.HYPHENRANGELOOSE] : Et[gt.HYPHENRANGE];
        e = e.replace(o, jE(this.options.includePrerelease)), $e("hyphen replace", e), e = e.replace(Et[gt.COMPARATORTRIM], yE), $e("comparator trim", e), e = e.replace(Et[gt.TILDETRIM], vE), $e("tilde trim", e), e = e.replace(Et[gt.CARETTRIM], bE), $e("caret trim", e);
        let a = e.split(" ").map(h => PE(h, this.options)).join(" ").split(/\s+/).map(h => NE(h, this.options));
        s && (a = a.filter(h => ($e("loose invalid filter", h, this.options), !!h.match(Et[gt.COMPARATORLOOSE])))), $e("range list", a);
        let u = new Map(),
          l = a.map(h => new Fh(h, this.options));
        for (let h of l) {
          if (lb(h)) return [h];
          u.set(h.value, h);
        }
        u.size > 1 && u.has("") && u.delete("");
        let f = [...u.values()];
        return ub.set(r, f), f;
      }
      intersects(e, t) {
        if (!(e instanceof n)) throw new TypeError("a Range is required");
        return this.set.some(r => db(r, t) && e.set.some(i => db(i, t) && r.every(s => i.every(o => s.intersects(o, t)))));
      }
      test(e) {
        if (!e) return !1;
        if (typeof e == "string") try {
          e = new mE(e, this.options);
        } catch {
          return !1;
        }
        for (let t = 0; t < this.set.length; t++) if (FE(this.set[t], e, this.options)) return !0;
        return !1;
      }
    };
  fb.exports = jh;
  var pE = kv(),
    ub = new pE(),
    gE = Ma(),
    Fh = cb(),
    $e = Us(),
    mE = Ws(),
    {
      safeRe: Et,
      src: _E,
      t: gt,
      comparatorTrimReplace: yE,
      tildeTrimReplace: vE,
      caretTrimReplace: bE
    } = xa(),
    {
      FLAG_INCLUDE_PRERELEASE: CE,
      FLAG_LOOSE: wE
    } = qa(),
    DE = new RegExp(_E[gt.BUILD], "g"),
    lb = n => n.value === "<0.0.0-0",
    SE = n => n.value === "",
    db = (n, e) => {
      let t = !0,
        r = n.slice(),
        i = r.pop();
      for (; t && r.length;) t = r.every(s => i.intersects(s, e)), i = r.pop();
      return t;
    },
    PE = (n, e) => (n = n.replace(Et[gt.BUILD], ""), $e("comp", n, e), n = EE(n, e), $e("caret", n), n = TE(n, e), $e("tildes", n), n = xE(n, e), $e("xrange", n), n = IE(n, e), $e("stars", n), n),
    ot = n => !n || n.toLowerCase() === "x" || n === "*",
    RE = (n, e, t) => ot(n) && !ot(e) || ot(e) && t && !ot(t),
    TE = (n, e) => n.trim().split(/\s+/).map(t => OE(t, e)).join(" "),
    OE = (n, e) => {
      let t = e.loose ? Et[gt.TILDELOOSE] : Et[gt.TILDE],
        r = e.includePrerelease ? "-0" : "";
      return n.replace(t, (i, s, o, a, u) => {
        $e("tilde", n, i, s, o, a, u);
        let l;
        return ot(s) ? l = "" : ot(o) ? l = `>=${s}.0.0${r} <${+s + 1}.0.0-0` : ot(a) ? l = `>=${s}.${o}.0${r} <${s}.${+o + 1}.0-0` : u ? ($e("replaceTilde pr", u), l = `>=${s}.${o}.${a}-${u} <${s}.${+o + 1}.0-0`) : l = `>=${s}.${o}.${a} <${s}.${+o + 1}.0-0`, $e("tilde return", l), l;
      });
    },
    EE = (n, e) => n.trim().split(/\s+/).map(t => qE(t, e)).join(" "),
    qE = (n, e) => {
      $e("caret", n, e);
      let t = e.loose ? Et[gt.CARETLOOSE] : Et[gt.CARET],
        r = e.includePrerelease ? "-0" : "";
      return n.replace(t, (i, s, o, a, u) => {
        $e("caret", n, i, s, o, a, u);
        let l;
        return ot(s) ? l = "" : ot(o) ? l = `>=${s}.0.0${r} <${+s + 1}.0.0-0` : ot(a) ? s === "0" ? l = `>=${s}.${o}.0${r} <${s}.${+o + 1}.0-0` : l = `>=${s}.${o}.0${r} <${+s + 1}.0.0-0` : u ? ($e("replaceCaret pr", u), s === "0" ? o === "0" ? l = `>=${s}.${o}.${a}-${u} <${s}.${o}.${+a + 1}-0` : l = `>=${s}.${o}.${a}-${u} <${s}.${+o + 1}.0-0` : l = `>=${s}.${o}.${a}-${u} <${+s + 1}.0.0-0`) : ($e("no pr"), s === "0" ? o === "0" ? l = `>=${s}.${o}.${a} <${s}.${o}.${+a + 1}-0` : l = `>=${s}.${o}.${a} <${s}.${+o + 1}.0-0` : l = `>=${s}.${o}.${a} <${+s + 1}.0.0-0`), $e("caret return", l), l;
      });
    },
    xE = (n, e) => ($e("replaceXRanges", n, e), n.split(/\s+/).map(t => ME(t, e)).join(" ")),
    ME = (n, e) => {
      n = n.trim();
      let t = e.loose ? Et[gt.XRANGELOOSE] : Et[gt.XRANGE];
      return n.replace(t, (r, i, s, o, a, u) => {
        if ($e("xRange", n, r, i, s, o, a, u), RE(s, o, a)) return n;
        let l = ot(s),
          f = l || ot(o),
          h = f || ot(a),
          p = h;
        return i === "=" && p && (i = ""), u = e.includePrerelease ? "-0" : "", l ? i === ">" || i === "<" ? r = "<0.0.0-0" : r = "*" : i && p ? (f && (o = 0), a = 0, i === ">" ? (i = ">=", f ? (s = +s + 1, o = 0, a = 0) : (o = +o + 1, a = 0)) : i === "<=" && (i = "<", f ? s = +s + 1 : o = +o + 1), i === "<" && (u = "-0"), r = `${i + s}.${o}.${a}${u}`) : f ? r = `>=${s}.0.0${u} <${+s + 1}.0.0-0` : h && (r = `>=${s}.${o}.0${u} <${s}.${+o + 1}.0-0`), $e("xRange return", r), r;
      });
    },
    IE = (n, e) => ($e("replaceStars", n, e), n.trim().replace(Et[gt.STAR], "")),
    NE = (n, e) => ($e("replaceGTE0", n, e), n.trim().replace(Et[e.includePrerelease ? gt.GTE0PRE : gt.GTE0], "")),
    jE = n => (e, t, r, i, s, o, a, u, l, f, h, p) => (ot(r) ? t = "" : ot(i) ? t = `>=${r}.0.0${n ? "-0" : ""}` : ot(s) ? t = `>=${r}.${i}.0${n ? "-0" : ""}` : o ? t = `>=${t}` : t = `>=${t}${n ? "-0" : ""}`, ot(l) ? u = "" : ot(f) ? u = `<${+l + 1}.0.0-0` : ot(h) ? u = `<${l}.${+f + 1}.0-0` : p ? u = `<=${l}.${f}.${h}-${p}` : n ? u = `<${l}.${f}.${+h + 1}-0` : u = `<=${u}`, `${t} ${u}`.trim()),
    FE = (n, e, t) => {
      for (let r = 0; r < n.length; r++) if (!n[r].test(e)) return !1;
      if (e.prerelease.length && !t.includePrerelease) {
        for (let r = 0; r < n.length; r++) if ($e(n[r].semver), n[r].semver !== Fh.ANY && n[r].semver.prerelease.length > 0) {
          let i = n[r].semver;
          if (i.major === e.major && i.minor === e.minor && i.patch === e.patch) return !0;
        }
        return !1;
      }
      return !0;
    };
});
var pb = T((yx, hb) => {
  "use strict";

  var LE = Nh(),
    AE = (n, e, t) => {
      try {
        e = new LE(e, t);
      } catch {
        return !1;
      }
      return e.test(n);
    };
  hb.exports = AE;
});
var La = T(Xt => {
  "use strict";

  var kE = Xt && Xt.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    Lh = Xt && Xt.__exportStar || function (n, e) {
      for (var t in n) t !== "default" && !Object.prototype.hasOwnProperty.call(e, t) && kE(e, n, t);
    };
  Object.defineProperty(Xt, "__esModule", {
    value: !0
  });
  Xt.DiagnosticPullMode = Xt.vsdiag = void 0;
  Lh(oe(), Xt);
  Lh(me(), Xt);
  var gb = Dd();
  Object.defineProperty(Xt, "vsdiag", {
    enumerable: !0,
    get: function () {
      return gb.vsdiag;
    }
  });
  Object.defineProperty(Xt, "DiagnosticPullMode", {
    enumerable: !0,
    get: function () {
      return gb.DiagnosticPullMode;
    }
  });
  Lh(hh(), Xt);
});
var Cb = T(ft => {
  "use strict";

  var vb = ft && ft.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    $E = ft && ft.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    Ks = ft && ft.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && vb(t, e, r[i]);
        return $E(t, e), t;
      };
    })(),
    bb = ft && ft.__exportStar || function (n, e) {
      for (var t in n) t !== "default" && !Object.prototype.hasOwnProperty.call(e, t) && vb(e, n, t);
    };
  Object.defineProperty(ft, "__esModule", {
    value: !0
  });
  ft.SettingMonitor = ft.LanguageClient = ft.TransportKind = void 0;
  var pr = Ks(require("child_process")),
    Ah = Ks(require("fs")),
    kh = Ks(require("path")),
    mb = Ks(require("readline")),
    Hr = require("vscode"),
    Vi = Ks(Zt()),
    _b = hh(),
    HE = yv(),
    Ge = Ph(),
    UE = Lv(),
    WE = pb();
  bb(Ph(), ft);
  bb(La(), ft);
  var yb = "^1.91.0",
    Xe;
  (function (n) {
    n[n.stdio = 0] = "stdio", n[n.ipc = 1] = "ipc", n[n.pipe = 2] = "pipe", n[n.socket = 3] = "socket";
  })(Xe || (ft.TransportKind = Xe = {}));
  var $r;
  (function (n) {
    function e(t) {
      let r = t;
      return r && r.kind === Xe.socket && Vi.number(r.port);
    }
    n.isSocket = e;
  })($r || ($r = {}));
  var $h;
  (function (n) {
    function e(t) {
      return Vi.string(t.command);
    }
    n.is = e;
  })($h || ($h = {}));
  var Hh;
  (function (n) {
    function e(t) {
      return Vi.string(t.module);
    }
    n.is = e;
  })(Hh || (Hh = {}));
  var Uh;
  (function (n) {
    function e(t) {
      let r = t;
      return r && r.writer !== void 0 && r.reader !== void 0;
    }
    n.is = e;
  })(Uh || (Uh = {}));
  var Wh;
  (function (n) {
    function e(t) {
      let r = t;
      return r && r.process !== void 0 && typeof r.detached == "boolean";
    }
    n.is = e;
  })(Wh || (Wh = {}));
  var zh = class extends _b.BaseLanguageClient {
    _serverOptions;
    _stdioOptions;
    _forceDebug;
    _serverProcess;
    _isDetached;
    _isInDebugMode;
    constructor(e, t, r, i, s) {
      let o, a, u, l, f;
      Vi.string(t) ? (o = e, a = t, u = r, l = i, f = !!s) : (o = e.toLowerCase(), a = e, u = t, l = r, f = i), f === void 0 && (f = !1), super(o, a, l), this._serverOptions = u, this._stdioOptions = l.stdioOptions ?? {
        stdout: (h, p) => {
          mb.createInterface({
            input: h,
            crlfDelay: 1 / 0,
            terminal: !1,
            historySize: 0
          }).on("line", g => p.info(g));
        },
        stderr: (h, p) => {
          mb.createInterface({
            input: h,
            crlfDelay: 1 / 0,
            terminal: !1,
            historySize: 0
          }).on("line", g => p.error(g));
        }
      }, this._forceDebug = f, this._isInDebugMode = f;
      try {
        this.checkVersion();
      } catch (h) {
        throw Vi.string(h.message) && this.outputChannel.appendLine(h.message), h;
      }
    }
    checkVersion() {
      let e = UE(Hr.version);
      if (!e) throw new Error(`No valid VS Code version detected. Version string is: ${Hr.version}`);
      if (e.prerelease && e.prerelease.length > 0 && (e.prerelease = []), !WE(e, yb)) throw new Error(`The language client requires VS Code version ${yb} but received version ${Hr.version}`);
    }
    get isInDebugMode() {
      return this._isInDebugMode;
    }
    get serverProcess() {
      return this._serverProcess;
    }
    async restart() {
      await this.stop(), this.isInDebugMode ? (await new Promise(e => setTimeout(e, 1e3)), await this.start()) : await this.start();
    }
    shutdown(e, t = 2e3) {
      return super.shutdown(e, t).finally(() => {
        if (this._serverProcess) {
          let r = this._serverProcess;
          this._serverProcess = void 0, (this._isDetached === void 0 || !this._isDetached) && this.checkProcessDied(r), this._isDetached = void 0;
        }
      });
    }
    checkProcessDied(e) {
      !e || e.pid === void 0 || setTimeout(() => {
        try {
          e.pid !== void 0 && (process.kill(e.pid, 0), (0, HE.terminate)(e));
        } catch {}
      }, 2e3);
    }
    handleConnectionClosed() {
      return this._serverProcess = void 0, super.handleConnectionClosed();
    }
    fillInitializeParams(e) {
      super.fillInitializeParams(e), e.processId === null && (e.processId = process.pid);
    }
    createMessageTransports(e) {
      function t(p, g) {
        if (!p && !g) return;
        let _ = Object.create(null);
        return Object.keys(process.env).forEach(y => _[y] = process.env[y]), g && (_.ELECTRON_RUN_AS_NODE = "1", _.ELECTRON_NO_ASAR = "1"), p && Object.keys(p).forEach(y => _[y] = p[y]), _;
      }
      let r = ["--debug=", "--debug-brk=", "--inspect=", "--inspect-brk="],
        i = ["--debug", "--debug-brk", "--inspect", "--inspect-brk"];
      function s() {
        let p = process.execArgv;
        return p ? p.some(g => r.some(_ => g.startsWith(_)) || i.some(_ => g === _)) : !1;
      }
      function o(p) {
        if (p.stdin === null || p.stdout === null || p.stderr === null) throw new Error("Process created without stdio streams");
      }
      let a = this._stdioOptions.stdout,
        u = this._stdioOptions.stderr,
        l = this._serverOptions;
      if (Vi.func(l)) return l().then(p => {
        if (_b.MessageTransports.is(p)) return this._isDetached = !!p.detached, p;
        if (Uh.is(p)) return this._isDetached = !!p.detached, {
          reader: new Ge.StreamMessageReader(p.reader),
          writer: new Ge.StreamMessageWriter(p.writer)
        };
        {
          let g;
          return Wh.is(p) ? (g = p.process, this._isDetached = p.detached) : (g = p, this._isDetached = !1), u(g.stderr, this.outputChannel), {
            reader: new Ge.StreamMessageReader(g.stdout),
            writer: new Ge.StreamMessageWriter(g.stdin)
          };
        }
      });
      let f,
        h = l;
      return h.run || h.debug ? this._forceDebug || s() ? (f = h.debug, this._isInDebugMode = !0) : (f = h.run, this._isInDebugMode = !1) : f = l, this._getServerWorkingDir(f.options).then(p => {
        if (Hh.is(f) && f.module) {
          let g = f,
            _ = g.transport || Xe.stdio;
          if (g.runtime) {
            let y = [],
              D = g.options ?? Object.create(null);
            D.execArgv && D.execArgv.forEach(k => y.push(k)), y.push(g.module), g.args && g.args.forEach(k => y.push(k));
            let E = Object.create(null);
            E.cwd = p, E.env = t(D.env, !1);
            let C = this._getRuntimePath(g.runtime, p),
              I;
            if (_ === Xe.ipc ? (E.stdio = [null, null, null, "ipc"], y.push("--node-ipc")) : _ === Xe.stdio ? y.push("--stdio") : _ === Xe.pipe ? (I = (0, Ge.generateRandomPipeName)(), y.push(`--pipe=${I}`)) : $r.isSocket(_) && y.push(`--socket=${_.port}`), y.push(`--clientProcessId=${process.pid.toString()}`), _ === Xe.ipc || _ === Xe.stdio) {
              let k = pr.spawn(C, y, E);
              return !k || !k.pid ? Bi(k, `Launching server using runtime ${C} failed.`) : (this._serverProcess = k, u(k.stderr, this.outputChannel), _ === Xe.ipc ? (a(k.stdout, this.outputChannel), Promise.resolve({
                reader: new Ge.IPCMessageReader(k),
                writer: new Ge.IPCMessageWriter(k)
              })) : Promise.resolve({
                reader: new Ge.StreamMessageReader(k.stdout),
                writer: new Ge.StreamMessageWriter(k.stdin)
              }));
            } else {
              if (_ === Xe.pipe) return (0, Ge.createClientPipeTransport)(I).then(k => {
                let j = pr.spawn(C, y, E);
                return !j || !j.pid ? Bi(j, `Launching server using runtime ${C} failed.`) : (this._serverProcess = j, u(j.stderr, this.outputChannel), a(j.stdout, this.outputChannel), k.onConnected().then(ne => ({
                  reader: ne[0],
                  writer: ne[1]
                })));
              });
              if ($r.isSocket(_)) return (0, Ge.createClientSocketTransport)(_.port).then(k => {
                let j = pr.spawn(C, y, E);
                return !j || !j.pid ? Bi(j, `Launching server using runtime ${C} failed.`) : (this._serverProcess = j, u(j.stderr, this.outputChannel), a(j.stdout, this.outputChannel), k.onConnected().then(ne => ({
                  reader: ne[0],
                  writer: ne[1]
                })));
              });
            }
          } else {
            let y;
            return new Promise((D, E) => {
              let C = (g.args && g.args.slice()) ?? [];
              _ === Xe.ipc ? C.push("--node-ipc") : _ === Xe.stdio ? C.push("--stdio") : _ === Xe.pipe ? (y = (0, Ge.generateRandomPipeName)(), C.push(`--pipe=${y}`)) : $r.isSocket(_) && C.push(`--socket=${_.port}`), C.push(`--clientProcessId=${process.pid.toString()}`);
              let I = g.options ? {
                ...g.options
              } : Object.create(null);
              if (I.env = t(I.env, !0), I.execArgv = I.execArgv || [], I.cwd = p, I.silent = !0, _ === Xe.ipc || _ === Xe.stdio) {
                let k = pr.fork(g.module, C || [], I);
                o(k), this._serverProcess = k, u(k.stderr, this.outputChannel), _ === Xe.ipc ? (a(k.stdout, this.outputChannel), D({
                  reader: new Ge.IPCMessageReader(this._serverProcess),
                  writer: new Ge.IPCMessageWriter(this._serverProcess)
                })) : D({
                  reader: new Ge.StreamMessageReader(k.stdout),
                  writer: new Ge.StreamMessageWriter(k.stdin)
                });
              } else _ === Xe.pipe ? (0, Ge.createClientPipeTransport)(y).then(k => {
                let j = pr.fork(g.module, C || [], I);
                o(j), this._serverProcess = j, u(j.stderr, this.outputChannel), a(j.stdout, this.outputChannel), k.onConnected().then(ne => {
                  D({
                    reader: ne[0],
                    writer: ne[1]
                  });
                }, E);
              }, E) : $r.isSocket(_) && (0, Ge.createClientSocketTransport)(_.port).then(k => {
                let j = pr.fork(g.module, C || [], I);
                o(j), this._serverProcess = j, u(j.stderr, this.outputChannel), a(j.stdout, this.outputChannel), k.onConnected().then(ne => {
                  D({
                    reader: ne[0],
                    writer: ne[1]
                  });
                }, E);
              }, E);
            });
          }
        } else if ($h.is(f) && f.command) {
          let g = f,
            _ = f.args !== void 0 ? f.args.slice(0) : [],
            y,
            D = f.transport;
          if (D === Xe.stdio) _.push("--stdio");else if (D === Xe.pipe) y = (0, Ge.generateRandomPipeName)(), _.push(`--pipe=${y}`);else if ($r.isSocket(D)) _.push(`--socket=${D.port}`);else if (D === Xe.ipc) throw new Error("Transport kind ipc is not support for command executable");
          let E = Object.assign({}, g.options);
          if (E.cwd = E.cwd || p, D === void 0 || D === Xe.stdio) {
            let C = pr.spawn(g.command, _, E);
            return !C || !C.pid ? Bi(C, `Launching server using command ${g.command} failed.`) : (u(C.stderr, this.outputChannel), this._serverProcess = C, this._isDetached = !!E.detached, Promise.resolve({
              reader: new Ge.StreamMessageReader(C.stdout),
              writer: new Ge.StreamMessageWriter(C.stdin)
            }));
          } else {
            if (D === Xe.pipe) return (0, Ge.createClientPipeTransport)(y).then(C => {
              let I = pr.spawn(g.command, _, E);
              return !I || !I.pid ? Bi(I, `Launching server using command ${g.command} failed.`) : (this._serverProcess = I, this._isDetached = !!E.detached, u(I.stderr, this.outputChannel), a(I.stdout, this.outputChannel), C.onConnected().then(k => ({
                reader: k[0],
                writer: k[1]
              })));
            });
            if ($r.isSocket(D)) return (0, Ge.createClientSocketTransport)(D.port).then(C => {
              let I = pr.spawn(g.command, _, E);
              return !I || !I.pid ? Bi(I, `Launching server using command ${g.command} failed.`) : (this._serverProcess = I, this._isDetached = !!E.detached, u(I.stderr, this.outputChannel), a(I.stdout, this.outputChannel), C.onConnected().then(k => ({
                reader: k[0],
                writer: k[1]
              })));
            });
          }
        }
        return Promise.reject(new Error("Unsupported server configuration " + JSON.stringify(l, null, 4)));
      }).finally(() => {
        this._serverProcess !== void 0 && this._serverProcess.on("exit", (p, g) => {
          p === 0 ? this.info("Server process exited successfully", void 0, !1) : p !== null && this.error(`Server process exited with code ${p}.`, void 0, !1), g !== null && this.error(`Server process exited with signal ${g}.`, void 0, !1);
        });
      });
    }
    _getRuntimePath(e, t) {
      if (kh.isAbsolute(e)) return e;
      let r = this._mainGetRootPath();
      if (r !== void 0) {
        let i = kh.join(r, e);
        if (Ah.existsSync(i)) return i;
      }
      if (t !== void 0) {
        let i = kh.join(t, e);
        if (Ah.existsSync(i)) return i;
      }
      return e;
    }
    _mainGetRootPath() {
      let e = Hr.workspace.workspaceFolders;
      if (!e || e.length === 0) return;
      let t = e[0];
      if (t.uri.scheme === "file") return t.uri.fsPath;
    }
    _getServerWorkingDir(e) {
      let t = e && e.cwd;
      return t || (t = this.clientOptions.workspaceFolder ? this.clientOptions.workspaceFolder.uri.fsPath : this._mainGetRootPath()), t ? new Promise(r => {
        Ah.lstat(t, (i, s) => {
          r(!i && s.isDirectory() ? t : void 0);
        });
      }) : Promise.resolve(void 0);
    }
  };
  ft.LanguageClient = zh;
  var Kh = class {
    _client;
    _setting;
    _listeners;
    constructor(e, t) {
      this._client = e, this._setting = t, this._listeners = [];
    }
    start() {
      return Hr.workspace.onDidChangeConfiguration(this.onDidChangeConfiguration, this, this._listeners), this.onDidChangeConfiguration(), new Hr.Disposable(() => {
        this._client.needsStop() && this._client.stop();
      });
    }
    onDidChangeConfiguration() {
      let e = this._setting.indexOf("."),
        t = e >= 0 ? this._setting.substr(0, e) : this._setting,
        r = e >= 0 ? this._setting.substr(e + 1) : void 0,
        i = r ? Hr.workspace.getConfiguration(t).get(r, !1) : Hr.workspace.getConfiguration(t);
      i && this._client.needsStart() ? this._client.start().catch(s => this._client.error("Start failed after configuration change", s, "force")) : !i && this._client.needsStop() && this._client.stop().catch(s => this._client.error("Stop failed after configuration change", s, "force"));
    }
  };
  ft.SettingMonitor = Kh;
  function Bi(n, e) {
    return n === null ? Promise.reject(e) : new Promise((t, r) => {
      n.on("error", i => {
        r(`${e} ${i}`);
      }), setImmediate(() => r(e));
    });
  }
});
var YE = {};
Va(YE, {
  activate: () => JE,
  deactivate: () => QE
});
module.exports = Yi(YE);
var Wa = require("vscode"),
  Xs = wr(Cb());
var he = require("vscode"),
  Vs = wr(La());
var mn = require("vscode");
var wb;