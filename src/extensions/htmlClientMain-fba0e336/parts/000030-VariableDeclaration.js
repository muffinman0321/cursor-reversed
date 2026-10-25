var Nh = E((Fq, Eb) => {
  "use strict";

  var bE = /\s+/g,
    jh = class n {
      constructor(e, t) {
        if (t = wE(t), e instanceof n) return e.loose === !!t.loose && e.includePrerelease === !!t.includePrerelease ? e : new n(e.raw, t);
        if (e instanceof Fh) return this.raw = e.value, this.set = [[e]], this.formatted = void 0, this;
        if (this.options = t, this.loose = !!t.loose, this.includePrerelease = !!t.includePrerelease, this.raw = e.trim().replace(bE, " "), this.set = this.raw.split("||").map(r => this.parseRange(r.trim())).filter(r => r.length), !this.set.length) throw new TypeError(`Invalid SemVer Range: ${this.raw}`);
        if (this.set.length > 1) {
          let r = this.set[0];
          if (this.set = this.set.filter(i => !Tb(i[0])), this.set.length === 0) this.set = [r];else if (this.set.length > 1) {
            for (let i of this.set) if (i.length === 1 && qE(i[0])) {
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
        e = e.replace(xE, "");
        let r = ((this.options.includePrerelease && OE) | (this.options.loose && EE)) + ":" + e,
          i = Rb.get(r);
        if (i) return i;
        let s = this.options.loose,
          o = s ? It[vt.HYPHENRANGELOOSE] : It[vt.HYPHENRANGE];
        e = e.replace(o, UE(this.options.includePrerelease)), He("hyphen replace", e), e = e.replace(It[vt.COMPARATORTRIM], PE), He("comparator trim", e), e = e.replace(It[vt.TILDETRIM], RE), He("tilde trim", e), e = e.replace(It[vt.CARETTRIM], TE), He("caret trim", e);
        let a = e.split(" ").map(p => ME(p, this.options)).join(" ").split(/\s+/).map(p => HE(p, this.options));
        s && (a = a.filter(p => (He("loose invalid filter", p, this.options), !!p.match(It[vt.COMPARATORLOOSE])))), He("range list", a);
        let c = new Map(),
          u = a.map(p => new Fh(p, this.options));
        for (let p of u) {
          if (Tb(p)) return [p];
          c.set(p.value, p);
        }
        c.size > 1 && c.has("") && c.delete("");
        let f = [...c.values()];
        return Rb.set(r, f), f;
      }
      intersects(e, t) {
        if (!(e instanceof n)) throw new TypeError("a Range is required");
        return this.set.some(r => Ob(r, t) && e.set.some(i => Ob(i, t) && r.every(s => i.every(o => s.intersects(o, t)))));
      }
      test(e) {
        if (!e) return !1;
        if (typeof e == "string") try {
          e = new DE(e, this.options);
        } catch {
          return !1;
        }
        for (let t = 0; t < this.set.length; t++) if (WE(this.set[t], e, this.options)) return !0;
        return !1;
      }
    };
  Eb.exports = jh;
  var CE = nb(),
    Rb = new CE(),
    wE = Ia(),
    Fh = Pb(),
    He = Us(),
    DE = Ws(),
    {
      safeRe: It,
      src: SE,
      t: vt,
      comparatorTrimReplace: PE,
      tildeTrimReplace: RE,
      caretTrimReplace: TE
    } = Ma(),
    {
      FLAG_INCLUDE_PRERELEASE: OE,
      FLAG_LOOSE: EE
    } = qa(),
    xE = new RegExp(SE[vt.BUILD], "g"),
    Tb = n => n.value === "<0.0.0-0",
    qE = n => n.value === "",
    Ob = (n, e) => {
      let t = !0,
        r = n.slice(),
        i = r.pop();
      for (; t && r.length;) t = r.every(s => i.intersects(s, e)), i = r.pop();
      return t;
    },
    ME = (n, e) => (n = n.replace(It[vt.BUILD], ""), He("comp", n, e), n = FE(n, e), He("caret", n), n = NE(n, e), He("tildes", n), n = AE(n, e), He("xrange", n), n = $E(n, e), He("stars", n), n),
    ut = n => !n || n.toLowerCase() === "x" || n === "*",
    IE = (n, e, t) => ut(n) && !ut(e) || ut(e) && t && !ut(t),
    NE = (n, e) => n.trim().split(/\s+/).map(t => jE(t, e)).join(" "),
    jE = (n, e) => {
      let t = e.loose ? It[vt.TILDELOOSE] : It[vt.TILDE],
        r = e.includePrerelease ? "-0" : "";
      return n.replace(t, (i, s, o, a, c) => {
        He("tilde", n, i, s, o, a, c);
        let u;
        return ut(s) ? u = "" : ut(o) ? u = `>=${s}.0.0${r} <${+s + 1}.0.0-0` : ut(a) ? u = `>=${s}.${o}.0${r} <${s}.${+o + 1}.0-0` : c ? (He("replaceTilde pr", c), u = `>=${s}.${o}.${a}-${c} <${s}.${+o + 1}.0-0`) : u = `>=${s}.${o}.${a} <${s}.${+o + 1}.0-0`, He("tilde return", u), u;
      });
    },
    FE = (n, e) => n.trim().split(/\s+/).map(t => LE(t, e)).join(" "),
    LE = (n, e) => {
      He("caret", n, e);
      let t = e.loose ? It[vt.CARETLOOSE] : It[vt.CARET],
        r = e.includePrerelease ? "-0" : "";
      return n.replace(t, (i, s, o, a, c) => {
        He("caret", n, i, s, o, a, c);
        let u;
        return ut(s) ? u = "" : ut(o) ? u = `>=${s}.0.0${r} <${+s + 1}.0.0-0` : ut(a) ? s === "0" ? u = `>=${s}.${o}.0${r} <${s}.${+o + 1}.0-0` : u = `>=${s}.${o}.0${r} <${+s + 1}.0.0-0` : c ? (He("replaceCaret pr", c), s === "0" ? o === "0" ? u = `>=${s}.${o}.${a}-${c} <${s}.${o}.${+a + 1}-0` : u = `>=${s}.${o}.${a}-${c} <${s}.${+o + 1}.0-0` : u = `>=${s}.${o}.${a}-${c} <${+s + 1}.0.0-0`) : (He("no pr"), s === "0" ? o === "0" ? u = `>=${s}.${o}.${a} <${s}.${o}.${+a + 1}-0` : u = `>=${s}.${o}.${a} <${s}.${+o + 1}.0-0` : u = `>=${s}.${o}.${a} <${+s + 1}.0.0-0`), He("caret return", u), u;
      });
    },
    AE = (n, e) => (He("replaceXRanges", n, e), n.split(/\s+/).map(t => kE(t, e)).join(" ")),
    kE = (n, e) => {
      n = n.trim();
      let t = e.loose ? It[vt.XRANGELOOSE] : It[vt.XRANGE];
      return n.replace(t, (r, i, s, o, a, c) => {
        if (He("xRange", n, r, i, s, o, a, c), IE(s, o, a)) return n;
        let u = ut(s),
          f = u || ut(o),
          p = f || ut(a),
          h = p;
        return i === "=" && h && (i = ""), c = e.includePrerelease ? "-0" : "", u ? i === ">" || i === "<" ? r = "<0.0.0-0" : r = "*" : i && h ? (f && (o = 0), a = 0, i === ">" ? (i = ">=", f ? (s = +s + 1, o = 0, a = 0) : (o = +o + 1, a = 0)) : i === "<=" && (i = "<", f ? s = +s + 1 : o = +o + 1), i === "<" && (c = "-0"), r = `${i + s}.${o}.${a}${c}`) : f ? r = `>=${s}.0.0${c} <${+s + 1}.0.0-0` : p && (r = `>=${s}.${o}.0${c} <${s}.${+o + 1}.0-0`), He("xRange return", r), r;
      });
    },
    $E = (n, e) => (He("replaceStars", n, e), n.trim().replace(It[vt.STAR], "")),
    HE = (n, e) => (He("replaceGTE0", n, e), n.trim().replace(It[e.includePrerelease ? vt.GTE0PRE : vt.GTE0], "")),
    UE = n => (e, t, r, i, s, o, a, c, u, f, p, h) => (ut(r) ? t = "" : ut(i) ? t = `>=${r}.0.0${n ? "-0" : ""}` : ut(s) ? t = `>=${r}.${i}.0${n ? "-0" : ""}` : o ? t = `>=${t}` : t = `>=${t}${n ? "-0" : ""}`, ut(u) ? c = "" : ut(f) ? c = `<${+u + 1}.0.0-0` : ut(p) ? c = `<${u}.${+f + 1}.0-0` : h ? c = `<=${u}.${f}.${p}-${h}` : n ? c = `<${u}.${f}.${+p + 1}-0` : c = `<=${c}`, `${t} ${c}`.trim()),
    WE = (n, e, t) => {
      for (let r = 0; r < n.length; r++) if (!n[r].test(e)) return !1;
      if (e.prerelease.length && !t.includePrerelease) {
        for (let r = 0; r < n.length; r++) if (He(n[r].semver), n[r].semver !== Fh.ANY && n[r].semver.prerelease.length > 0) {
          let i = n[r].semver;
          if (i.major === e.major && i.minor === e.minor && i.patch === e.patch) return !0;
        }
        return !1;
      }
      return !0;
    };
});
var qb = E((Lq, xb) => {
  "use strict";

  var zE = Nh(),
    KE = (n, e, t) => {
      try {
        e = new zE(e, t);
      } catch {
        return !1;
      }
      return e.test(n);
    };
  xb.exports = KE;
});
var Lb = E(gt => {
  "use strict";

  var jb = gt && gt.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    BE = gt && gt.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    Ks = gt && gt.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && jb(t, e, r[i]);
        return BE(t, e), t;
      };
    })(),
    Fb = gt && gt.__exportStar || function (n, e) {
      for (var t in n) t !== "default" && !Object.prototype.hasOwnProperty.call(e, t) && jb(e, n, t);
    };
  Object.defineProperty(gt, "__esModule", {
    value: !0
  });
  gt.SettingMonitor = gt.LanguageClient = gt.TransportKind = void 0;
  var gr = Ks(require("child_process")),
    Lh = Ks(require("fs")),
    Ah = Ks(require("path")),
    Mb = Ks(require("readline")),
    Ur = require("vscode"),
    Bi = Ks(nn()),
    Ib = ch(),
    VE = jv(),
    Xe = Ph(),
    GE = eb(),
    XE = qb();
  Fb(Ph(), gt);
  Fb(Pa(), gt);
  var Nb = "^1.91.0",
    Je;
  (function (n) {
    n[n.stdio = 0] = "stdio", n[n.ipc = 1] = "ipc", n[n.pipe = 2] = "pipe", n[n.socket = 3] = "socket";
  })(Je || (gt.TransportKind = Je = {}));
  var Hr;
  (function (n) {
    function e(t) {
      let r = t;
      return r && r.kind === Je.socket && Bi.number(r.port);
    }
    n.isSocket = e;
  })(Hr || (Hr = {}));
  var kh;
  (function (n) {
    function e(t) {
      return Bi.string(t.command);
    }
    n.is = e;
  })(kh || (kh = {}));
  var $h;
  (function (n) {
    function e(t) {
      return Bi.string(t.module);
    }
    n.is = e;
  })($h || ($h = {}));
  var Hh;
  (function (n) {
    function e(t) {
      let r = t;
      return r && r.writer !== void 0 && r.reader !== void 0;
    }
    n.is = e;
  })(Hh || (Hh = {}));
  var Uh;
  (function (n) {
    function e(t) {
      let r = t;
      return r && r.process !== void 0 && typeof r.detached == "boolean";
    }
    n.is = e;
  })(Uh || (Uh = {}));
  var Wh = class extends Ib.BaseLanguageClient {
    _serverOptions;
    _stdioOptions;
    _forceDebug;
    _serverProcess;
    _isDetached;
    _isInDebugMode;
    constructor(e, t, r, i, s) {
      let o, a, c, u, f;
      Bi.string(t) ? (o = e, a = t, c = r, u = i, f = !!s) : (o = e.toLowerCase(), a = e, c = t, u = r, f = i), f === void 0 && (f = !1), super(o, a, u), this._serverOptions = c, this._stdioOptions = u.stdioOptions ?? {
        stdout: (p, h) => {
          Mb.createInterface({
            input: p,
            crlfDelay: 1 / 0,
            terminal: !1,
            historySize: 0
          }).on("line", g => h.info(g));
        },
        stderr: (p, h) => {
          Mb.createInterface({
            input: p,
            crlfDelay: 1 / 0,
            terminal: !1,
            historySize: 0
          }).on("line", g => h.error(g));
        }
      }, this._forceDebug = f, this._isInDebugMode = f;
      try {
        this.checkVersion();
      } catch (p) {
        throw Bi.string(p.message) && this.outputChannel.appendLine(p.message), p;
      }
    }
    checkVersion() {
      let e = GE(Ur.version);
      if (!e) throw new Error(`No valid VS Code version detected. Version string is: ${Ur.version}`);
      if (e.prerelease && e.prerelease.length > 0 && (e.prerelease = []), !XE(e, Nb)) throw new Error(`The language client requires VS Code version ${Nb} but received version ${Ur.version}`);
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
          e.pid !== void 0 && (process.kill(e.pid, 0), (0, VE.terminate)(e));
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
      function t(h, g) {
        if (!h && !g) return;
        let y = Object.create(null);
        return Object.keys(process.env).forEach(_ => y[_] = process.env[_]), g && (y.ELECTRON_RUN_AS_NODE = "1", y.ELECTRON_NO_ASAR = "1"), h && Object.keys(h).forEach(_ => y[_] = h[_]), y;
      }
      let r = ["--debug=", "--debug-brk=", "--inspect=", "--inspect-brk="],
        i = ["--debug", "--debug-brk", "--inspect", "--inspect-brk"];
      function s() {
        let h = process.execArgv;
        return h ? h.some(g => r.some(y => g.startsWith(y)) || i.some(y => g === y)) : !1;
      }
      function o(h) {
        if (h.stdin === null || h.stdout === null || h.stderr === null) throw new Error("Process created without stdio streams");
      }
      let a = this._stdioOptions.stdout,
        c = this._stdioOptions.stderr,
        u = this._serverOptions;
      if (Bi.func(u)) return u().then(h => {
        if (Ib.MessageTransports.is(h)) return this._isDetached = !!h.detached, h;
        if (Hh.is(h)) return this._isDetached = !!h.detached, {
          reader: new Xe.StreamMessageReader(h.reader),
          writer: new Xe.StreamMessageWriter(h.writer)
        };
        {
          let g;
          return Uh.is(h) ? (g = h.process, this._isDetached = h.detached) : (g = h, this._isDetached = !1), c(g.stderr, this.outputChannel), {
            reader: new Xe.StreamMessageReader(g.stdout),
            writer: new Xe.StreamMessageWriter(g.stdin)
          };
        }
      });
      let f,
        p = u;
      return p.run || p.debug ? this._forceDebug || s() ? (f = p.debug, this._isInDebugMode = !0) : (f = p.run, this._isInDebugMode = !1) : f = u, this._getServerWorkingDir(f.options).then(h => {
        if ($h.is(f) && f.module) {
          let g = f,
            y = g.transport || Je.stdio;
          if (g.runtime) {
            let _ = [],
              D = g.options ?? Object.create(null);
            D.execArgv && D.execArgv.forEach(A => _.push(A)), _.push(g.module), g.args && g.args.forEach(A => _.push(A));
            let S = Object.create(null);
            S.cwd = h, S.env = t(D.env, !1);
            let C = this._getRuntimePath(g.runtime, h),
              R;
            if (y === Je.ipc ? (S.stdio = [null, null, null, "ipc"], _.push("--node-ipc")) : y === Je.stdio ? _.push("--stdio") : y === Je.pipe ? (R = (0, Xe.generateRandomPipeName)(), _.push(`--pipe=${R}`)) : Hr.isSocket(y) && _.push(`--socket=${y.port}`), _.push(`--clientProcessId=${process.pid.toString()}`), y === Je.ipc || y === Je.stdio) {
              let A = gr.spawn(C, _, S);
              return !A || !A.pid ? Ki(A, `Launching server using runtime ${C} failed.`) : (this._serverProcess = A, c(A.stderr, this.outputChannel), y === Je.ipc ? (a(A.stdout, this.outputChannel), Promise.resolve({
                reader: new Xe.IPCMessageReader(A),
                writer: new Xe.IPCMessageWriter(A)
              })) : Promise.resolve({
                reader: new Xe.StreamMessageReader(A.stdout),
                writer: new Xe.StreamMessageWriter(A.stdin)
              }));
            } else {
              if (y === Je.pipe) return (0, Xe.createClientPipeTransport)(R).then(A => {
                let F = gr.spawn(C, _, S);
                return !F || !F.pid ? Ki(F, `Launching server using runtime ${C} failed.`) : (this._serverProcess = F, c(F.stderr, this.outputChannel), a(F.stdout, this.outputChannel), A.onConnected().then(ee => ({
                  reader: ee[0],
                  writer: ee[1]
                })));
              });
              if (Hr.isSocket(y)) return (0, Xe.createClientSocketTransport)(y.port).then(A => {
                let F = gr.spawn(C, _, S);
                return !F || !F.pid ? Ki(F, `Launching server using runtime ${C} failed.`) : (this._serverProcess = F, c(F.stderr, this.outputChannel), a(F.stdout, this.outputChannel), A.onConnected().then(ee => ({
                  reader: ee[0],
                  writer: ee[1]
                })));
              });
            }
          } else {
            let _;
            return new Promise((D, S) => {
              let C = (g.args && g.args.slice()) ?? [];
              y === Je.ipc ? C.push("--node-ipc") : y === Je.stdio ? C.push("--stdio") : y === Je.pipe ? (_ = (0, Xe.generateRandomPipeName)(), C.push(`--pipe=${_}`)) : Hr.isSocket(y) && C.push(`--socket=${y.port}`), C.push(`--clientProcessId=${process.pid.toString()}`);
              let R = g.options ? {
                ...g.options
              } : Object.create(null);
              if (R.env = t(R.env, !0), R.execArgv = R.execArgv || [], R.cwd = h, R.silent = !0, y === Je.ipc || y === Je.stdio) {
                let A = gr.fork(g.module, C || [], R);
                o(A), this._serverProcess = A, c(A.stderr, this.outputChannel), y === Je.ipc ? (a(A.stdout, this.outputChannel), D({
                  reader: new Xe.IPCMessageReader(this._serverProcess),
                  writer: new Xe.IPCMessageWriter(this._serverProcess)
                })) : D({
                  reader: new Xe.StreamMessageReader(A.stdout),
                  writer: new Xe.StreamMessageWriter(A.stdin)
                });
              } else y === Je.pipe ? (0, Xe.createClientPipeTransport)(_).then(A => {
                let F = gr.fork(g.module, C || [], R);
                o(F), this._serverProcess = F, c(F.stderr, this.outputChannel), a(F.stdout, this.outputChannel), A.onConnected().then(ee => {
                  D({
                    reader: ee[0],
                    writer: ee[1]
                  });
                }, S);
              }, S) : Hr.isSocket(y) && (0, Xe.createClientSocketTransport)(y.port).then(A => {
                let F = gr.fork(g.module, C || [], R);
                o(F), this._serverProcess = F, c(F.stderr, this.outputChannel), a(F.stdout, this.outputChannel), A.onConnected().then(ee => {
                  D({
                    reader: ee[0],
                    writer: ee[1]
                  });
                }, S);
              }, S);
            });
          }
        } else if (kh.is(f) && f.command) {
          let g = f,
            y = f.args !== void 0 ? f.args.slice(0) : [],
            _,
            D = f.transport;
          if (D === Je.stdio) y.push("--stdio");else if (D === Je.pipe) _ = (0, Xe.generateRandomPipeName)(), y.push(`--pipe=${_}`);else if (Hr.isSocket(D)) y.push(`--socket=${D.port}`);else if (D === Je.ipc) throw new Error("Transport kind ipc is not support for command executable");
          let S = Object.assign({}, g.options);
          if (S.cwd = S.cwd || h, D === void 0 || D === Je.stdio) {
            let C = gr.spawn(g.command, y, S);
            return !C || !C.pid ? Ki(C, `Launching server using command ${g.command} failed.`) : (c(C.stderr, this.outputChannel), this._serverProcess = C, this._isDetached = !!S.detached, Promise.resolve({
              reader: new Xe.StreamMessageReader(C.stdout),
              writer: new Xe.StreamMessageWriter(C.stdin)
            }));
          } else {
            if (D === Je.pipe) return (0, Xe.createClientPipeTransport)(_).then(C => {
              let R = gr.spawn(g.command, y, S);
              return !R || !R.pid ? Ki(R, `Launching server using command ${g.command} failed.`) : (this._serverProcess = R, this._isDetached = !!S.detached, c(R.stderr, this.outputChannel), a(R.stdout, this.outputChannel), C.onConnected().then(A => ({
                reader: A[0],
                writer: A[1]
              })));
            });
            if (Hr.isSocket(D)) return (0, Xe.createClientSocketTransport)(D.port).then(C => {
              let R = gr.spawn(g.command, y, S);
              return !R || !R.pid ? Ki(R, `Launching server using command ${g.command} failed.`) : (this._serverProcess = R, this._isDetached = !!S.detached, c(R.stderr, this.outputChannel), a(R.stdout, this.outputChannel), C.onConnected().then(A => ({
                reader: A[0],
                writer: A[1]
              })));
            });
          }
        }
        return Promise.reject(new Error("Unsupported server configuration " + JSON.stringify(u, null, 4)));
      }).finally(() => {
        this._serverProcess !== void 0 && this._serverProcess.on("exit", (h, g) => {
          h === 0 ? this.info("Server process exited successfully", void 0, !1) : h !== null && this.error(`Server process exited with code ${h}.`, void 0, !1), g !== null && this.error(`Server process exited with signal ${g}.`, void 0, !1);
        });
      });
    }
    _getRuntimePath(e, t) {
      if (Ah.isAbsolute(e)) return e;
      let r = this._mainGetRootPath();
      if (r !== void 0) {
        let i = Ah.join(r, e);
        if (Lh.existsSync(i)) return i;
      }
      if (t !== void 0) {
        let i = Ah.join(t, e);
        if (Lh.existsSync(i)) return i;
      }
      return e;
    }
    _mainGetRootPath() {
      let e = Ur.workspace.workspaceFolders;
      if (!e || e.length === 0) return;
      let t = e[0];
      if (t.uri.scheme === "file") return t.uri.fsPath;
    }
    _getServerWorkingDir(e) {
      let t = e && e.cwd;
      return t || (t = this.clientOptions.workspaceFolder ? this.clientOptions.workspaceFolder.uri.fsPath : this._mainGetRootPath()), t ? new Promise(r => {
        Lh.lstat(t, (i, s) => {
          r(!i && s.isDirectory() ? t : void 0);
        });
      }) : Promise.resolve(void 0);
    }
  };
  gt.LanguageClient = Wh;
  var zh = class {
    _client;
    _setting;
    _listeners;
    constructor(e, t) {
      this._client = e, this._setting = t, this._listeners = [];
    }
    start() {
      return Ur.workspace.onDidChangeConfiguration(this.onDidChangeConfiguration, this, this._listeners), this.onDidChangeConfiguration(), new Ur.Disposable(() => {
        this._client.needsStop() && this._client.stop();
      });
    }
    onDidChangeConfiguration() {
      let e = this._setting.indexOf("."),
        t = e >= 0 ? this._setting.substr(0, e) : this._setting,
        r = e >= 0 ? this._setting.substr(e + 1) : void 0,
        i = r ? Ur.workspace.getConfiguration(t).get(r, !1) : Ur.workspace.getConfiguration(t);
      i && this._client.needsStart() ? this._client.start().catch(s => this._client.error("Start failed after configuration change", s, "force")) : !i && this._client.needsStop() && this._client.stop().catch(s => this._client.error("Stop failed after configuration change", s, "force"));
    }
  };
  gt.SettingMonitor = zh;
  function Ki(n, e) {
    return n === null ? Promise.reject(e) : new Promise((t, r) => {
      n.on("error", i => {
        r(`${e} ${i}`);
      }), setImmediate(() => r(e));
    });
  }
});
var t0 = {};
Ua(t0, {
  activate: () => YE,
  deactivate: () => ZE
});
module.exports = Qi(t0);
var Ra = Ji(require("fs")),
  dh = require("vscode");
var $r = require("vscode"),
  lh = Ji(Pa()),
  pv;
(e => e.type = new lh.RequestType("fs/stat"))(pv ||= {});
var gv;
(e => e.type = new lh.RequestType("fs/readDir"))(gv ||= {});
function mv(n, e) {
  let t = [];
  return t.push(n.onRequest(gv.type, r => {
    let i = $r.Uri.parse(r);
    return i.scheme === "file" && e.fileFs ? e.fileFs.readDirectory(r) : $r.workspace.fs.readDirectory(i);
  })), t.push(n.onRequest(pv.type, r => {
    let i = $r.Uri.parse(r);
    return i.scheme === "file" && e.fileFs ? e.fileFs.stat(r) : $r.workspace.fs.stat(i);
  })), $r.Disposable.from(...t);
}
function yv() {
  function n(e) {
    if (!e.startsWith("file:")) throw new Error("fileRequestService can only handle file URLs");
  }
  return {
    stat(e) {
      return n(e), new Promise((t, r) => {
        let i = dh.Uri.parse(e);
        Ra.stat(i.fsPath, (s, o) => {
          if (s) return s.code === "ENOENT" ? t({
            type: 0,
            ctime: -1,
            mtime: -1,
            size: -1
          }) : r(s);
          let a = 0;
          o.isFile() ? a = 1 : o.isDirectory() ? a = 2 : o.isSymbolicLink() && (a = 64), t({
            type: a,
            ctime: o.ctime.getTime(),
            mtime: o.mtime.getTime(),
            size: o.size
          });
        });
      });
    },
    readDirectory(e) {
      return n(e), new Promise((t, r) => {
        let i = dh.Uri.parse(e).fsPath;
        Ra.readdir(i, {
          withFileTypes: !0
        }, (s, o) => {
          if (s) return r(s);
          t(o.map(a => a.isSymbolicLink() ? [a.name, 64] : a.isDirectory() ? [a.name, 2] : a.isFile() ? [a.name, 1] : [a.name, 0]));
        });
      });
    }
  };
}
var kb = require("vscode");
var ne = require("vscode"),
  _n = Ji(Pa());
var _t = require("vscode");
var _v;