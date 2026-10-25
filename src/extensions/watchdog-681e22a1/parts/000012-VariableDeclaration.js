var hl = g((lE, Mt) => {
    "use strict";

    var dl = I("child_process"),
      mo = ul(),
      yo = fl();
    function pl(t, e, n) {
      let r = mo(t, e, n),
        i = dl.spawn(r.command, r.args, r.options);
      return yo.hookChildProcess(i, r), i;
    }
    function xv(t, e, n) {
      let r = mo(t, e, n),
        i = dl.spawnSync(r.command, r.args, r.options);
      return i.error = i.error || yo.verifyENOENTSync(i.status, r), i;
    }
    Mt.exports = pl;
    Mt.exports.spawn = pl;
    Mt.exports.sync = xv;
    Mt.exports._parse = mo;
    Mt.exports._enoent = yo;
  });
  var ml = g((fE, gl) => {
    "use strict";

    gl.exports = t => {
      let e = typeof t == "string" ? `
` : 10,
        n = typeof t == "string" ? "\r" : 13;
      return t[t.length - 1] === e && (t = t.slice(0, t.length - 1)), t[t.length - 1] === n && (t = t.slice(0, t.length - 1)), t;
    };
  });
  var _l = g((dE, _o) => {
    "use strict";

    var yl = (t = {}) => {
      let e = t.env || process.env;
      return (t.platform || process.platform) !== "win32" ? "PATH" : Object.keys(e).reverse().find(r => r.toUpperCase() === "PATH") || "Path";
    };
    _o.exports = yl;
    _o.exports.default = yl;
  });
  var wl = g((pE, fn) => {
    "use strict";

    var ln = I("path"),
      vl = _l(),
      bl = t => {
        t = {
          cwd: process.cwd(),
          path: process.env[vl()],
          execPath: process.execPath,
          ...t
        };
        let e,
          n = ln.resolve(t.cwd),
          r = [];
        for (; e !== n;) r.push(ln.join(n, "node_modules/.bin")), e = n, n = ln.resolve(n, "..");
        let i = ln.resolve(t.cwd, t.execPath, "..");
        return r.push(i), r.concat(t.path).join(ln.delimiter);
      };
    fn.exports = bl;
    fn.exports.default = bl;
    fn.exports.env = t => {
      t = {
        env: process.env,
        ...t
      };
      let e = {
          ...t.env
        },
        n = vl({
          env: e
        });
      return t.path = e[n], e[n] = fn.exports(t), e;
    };
  });
  var Tl = g((hE, vo) => {
    "use strict";

    var Sl = (t, e) => {
      for (let n of Reflect.ownKeys(e)) Object.defineProperty(t, n, Object.getOwnPropertyDescriptor(e, n));
      return t;
    };
    vo.exports = Sl;
    vo.exports.default = Sl;
  });
  var xl = g((gE, Or) => {
    "use strict";

    var Av = Tl(),
      Ir = new WeakMap(),
      El = (t, e = {}) => {
        if (typeof t != "function") throw new TypeError("Expected a function");
        let n,
          r = 0,
          i = t.displayName || t.name || "<anonymous>",
          o = function (...s) {
            if (Ir.set(o, ++r), r === 1) n = t.apply(this, s), t = null;else if (e.throw === !0) throw new Error(`Function \`${i}\` can only be called once`);
            return n;
          };
        return Av(o, t), Ir.set(o, r), o;
      };
    Or.exports = El;
    Or.exports.default = El;
    Or.exports.callCount = t => {
      if (!Ir.has(t)) throw new Error(`The given function \`${t.name}\` is not wrapped by the \`onetime\` package`);
      return Ir.get(t);
    };
  });
  var Al = g(Nr => {
    "use strict";

    Object.defineProperty(Nr, "__esModule", {
      value: !0
    });
    Nr.SIGNALS = void 0;
    var Cv = [{
      name: "SIGHUP",
      number: 1,
      action: "terminate",
      description: "Terminal closed",
      standard: "posix"
    }, {
      name: "SIGINT",
      number: 2,
      action: "terminate",
      description: "User interruption with CTRL-C",
      standard: "ansi"
    }, {
      name: "SIGQUIT",
      number: 3,
      action: "core",
      description: "User interruption with CTRL-\\",
      standard: "posix"
    }, {
      name: "SIGILL",
      number: 4,
      action: "core",
      description: "Invalid machine instruction",
      standard: "ansi"
    }, {
      name: "SIGTRAP",
      number: 5,
      action: "core",
      description: "Debugger breakpoint",
      standard: "posix"
    }, {
      name: "SIGABRT",
      number: 6,
      action: "core",
      description: "Aborted",
      standard: "ansi"
    }, {
      name: "SIGIOT",
      number: 6,
      action: "core",
      description: "Aborted",
      standard: "bsd"
    }, {
      name: "SIGBUS",
      number: 7,
      action: "core",
      description: "Bus error due to misaligned, non-existing address or paging error",
      standard: "bsd"
    }, {
      name: "SIGEMT",
      number: 7,
      action: "terminate",
      description: "Command should be emulated but is not implemented",
      standard: "other"
    }, {
      name: "SIGFPE",
      number: 8,
      action: "core",
      description: "Floating point arithmetic error",
      standard: "ansi"
    }, {
      name: "SIGKILL",
      number: 9,
      action: "terminate",
      description: "Forced termination",
      standard: "posix",
      forced: !0
    }, {
      name: "SIGUSR1",
      number: 10,
      action: "terminate",
      description: "Application-specific signal",
      standard: "posix"
    }, {
      name: "SIGSEGV",
      number: 11,
      action: "core",
      description: "Segmentation fault",
      standard: "ansi"
    }, {
      name: "SIGUSR2",
      number: 12,
      action: "terminate",
      description: "Application-specific signal",
      standard: "posix"
    }, {
      name: "SIGPIPE",
      number: 13,
      action: "terminate",
      description: "Broken pipe or socket",
      standard: "posix"
    }, {
      name: "SIGALRM",
      number: 14,
      action: "terminate",
      description: "Timeout or timer",
      standard: "posix"
    }, {
      name: "SIGTERM",
      number: 15,
      action: "terminate",
      description: "Termination",
      standard: "ansi"
    }, {
      name: "SIGSTKFLT",
      number: 16,
      action: "terminate",
      description: "Stack is empty or overflowed",
      standard: "other"
    }, {
      name: "SIGCHLD",
      number: 17,
      action: "ignore",
      description: "Child process terminated, paused or unpaused",
      standard: "posix"
    }, {
      name: "SIGCLD",
      number: 17,
      action: "ignore",
      description: "Child process terminated, paused or unpaused",
      standard: "other"
    }, {
      name: "SIGCONT",
      number: 18,
      action: "unpause",
      description: "Unpaused",
      standard: "posix",
      forced: !0
    }, {
      name: "SIGSTOP",
      number: 19,
      action: "pause",
      description: "Paused",
      standard: "posix",
      forced: !0
    }, {
      name: "SIGTSTP",
      number: 20,
      action: "pause",
      description: 'Paused using CTRL-Z or "suspend"',
      standard: "posix"
    }, {
      name: "SIGTTIN",
      number: 21,
      action: "pause",
      description: "Background process cannot read terminal input",
      standard: "posix"
    }, {
      name: "SIGBREAK",
      number: 21,
      action: "terminate",
      description: "User interruption with CTRL-BREAK",
      standard: "other"
    }, {
      name: "SIGTTOU",
      number: 22,
      action: "pause",
      description: "Background process cannot write to terminal output",
      standard: "posix"
    }, {
      name: "SIGURG",
      number: 23,
      action: "ignore",
      description: "Socket received out-of-band data",
      standard: "bsd"
    }, {
      name: "SIGXCPU",
      number: 24,
      action: "core",
      description: "Process timed out",
      standard: "bsd"
    }, {
      name: "SIGXFSZ",
      number: 25,
      action: "core",
      description: "File too big",
      standard: "bsd"
    }, {
      name: "SIGVTALRM",
      number: 26,
      action: "terminate",
      description: "Timeout or timer",
      standard: "bsd"
    }, {
      name: "SIGPROF",
      number: 27,
      action: "terminate",
      description: "Timeout or timer",
      standard: "bsd"
    }, {
      name: "SIGWINCH",
      number: 28,
      action: "ignore",
      description: "Terminal window size changed",
      standard: "bsd"
    }, {
      name: "SIGIO",
      number: 29,
      action: "terminate",
      description: "I/O is available",
      standard: "other"
    }, {
      name: "SIGPOLL",
      number: 29,
      action: "terminate",
      description: "Watched event",
      standard: "other"
    }, {
      name: "SIGINFO",
      number: 29,
      action: "ignore",
      description: "Request for process information",
      standard: "other"
    }, {
      name: "SIGPWR",
      number: 30,
      action: "terminate",
      description: "Device running out of power",
      standard: "systemv"
    }, {
      name: "SIGSYS",
      number: 31,
      action: "core",
      description: "Invalid system call",
      standard: "other"
    }, {
      name: "SIGUNUSED",
      number: 31,
      action: "terminate",
      description: "Invalid system call",
      standard: "other"
    }];
    Nr.SIGNALS = Cv;
  });
  var bo = g(Dt => {
    "use strict";

    Object.defineProperty(Dt, "__esModule", {
      value: !0
    });
    Dt.SIGRTMAX = Dt.getRealtimeSignals = void 0;
    var Iv = function () {
      let t = Il - Cl + 1;
      return Array.from({
        length: t
      }, Ov);
    };
    Dt.getRealtimeSignals = Iv;
    var Ov = function (t, e) {
        return {
          name: `SIGRT${e + 1}`,
          number: Cl + e,
          action: "terminate",
          description: "Application-specific signal (realtime)",
          standard: "posix"
        };
      },
      Cl = 34,
      Il = 64;
    Dt.SIGRTMAX = Il;
  });
  var Ol = g(Pr => {
    "use strict";

    Object.defineProperty(Pr, "__esModule", {
      value: !0
    });
    Pr.getSignals = void 0;
    var Nv = I("os"),
      Pv = Al(),
      Rv = bo(),
      Mv = function () {
        let t = (0, Rv.getRealtimeSignals)();
        return [...Pv.SIGNALS, ...t].map(Dv);
      };
    Pr.getSignals = Mv;
    var Dv = function ({
      name: t,
      number: e,
      description: n,
      action: r,
      forced: i = !1,
      standard: o
    }) {
      let {
          signals: {
            [t]: s
          }
        } = Nv.constants,
        u = s !== void 0;
      return {
        name: t,
        number: u ? s : e,
        description: n,
        supported: u,
        action: r,
        forced: i,
        standard: o
      };
    };
  });
  var Pl = g(kt => {
    "use strict";

    Object.defineProperty(kt, "__esModule", {
      value: !0
    });
    kt.signalsByNumber = kt.signalsByName = void 0;
    var kv = I("os"),
      Nl = Ol(),
      Bv = bo(),
      Lv = function () {
        return (0, Nl.getSignals)().reduce(jv, {});
      },
      jv = function (t, {
        name: e,
        number: n,
        description: r,
        supported: i,
        action: o,
        forced: s,
        standard: u
      }) {
        return {
          ...t,
          [e]: {
            name: e,
            number: n,
            description: r,
            supported: i,
            action: o,
            forced: s,
            standard: u
          }
        };
      },
      Fv = Lv();
    kt.signalsByName = Fv;
    var Uv = function () {
        let t = (0, Nl.getSignals)(),
          e = Bv.SIGRTMAX + 1,
          n = Array.from({
            length: e
          }, (r, i) => qv(i, t));
        return Object.assign({}, ...n);
      },
      qv = function (t, e) {
        let n = Gv(t, e);
        if (n === void 0) return {};
        let {
          name: r,
          description: i,
          supported: o,
          action: s,
          forced: u,
          standard: c
        } = n;
        return {
          [t]: {
            name: r,
            number: t,
            description: i,
            supported: o,
            action: s,
            forced: u,
            standard: c
          }
        };
      },
      Gv = function (t, e) {
        let n = e.find(({
          name: r
        }) => kv.constants.signals[r] === t);
        return n !== void 0 ? n : e.find(r => r.number === t);
      },
      Wv = Uv();
    kt.signalsByNumber = Wv;
  });
  var Ml = g((bE, Rl) => {
    "use strict";

    var {
        signalsByName: Vv
      } = Pl(),
      $v = ({
        timedOut: t,
        timeout: e,
        errorCode: n,
        signal: r,
        signalDescription: i,
        exitCode: o,
        isCanceled: s
      }) => t ? `timed out after ${e} milliseconds` : s ? "was canceled" : n !== void 0 ? `failed with ${n}` : r !== void 0 ? `was killed with ${r} (${i})` : o !== void 0 ? `failed with exit code ${o}` : "failed",
      Hv = ({
        stdout: t,
        stderr: e,
        all: n,
        error: r,
        signal: i,
        exitCode: o,
        command: s,
        escapedCommand: u,
        timedOut: c,
        isCanceled: a,
        killed: l,
        parsed: {
          options: {
            timeout: p
          }
        }
      }) => {
        o = o === null ? void 0 : o, i = i === null ? void 0 : i;
        let m = i === void 0 ? void 0 : Vv[i].description,
          b = r && r.code,
          w = `Command ${$v({
            timedOut: c,
            timeout: p,
            errorCode: b,
            signal: i,
            signalDescription: m,
            exitCode: o,
            isCanceled: a
          })}: ${s}`,
          R = Object.prototype.toString.call(r) === "[object Error]",
          K = R ? `${w}
${r.message}` : w,
          ue = [K, e, t].filter(Boolean).join(`
`);
        return R ? (r.originalMessage = r.message, r.message = ue) : r = new Error(ue), r.shortMessage = K, r.command = s, r.escapedCommand = u, r.exitCode = o, r.signal = i, r.signalDescription = m, r.stdout = t, r.stderr = e, n !== void 0 && (r.all = n), "bufferedData" in r && delete r.bufferedData, r.failed = !0, r.timedOut = !!c, r.isCanceled = a, r.killed = l && !c, r;
      };
    Rl.exports = Hv;
  });
  var kl = g((wE, wo) => {
    "use strict";

    var Rr = ["stdin", "stdout", "stderr"],
      Kv = t => Rr.some(e => t[e] !== void 0),
      Dl = t => {
        if (!t) return;
        let {
          stdio: e
        } = t;
        if (e === void 0) return Rr.map(r => t[r]);
        if (Kv(t)) throw new Error(`It's not possible to provide \`stdio\` in combination with one of ${Rr.map(r => `\`${r}\``).join(", ")}`);
        if (typeof e == "string") return e;
        if (!Array.isArray(e)) throw new TypeError(`Expected \`stdio\` to be of type \`string\` or \`Array\`, got \`${typeof e}\``);
        let n = Math.max(e.length, Rr.length);
        return Array.from({
          length: n
        }, (r, i) => e[i]);
      };
    wo.exports = Dl;
    wo.exports.node = t => {
      let e = Dl(t);
      return e === "ipc" ? "ipc" : e === void 0 || typeof e == "string" ? [e, e, e, "ipc"] : e.includes("ipc") ? e : [...e, "ipc"];
    };
  });
  var Bl = g((SE, Mr) => {
    Mr.exports = ["SIGABRT", "SIGALRM", "SIGHUP", "SIGINT", "SIGTERM"];
    process.platform !== "win32" && Mr.exports.push("SIGVTALRM", "SIGXCPU", "SIGXFSZ", "SIGUSR2", "SIGTRAP", "SIGSYS", "SIGQUIT", "SIGIOT");
    process.platform === "linux" && Mr.exports.push("SIGIO", "SIGPOLL", "SIGPWR", "SIGSTKFLT", "SIGUNUSED");
  });
  var Fl = g((TE, hn) => {
    var Yv = I("assert"),
      dn = Bl(),
      zv = /^win/i.test(process.platform),
      Dr = I("events");
    typeof Dr != "function" && (Dr = Dr.EventEmitter);
    var H;
    process.__signal_exit_emitter__ ? H = process.__signal_exit_emitter__ : (H = process.__signal_exit_emitter__ = new Dr(), H.count = 0, H.emitted = {});
    H.infinite || (H.setMaxListeners(1 / 0), H.infinite = !0);
    hn.exports = function (t, e) {
      Yv.equal(typeof t, "function", "a callback must be provided for exit handler"), pn === !1 && Ll();
      var n = "exit";
      e && e.alwaysLast && (n = "afterexit");
      var r = function () {
        H.removeListener(n, t), H.listeners("exit").length === 0 && H.listeners("afterexit").length === 0 && To();
      };
      return H.on(n, t), r;
    };
    hn.exports.unload = To;
    function To() {
      pn && (pn = !1, dn.forEach(function (t) {
        try {
          process.removeListener(t, Eo[t]);
        } catch {}
      }), process.emit = So, process.reallyExit = jl, H.count -= 1);
    }
    function Bt(t, e, n) {
      H.emitted[t] || (H.emitted[t] = !0, H.emit(t, e, n));
    }
    var Eo = {};
    dn.forEach(function (t) {
      Eo[t] = function () {
        var n = process.listeners(t);
        n.length === H.count && (To(), Bt("exit", null, t), Bt("afterexit", null, t), zv && t === "SIGHUP" && (t = "SIGINT"), process.kill(process.pid, t));
      };
    });
    hn.exports.signals = function () {
      return dn;
    };
    hn.exports.load = Ll;
    var pn = !1;
    function Ll() {
      pn || (pn = !0, H.count += 1, dn = dn.filter(function (t) {
        try {
          return process.on(t, Eo[t]), !0;
        } catch {
          return !1;
        }
      }), process.emit = Xv, process.reallyExit = Jv);
    }
    var jl = process.reallyExit;
    function Jv(t) {
      process.exitCode = t || 0, Bt("exit", process.exitCode, null), Bt("afterexit", process.exitCode, null), jl.call(process, process.exitCode);
    }
    var So = process.emit;
    function Xv(t, e) {
      if (t === "exit") {
        e !== void 0 && (process.exitCode = e);
        var n = So.apply(this, arguments);
        return Bt("exit", process.exitCode, null), Bt("afterexit", process.exitCode, null), n;
      } else return So.apply(this, arguments);
    }
  });
  var ql = g((EE, Ul) => {
    "use strict";

    var Qv = I("os"),
      Zv = Fl(),
      eb = 1e3 * 5,
      tb = (t, e = "SIGTERM", n = {}) => {
        let r = t(e);
        return nb(t, e, n, r), r;
      },
      nb = (t, e, n, r) => {
        if (!rb(e, n, r)) return;
        let i = ob(n),
          o = setTimeout(() => {
            t("SIGKILL");
          }, i);
        o.unref && o.unref();
      },
      rb = (t, {
        forceKillAfterTimeout: e
      }, n) => ib(t) && e !== !1 && n,
      ib = t => t === Qv.constants.signals.SIGTERM || typeof t == "string" && t.toUpperCase() === "SIGTERM",
      ob = ({
        forceKillAfterTimeout: t = !0
      }) => {
        if (t === !0) return eb;
        if (!Number.isFinite(t) || t < 0) throw new TypeError(`Expected the \`forceKillAfterTimeout\` option to be a non-negative integer, got \`${t}\` (${typeof t})`);
        return t;
      },
      sb = (t, e) => {
        t.kill() && (e.isCanceled = !0);
      },
      ab = (t, e, n) => {
        t.kill(e), n(Object.assign(new Error("Timed out"), {
          timedOut: !0,
          signal: e
        }));
      },
      ub = (t, {
        timeout: e,
        killSignal: n = "SIGTERM"
      }, r) => {
        if (e === 0 || e === void 0) return r;
        let i,
          o = new Promise((u, c) => {
            i = setTimeout(() => {
              ab(t, n, c);
            }, e);
          }),
          s = r.finally(() => {
            clearTimeout(i);
          });
        return Promise.race([o, s]);
      },
      cb = ({
        timeout: t
      }) => {
        if (t !== void 0 && (!Number.isFinite(t) || t < 0)) throw new TypeError(`Expected the \`timeout\` option to be a non-negative integer, got \`${t}\` (${typeof t})`);
      },
      lb = async (t, {
        cleanup: e,
        detached: n
      }, r) => {
        if (!e || n) return r;
        let i = Zv(() => {
          t.kill();
        });
        return r.finally(() => {
          i();
        });
      };
    Ul.exports = {
      spawnedKill: tb,
      spawnedCancel: sb,
      setupTimeout: ub,
      validateTimeout: cb,
      setExitHandler: lb
    };
  });
  var Wl = g((xE, Gl) => {
    "use strict";

    var qe = t => t !== null && typeof t == "object" && typeof t.pipe == "function";
    qe.writable = t => qe(t) && t.writable !== !1 && typeof t._write == "function" && typeof t._writableState == "object";
    qe.readable = t => qe(t) && t.readable !== !1 && typeof t._read == "function" && typeof t._readableState == "object";
    qe.duplex = t => qe.writable(t) && qe.readable(t);
    qe.transform = t => qe.duplex(t) && typeof t._transform == "function" && typeof t._transformState == "object";
    Gl.exports = qe;
  });
  var $l = g((AE, Vl) => {
    "use strict";

    var {
      PassThrough: fb
    } = I("stream");
    Vl.exports = t => {
      t = {
        ...t
      };
      let {
          array: e
        } = t,
        {
          encoding: n
        } = t,
        r = n === "buffer",
        i = !1;
      e ? i = !(n || r) : n = n || "utf8", r && (n = null);
      let o = new fb({
        objectMode: i
      });
      n && o.setEncoding(n);
      let s = 0,
        u = [];
      return o.on("data", c => {
        u.push(c), i ? s = u.length : s += c.length;
      }), o.getBufferedValue = () => e ? u : r ? Buffer.concat(u, s) : u.join(""), o.getBufferedLength = () => s, o;
    };
  });
  var Hl = g((CE, gn) => {
    "use strict";

    var {
        constants: db
      } = I("buffer"),
      pb = I("stream"),
      {
        promisify: hb
      } = I("util"),
      gb = $l(),
      mb = hb(pb.pipeline),
      kr = class extends Error {
        constructor() {
          super("maxBuffer exceeded"), this.name = "MaxBufferError";
        }
      };
    async function xo(t, e) {
      if (!t) throw new Error("Expected a stream");
      e = {
        maxBuffer: 1 / 0,
        ...e
      };
      let {
          maxBuffer: n
        } = e,
        r = gb(e);
      return await new Promise((i, o) => {
        let s = u => {
          u && r.getBufferedLength() <= db.MAX_LENGTH && (u.bufferedData = r.getBufferedValue()), o(u);
        };
        (async () => {
          try {
            await mb(t, r), i();
          } catch (u) {
            s(u);
          }
        })(), r.on("data", () => {
          r.getBufferedLength() > n && s(new kr());
        });
      }), r.getBufferedValue();
    }
    gn.exports = xo;
    gn.exports.buffer = (t, e) => xo(t, {
      ...e,
      encoding: "buffer"
    });
    gn.exports.array = (t, e) => xo(t, {
      ...e,
      array: !0
    });
    gn.exports.MaxBufferError = kr;
  });
  var Yl = g((IE, Kl) => {
    "use strict";

    var {
      PassThrough: yb
    } = I("stream");
    Kl.exports = function () {
      var t = [],
        e = new yb({
          objectMode: !0
        });
      return e.setMaxListeners(0), e.add = n, e.isEmpty = r, e.on("unpipe", i), Array.prototype.slice.call(arguments).forEach(n), e;
      function n(o) {
        return Array.isArray(o) ? (o.forEach(n), this) : (t.push(o), o.once("end", i.bind(null, o)), o.once("error", e.emit.bind(e, "error")), o.pipe(e, {
          end: !1
        }), this);
      }
      function r() {
        return t.length == 0;
      }
      function i(o) {
        t = t.filter(function (s) {
          return s !== o;
        }), !t.length && e.readable && e.end();
      }
    };
  });
  var Ql = g((OE, Xl) => {
    "use strict";

    var Jl = Wl(),
      zl = Hl(),
      _b = Yl(),
      vb = (t, e) => {
        e === void 0 || t.stdin === void 0 || (Jl(e) ? e.pipe(t.stdin) : t.stdin.end(e));
      },
      bb = (t, {
        all: e
      }) => {
        if (!e || !t.stdout && !t.stderr) return;
        let n = _b();
        return t.stdout && n.add(t.stdout), t.stderr && n.add(t.stderr), n;
      },
      Ao = async (t, e) => {
        if (t) {
          t.destroy();
          try {
            return await e;
          } catch (n) {
            return n.bufferedData;
          }
        }
      },
      Co = (t, {
        encoding: e,
        buffer: n,
        maxBuffer: r
      }) => {
        if (!(!t || !n)) return e ? zl(t, {
          encoding: e,
          maxBuffer: r
        }) : zl.buffer(t, {
          maxBuffer: r
        });
      },
      wb = async ({
        stdout: t,
        stderr: e,
        all: n
      }, {
        encoding: r,
        buffer: i,
        maxBuffer: o
      }, s) => {
        let u = Co(t, {
            encoding: r,
            buffer: i,
            maxBuffer: o
          }),
          c = Co(e, {
            encoding: r,
            buffer: i,
            maxBuffer: o
          }),
          a = Co(n, {
            encoding: r,
            buffer: i,
            maxBuffer: o * 2
          });
        try {
          return await Promise.all([s, u, c, a]);
        } catch (l) {
          return Promise.all([{
            error: l,
            signal: l.signal,
            timedOut: l.timedOut
          }, Ao(t, u), Ao(e, c), Ao(n, a)]);
        }
      },
      Sb = ({
        input: t
      }) => {
        if (Jl(t)) throw new TypeError("The `input` option cannot be a stream in sync mode");
      };
    Xl.exports = {
      handleInput: vb,
      makeAllStream: bb,
      getSpawnedResult: wb,
      validateInputSync: Sb
    };
  });
  var ef = g((NE, Zl) => {
    "use strict";

    var Tb = (async () => {})().constructor.prototype,
      Eb = ["then", "catch", "finally"].map(t => [t, Reflect.getOwnPropertyDescriptor(Tb, t)]),
      xb = (t, e) => {
        for (let [n, r] of Eb) {
          let i = typeof e == "function" ? (...o) => Reflect.apply(r.value, e(), o) : r.value.bind(e);
          Reflect.defineProperty(t, n, {
            ...r,
            value: i
          });
        }
        return t;
      },
      Ab = t => new Promise((e, n) => {
        t.on("exit", (r, i) => {
          e({
            exitCode: r,
            signal: i
          });
        }), t.on("error", r => {
          n(r);
        }), t.stdin && t.stdin.on("error", r => {
          n(r);
        });
      });
    Zl.exports = {
      mergePromise: xb,
      getSpawnedPromise: Ab
    };
  });
  var rf = g((PE, nf) => {
    "use strict";

    var tf = (t, e = []) => Array.isArray(e) ? [t, ...e] : [t],
      Cb = /^[\w.-]+$/,
      Ib = /"/g,
      Ob = t => typeof t != "string" || Cb.test(t) ? t : `"${t.replace(Ib, '\\"')}"`,
      Nb = (t, e) => tf(t, e).join(" "),
      Pb = (t, e) => tf(t, e).map(n => Ob(n)).join(" "),
      Rb = / +/g,
      Mb = t => {
        let e = [];
        for (let n of t.trim().split(Rb)) {
          let r = e[e.length - 1];
          r && r.endsWith("\\") ? e[e.length - 1] = `${r.slice(0, -1)} ${n}` : e.push(n);
        }
        return e;
      };
    nf.exports = {
      joinCommand: Nb,
      getEscapedCommand: Pb,
      parseCommand: Mb
    };
  });
  var ff = g((RE, Lt) => {
    "use strict";

    var Db = I("path"),
      Io = I("child_process"),
      kb = hl(),
      Bb = ml(),
      Lb = wl(),
      jb = xl(),
      Br = Ml(),
      sf = kl(),
      {
        spawnedKill: Fb,
        spawnedCancel: Ub,
        setupTimeout: qb,
        validateTimeout: Gb,
        setExitHandler: Wb
      } = ql(),
      {
        handleInput: Vb,
        getSpawnedResult: $b,
        makeAllStream: Hb,
        validateInputSync: Kb
      } = Ql(),
      {
        mergePromise: of,
        getSpawnedPromise: Yb
      } = ef(),
      {
        joinCommand: af,
        parseCommand: uf,
        getEscapedCommand: cf
      } = rf(),
      zb = 1e3 * 1e3 * 100,
      Jb = ({
        env: t,
        extendEnv: e,
        preferLocal: n,
        localDir: r,
        execPath: i
      }) => {
        let o = e ? {
          ...process.env,
          ...t
        } : t;
        return n ? Lb.env({
          env: o,
          cwd: r,
          execPath: i
        }) : o;
      },
      lf = (t, e, n = {}) => {
        let r = kb._parse(t, e, n);
        return t = r.command, e = r.args, n = r.options, n = {
          maxBuffer: zb,
          buffer: !0,
          stripFinalNewline: !0,
          extendEnv: !0,
          preferLocal: !1,
          localDir: n.cwd || process.cwd(),
          execPath: process.execPath,
          encoding: "utf8",
          reject: !0,
          cleanup: !0,
          all: !1,
          windowsHide: !0,
          ...n
        }, n.env = Jb(n), n.stdio = sf(n), process.platform === "win32" && Db.basename(t, ".exe") === "cmd" && e.unshift("/q"), {
          file: t,
          args: e,
          options: n,
          parsed: r
        };
      },
      mn = (t, e, n) => typeof e != "string" && !Buffer.isBuffer(e) ? n === void 0 ? void 0 : "" : t.stripFinalNewline ? Bb(e) : e,
      Lr = (t, e, n) => {
        let r = lf(t, e, n),
          i = af(t, e),
          o = cf(t, e);
        Gb(r.options);
        let s;
        try {
          s = Io.spawn(r.file, r.args, r.options);
        } catch (b) {
          let T = new Io.ChildProcess(),
            w = Promise.reject(Br({
              error: b,
              stdout: "",
              stderr: "",
              all: "",
              command: i,
              escapedCommand: o,
              parsed: r,
              timedOut: !1,
              isCanceled: !1,
              killed: !1
            }));
          return of(T, w);
        }
        let u = Yb(s),
          c = qb(s, r.options, u),
          a = Wb(s, r.options, c),
          l = {
            isCanceled: !1
          };
        s.kill = Fb.bind(null, s.kill.bind(s)), s.cancel = Ub.bind(null, s, l);
        let m = jb(async () => {
          let [{
              error: b,
              exitCode: T,
              signal: w,
              timedOut: R
            }, K, ue, pt] = await $b(s, r.options, a),
            ge = mn(r.options, K),
            be = mn(r.options, ue),
            Ze = mn(r.options, pt);
          if (b || T !== 0 || w !== null) {
            let Ke = Br({
              error: b,
              exitCode: T,
              signal: w,
              stdout: ge,
              stderr: be,
              all: Ze,
              command: i,
              escapedCommand: o,
              parsed: r,
              timedOut: R,
              isCanceled: l.isCanceled,
              killed: s.killed
            });
            if (!r.options.reject) return Ke;
            throw Ke;
          }
          return {
            command: i,
            escapedCommand: o,
            exitCode: 0,
            stdout: ge,
            stderr: be,
            all: Ze,
            failed: !1,
            timedOut: !1,
            isCanceled: !1,
            killed: !1
          };
        });
        return Vb(s, r.options.input), s.all = Hb(s, r.options), of(s, m);
      };
    Lt.exports = Lr;
    Lt.exports.sync = (t, e, n) => {
      let r = lf(t, e, n),
        i = af(t, e),
        o = cf(t, e);
      Kb(r.options);
      let s;
      try {
        s = Io.spawnSync(r.file, r.args, r.options);
      } catch (a) {
        throw Br({
          error: a,
          stdout: "",
          stderr: "",
          all: "",
          command: i,
          escapedCommand: o,
          parsed: r,
          timedOut: !1,
          isCanceled: !1,
          killed: !1
        });
      }
      let u = mn(r.options, s.stdout, s.error),
        c = mn(r.options, s.stderr, s.error);
      if (s.error || s.status !== 0 || s.signal !== null) {
        let a = Br({
          stdout: u,
          stderr: c,
          error: s.error,
          signal: s.signal,
          exitCode: s.status,
          command: i,
          escapedCommand: o,
          parsed: r,
          timedOut: s.error && s.error.code === "ETIMEDOUT",
          isCanceled: !1,
          killed: s.signal !== null
        });
        if (!r.options.reject) return a;
        throw a;
      }
      return {
        command: i,
        escapedCommand: o,
        exitCode: 0,
        stdout: u,
        stderr: c,
        failed: !1,
        timedOut: !1,
        isCanceled: !1,
        killed: !1
      };
    };
    Lt.exports.command = (t, e) => {
      let [n, ...r] = uf(t);
      return Lr(n, r, e);
    };
    Lt.exports.commandSync = (t, e) => {
      let [n, ...r] = uf(t);
      return Lr.sync(n, r, e);
    };
    Lt.exports.node = (t, e, n = {}) => {
      e && !Array.isArray(e) && typeof e == "object" && (n = e, e = []);
      let r = sf.node(n),
        i = process.execArgv.filter(u => !u.startsWith("--inspect")),
        {
          nodePath: o = process.execPath,
          nodeOptions: s = i
        } = n;
      return Lr(o, [...s, t, ...(Array.isArray(e) ? e : [])], {
        ...n,
        stdin: void 0,
        stdout: void 0,
        stderr: void 0,
        stdio: r,
        shell: !1
      });
    };
  });
  var tA = Z(zo());
  var zf = {
      runtime: null,
      "runtime.sourcecreate": null,
      "runtime.assertion": null,
      "runtime.launch": null,
      "runtime.target": null,
      "runtime.welcome": null,
      "runtime.exception": null,
      "runtime.sourcemap": null,
      "runtime.breakpoints": null,
      "sourcemap.parsing": null,
      "perf.function": null,
      "cdp.send": null,
      "cdp.receive": null,
      "dap.send": null,
      "dap.receive": null,
      internal: null,
      proxyActivity: null
    },
    lw = Object.keys(zf),
    fw = Symbol("ILogger");
  var Aa = Z(xi()),
    tr = Z(I("os"));
  var km = {
      "pwa-extensionHost": null,
      "node-terminal": null,
      "pwa-node": null,
      "pwa-chrome": null,
      "pwa-msedge": null
    },
    Bm = {
      "extension.js-debug.addCustomBreakpoints": null,
      "extension.js-debug.addXHRBreakpoints": null,
      "extension.js-debug.editXHRBreakpoints": null,
      "extension.pwa-node-debug.attachNodeProcess": null,
      "extension.js-debug.clearAutoAttachVariables": null,
      "extension.js-debug.setAutoAttachVariables": null,
      "extension.js-debug.autoAttachToProcess": null,
      "extension.js-debug.createDebuggerTerminal": null,
      "extension.js-debug.createDiagnostics": null,
      "extension.js-debug.getDiagnosticLogs": null,
      "extension.js-debug.debugLink": null,
      "extension.js-debug.npmScript": null,
      "extension.js-debug.pickNodeProcess": null,
      "extension.js-debug.prettyPrint": null,
      "extension.js-debug.removeXHRBreakpoint": null,
      "extension.js-debug.removeAllCustomBreakpoints": null,
      "extension.js-debug.revealPage": null,
      "extension.js-debug.startProfile": null,
      "extension.js-debug.stopProfile": null,
      "extension.js-debug.toggleSkippingFile": null,
      "extension.node-debug.startWithStopOnEntry": null,
      "extension.js-debug.requestCDPProxy": null,
      "extension.js-debug.openEdgeDevTools": null,
      "extension.js-debug.callers.add": null,
      "extension.js-debug.callers.goToCaller": null,
      "extension.js-debug.callers.gotToTarget": null,
      "extension.js-debug.callers.remove": null,
      "extension.js-debug.callers.removeAll": null,
      "extension.js-debug.enableSourceMapStepping": null,
      "extension.js-debug.disableSourceMapStepping": null,
      "extension.js-debug.network.viewRequest": null,
      "extension.js-debug.network.copyUri": null,
      "extension.js-debug.network.openBody": null,
      "extension.js-debug.network.openBodyInHex": null,
      "extension.js-debug.network.replayXHR": null,
      "extension.js-debug.network.clear": null
    },
    dS = new Set(Object.keys(Bm)),
    pS = new Set(Object.keys(km));
  var Ai = Symbol("unset");
  function Ci(t) {
    let e = Ai,
      n = (...r) => (e === Ai && (n.value = e = t(...r)), e);
    return n.forget = () => {
      e = Ai, n.value = void 0;
    }, n.value = void 0, n;
  }
  function Sa(t) {
    let e = new Map(),
      n = r => {
        if (e.has(r)) return e.get(r);
        let i = t(r);
        return e.set(r, i), i;
      };
    return n.clear = () => e.clear(), n;
  }
  var gS = 2 ** 31 - 1;