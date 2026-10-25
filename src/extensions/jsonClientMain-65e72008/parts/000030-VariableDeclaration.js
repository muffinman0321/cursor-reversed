var Hh = I((Qq, Fb) => {
  "use strict";

  var $E = /\s+/g,
    Uh = class n {
      constructor(e, t) {
        if (t = UE(t), e instanceof n) return e.loose === !!t.loose && e.includePrerelease === !!t.includePrerelease ? e : new n(e.raw, t);
        if (e instanceof Wh) return this.raw = e.value, this.set = [[e]], this.formatted = void 0, this;
        if (this.options = t, this.loose = !!t.loose, this.includePrerelease = !!t.includePrerelease, this.raw = e.trim().replace($E, " "), this.set = this.raw.split("||").map(r => this.parseRange(r.trim())).filter(r => r.length), !this.set.length) throw new TypeError(`Invalid SemVer Range: ${this.raw}`);
        if (this.set.length > 1) {
          let r = this.set[0];
          if (this.set = this.set.filter(i => !jb(i[0])), this.set.length === 0) this.set = [r];else if (this.set.length > 1) {
            for (let i of this.set) if (i.length === 1 && QE(i[0])) {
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
        e = e.replace(JE, "");
        let r = ((this.options.includePrerelease && VE) | (this.options.loose && XE)) + ":" + e,
          i = Ib.get(r);
        if (i) return i;
        let s = this.options.loose,
          o = s ? xt[mt.HYPHENRANGELOOSE] : xt[mt.HYPHENRANGE];
        e = e.replace(o, c0(this.options.includePrerelease)), ke("hyphen replace", e), e = e.replace(xt[mt.COMPARATORTRIM], KE), ke("comparator trim", e), e = e.replace(xt[mt.TILDETRIM], BE), ke("tilde trim", e), e = e.replace(xt[mt.CARETTRIM], GE), ke("caret trim", e);
        let a = e.split(" ").map(h => YE(h, this.options)).join(" ").split(/\s+/).map(h => a0(h, this.options));
        s && (a = a.filter(h => (ke("loose invalid filter", h, this.options), !!h.match(xt[mt.COMPARATORLOOSE])))), ke("range list", a);
        let c = new Map(),
          l = a.map(h => new Wh(h, this.options));
        for (let h of l) {
          if (jb(h)) return [h];
          c.set(h.value, h);
        }
        c.size > 1 && c.has("") && c.delete("");
        let d = [...c.values()];
        return Ib.set(r, d), d;
      }
      intersects(e, t) {
        if (!(e instanceof n)) throw new TypeError("a Range is required");
        return this.set.some(r => Nb(r, t) && e.set.some(i => Nb(i, t) && r.every(s => i.every(o => s.intersects(o, t)))));
      }
      test(e) {
        if (!e) return !1;
        if (typeof e == "string") try {
          e = new WE(e, this.options);
        } catch {
          return !1;
        }
        for (let t = 0; t < this.set.length; t++) if (u0(this.set[t], e, this.options)) return !0;
        return !1;
      }
    };
  Fb.exports = Uh;
  var HE = ub(),
    Ib = new HE(),
    UE = Aa(),
    Wh = Mb(),
    ke = Ks(),
    WE = Bs(),
    {
      safeRe: xt,
      src: zE,
      t: mt,
      comparatorTrimReplace: KE,
      tildeTrimReplace: BE,
      caretTrimReplace: GE
    } = La(),
    {
      FLAG_INCLUDE_PRERELEASE: VE,
      FLAG_LOOSE: XE
    } = Fa(),
    JE = new RegExp(zE[mt.BUILD], "g"),
    jb = n => n.value === "<0.0.0-0",
    QE = n => n.value === "",
    Nb = (n, e) => {
      let t = !0,
        r = n.slice(),
        i = r.pop();
      for (; t && r.length;) t = r.every(s => i.intersects(s, e)), i = r.pop();
      return t;
    },
    YE = (n, e) => (n = n.replace(xt[mt.BUILD], ""), ke("comp", n, e), n = n0(n, e), ke("caret", n), n = e0(n, e), ke("tildes", n), n = i0(n, e), ke("xrange", n), n = o0(n, e), ke("stars", n), n),
    st = n => !n || n.toLowerCase() === "x" || n === "*",
    ZE = (n, e, t) => st(n) && !st(e) || st(e) && t && !st(t),
    e0 = (n, e) => n.trim().split(/\s+/).map(t => t0(t, e)).join(" "),
    t0 = (n, e) => {
      let t = e.loose ? xt[mt.TILDELOOSE] : xt[mt.TILDE],
        r = e.includePrerelease ? "-0" : "";
      return n.replace(t, (i, s, o, a, c) => {
        ke("tilde", n, i, s, o, a, c);
        let l;
        return st(s) ? l = "" : st(o) ? l = `>=${s}.0.0${r} <${+s + 1}.0.0-0` : st(a) ? l = `>=${s}.${o}.0${r} <${s}.${+o + 1}.0-0` : c ? (ke("replaceTilde pr", c), l = `>=${s}.${o}.${a}-${c} <${s}.${+o + 1}.0-0`) : l = `>=${s}.${o}.${a} <${s}.${+o + 1}.0-0`, ke("tilde return", l), l;
      });
    },
    n0 = (n, e) => n.trim().split(/\s+/).map(t => r0(t, e)).join(" "),
    r0 = (n, e) => {
      ke("caret", n, e);
      let t = e.loose ? xt[mt.CARETLOOSE] : xt[mt.CARET],
        r = e.includePrerelease ? "-0" : "";
      return n.replace(t, (i, s, o, a, c) => {
        ke("caret", n, i, s, o, a, c);
        let l;
        return st(s) ? l = "" : st(o) ? l = `>=${s}.0.0${r} <${+s + 1}.0.0-0` : st(a) ? s === "0" ? l = `>=${s}.${o}.0${r} <${s}.${+o + 1}.0-0` : l = `>=${s}.${o}.0${r} <${+s + 1}.0.0-0` : c ? (ke("replaceCaret pr", c), s === "0" ? o === "0" ? l = `>=${s}.${o}.${a}-${c} <${s}.${o}.${+a + 1}-0` : l = `>=${s}.${o}.${a}-${c} <${s}.${+o + 1}.0-0` : l = `>=${s}.${o}.${a}-${c} <${+s + 1}.0.0-0`) : (ke("no pr"), s === "0" ? o === "0" ? l = `>=${s}.${o}.${a} <${s}.${o}.${+a + 1}-0` : l = `>=${s}.${o}.${a} <${s}.${+o + 1}.0-0` : l = `>=${s}.${o}.${a} <${+s + 1}.0.0-0`), ke("caret return", l), l;
      });
    },
    i0 = (n, e) => (ke("replaceXRanges", n, e), n.split(/\s+/).map(t => s0(t, e)).join(" ")),
    s0 = (n, e) => {
      n = n.trim();
      let t = e.loose ? xt[mt.XRANGELOOSE] : xt[mt.XRANGE];
      return n.replace(t, (r, i, s, o, a, c) => {
        if (ke("xRange", n, r, i, s, o, a, c), ZE(s, o, a)) return n;
        let l = st(s),
          d = l || st(o),
          h = d || st(a),
          p = h;
        return i === "=" && p && (i = ""), c = e.includePrerelease ? "-0" : "", l ? i === ">" || i === "<" ? r = "<0.0.0-0" : r = "*" : i && p ? (d && (o = 0), a = 0, i === ">" ? (i = ">=", d ? (s = +s + 1, o = 0, a = 0) : (o = +o + 1, a = 0)) : i === "<=" && (i = "<", d ? s = +s + 1 : o = +o + 1), i === "<" && (c = "-0"), r = `${i + s}.${o}.${a}${c}`) : d ? r = `>=${s}.0.0${c} <${+s + 1}.0.0-0` : h && (r = `>=${s}.${o}.0${c} <${s}.${+o + 1}.0-0`), ke("xRange return", r), r;
      });
    },
    o0 = (n, e) => (ke("replaceStars", n, e), n.trim().replace(xt[mt.STAR], "")),
    a0 = (n, e) => (ke("replaceGTE0", n, e), n.trim().replace(xt[e.includePrerelease ? mt.GTE0PRE : mt.GTE0], "")),
    c0 = n => (e, t, r, i, s, o, a, c, l, d, h, p) => (st(r) ? t = "" : st(i) ? t = `>=${r}.0.0${n ? "-0" : ""}` : st(s) ? t = `>=${r}.${i}.0${n ? "-0" : ""}` : o ? t = `>=${t}` : t = `>=${t}${n ? "-0" : ""}`, st(l) ? c = "" : st(d) ? c = `<${+l + 1}.0.0-0` : st(h) ? c = `<${l}.${+d + 1}.0-0` : p ? c = `<=${l}.${d}.${h}-${p}` : n ? c = `<${l}.${d}.${+h + 1}-0` : c = `<=${c}`, `${t} ${c}`.trim()),
    u0 = (n, e, t) => {
      for (let r = 0; r < n.length; r++) if (!n[r].test(e)) return !1;
      if (e.prerelease.length && !t.includePrerelease) {
        for (let r = 0; r < n.length; r++) if (ke(n[r].semver), n[r].semver !== Wh.ANY && n[r].semver.prerelease.length > 0) {
          let i = n[r].semver;
          if (i.major === e.major && i.minor === e.minor && i.patch === e.patch) return !0;
        }
        return !1;
      }
      return !0;
    };
});
var Ab = I((Yq, Lb) => {
  "use strict";

  var l0 = Hh(),
    d0 = (n, e, t) => {
      try {
        e = new l0(e, t);
      } catch {
        return !1;
      }
      return e.test(n);
    };
  Lb.exports = d0;
});
var zb = I(dt => {
  "use strict";

  var Ub = dt && dt.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    f0 = dt && dt.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    Vs = dt && dt.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && Ub(t, e, r[i]);
        return f0(t, e), t;
      };
    })(),
    Wb = dt && dt.__exportStar || function (n, e) {
      for (var t in n) t !== "default" && !Object.prototype.hasOwnProperty.call(e, t) && Ub(e, n, t);
    };
  Object.defineProperty(dt, "__esModule", {
    value: !0
  });
  dt.SettingMonitor = dt.LanguageClient = dt.TransportKind = void 0;
  var pr = Vs(require("child_process")),
    zh = Vs(require("fs")),
    Kh = Vs(require("path")),
    kb = Vs(require("readline")),
    Ur = require("vscode"),
    Gi = Vs(Yt()),
    $b = gh(),
    h0 = Uv(),
    Ge = Mh(),
    p0 = ab(),
    g0 = Ab();
  Wb(Mh(), dt);
  Wb(yh(), dt);
  var Hb = "^1.91.0",
    Ve;
  (function (n) {
    n[n.stdio = 0] = "stdio", n[n.ipc = 1] = "ipc", n[n.pipe = 2] = "pipe", n[n.socket = 3] = "socket";
  })(Ve || (dt.TransportKind = Ve = {}));
  var Hr;
  (function (n) {
    function e(t) {
      let r = t;
      return r && r.kind === Ve.socket && Gi.number(r.port);
    }
    n.isSocket = e;
  })(Hr || (Hr = {}));
  var Bh;
  (function (n) {
    function e(t) {
      return Gi.string(t.command);
    }
    n.is = e;
  })(Bh || (Bh = {}));
  var Gh;
  (function (n) {
    function e(t) {
      return Gi.string(t.module);
    }
    n.is = e;
  })(Gh || (Gh = {}));
  var Vh;
  (function (n) {
    function e(t) {
      let r = t;
      return r && r.writer !== void 0 && r.reader !== void 0;
    }
    n.is = e;
  })(Vh || (Vh = {}));
  var Xh;
  (function (n) {
    function e(t) {
      let r = t;
      return r && r.process !== void 0 && typeof r.detached == "boolean";
    }
    n.is = e;
  })(Xh || (Xh = {}));
  var Jh = class extends $b.BaseLanguageClient {
    _serverOptions;
    _stdioOptions;
    _forceDebug;
    _serverProcess;
    _isDetached;
    _isInDebugMode;
    constructor(e, t, r, i, s) {
      let o, a, c, l, d;
      Gi.string(t) ? (o = e, a = t, c = r, l = i, d = !!s) : (o = e.toLowerCase(), a = e, c = t, l = r, d = i), d === void 0 && (d = !1), super(o, a, l), this._serverOptions = c, this._stdioOptions = l.stdioOptions ?? {
        stdout: (h, p) => {
          kb.createInterface({
            input: h,
            crlfDelay: 1 / 0,
            terminal: !1,
            historySize: 0
          }).on("line", m => p.info(m));
        },
        stderr: (h, p) => {
          kb.createInterface({
            input: h,
            crlfDelay: 1 / 0,
            terminal: !1,
            historySize: 0
          }).on("line", m => p.error(m));
        }
      }, this._forceDebug = d, this._isInDebugMode = d;
      try {
        this.checkVersion();
      } catch (h) {
        throw Gi.string(h.message) && this.outputChannel.appendLine(h.message), h;
      }
    }
    checkVersion() {
      let e = p0(Ur.version);
      if (!e) throw new Error(`No valid VS Code version detected. Version string is: ${Ur.version}`);
      if (e.prerelease && e.prerelease.length > 0 && (e.prerelease = []), !g0(e, Hb)) throw new Error(`The language client requires VS Code version ${Hb} but received version ${Ur.version}`);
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
          e.pid !== void 0 && (process.kill(e.pid, 0), (0, h0.terminate)(e));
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
      function t(p, m) {
        if (!p && !m) return;
        let g = Object.create(null);
        return Object.keys(process.env).forEach(y => g[y] = process.env[y]), m && (g.ELECTRON_RUN_AS_NODE = "1", g.ELECTRON_NO_ASAR = "1"), p && Object.keys(p).forEach(y => g[y] = p[y]), g;
      }
      let r = ["--debug=", "--debug-brk=", "--inspect=", "--inspect-brk="],
        i = ["--debug", "--debug-brk", "--inspect", "--inspect-brk"];
      function s() {
        let p = process.execArgv;
        return p ? p.some(m => r.some(g => m.startsWith(g)) || i.some(g => m === g)) : !1;
      }
      function o(p) {
        if (p.stdin === null || p.stdout === null || p.stderr === null) throw new Error("Process created without stdio streams");
      }
      let a = this._stdioOptions.stdout,
        c = this._stdioOptions.stderr,
        l = this._serverOptions;
      if (Gi.func(l)) return l().then(p => {
        if ($b.MessageTransports.is(p)) return this._isDetached = !!p.detached, p;
        if (Vh.is(p)) return this._isDetached = !!p.detached, {
          reader: new Ge.StreamMessageReader(p.reader),
          writer: new Ge.StreamMessageWriter(p.writer)
        };
        {
          let m;
          return Xh.is(p) ? (m = p.process, this._isDetached = p.detached) : (m = p, this._isDetached = !1), c(m.stderr, this.outputChannel), {
            reader: new Ge.StreamMessageReader(m.stdout),
            writer: new Ge.StreamMessageWriter(m.stdin)
          };
        }
      });
      let d,
        h = l;
      return h.run || h.debug ? this._forceDebug || s() ? (d = h.debug, this._isInDebugMode = !0) : (d = h.run, this._isInDebugMode = !1) : d = l, this._getServerWorkingDir(d.options).then(p => {
        if (Gh.is(d) && d.module) {
          let m = d,
            g = m.transport || Ve.stdio;
          if (m.runtime) {
            let y = [],
              R = m.options ?? Object.create(null);
            R.execArgv && R.execArgv.forEach(A => y.push(A)), y.push(m.module), m.args && m.args.forEach(A => y.push(A));
            let T = Object.create(null);
            T.cwd = p, T.env = t(R.env, !1);
            let v = this._getRuntimePath(m.runtime, p),
              D;
            if (g === Ve.ipc ? (T.stdio = [null, null, null, "ipc"], y.push("--node-ipc")) : g === Ve.stdio ? y.push("--stdio") : g === Ve.pipe ? (D = (0, Ge.generateRandomPipeName)(), y.push(`--pipe=${D}`)) : Hr.isSocket(g) && y.push(`--socket=${g.port}`), y.push(`--clientProcessId=${process.pid.toString()}`), g === Ve.ipc || g === Ve.stdio) {
              let A = pr.spawn(v, y, T);
              return !A || !A.pid ? Bi(A, `Launching server using runtime ${v} failed.`) : (this._serverProcess = A, c(A.stderr, this.outputChannel), g === Ve.ipc ? (a(A.stdout, this.outputChannel), Promise.resolve({
                reader: new Ge.IPCMessageReader(A),
                writer: new Ge.IPCMessageWriter(A)
              })) : Promise.resolve({
                reader: new Ge.StreamMessageReader(A.stdout),
                writer: new Ge.StreamMessageWriter(A.stdin)
              }));
            } else {
              if (g === Ve.pipe) return (0, Ge.createClientPipeTransport)(D).then(A => {
                let E = pr.spawn(v, y, T);
                return !E || !E.pid ? Bi(E, `Launching server using runtime ${v} failed.`) : (this._serverProcess = E, c(E.stderr, this.outputChannel), a(E.stdout, this.outputChannel), A.onConnected().then(w => ({
                  reader: w[0],
                  writer: w[1]
                })));
              });
              if (Hr.isSocket(g)) return (0, Ge.createClientSocketTransport)(g.port).then(A => {
                let E = pr.spawn(v, y, T);
                return !E || !E.pid ? Bi(E, `Launching server using runtime ${v} failed.`) : (this._serverProcess = E, c(E.stderr, this.outputChannel), a(E.stdout, this.outputChannel), A.onConnected().then(w => ({
                  reader: w[0],
                  writer: w[1]
                })));
              });
            }
          } else {
            let y;
            return new Promise((R, T) => {
              let v = (m.args && m.args.slice()) ?? [];
              g === Ve.ipc ? v.push("--node-ipc") : g === Ve.stdio ? v.push("--stdio") : g === Ve.pipe ? (y = (0, Ge.generateRandomPipeName)(), v.push(`--pipe=${y}`)) : Hr.isSocket(g) && v.push(`--socket=${g.port}`), v.push(`--clientProcessId=${process.pid.toString()}`);
              let D = m.options ? {
                ...m.options
              } : Object.create(null);
              if (D.env = t(D.env, !0), D.execArgv = D.execArgv || [], D.cwd = p, D.silent = !0, g === Ve.ipc || g === Ve.stdio) {
                let A = pr.fork(m.module, v || [], D);
                o(A), this._serverProcess = A, c(A.stderr, this.outputChannel), g === Ve.ipc ? (a(A.stdout, this.outputChannel), R({
                  reader: new Ge.IPCMessageReader(this._serverProcess),
                  writer: new Ge.IPCMessageWriter(this._serverProcess)
                })) : R({
                  reader: new Ge.StreamMessageReader(A.stdout),
                  writer: new Ge.StreamMessageWriter(A.stdin)
                });
              } else g === Ve.pipe ? (0, Ge.createClientPipeTransport)(y).then(A => {
                let E = pr.fork(m.module, v || [], D);
                o(E), this._serverProcess = E, c(E.stderr, this.outputChannel), a(E.stdout, this.outputChannel), A.onConnected().then(w => {
                  R({
                    reader: w[0],
                    writer: w[1]
                  });
                }, T);
              }, T) : Hr.isSocket(g) && (0, Ge.createClientSocketTransport)(g.port).then(A => {
                let E = pr.fork(m.module, v || [], D);
                o(E), this._serverProcess = E, c(E.stderr, this.outputChannel), a(E.stdout, this.outputChannel), A.onConnected().then(w => {
                  R({
                    reader: w[0],
                    writer: w[1]
                  });
                }, T);
              }, T);
            });
          }
        } else if (Bh.is(d) && d.command) {
          let m = d,
            g = d.args !== void 0 ? d.args.slice(0) : [],
            y,
            R = d.transport;
          if (R === Ve.stdio) g.push("--stdio");else if (R === Ve.pipe) y = (0, Ge.generateRandomPipeName)(), g.push(`--pipe=${y}`);else if (Hr.isSocket(R)) g.push(`--socket=${R.port}`);else if (R === Ve.ipc) throw new Error("Transport kind ipc is not support for command executable");
          let T = Object.assign({}, m.options);
          if (T.cwd = T.cwd || p, R === void 0 || R === Ve.stdio) {
            let v = pr.spawn(m.command, g, T);
            return !v || !v.pid ? Bi(v, `Launching server using command ${m.command} failed.`) : (c(v.stderr, this.outputChannel), this._serverProcess = v, this._isDetached = !!T.detached, Promise.resolve({
              reader: new Ge.StreamMessageReader(v.stdout),
              writer: new Ge.StreamMessageWriter(v.stdin)
            }));
          } else {
            if (R === Ve.pipe) return (0, Ge.createClientPipeTransport)(y).then(v => {
              let D = pr.spawn(m.command, g, T);
              return !D || !D.pid ? Bi(D, `Launching server using command ${m.command} failed.`) : (this._serverProcess = D, this._isDetached = !!T.detached, c(D.stderr, this.outputChannel), a(D.stdout, this.outputChannel), v.onConnected().then(A => ({
                reader: A[0],
                writer: A[1]
              })));
            });
            if (Hr.isSocket(R)) return (0, Ge.createClientSocketTransport)(R.port).then(v => {
              let D = pr.spawn(m.command, g, T);
              return !D || !D.pid ? Bi(D, `Launching server using command ${m.command} failed.`) : (this._serverProcess = D, this._isDetached = !!T.detached, c(D.stderr, this.outputChannel), a(D.stdout, this.outputChannel), v.onConnected().then(A => ({
                reader: A[0],
                writer: A[1]
              })));
            });
          }
        }
        return Promise.reject(new Error("Unsupported server configuration " + JSON.stringify(l, null, 4)));
      }).finally(() => {
        this._serverProcess !== void 0 && this._serverProcess.on("exit", (p, m) => {
          p === 0 ? this.info("Server process exited successfully", void 0, !1) : p !== null && this.error(`Server process exited with code ${p}.`, void 0, !1), m !== null && this.error(`Server process exited with signal ${m}.`, void 0, !1);
        });
      });
    }
    _getRuntimePath(e, t) {
      if (Kh.isAbsolute(e)) return e;
      let r = this._mainGetRootPath();
      if (r !== void 0) {
        let i = Kh.join(r, e);
        if (zh.existsSync(i)) return i;
      }
      if (t !== void 0) {
        let i = Kh.join(t, e);
        if (zh.existsSync(i)) return i;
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
        zh.lstat(t, (i, s) => {
          r(!i && s.isDirectory() ? t : void 0);
        });
      }) : Promise.resolve(void 0);
    }
  };
  dt.LanguageClient = Jh;
  var Qh = class {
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
  dt.SettingMonitor = Qh;
  function Bi(n, e) {
    return n === null ? Promise.reject(e) : new Promise((t, r) => {
      n.on("error", i => {
        r(`${e} ${i}`);
      }), setImmediate(() => r(e));
    });
  }
});