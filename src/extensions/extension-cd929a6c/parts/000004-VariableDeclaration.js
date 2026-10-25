var Mi = f((id, qr) => {
  "use strict";

  var vt = ["stdin", "stdout", "stderr"],
    Ll = t => vt.some(e => t[e] !== void 0),
    Ni = t => {
      if (!t) return;
      let {
        stdio: e
      } = t;
      if (e === void 0) return vt.map(s => t[s]);
      if (Ll(t)) throw new Error(`It's not possible to provide \`stdio\` in combination with one of ${vt.map(s => `\`${s}\``).join(", ")}`);
      if (typeof e == "string") return e;
      if (!Array.isArray(e)) throw new TypeError(`Expected \`stdio\` to be of type \`string\` or \`Array\`, got \`${typeof e}\``);
      let r = Math.max(e.length, vt.length);
      return Array.from({
        length: r
      }, (s, n) => e[n]);
    };
  qr.exports = Ni;
  qr.exports.node = t => {
    let e = Ni(t);
    return e === "ipc" ? "ipc" : e === void 0 || typeof e == "string" ? [e, e, e, "ipc"] : e.includes("ipc") ? e : [...e, "ipc"];
  };
});
var Fi = f((od, bt) => {
  "use strict";

  bt.exports = ["SIGABRT", "SIGALRM", "SIGHUP", "SIGINT", "SIGTERM"];
  process.platform !== "win32" && bt.exports.push("SIGVTALRM", "SIGXCPU", "SIGXFSZ", "SIGUSR2", "SIGTRAP", "SIGSYS", "SIGQUIT", "SIGIOT");
  process.platform === "linux" && bt.exports.push("SIGIO", "SIGPOLL", "SIGPWR", "SIGSTKFLT", "SIGUNUSED");
});
var Wi = f((ad, fe) => {
  "use strict";

  var y = global.process,
    X = function (t) {
      return t && typeof t == "object" && typeof t.removeListener == "function" && typeof t.emit == "function" && typeof t.reallyExit == "function" && typeof t.listeners == "function" && typeof t.kill == "function" && typeof t.pid == "number" && typeof t.on == "function";
    };
  X(y) ? (Di = require("assert"), le = Fi(), $i = /^win/i.test(y.platform), Ae = require("events"), typeof Ae != "function" && (Ae = Ae.EventEmitter), y.__signal_exit_emitter__ ? x = y.__signal_exit_emitter__ : (x = y.__signal_exit_emitter__ = new Ae(), x.count = 0, x.emitted = {}), x.infinite || (x.setMaxListeners(1 / 0), x.infinite = !0), fe.exports = function (t, e) {
    if (!X(global.process)) return function () {};
    Di.equal(typeof t, "function", "a callback must be provided for exit handler"), ue === !1 && Nr();
    var r = "exit";
    e && e.alwaysLast && (r = "afterexit");
    var s = function () {
      x.removeListener(r, t), x.listeners("exit").length === 0 && x.listeners("afterexit").length === 0 && Ct();
    };
    return x.on(r, t), s;
  }, Ct = function () {
    !ue || !X(global.process) || (ue = !1, le.forEach(function (e) {
      try {
        y.removeListener(e, Pt[e]);
      } catch {}
    }), y.emit = Ot, y.reallyExit = Mr, x.count -= 1);
  }, fe.exports.unload = Ct, Y = function (e, r, s) {
    x.emitted[e] || (x.emitted[e] = !0, x.emit(e, r, s));
  }, Pt = {}, le.forEach(function (t) {
    Pt[t] = function () {
      if (X(global.process)) {
        var r = y.listeners(t);
        r.length === x.count && (Ct(), Y("exit", null, t), Y("afterexit", null, t), $i && t === "SIGHUP" && (t = "SIGINT"), y.kill(y.pid, t));
      }
    };
  }), fe.exports.signals = function () {
    return le;
  }, ue = !1, Nr = function () {
    ue || !X(global.process) || (ue = !0, x.count += 1, le = le.filter(function (e) {
      try {
        return y.on(e, Pt[e]), !0;
      } catch {
        return !1;
      }
    }), y.emit = Gi, y.reallyExit = Ui);
  }, fe.exports.load = Nr, Mr = y.reallyExit, Ui = function (e) {
    X(global.process) && (y.exitCode = e || 0, Y("exit", y.exitCode, null), Y("afterexit", y.exitCode, null), Mr.call(y, y.exitCode));
  }, Ot = y.emit, Gi = function (e, r) {
    if (e === "exit" && X(global.process)) {
      r !== void 0 && (y.exitCode = r);
      var s = Ot.apply(this, arguments);
      return Y("exit", y.exitCode, null), Y("afterexit", y.exitCode, null), s;
    } else return Ot.apply(this, arguments);
  }) : fe.exports = function () {
    return function () {};
  };
  var Di, le, $i, Ae, x, Ct, Y, Pt, ue, Nr, Mr, Ui, Ot, Gi;
});
var Hi = f((cd, ji) => {
  "use strict";

  var Rl = require("os"),
    Bl = Wi(),
    ql = 1e3 * 5,
    Nl = (t, e = "SIGTERM", r = {}) => {
      let s = t(e);
      return Ml(t, e, r, s), s;
    },
    Ml = (t, e, r, s) => {
      if (!Fl(e, r, s)) return;
      let n = $l(r),
        i = setTimeout(() => {
          t("SIGKILL");
        }, n);
      i.unref && i.unref();
    },
    Fl = (t, {
      forceKillAfterTimeout: e
    }, r) => Dl(t) && e !== !1 && r,
    Dl = t => t === Rl.constants.signals.SIGTERM || typeof t == "string" && t.toUpperCase() === "SIGTERM",
    $l = ({
      forceKillAfterTimeout: t = !0
    }) => {
      if (t === !0) return ql;
      if (!Number.isFinite(t) || t < 0) throw new TypeError(`Expected the \`forceKillAfterTimeout\` option to be a non-negative integer, got \`${t}\` (${typeof t})`);
      return t;
    },
    Ul = (t, e) => {
      t.kill() && (e.isCanceled = !0);
    },
    Gl = (t, e, r) => {
      t.kill(e), r(Object.assign(new Error("Timed out"), {
        timedOut: !0,
        signal: e
      }));
    },
    Wl = (t, {
      timeout: e,
      killSignal: r = "SIGTERM"
    }, s) => {
      if (e === 0 || e === void 0) return s;
      let n,
        i = new Promise((a, c) => {
          n = setTimeout(() => {
            Gl(t, r, c);
          }, e);
        }),
        o = s.finally(() => {
          clearTimeout(n);
        });
      return Promise.race([i, o]);
    },
    jl = ({
      timeout: t
    }) => {
      if (t !== void 0 && (!Number.isFinite(t) || t < 0)) throw new TypeError(`Expected the \`timeout\` option to be a non-negative integer, got \`${t}\` (${typeof t})`);
    },
    Hl = async (t, {
      cleanup: e,
      detached: r
    }, s) => {
      if (!e || r) return s;
      let n = Bl(() => {
        t.kill();
      });
      return s.finally(() => {
        n();
      });
    };
  ji.exports = {
    spawnedKill: Nl,
    spawnedCancel: Ul,
    setupTimeout: Wl,
    validateTimeout: jl,
    setExitHandler: Hl
  };
});
var zi = f((ld, Vi) => {
  "use strict";

  var R = t => t !== null && typeof t == "object" && typeof t.pipe == "function";
  R.writable = t => R(t) && t.writable !== !1 && typeof t._write == "function" && typeof t._writableState == "object";
  R.readable = t => R(t) && t.readable !== !1 && typeof t._read == "function" && typeof t._readableState == "object";
  R.duplex = t => R.writable(t) && R.readable(t);
  R.transform = t => R.duplex(t) && typeof t._transform == "function" && typeof t._transformState == "object";
  Vi.exports = R;
});
var Xi = f((ud, Ki) => {
  "use strict";

  var {
    PassThrough: Vl
  } = require("stream");
  Ki.exports = t => {
    t = {
      ...t
    };
    let {
        array: e
      } = t,
      {
        encoding: r
      } = t,
      s = r === "buffer",
      n = !1;
    e ? n = !(r || s) : r = r || "utf8", s && (r = null);
    let i = new Vl({
      objectMode: n
    });
    r && i.setEncoding(r);
    let o = 0,
      a = [];
    return i.on("data", c => {
      a.push(c), n ? o = a.length : o += c.length;
    }), i.getBufferedValue = () => e ? a : s ? Buffer.concat(a, o) : a.join(""), i.getBufferedLength = () => o, i;
  };
});
var Yi = f((fd, Le) => {
  "use strict";

  var {
      constants: zl
    } = require("buffer"),
    Kl = require("stream"),
    {
      promisify: Xl
    } = require("util"),
    Yl = Xi(),
    Ql = Xl(Kl.pipeline),
    Tt = class extends Error {
      constructor() {
        super("maxBuffer exceeded"), this.name = "MaxBufferError";
      }
    };
  async function Fr(t, e) {
    if (!t) throw new Error("Expected a stream");
    e = {
      maxBuffer: 1 / 0,
      ...e
    };
    let {
        maxBuffer: r
      } = e,
      s = Yl(e);
    return await new Promise((n, i) => {
      let o = a => {
        a && s.getBufferedLength() <= zl.MAX_LENGTH && (a.bufferedData = s.getBufferedValue()), i(a);
      };
      (async () => {
        try {
          await Ql(t, s), n();
        } catch (a) {
          o(a);
        }
      })(), s.on("data", () => {
        s.getBufferedLength() > r && o(new Tt());
      });
    }), s.getBufferedValue();
  }
  Le.exports = Fr;
  Le.exports.buffer = (t, e) => Fr(t, {
    ...e,
    encoding: "buffer"
  });
  Le.exports.array = (t, e) => Fr(t, {
    ...e,
    array: !0
  });
  Le.exports.MaxBufferError = Tt;
});
var Zi = f((dd, Qi) => {
  "use strict";

  var {
    PassThrough: Zl
  } = require("stream");
  Qi.exports = function () {
    var t = [],
      e = new Zl({
        objectMode: !0
      });
    return e.setMaxListeners(0), e.add = r, e.isEmpty = s, e.on("unpipe", n), Array.prototype.slice.call(arguments).forEach(r), e;
    function r(i) {
      return Array.isArray(i) ? (i.forEach(r), this) : (t.push(i), i.once("end", n.bind(null, i)), i.once("error", e.emit.bind(e, "error")), i.pipe(e, {
        end: !1
      }), this);
    }
    function s() {
      return t.length == 0;
    }
    function n(i) {
      t = t.filter(function (o) {
        return o !== i;
      }), !t.length && e.readable && e.end();
    }
  };
});
var ro = f((hd, to) => {
  "use strict";

  var eo = zi(),
    Ji = Yi(),
    Jl = Zi(),
    eu = (t, e) => {
      e === void 0 || t.stdin === void 0 || (eo(e) ? e.pipe(t.stdin) : t.stdin.end(e));
    },
    tu = (t, {
      all: e
    }) => {
      if (!e || !t.stdout && !t.stderr) return;
      let r = Jl();
      return t.stdout && r.add(t.stdout), t.stderr && r.add(t.stderr), r;
    },
    Dr = async (t, e) => {
      if (t) {
        t.destroy();
        try {
          return await e;
        } catch (r) {
          return r.bufferedData;
        }
      }
    },
    $r = (t, {
      encoding: e,
      buffer: r,
      maxBuffer: s
    }) => {
      if (!(!t || !r)) return e ? Ji(t, {
        encoding: e,
        maxBuffer: s
      }) : Ji.buffer(t, {
        maxBuffer: s
      });
    },
    ru = async ({
      stdout: t,
      stderr: e,
      all: r
    }, {
      encoding: s,
      buffer: n,
      maxBuffer: i
    }, o) => {
      let a = $r(t, {
          encoding: s,
          buffer: n,
          maxBuffer: i
        }),
        c = $r(e, {
          encoding: s,
          buffer: n,
          maxBuffer: i
        }),
        l = $r(r, {
          encoding: s,
          buffer: n,
          maxBuffer: i * 2
        });
      try {
        return await Promise.all([o, a, c, l]);
      } catch (u) {
        return Promise.all([{
          error: u,
          signal: u.signal,
          timedOut: u.timedOut
        }, Dr(t, a), Dr(e, c), Dr(r, l)]);
      }
    },
    su = ({
      input: t
    }) => {
      if (eo(t)) throw new TypeError("The `input` option cannot be a stream in sync mode");
    };
  to.exports = {
    handleInput: eu,
    makeAllStream: tu,
    getSpawnedResult: ru,
    validateInputSync: su
  };
});
var no = f((pd, so) => {
  "use strict";

  var nu = (async () => {})().constructor.prototype,
    iu = ["then", "catch", "finally"].map(t => [t, Reflect.getOwnPropertyDescriptor(nu, t)]),
    ou = (t, e) => {
      for (let [r, s] of iu) {
        let n = typeof e == "function" ? (...i) => Reflect.apply(s.value, e(), i) : s.value.bind(e);
        Reflect.defineProperty(t, r, {
          ...s,
          value: n
        });
      }
      return t;
    },
    au = t => new Promise((e, r) => {
      t.on("exit", (s, n) => {
        e({
          exitCode: s,
          signal: n
        });
      }), t.on("error", s => {
        r(s);
      }), t.stdin && t.stdin.on("error", s => {
        r(s);
      });
    });
  so.exports = {
    mergePromise: ou,
    getSpawnedPromise: au
  };
});
var ao = f((md, oo) => {
  "use strict";

  var io = (t, e = []) => Array.isArray(e) ? [t, ...e] : [t],
    cu = /^[\w.-]+$/,
    lu = /"/g,
    uu = t => typeof t != "string" || cu.test(t) ? t : `"${t.replace(lu, '\\"')}"`,
    fu = (t, e) => io(t, e).join(" "),
    du = (t, e) => io(t, e).map(r => uu(r)).join(" "),
    hu = / +/g,
    pu = t => {
      let e = [];
      for (let r of t.trim().split(hu)) {
        let s = e[e.length - 1];
        s && s.endsWith("\\") ? e[e.length - 1] = `${s.slice(0, -1)} ${r}` : e.push(r);
      }
      return e;
    };
  oo.exports = {
    joinCommand: fu,
    getEscapedCommand: du,
    parseCommand: pu
  };
});
var mo = f((gd, de) => {
  "use strict";

  var mu = require("path"),
    Ur = require("child_process"),
    gu = _i(),
    yu = xi(),
    _u = vi(),
    wu = Oi(),
    kt = qi(),
    lo = Mi(),
    {
      spawnedKill: xu,
      spawnedCancel: Su,
      setupTimeout: Eu,
      validateTimeout: vu,
      setExitHandler: bu
    } = Hi(),
    {
      handleInput: Cu,
      getSpawnedResult: Pu,
      makeAllStream: Ou,
      validateInputSync: Tu
    } = ro(),
    {
      mergePromise: co,
      getSpawnedPromise: ku
    } = no(),
    {
      joinCommand: uo,
      parseCommand: fo,
      getEscapedCommand: ho
    } = ao(),
    Iu = 1e3 * 1e3 * 100,
    Au = ({
      env: t,
      extendEnv: e,
      preferLocal: r,
      localDir: s,
      execPath: n
    }) => {
      let i = e ? {
        ...process.env,
        ...t
      } : t;
      return r ? _u.env({
        env: i,
        cwd: s,
        execPath: n
      }) : i;
    },
    po = (t, e, r = {}) => {
      let s = gu._parse(t, e, r);
      return t = s.command, e = s.args, r = s.options, r = {
        maxBuffer: Iu,
        buffer: !0,
        stripFinalNewline: !0,
        extendEnv: !0,
        preferLocal: !1,
        localDir: r.cwd || process.cwd(),
        execPath: process.execPath,
        encoding: "utf8",
        reject: !0,
        cleanup: !0,
        all: !1,
        windowsHide: !0,
        ...r
      }, r.env = Au(r), r.stdio = lo(r), process.platform === "win32" && mu.basename(t, ".exe") === "cmd" && e.unshift("/q"), {
        file: t,
        args: e,
        options: r,
        parsed: s
      };
    },
    Re = (t, e, r) => typeof e != "string" && !Buffer.isBuffer(e) ? r === void 0 ? void 0 : "" : t.stripFinalNewline ? yu(e) : e,
    It = (t, e, r) => {
      let s = po(t, e, r),
        n = uo(t, e),
        i = ho(t, e);
      vu(s.options);
      let o;
      try {
        o = Ur.spawn(s.file, s.args, s.options);
      } catch (g) {
        let m = new Ur.ChildProcess(),
          h = Promise.reject(kt({
            error: g,
            stdout: "",
            stderr: "",
            all: "",
            command: n,
            escapedCommand: i,
            parsed: s,
            timedOut: !1,
            isCanceled: !1,
            killed: !1
          }));
        return co(m, h);
      }
      let a = ku(o),
        c = Eu(o, s.options, a),
        l = bu(o, s.options, c),
        u = {
          isCanceled: !1
        };
      o.kill = xu.bind(null, o.kill.bind(o)), o.cancel = Su.bind(null, o, u);
      let p = wu(async () => {
        let [{
            error: g,
            exitCode: m,
            signal: h,
            timedOut: _
          }, k, A, Ne] = await Pu(o, s.options, l),
          B = Re(s.options, k),
          $ = Re(s.options, A),
          pe = Re(s.options, Ne);
        if (g || m !== 0 || h !== null) {
          let Z = kt({
            error: g,
            exitCode: m,
            signal: h,
            stdout: B,
            stderr: $,
            all: pe,
            command: n,
            escapedCommand: i,
            parsed: s,
            timedOut: _,
            isCanceled: u.isCanceled,
            killed: o.killed
          });
          if (!s.options.reject) return Z;
          throw Z;
        }
        return {
          command: n,
          escapedCommand: i,
          exitCode: 0,
          stdout: B,
          stderr: $,
          all: pe,
          failed: !1,
          timedOut: !1,
          isCanceled: !1,
          killed: !1
        };
      });
      return Cu(o, s.options.input), o.all = Ou(o, s.options), co(o, p);
    };
  de.exports = It;
  de.exports.sync = (t, e, r) => {
    let s = po(t, e, r),
      n = uo(t, e),
      i = ho(t, e);
    Tu(s.options);
    let o;
    try {
      o = Ur.spawnSync(s.file, s.args, s.options);
    } catch (l) {
      throw kt({
        error: l,
        stdout: "",
        stderr: "",
        all: "",
        command: n,
        escapedCommand: i,
        parsed: s,
        timedOut: !1,
        isCanceled: !1,
        killed: !1
      });
    }
    let a = Re(s.options, o.stdout, o.error),
      c = Re(s.options, o.stderr, o.error);
    if (o.error || o.status !== 0 || o.signal !== null) {
      let l = kt({
        stdout: a,
        stderr: c,
        error: o.error,
        signal: o.signal,
        exitCode: o.status,
        command: n,
        escapedCommand: i,
        parsed: s,
        timedOut: o.error && o.error.code === "ETIMEDOUT",
        isCanceled: !1,
        killed: o.signal !== null
      });
      if (!s.options.reject) return l;
      throw l;
    }
    return {
      command: n,
      escapedCommand: i,
      exitCode: 0,
      stdout: a,
      stderr: c,
      failed: !1,
      timedOut: !1,
      isCanceled: !1,
      killed: !1
    };
  };
  de.exports.command = (t, e) => {
    let [r, ...s] = fo(t);
    return It(r, s, e);
  };
  de.exports.commandSync = (t, e) => {
    let [r, ...s] = fo(t);
    return It.sync(r, s, e);
  };
  de.exports.node = (t, e, r = {}) => {
    e && !Array.isArray(e) && typeof e == "object" && (r = e, e = []);
    let s = lo.node(r),
      n = process.execArgv.filter(a => !a.startsWith("--inspect")),
      {
        nodePath: i = process.execPath,
        nodeOptions: o = n
      } = r;
    return It(i, [...o, t, ...(Array.isArray(e) ? e : [])], {
      ...r,
      stdin: void 0,
      stdout: void 0,
      stderr: void 0,
      stdio: s,
      shell: !1
    });
  };
});
var Bu = {};
Oo(Bu, {
  activate: () => Lu,
  deactivate: () => Ru
});
module.exports = To(Bu);
var es = require("node:util"),
  De = S(require("node:process"), 1),
  ts = require("node:child_process");
var Vr = require("node:util"),
  zr = S(require("node:process"), 1),
  Kr = require("node:child_process"),
  ko = (0, Vr.promisify)(Kr.execFile);
async function Nt() {
  if (zr.default.platform !== "darwin") throw new Error("macOS only");
  let {
    stdout: t
  } = await ko("defaults", ["read", "com.apple.LaunchServices/com.apple.launchservices.secure", "LSHandlers"]);
  return /LSHandlerRoleAll = "(?!-)(?<id>[^"]+?)";\s+?LSHandlerURLScheme = (?:http|https);/.exec(t)?.groups.id ?? "com.apple.Safari";
}
var Xr = S(require("node:process"), 1),
  Yr = require("node:util"),
  Mt = require("node:child_process"),
  Io = (0, Yr.promisify)(Mt.execFile);
async function Qr(t, {
  humanReadableOutput: e = !0
} = {}) {
  if (Xr.default.platform !== "darwin") throw new Error("macOS only");
  let r = e ? [] : ["-ss"],
    {
      stdout: s
    } = await Io("osascript", ["-e", t, r]);
  return s.trim();
}
async function Ft(t) {
  return Qr(`tell application "Finder" to set app_path to application file id "${t}" as string
tell application "System Events" to get value of property list item "CFBundleName" of property list file (app_path & ":Contents:Info.plist")`);
}
var Zr = require("node:util"),
  Jr = require("node:child_process"),
  Ao = (0, Zr.promisify)(Jr.execFile),
  Lo = {
    AppXq0fevzme2pys62n3e0fbqa7peapykr8v: {
      name: "Edge",
      id: "com.microsoft.edge.old"
    },
    MSEdgeDHTML: {
      name: "Edge",
      id: "com.microsoft.edge"
    },
    MSEdgeHTM: {
      name: "Edge",
      id: "com.microsoft.edge"
    },
    "IE.HTTP": {
      name: "Internet Explorer",
      id: "com.microsoft.ie"
    },
    FirefoxURL: {
      name: "Firefox",
      id: "org.mozilla.firefox"
    },
    ChromeHTML: {
      name: "Chrome",
      id: "com.google.chrome"
    },
    BraveHTML: {
      name: "Brave",
      id: "com.brave.Browser"
    },
    BraveBHTML: {
      name: "Brave Beta",
      id: "com.brave.Browser.beta"
    },
    BraveSSHTM: {
      name: "Brave Nightly",
      id: "com.brave.Browser.nightly"
    }
  },
  Fe = class extends Error {};
async function Dt(t = Ao) {
  let {
      stdout: e
    } = await t("reg", ["QUERY", " HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\Shell\\Associations\\UrlAssociations\\http\\UserChoice", "/v", "ProgId"]),
    r = /ProgId\s*REG_SZ\s*(?<id>\S+)/.exec(e);
  if (!r) throw new Fe(`Cannot find Windows browser in stdout: ${JSON.stringify(e)}`);
  let {
      id: s
    } = r.groups,
    n = Lo[s];
  if (!n) throw new Fe(`Unknown browser ID: ${s}`);
  return n;
}
var Ro = (0, es.promisify)(ts.execFile),
  Bo = t => t.toLowerCase().replaceAll(/(?:^|\s|-)\S/g, e => e.toUpperCase());
async function $t() {
  if (De.default.platform === "darwin") {
    let t = await Nt();
    return {
      name: await Ft(t),
      id: t
    };
  }
  if (De.default.platform === "linux") {
    let {
        stdout: t
      } = await Ro("xdg-mime", ["query", "default", "x-scheme-handler/http"]),
      e = t.trim();
    return {
      name: Bo(e.replace(/.desktop$/, "").replace("-", " ")),
      id: e
    };
  }
  if (De.default.platform === "win32") return Dt();
  throw new Error("Only macOS, Linux, and Windows are supported");
}
var xo = require("os"),
  Q = S(require("vscode"));
var yn = S(require("vscode"));
var nn = require("child_process");
var $e = S(require("node:stream"), 1);
function me(t, e, r) {
  typeof r > "u" && (r = e, e = t, t = void 0), $e.default.Duplex.call(this, t), typeof r.read != "function" && (r = new $e.default.Readable(t).wrap(r)), this._writable = e, this._readable = r, this._waiting = !1, e.once("finish", () => {
    this.end();
  }), this.once("finish", () => {
    e.end();
  }), r.on("readable", () => {
    this._waiting && (this._waiting = !1, this._read());
  }), r.once("end", () => {
    this.push(null);
  }), (!t || typeof t.bubbleErrors > "u" || t.bubbleErrors) && (e.on("error", s => {
    this.emit("error", s);
  }), r.on("error", s => {
    this.emit("error", s);
  }));
}
me.prototype = Object.create($e.default.Duplex.prototype, {
  constructor: {
    value: me
  }
});
me.prototype._write = function (t, e, r) {
  this._writable.write(t, e, r);
};
me.prototype._read = function () {
  let t,
    e = 0;
  for (; (t = this._readable.read()) !== null;) this.push(t), e++;
  e === 0 && (this._waiting = !0);
};
function Ut(t, e, r) {
  return new me(t, e, r);
}
var on = require("http"),
  an = require("url"),
  lr = require("vscode");
var ja = S(is(), 1),
  Ha = S(Zt(), 1),
  Va = S(er(), 1),
  sn = S(ar(), 1),
  za = S(rn(), 1);
var Pe = sn.default;
var et = class {
    qOrFn = [];
    push(e) {
      typeof this.qOrFn == "function" ? this.qOrFn(e) : this.qOrFn.push(e);
    }
    connect(e) {
      if (typeof this.qOrFn == "function") throw new Error("Already connected");
      let r = this.qOrFn;
      this.qOrFn = e;
      for (let s of r) e(s);
    }
  },
  tt = class {
    errorEmitter = new lr.EventEmitter();
    onError = this.errorEmitter.event;
    closeEmitter = new lr.EventEmitter();
    onClose = this.closeEmitter.event;
    disposed = !1;
    browserProcess;
    socket;
    fromSocketQueue = new et();
    fromBrowserQueue = new et();
    constructor() {
      this.onClose(() => this.dispose()), this.onError(() => this.dispose());
    }
    attachSocket(e, r, s, n) {
      let i = new an.URL(`ws://${e}:${r}${s}`),
        o = Date.now() + 5e3;
      n ? this.attachSocketWsl(i, n, o) : this.attachSocketLoop(i, o);
    }
    attachChild(e) {
      if (this.disposed) {
        e.dispose();
        return;
      }
      this.browserProcess = e, e.onClose(() => this.closeEmitter.fire()), e.onError(r => this.errorEmitter.fire(r)), e.onMessage(r => this.fromBrowserQueue.push(r)), this.fromSocketQueue.connect(r => e.send(r));
    }
    dispose() {
      this.disposed || (this.browserProcess?.dispose(), this.socket?.close(), this.disposed = !0);
    }
    attachSocketWsl(e, r, s) {
      let n = new on.Agent();
      n.createConnection = (o, a) => {
        let c = (0, nn.spawn)("wsl.exe", ["-d", r.distro, "-u", r.user, "--", r.execPath, "-e", `'s=net.connect(${e.port});s.pipe(process.stdout);process.stdin.pipe(s)'`]);
        c.on("error", a), c.on("spawn", () => {
          a(null, Ka(Ut(c.stdin, c.stdout)));
        });
      };
      let i = new Pe(e, {
        agent: n
      });
      this.setupSocket(i, e, s);
    }
    attachSocketLoop(e, r) {
      if (this.disposed) return;
      let s = new Pe(e, {
        perMessageDeflate: !0
      });
      this.setupSocket(s, e, r);
    }
    setupSocket(e, r, s) {
      e.on("open", () => {
        if (this.disposed) {
          e.close();
          return;
        }
        this.socket = e, this.socket.on("close", () => this.closeEmitter.fire()), this.socket.on("message", n => this.fromSocketQueue.push(n)), this.fromBrowserQueue.connect(n => e.send(n));
      }), e.on("error", n => {
        this.socket === e || Date.now() > s ? this.errorEmitter.fire(n) : setTimeout(() => this.attachSocketLoop(r, s), 100);
      });
    }
  },
  Ka = t => {
    let e = t;
    return Object.assign(t, {
      bufferSize: 0,
      bytesRead: 0,
      bytesWritten: 0,
      connecting: !1,
      localAddress: "127.0.0.1",
      localPort: 1,
      remoteAddress: "127.0.0.1",
      remoteFamily: "tcp",
      remotePort: 1,
      address: () => ({
        address: "127.0.0.1",
        family: "tcp",
        port: 1
      }),
      unref: () => e,
      ref: () => e,
      connect: (s, n, i) => (i && setImmediate(i), e),
      setKeepAlive: () => e,
      setNoDelay: () => e,
      setTimeout: (s, n) => (n?.(), e)
    });
  };
var mn = S(fn()),
  P = require("vscode");
var pn = S(require("http")),
  se = require("url");
async function ur(t, e) {
  try {
    return await ec(t, e);
  } catch (r) {
    if (e.isCancellationRequested) throw new Error(`Could not connect to debug target at ${t}: ${r}`);
    return await new Promise(s => setTimeout(s, 200)), ur(t, e);
  }
}
async function ec(t, e) {
  let r = await dn((0, se.resolve)(t, "/json/version"), e);
  if (r?.webSocketDebuggerUrl) return hn(t, r.webSocketDebuggerUrl);
  let s = await dn((0, se.resolve)(t, "/json/list"), e);
  if (s?.length) return hn(t, s[0].webSocketDebuggerUrl);
  throw new Error("Could not find any debuggable target");
}
async function dn(t, e) {
  return JSON.parse(await tc(t, e));
}
function tc(t, e) {
  let r = [];
  return new Promise((s, n) => {
    let i = pn.request(t, {
      headers: {
        host: "localhost"
      }
    }, o => {
      r.push(e.onCancellationRequested(() => o.destroy()));
      let a = "";
      o.setEncoding("utf8"), o.on("data", c => a += c), o.on("end", () => s(a)), o.on("error", n);
    });
    r.push(e.onCancellationRequested(() => {
      i.destroy(), n(new Error(`Cancelled GET ${t}`));
    })), i.on("error", n), i.end();
  }).finally(() => r.forEach(s => s.dispose()));
}
function hn(t, e) {
  let r = new se.URL(t),
    s = new se.URL(e);
  return s.host = r.host, s.toString();
}
var gn = async t => {
    t.exitCode || (await Promise.race([new Promise(e => t.on("exit", e)), new Promise(e => setTimeout(e, 1e3))]));
  },
  st = class {
    constructor(e) {
      this.process = e;
      if (this.process.stdio.length < 5) throw new Error("Insufficient fd number on child process");
      e.on("error", r => this.errorEmitter.fire(r)), e.on("exit", () => this.closeEmitter.fire()), e.stdio[4].pipe((0, mn.default)("\0")).on("data", r => this.messageEmitter.fire(r)).resume();
    }
    errorEmitter = new P.EventEmitter();
    closeEmitter = new P.EventEmitter();
    messageEmitter = new P.EventEmitter();
    onError = this.errorEmitter.event;
    onClose = this.closeEmitter.event;
    onMessage = this.messageEmitter.event;
    send(e) {
      let r = this.process.stdio[3];
      if (e instanceof Uint8Array) r.write(e);else if (e instanceof ArrayBuffer) r.write(new Uint8Array(e));else for (let s of e) r.write(s);
      r.write("\0");
    }
    async dispose() {
      await gn(this.process), this.process.kill();
    }
  },
  Oe = class t {
    constructor(e) {
      this.ws = e;
      e.on("error", r => this.errorEmitter.fire(r)), e.on("close", () => this.closeEmitter.fire()), e.on("message", r => this.messageEmitter.fire(r));
    }
    errorEmitter = new P.EventEmitter();
    closeEmitter = new P.EventEmitter();
    messageEmitter = new P.EventEmitter();
    onError = this.errorEmitter.event;
    onClose = this.closeEmitter.event;
    onMessage = this.messageEmitter.event;
    static async create(e, r) {
      let s = new P.CancellationTokenSource();
      setTimeout(() => s.cancel(), 10 * 1e3);
      let n = await ur(`http://${e}:${r}`, s.token),
        i = new Pe(n, [], {
          headers: {
            host: "localhost"
          },
          perMessageDeflate: !1,
          maxPayload: 256 * 1024 * 1024,
          followRedirects: !0
        });
      return await new Promise((o, a) => {
        i.addEventListener("open", () => o(new t(i))), i.addEventListener("error", c => a(c.error));
      });
    }
    send(e) {
      this.ws.send(e.toString());
    }
    async dispose() {
      await new Promise(e => {
        this.ws.on("close", e), this.ws.close();
      });
    }
  },
  nt = class t {
    constructor(e, r) {
      this.process = e;
      this.attach = r;
      e.on("error", s => this.errorEmitter.fire(s)), e.on("close", () => this.closeEmitter.fire()), r.onError(s => this.errorEmitter.fire(s)), r.onClose(() => this.closeEmitter.fire()), r.onMessage(s => this.messageEmitter.fire(s));
    }
    errorEmitter = new P.EventEmitter();
    closeEmitter = new P.EventEmitter();
    messageEmitter = new P.EventEmitter();
    onError = this.errorEmitter.event;
    onClose = this.closeEmitter.event;
    onMessage = this.messageEmitter.event;
    static async create(e, r) {
      let s = new P.CancellationTokenSource();
      setTimeout(() => s.cancel(), 10 * 1e3);
      try {
        let n = await Oe.create("localhost", r);
        return new t(e, n);
      } catch (n) {
        throw e.kill(), n;
      }
    }
    send(e) {
      this.attach.send(e);
    }
    async dispose() {
      this.attach.dispose(), await gn(this.process), this.process.kill();
    }
  };
var it = class {
  constructor(e) {
    this.spawn = e;
  }
  sessions = new Map();
  async create(e) {
    let r = new tt();
    this.sessions.set(e.launchId, r), r.onClose(() => this.sessions.delete(e.launchId)), r.onError(s => {
      yn.window.showErrorMessage(`Error running browser: ${s.message || s.stack}`), this.sessions.delete(e.launchId);
    }), await Promise.all([this.addChildSocket(r, e), e.attach ? this.addChildAttach(r, e.attach) : this.addChildBrowser(r, e)]);
  }
  destroy(e) {
    this.sessions.get(e)?.dispose(), this.sessions.delete(e);
  }
  dispose() {
    for (let e of this.sessions.values()) e.dispose();
    this.sessions.clear();
  }
  async addChildSocket(e, r) {
    let [s, n] = r.proxyUri.split(":");
    e.attachSocket(s, Number(n), r.path, r.wslInfo);
  }
  async addChildBrowser(e, r) {
    let s = await this.spawn.launch(r);
    e.attachChild(s);
  }
  async addChildAttach(e, r) {
    let s = await Oe.create(r.host, r.port);
    e.attachChild(s);
  }
};
var D = S(An()),
  At = require("child_process"),
  Lt = S(mo()),
  Rt = require("fs"),
  wo = require("path"),
  Be = S(require("vscode"));
var he = class extends Error {};
var go = require("fs");
async function Gr(t) {
  try {
    return await go.promises.access(t), !0;
  } catch {
    return !1;
  }
}
var yo = "--remote-debugging-port=",
  _o = "--remote-debugging-port=",
  Wr = "availableBrowsers_",
  Bt = class {
    constructor(e, r) {
      this.storagePath = e;
      this.context = r;
    }
    finders = {
      edge: new D.EdgeBrowserFinder(process.env, Rt.promises, Lt.default),
      chrome: new D.ChromeBrowserFinder(process.env, Rt.promises, Lt.default),
      firefox: new D.FirefoxBrowserFinder(process.env, Rt.promises, Lt.default)
    };
    async findBrowserPath(e, r) {
      if (r !== "*" && !(0, D.isQuality)(r)) return r;
      if (!(e in this.finders)) throw new he(`Browser type "${e}" is not supported.`);
      let s = this.context.globalState.get(Wr + e) || (await this.finders[e].findAll()),
        n = r === "*" ? s.find(i => i.quality === "stable") ?? s[0] : s.find(i => i.quality === r);
      if (!n) throw await this.context.globalState.update(Wr + e, void 0), r === "stable" && !s.length ? new he(Be.l10n.t('Unable to find a {0} installation on your system. Try installing it, or providing an absolute path to the browser in the "runtimeExecutable" in your launch.json.', e)) : new he(Be.l10n.t('Unable to find {0} version {1}. Available auto-discovered versions are: {2}. You can set the "runtimeExecutable" in your launch.json to one of these, or provide an absolute path to the browser executable.', e, r, JSON.stringify([...new Set(s)])));
      return await this.context.globalState.update(Wr + e, s), n.path;
    }
    async findBrowserByExe(e, r) {
      return r === "*" ? ((await e.findWhere(n => n.quality === "stable")) || (await e.findAll())[0])?.path : (0, D.isQuality)(r) ? (await e.findWhere(s => s.quality === r))?.path : r;
    }
    async getUserDataDir(e) {
      let r = e.params.userDataDir;
      if (r === !1) return;
      let s = (0, wo.join)(this.storagePath, e.browserArgs?.includes("--headless") ? ".headless-profile" : ".profile");
      return r === !0 || !(await Gr(r)) ? s : r;
    }
    async launchBrowserOnly(e, r) {
      let s = await this.findBrowserPath(e, "*");
      (0, At.spawn)(s, [r], {
        detached: !0,
        stdio: "ignore"
      }).on("error", n => {
        Be.window.showErrorMessage(`Error running browser: ${n.message || n.stack}`);
      });
    }
    async launch(e) {
      let r = await this.findBrowserPath(e.type, e.params.runtimeExecutable),
        s = e.browserArgs.slice(),
        n = await this.getUserDataDir(e);
      n !== void 0 && s.unshift(`--user-data-dir=${n}`);
      let i = e.params.cwd || e.params.webRoot;
      (!i || !(await Gr(i))) && (i = process.cwd());
      let o = s.find(c => c.startsWith(yo))?.slice(yo.length);
      if (!o) return new st((0, At.spawn)(r, s, {
        detached: process.platform !== "win32",
        env: {
          ...process.env,
          GDK_PIXBUF_MODULEDIR: void 0,
          GDK_PIXBUF_MODULE_FILE: void 0,
          ELECTRON_RUN_AS_NODE: void 0,
          ...e.params.env
        },
        stdio: ["ignore", "ignore", "ignore", "pipe", "pipe"],
        cwd: i
      }));
      s.includes(_o) || s.unshift(_o);
      let a = (0, At.spawn)(r, s, {
        detached: process.platform !== "win32",
        env: {
          ELECTRON_RUN_AS_NODE: void 0,
          ...e.params.env
        },
        stdio: "ignore",
        cwd: i
      });
      return await nt.create(a, Number(o));
    }
  };
var qe;
function Lu(t) {
  let e = new Bt(t.storageUri?.fsPath ?? (0, xo.tmpdir)(), t);
  qe = new it(e), t.subscriptions.push(Q.commands.registerCommand("js-debug-companion.defaultBrowser", async () => (await $t()).name), Q.commands.registerCommand("js-debug-companion.launchAndAttach", r => {
    qe?.create(r).catch(s => Q.window.showErrorMessage(s.message));
  }), Q.commands.registerCommand("js-debug-companion.kill", ({
    launchId: r
  }) => {
    qe?.destroy(r);
  }), Q.commands.registerCommand("js-debug-companion.launch", ({
    browserType: r,
    URL: s
  }) => {
    e.launchBrowserOnly(r, s);
  }));
}
function Ru() {
  qe?.dispose(), qe = void 0;
}
0 && (module.exports = {
  activate,
  deactivate
});