var ax = y(zh => {
  "use strict";

  Object.defineProperty(zh, "__esModule", {
    value: !0
  });
  zh.SIGNALS = void 0;
  var uq = [{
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
  zh.SIGNALS = uq;
});
var ew = y(Rc => {
  "use strict";

  Object.defineProperty(Rc, "__esModule", {
    value: !0
  });
  Rc.SIGRTMAX = Rc.getRealtimeSignals = void 0;
  var lq = function () {
    let r = ux - cx + 1;
    return Array.from({
      length: r
    }, pq);
  };
  Rc.getRealtimeSignals = lq;
  var pq = function (r, e) {
      return {
        name: `SIGRT${e + 1}`,
        number: cx + e,
        action: "terminate",
        description: "Application-specific signal (realtime)",
        standard: "posix"
      };
    },
    cx = 34,
    ux = 64;
  Rc.SIGRTMAX = ux;
});
var lx = y(Jh => {
  "use strict";

  Object.defineProperty(Jh, "__esModule", {
    value: !0
  });
  Jh.getSignals = void 0;
  var dq = require("os"),
    fq = ax(),
    hq = ew(),
    mq = function () {
      let r = (0, hq.getRealtimeSignals)();
      return [...fq.SIGNALS, ...r].map(Hq);
    };
  Jh.getSignals = mq;
  var Hq = function ({
    name: r,
    number: e,
    description: t,
    action: n,
    forced: i = !1,
    standard: o
  }) {
    let {
        signals: {
          [r]: s
        }
      } = dq.constants,
      a = s !== void 0;
    return {
      name: r,
      number: a ? s : e,
      description: t,
      supported: a,
      action: n,
      forced: i,
      standard: o
    };
  };
});
var dx = y(Mc => {
  "use strict";

  Object.defineProperty(Mc, "__esModule", {
    value: !0
  });
  Mc.signalsByNumber = Mc.signalsByName = void 0;
  var gq = require("os"),
    px = lx(),
    yq = ew(),
    bq = function () {
      return (0, px.getSignals)().reduce(vq, {});
    },
    vq = function (r, {
      name: e,
      number: t,
      description: n,
      supported: i,
      action: o,
      forced: s,
      standard: a
    }) {
      return {
        ...r,
        [e]: {
          name: e,
          number: t,
          description: n,
          supported: i,
          action: o,
          forced: s,
          standard: a
        }
      };
    },
    Iq = bq();
  Mc.signalsByName = Iq;
  var wq = function () {
      let r = (0, px.getSignals)(),
        e = yq.SIGRTMAX + 1,
        t = Array.from({
          length: e
        }, (n, i) => Aq(i, r));
      return Object.assign({}, ...t);
    },
    Aq = function (r, e) {
      let t = _q(r, e);
      if (t === void 0) return {};
      let {
        name: n,
        description: i,
        supported: o,
        action: s,
        forced: a,
        standard: c
      } = t;
      return {
        [r]: {
          name: n,
          number: r,
          description: i,
          supported: o,
          action: s,
          forced: a,
          standard: c
        }
      };
    },
    _q = function (r, e) {
      let t = e.find(({
        name: n
      }) => gq.constants.signals[n] === r);
      return t !== void 0 ? t : e.find(n => n.number === r);
    },
    Sq = wq();
  Mc.signalsByNumber = Sq;
});
var hx = y((poe, fx) => {
  "use strict";

  var {
      signalsByName: Eq
    } = dx(),
    Pq = ({
      timedOut: r,
      timeout: e,
      errorCode: t,
      signal: n,
      signalDescription: i,
      exitCode: o,
      isCanceled: s
    }) => r ? `timed out after ${e} milliseconds` : s ? "was canceled" : t !== void 0 ? `failed with ${t}` : n !== void 0 ? `was killed with ${n} (${i})` : o !== void 0 ? `failed with exit code ${o}` : "failed",
    Cq = ({
      stdout: r,
      stderr: e,
      all: t,
      error: n,
      signal: i,
      exitCode: o,
      command: s,
      escapedCommand: a,
      timedOut: c,
      isCanceled: u,
      killed: l,
      parsed: {
        options: {
          timeout: p
        }
      }
    }) => {
      o = o === null ? void 0 : o, i = i === null ? void 0 : i;
      let d = i === void 0 ? void 0 : Eq[i].description,
        f = n && n.code,
        H = `Command ${Pq({
          timedOut: c,
          timeout: p,
          errorCode: f,
          signal: i,
          signalDescription: d,
          exitCode: o,
          isCanceled: u
        })}: ${s}`,
        b = Object.prototype.toString.call(n) === "[object Error]",
        A = b ? `${H}
${n.message}` : H,
        L = [A, e, r].filter(Boolean).join(`
`);
      return b ? (n.originalMessage = n.message, n.message = L) : n = new Error(L), n.shortMessage = A, n.command = s, n.escapedCommand = a, n.exitCode = o, n.signal = i, n.signalDescription = d, n.stdout = r, n.stderr = e, t !== void 0 && (n.all = t), "bufferedData" in n && delete n.bufferedData, n.failed = !0, n.timedOut = !!c, n.isCanceled = u, n.killed = l && !c, n;
    };
  fx.exports = Cq;
});
var Hx = y((doe, tw) => {
  "use strict";

  var Yh = ["stdin", "stdout", "stderr"],
    xq = r => Yh.some(e => r[e] !== void 0),
    mx = r => {
      if (!r) return;
      let {
        stdio: e
      } = r;
      if (e === void 0) return Yh.map(n => r[n]);
      if (xq(r)) throw new Error(`It's not possible to provide \`stdio\` in combination with one of ${Yh.map(n => `\`${n}\``).join(", ")}`);
      if (typeof e == "string") return e;
      if (!Array.isArray(e)) throw new TypeError(`Expected \`stdio\` to be of type \`string\` or \`Array\`, got \`${typeof e}\``);
      let t = Math.max(e.length, Yh.length);
      return Array.from({
        length: t
      }, (n, i) => e[i]);
    };
  tw.exports = mx;
  tw.exports.node = r => {
    let e = mx(r);
    return e === "ipc" ? "ipc" : e === void 0 || typeof e == "string" ? [e, e, e, "ipc"] : e.includes("ipc") ? e : [...e, "ipc"];
  };
});
var gx = y((foe, Qh) => {
  Qh.exports = ["SIGABRT", "SIGALRM", "SIGHUP", "SIGINT", "SIGTERM"];
  process.platform !== "win32" && Qh.exports.push("SIGVTALRM", "SIGXCPU", "SIGXFSZ", "SIGUSR2", "SIGTRAP", "SIGSYS", "SIGQUIT", "SIGIOT");
  process.platform === "linux" && Qh.exports.push("SIGIO", "SIGPOLL", "SIGPWR", "SIGSTKFLT", "SIGUNUSED");
});
var vx = y((hoe, ed) => {
  var Dq = require("assert"),
    Qp = gx(),
    Lq = /^win/i.test(process.platform),
    Zh = require("events");
  typeof Zh != "function" && (Zh = Zh.EventEmitter);
  var Vt;
  process.__signal_exit_emitter__ ? Vt = process.__signal_exit_emitter__ : (Vt = process.__signal_exit_emitter__ = new Zh(), Vt.count = 0, Vt.emitted = {});
  Vt.infinite || (Vt.setMaxListeners(1 / 0), Vt.infinite = !0);
  ed.exports = function (r, e) {
    Dq.equal(typeof r, "function", "a callback must be provided for exit handler"), Zp === !1 && yx();
    var t = "exit";
    e && e.alwaysLast && (t = "afterexit");
    var n = function () {
      Vt.removeListener(t, r), Vt.listeners("exit").length === 0 && Vt.listeners("afterexit").length === 0 && nw();
    };
    return Vt.on(t, r), n;
  };
  ed.exports.unload = nw;
  function nw() {
    Zp && (Zp = !1, Qp.forEach(function (r) {
      try {
        process.removeListener(r, iw[r]);
      } catch {}
    }), process.emit = rw, process.reallyExit = bx, Vt.count -= 1);
  }
  function Oc(r, e, t) {
    Vt.emitted[r] || (Vt.emitted[r] = !0, Vt.emit(r, e, t));
  }
  var iw = {};
  Qp.forEach(function (r) {
    iw[r] = function () {
      var t = process.listeners(r);
      t.length === Vt.count && (nw(), Oc("exit", null, r), Oc("afterexit", null, r), Lq && r === "SIGHUP" && (r = "SIGINT"), process.kill(process.pid, r));
    };
  });
  ed.exports.signals = function () {
    return Qp;
  };
  ed.exports.load = yx;
  var Zp = !1;
  function yx() {
    Zp || (Zp = !0, Vt.count += 1, Qp = Qp.filter(function (r) {
      try {
        return process.on(r, iw[r]), !0;
      } catch {
        return !1;
      }
    }), process.emit = $q, process.reallyExit = Tq);
  }
  var bx = process.reallyExit;
  function Tq(r) {
    process.exitCode = r || 0, Oc("exit", process.exitCode, null), Oc("afterexit", process.exitCode, null), bx.call(process, process.exitCode);
  }
  var rw = process.emit;
  function $q(r, e) {
    if (r === "exit") {
      e !== void 0 && (process.exitCode = e);
      var t = rw.apply(this, arguments);
      return Oc("exit", process.exitCode, null), Oc("afterexit", process.exitCode, null), t;
    } else return rw.apply(this, arguments);
  }
});
var wx = y((moe, Ix) => {
  "use strict";

  var kq = require("os"),
    Rq = vx(),
    Mq = 1e3 * 5,
    Oq = (r, e = "SIGTERM", t = {}) => {
      let n = r(e);
      return Nq(r, e, t, n), n;
    },
    Nq = (r, e, t, n) => {
      if (!Fq(e, t, n)) return;
      let i = Uq(t),
        o = setTimeout(() => {
          r("SIGKILL");
        }, i);
      o.unref && o.unref();
    },
    Fq = (r, {
      forceKillAfterTimeout: e
    }, t) => Bq(r) && e !== !1 && t,
    Bq = r => r === kq.constants.signals.SIGTERM || typeof r == "string" && r.toUpperCase() === "SIGTERM",
    Uq = ({
      forceKillAfterTimeout: r = !0
    }) => {
      if (r === !0) return Mq;
      if (!Number.isFinite(r) || r < 0) throw new TypeError(`Expected the \`forceKillAfterTimeout\` option to be a non-negative integer, got \`${r}\` (${typeof r})`);
      return r;
    },
    Wq = (r, e) => {
      r.kill() && (e.isCanceled = !0);
    },
    jq = (r, e, t) => {
      r.kill(e), t(Object.assign(new Error("Timed out"), {
        timedOut: !0,
        signal: e
      }));
    },
    Vq = (r, {
      timeout: e,
      killSignal: t = "SIGTERM"
    }, n) => {
      if (e === 0 || e === void 0) return n;
      let i,
        o = new Promise((a, c) => {
          i = setTimeout(() => {
            jq(r, t, c);
          }, e);
        }),
        s = n.finally(() => {
          clearTimeout(i);
        });
      return Promise.race([o, s]);
    },
    qq = ({
      timeout: r
    }) => {
      if (r !== void 0 && (!Number.isFinite(r) || r < 0)) throw new TypeError(`Expected the \`timeout\` option to be a non-negative integer, got \`${r}\` (${typeof r})`);
    },
    Gq = async (r, {
      cleanup: e,
      detached: t
    }, n) => {
      if (!e || t) return n;
      let i = Rq(() => {
        r.kill();
      });
      return n.finally(() => {
        i();
      });
    };
  Ix.exports = {
    spawnedKill: Oq,
    spawnedCancel: Wq,
    setupTimeout: Vq,
    validateTimeout: qq,
    setExitHandler: Gq
  };
});
var _x = y((Hoe, Ax) => {
  "use strict";

  var ii = r => r !== null && typeof r == "object" && typeof r.pipe == "function";
  ii.writable = r => ii(r) && r.writable !== !1 && typeof r._write == "function" && typeof r._writableState == "object";
  ii.readable = r => ii(r) && r.readable !== !1 && typeof r._read == "function" && typeof r._readableState == "object";
  ii.duplex = r => ii.writable(r) && ii.readable(r);
  ii.transform = r => ii.duplex(r) && typeof r._transform == "function" && typeof r._transformState == "object";
  Ax.exports = ii;
});
var Ex = y((goe, Sx) => {
  "use strict";

  var {
    PassThrough: Kq
  } = require("stream");
  Sx.exports = r => {
    r = {
      ...r
    };
    let {
        array: e
      } = r,
      {
        encoding: t
      } = r,
      n = t === "buffer",
      i = !1;
    e ? i = !(t || n) : t = t || "utf8", n && (t = null);
    let o = new Kq({
      objectMode: i
    });
    t && o.setEncoding(t);
    let s = 0,
      a = [];
    return o.on("data", c => {
      a.push(c), i ? s = a.length : s += c.length;
    }), o.getBufferedValue = () => e ? a : n ? Buffer.concat(a, s) : a.join(""), o.getBufferedLength = () => s, o;
  };
});
var Px = y((yoe, td) => {
  "use strict";

  var {
      constants: Xq
    } = require("buffer"),
    zq = require("stream"),
    {
      promisify: Jq
    } = require("util"),
    Yq = Ex(),
    Qq = Jq(zq.pipeline),
    em = class extends Error {
      constructor() {
        super("maxBuffer exceeded"), this.name = "MaxBufferError";
      }
    };
  async function ow(r, e) {
    if (!r) throw new Error("Expected a stream");
    e = {
      maxBuffer: 1 / 0,
      ...e
    };
    let {
        maxBuffer: t
      } = e,
      n = Yq(e);
    return await new Promise((i, o) => {
      let s = a => {
        a && n.getBufferedLength() <= Xq.MAX_LENGTH && (a.bufferedData = n.getBufferedValue()), o(a);
      };
      (async () => {
        try {
          await Qq(r, n), i();
        } catch (a) {
          s(a);
        }
      })(), n.on("data", () => {
        n.getBufferedLength() > t && s(new em());
      });
    }), n.getBufferedValue();
  }
  td.exports = ow;
  td.exports.buffer = (r, e) => ow(r, {
    ...e,
    encoding: "buffer"
  });
  td.exports.array = (r, e) => ow(r, {
    ...e,
    array: !0
  });
  td.exports.MaxBufferError = em;
});
var xx = y((boe, Cx) => {
  "use strict";

  var {
    PassThrough: Zq
  } = require("stream");
  Cx.exports = function () {
    var r = [],
      e = new Zq({
        objectMode: !0
      });
    return e.setMaxListeners(0), e.add = t, e.isEmpty = n, e.on("unpipe", i), Array.prototype.slice.call(arguments).forEach(t), e;
    function t(o) {
      return Array.isArray(o) ? (o.forEach(t), this) : (r.push(o), o.once("end", i.bind(null, o)), o.once("error", e.emit.bind(e, "error")), o.pipe(e, {
        end: !1
      }), this);
    }
    function n() {
      return r.length == 0;
    }
    function i(o) {
      r = r.filter(function (s) {
        return s !== o;
      }), !r.length && e.readable && e.end();
    }
  };
});
var $x = y((voe, Tx) => {
  "use strict";

  var Lx = _x(),
    Dx = Px(),
    e8 = xx(),
    t8 = (r, e) => {
      e === void 0 || r.stdin === void 0 || (Lx(e) ? e.pipe(r.stdin) : r.stdin.end(e));
    },
    r8 = (r, {
      all: e
    }) => {
      if (!e || !r.stdout && !r.stderr) return;
      let t = e8();
      return r.stdout && t.add(r.stdout), r.stderr && t.add(r.stderr), t;
    },
    sw = async (r, e) => {
      if (r) {
        r.destroy();
        try {
          return await e;
        } catch (t) {
          return t.bufferedData;
        }
      }
    },
    aw = (r, {
      encoding: e,
      buffer: t,
      maxBuffer: n
    }) => {
      if (!(!r || !t)) return e ? Dx(r, {
        encoding: e,
        maxBuffer: n
      }) : Dx.buffer(r, {
        maxBuffer: n
      });
    },
    n8 = async ({
      stdout: r,
      stderr: e,
      all: t
    }, {
      encoding: n,
      buffer: i,
      maxBuffer: o
    }, s) => {
      let a = aw(r, {
          encoding: n,
          buffer: i,
          maxBuffer: o
        }),
        c = aw(e, {
          encoding: n,
          buffer: i,
          maxBuffer: o
        }),
        u = aw(t, {
          encoding: n,
          buffer: i,
          maxBuffer: o * 2
        });
      try {
        return await Promise.all([s, a, c, u]);
      } catch (l) {
        return Promise.all([{
          error: l,
          signal: l.signal,
          timedOut: l.timedOut
        }, sw(r, a), sw(e, c), sw(t, u)]);
      }
    },
    i8 = ({
      input: r
    }) => {
      if (Lx(r)) throw new TypeError("The `input` option cannot be a stream in sync mode");
    };
  Tx.exports = {
    handleInput: t8,
    makeAllStream: r8,
    getSpawnedResult: n8,
    validateInputSync: i8
  };
});
var Rx = y((Ioe, kx) => {
  "use strict";

  var o8 = (async () => {})().constructor.prototype,
    s8 = ["then", "catch", "finally"].map(r => [r, Reflect.getOwnPropertyDescriptor(o8, r)]),
    a8 = (r, e) => {
      for (let [t, n] of s8) {
        let i = typeof e == "function" ? (...o) => Reflect.apply(n.value, e(), o) : n.value.bind(e);
        Reflect.defineProperty(r, t, {
          ...n,
          value: i
        });
      }
      return r;
    },
    c8 = r => new Promise((e, t) => {
      r.on("exit", (n, i) => {
        e({
          exitCode: n,
          signal: i
        });
      }), r.on("error", n => {
        t(n);
      }), r.stdin && r.stdin.on("error", n => {
        t(n);
      });
    });
  kx.exports = {
    mergePromise: a8,
    getSpawnedPromise: c8
  };
});
var Nx = y((woe, Ox) => {
  "use strict";

  var Mx = (r, e = []) => Array.isArray(e) ? [r, ...e] : [r],
    u8 = /^[\w.-]+$/,
    l8 = /"/g,
    p8 = r => typeof r != "string" || u8.test(r) ? r : `"${r.replace(l8, '\\"')}"`,
    d8 = (r, e) => Mx(r, e).join(" "),
    f8 = (r, e) => Mx(r, e).map(t => p8(t)).join(" "),
    h8 = / +/g,
    m8 = r => {
      let e = [];
      for (let t of r.trim().split(h8)) {
        let n = e[e.length - 1];
        n && n.endsWith("\\") ? e[e.length - 1] = `${n.slice(0, -1)} ${t}` : e.push(t);
      }
      return e;
    };
  Ox.exports = {
    joinCommand: d8,
    getEscapedCommand: f8,
    parseCommand: m8
  };
});
var nm = y((Aoe, Nc) => {
  "use strict";

  var H8 = require("path"),
    cw = require("child_process"),
    g8 = zC(),
    y8 = YC(),
    b8 = rx(),
    v8 = sx(),
    tm = hx(),
    Bx = Hx(),
    {
      spawnedKill: I8,
      spawnedCancel: w8,
      setupTimeout: A8,
      validateTimeout: _8,
      setExitHandler: S8
    } = wx(),
    {
      handleInput: E8,
      getSpawnedResult: P8,
      makeAllStream: C8,
      validateInputSync: x8
    } = $x(),
    {
      mergePromise: Fx,
      getSpawnedPromise: D8
    } = Rx(),
    {
      joinCommand: Ux,
      parseCommand: Wx,
      getEscapedCommand: jx
    } = Nx(),
    L8 = 1e3 * 1e3 * 100,
    T8 = ({
      env: r,
      extendEnv: e,
      preferLocal: t,
      localDir: n,
      execPath: i
    }) => {
      let o = e ? {
        ...process.env,
        ...r
      } : r;
      return t ? b8.env({
        env: o,
        cwd: n,
        execPath: i
      }) : o;
    },
    Vx = (r, e, t = {}) => {
      let n = g8._parse(r, e, t);
      return r = n.command, e = n.args, t = n.options, t = {
        maxBuffer: L8,
        buffer: !0,
        stripFinalNewline: !0,
        extendEnv: !0,
        preferLocal: !1,
        localDir: t.cwd || process.cwd(),
        execPath: process.execPath,
        encoding: "utf8",
        reject: !0,
        cleanup: !0,
        all: !1,
        windowsHide: !0,
        ...t
      }, t.env = T8(t), t.stdio = Bx(t), process.platform === "win32" && H8.basename(r, ".exe") === "cmd" && e.unshift("/q"), {
        file: r,
        args: e,
        options: t,
        parsed: n
      };
    },
    rd = (r, e, t) => typeof e != "string" && !Buffer.isBuffer(e) ? t === void 0 ? void 0 : "" : r.stripFinalNewline ? y8(e) : e,
    rm = (r, e, t) => {
      let n = Vx(r, e, t),
        i = Ux(r, e),
        o = jx(r, e);
      _8(n.options);
      let s;
      try {
        s = cw.spawn(n.file, n.args, n.options);
      } catch (f) {
        let h = new cw.ChildProcess(),
          H = Promise.reject(tm({
            error: f,
            stdout: "",
            stderr: "",
            all: "",
            command: i,
            escapedCommand: o,
            parsed: n,
            timedOut: !1,
            isCanceled: !1,
            killed: !1
          }));
        return Fx(h, H);
      }
      let a = D8(s),
        c = A8(s, n.options, a),
        u = S8(s, n.options, c),
        l = {
          isCanceled: !1
        };
      s.kill = I8.bind(null, s.kill.bind(s)), s.cancel = w8.bind(null, s, l);
      let d = v8(async () => {
        let [{
            error: f,
            exitCode: h,
            signal: H,
            timedOut: b
          }, A, L, F] = await P8(s, n.options, u),
          X = rd(n.options, A),
          B = rd(n.options, L),
          V = rd(n.options, F);
        if (f || h !== 0 || H !== null) {
          let N = tm({
            error: f,
            exitCode: h,
            signal: H,
            stdout: X,
            stderr: B,
            all: V,
            command: i,
            escapedCommand: o,
            parsed: n,
            timedOut: b,
            isCanceled: l.isCanceled,
            killed: s.killed
          });
          if (!n.options.reject) return N;
          throw N;
        }
        return {
          command: i,
          escapedCommand: o,
          exitCode: 0,
          stdout: X,
          stderr: B,
          all: V,
          failed: !1,
          timedOut: !1,
          isCanceled: !1,
          killed: !1
        };
      });
      return E8(s, n.options.input), s.all = C8(s, n.options), Fx(s, d);
    };
  Nc.exports = rm;
  Nc.exports.sync = (r, e, t) => {
    let n = Vx(r, e, t),
      i = Ux(r, e),
      o = jx(r, e);
    x8(n.options);
    let s;
    try {
      s = cw.spawnSync(n.file, n.args, n.options);
    } catch (u) {
      throw tm({
        error: u,
        stdout: "",
        stderr: "",
        all: "",
        command: i,
        escapedCommand: o,
        parsed: n,
        timedOut: !1,
        isCanceled: !1,
        killed: !1
      });
    }
    let a = rd(n.options, s.stdout, s.error),
      c = rd(n.options, s.stderr, s.error);
    if (s.error || s.status !== 0 || s.signal !== null) {
      let u = tm({
        stdout: a,
        stderr: c,
        error: s.error,
        signal: s.signal,
        exitCode: s.status,
        command: i,
        escapedCommand: o,
        parsed: n,
        timedOut: s.error && s.error.code === "ETIMEDOUT",
        isCanceled: !1,
        killed: s.signal !== null
      });
      if (!n.options.reject) return u;
      throw u;
    }
    return {
      command: i,
      escapedCommand: o,
      exitCode: 0,
      stdout: a,
      stderr: c,
      failed: !1,
      timedOut: !1,
      isCanceled: !1,
      killed: !1
    };
  };
  Nc.exports.command = (r, e) => {
    let [t, ...n] = Wx(r);
    return rm(t, n, e);
  };
  Nc.exports.commandSync = (r, e) => {
    let [t, ...n] = Wx(r);
    return rm.sync(t, n, e);
  };
  Nc.exports.node = (r, e, t = {}) => {
    e && !Array.isArray(e) && typeof e == "object" && (t = e, e = []);
    let n = Bx.node(t),
      i = process.execArgv.filter(a => !a.startsWith("--inspect")),
      {
        nodePath: o = process.execPath,
        nodeOptions: s = i
      } = t;
    return rm(o, [...s, r, ...(Array.isArray(e) ? e : [])], {
      ...t,
      stdin: void 0,
      stdout: void 0,
      stderr: void 0,
      stdio: n,
      shell: !1
    });
  };
});
var gt = y(ye => {
  "use strict";

  Object.defineProperty(ye, "__esModule", {
    value: !0
  });
  ye.NON_CUSTOM_TAG_KEYS = ye.PRE_DESTROY = ye.POST_CONSTRUCT = ye.DESIGN_PARAM_TYPES = ye.PARAM_TYPES = ye.TAGGED_PROP = ye.TAGGED = ye.MULTI_INJECT_TAG = ye.INJECT_TAG = ye.OPTIONAL_TAG = ye.UNMANAGED_TAG = ye.NAME_TAG = ye.NAMED_TAG = void 0;
  ye.NAMED_TAG = "named";
  ye.NAME_TAG = "name";
  ye.UNMANAGED_TAG = "unmanaged";
  ye.OPTIONAL_TAG = "optional";
  ye.INJECT_TAG = "inject";
  ye.MULTI_INJECT_TAG = "multi_inject";
  ye.TAGGED = "inversify:tagged";
  ye.TAGGED_PROP = "inversify:tagged_props";
  ye.PARAM_TYPES = "inversify:paramtypes";
  ye.DESIGN_PARAM_TYPES = "design:paramtypes";
  ye.POST_CONSTRUCT = "post_construct";
  ye.PRE_DESTROY = "pre_destroy";
  function $8() {
    return [ye.INJECT_TAG, ye.MULTI_INJECT_TAG, ye.NAME_TAG, ye.UNMANAGED_TAG, ye.NAMED_TAG, ye.OPTIONAL_TAG];
  }
  ye.NON_CUSTOM_TAG_KEYS = $8();
});
var on = y(Vo => {
  "use strict";

  Object.defineProperty(Vo, "__esModule", {
    value: !0
  });
  Vo.TargetTypeEnum = Vo.BindingTypeEnum = Vo.BindingScopeEnum = void 0;
  var k8 = {
    Request: "Request",
    Singleton: "Singleton",
    Transient: "Transient"
  };
  Vo.BindingScopeEnum = k8;
  var R8 = {
    ConstantValue: "ConstantValue",
    Constructor: "Constructor",
    DynamicValue: "DynamicValue",
    Factory: "Factory",
    Function: "Function",
    Instance: "Instance",
    Invalid: "Invalid",
    Provider: "Provider"
  };
  Vo.BindingTypeEnum = R8;
  var M8 = {
    ClassProperty: "ClassProperty",
    ConstructorArgument: "ConstructorArgument",
    Variable: "Variable"
  };
  Vo.TargetTypeEnum = M8;
});
var qo = y(im => {
  "use strict";

  Object.defineProperty(im, "__esModule", {
    value: !0
  });
  im.id = void 0;
  var O8 = 0;
  function N8() {
    return O8++;
  }
  im.id = N8;
});
var Gx = y(om => {
  "use strict";

  Object.defineProperty(om, "__esModule", {
    value: !0
  });
  om.Binding = void 0;
  var qx = on(),
    F8 = qo(),
    B8 = function () {
      function r(e, t) {
        this.id = (0, F8.id)(), this.activated = !1, this.serviceIdentifier = e, this.scope = t, this.type = qx.BindingTypeEnum.Invalid, this.constraint = function (n) {
          return !0;
        }, this.implementationType = null, this.cache = null, this.factory = null, this.provider = null, this.onActivation = null, this.onDeactivation = null, this.dynamicValue = null;
      }
      return r.prototype.clone = function () {
        var e = new r(this.serviceIdentifier, this.scope);
        return e.activated = e.scope === qx.BindingScopeEnum.Singleton ? this.activated : !1, e.implementationType = this.implementationType, e.dynamicValue = this.dynamicValue, e.scope = this.scope, e.type = this.type, e.factory = this.factory, e.provider = this.provider, e.constraint = this.constraint, e.onActivation = this.onActivation, e.onDeactivation = this.onDeactivation, e.cache = this.cache, e;
      }, r;
    }();
  om.Binding = B8;
});
var tr = y(K => {
  "use strict";

  Object.defineProperty(K, "__esModule", {
    value: !0
  });
  K.STACK_OVERFLOW = K.CIRCULAR_DEPENDENCY_IN_FACTORY = K.ON_DEACTIVATION_ERROR = K.PRE_DESTROY_ERROR = K.POST_CONSTRUCT_ERROR = K.ASYNC_UNBIND_REQUIRED = K.MULTIPLE_POST_CONSTRUCT_METHODS = K.MULTIPLE_PRE_DESTROY_METHODS = K.CONTAINER_OPTIONS_INVALID_SKIP_BASE_CHECK = K.CONTAINER_OPTIONS_INVALID_AUTO_BIND_INJECTABLE = K.CONTAINER_OPTIONS_INVALID_DEFAULT_SCOPE = K.CONTAINER_OPTIONS_MUST_BE_AN_OBJECT = K.ARGUMENTS_LENGTH_MISMATCH = K.INVALID_DECORATOR_OPERATION = K.INVALID_TO_SELF_VALUE = K.LAZY_IN_SYNC = K.INVALID_FUNCTION_BINDING = K.INVALID_MIDDLEWARE_RETURN = K.NO_MORE_SNAPSHOTS_AVAILABLE = K.INVALID_BINDING_TYPE = K.NOT_IMPLEMENTED = K.CIRCULAR_DEPENDENCY = K.UNDEFINED_INJECT_ANNOTATION = K.MISSING_INJECT_ANNOTATION = K.MISSING_INJECTABLE_ANNOTATION = K.NOT_REGISTERED = K.CANNOT_UNBIND = K.AMBIGUOUS_MATCH = K.KEY_NOT_FOUND = K.NULL_ARGUMENT = K.DUPLICATED_METADATA = K.DUPLICATED_INJECTABLE_DECORATOR = void 0;
  K.DUPLICATED_INJECTABLE_DECORATOR = "Cannot apply @injectable decorator multiple times.";
  K.DUPLICATED_METADATA = "Metadata key was used more than once in a parameter:";
  K.NULL_ARGUMENT = "NULL argument";
  K.KEY_NOT_FOUND = "Key Not Found";
  K.AMBIGUOUS_MATCH = "Ambiguous match found for serviceIdentifier:";
  K.CANNOT_UNBIND = "Could not unbind serviceIdentifier:";
  K.NOT_REGISTERED = "No matching bindings found for serviceIdentifier:";
  K.MISSING_INJECTABLE_ANNOTATION = "Missing required @injectable annotation in:";
  K.MISSING_INJECT_ANNOTATION = "Missing required @inject or @multiInject annotation in:";
  var U8 = function (r) {
    return "@inject called with undefined this could mean that the class " + r + " has a circular dependency problem. You can use a LazyServiceIdentifier to  overcome this limitation.";
  };
  K.UNDEFINED_INJECT_ANNOTATION = U8;
  K.CIRCULAR_DEPENDENCY = "Circular dependency found:";
  K.NOT_IMPLEMENTED = "Sorry, this feature is not fully implemented yet.";
  K.INVALID_BINDING_TYPE = "Invalid binding type:";
  K.NO_MORE_SNAPSHOTS_AVAILABLE = "No snapshot available to restore.";
  K.INVALID_MIDDLEWARE_RETURN = "Invalid return type in middleware. Middleware must return!";
  K.INVALID_FUNCTION_BINDING = "Value provided to function binding must be a function!";
  var W8 = function (r) {
    return "You are attempting to construct '" + r + `' in a synchronous way
 but it has asynchronous dependencies.`;
  };
  K.LAZY_IN_SYNC = W8;
  K.INVALID_TO_SELF_VALUE = "The toSelf function can only be applied when a constructor is used as service identifier";
  K.INVALID_DECORATOR_OPERATION = "The @inject @multiInject @tagged and @named decorators must be applied to the parameters of a class constructor or a class property.";
  var j8 = function () {
    for (var r = [], e = 0; e < arguments.length; e++) r[e] = arguments[e];
    return "The number of constructor arguments in the derived class " + (r[0] + " must be >= than the number of constructor arguments of its base class.");
  };
  K.ARGUMENTS_LENGTH_MISMATCH = j8;
  K.CONTAINER_OPTIONS_MUST_BE_AN_OBJECT = "Invalid Container constructor argument. Container options must be an object.";
  K.CONTAINER_OPTIONS_INVALID_DEFAULT_SCOPE = 'Invalid Container option. Default scope must be a string ("singleton" or "transient").';
  K.CONTAINER_OPTIONS_INVALID_AUTO_BIND_INJECTABLE = "Invalid Container option. Auto bind injectable must be a boolean";
  K.CONTAINER_OPTIONS_INVALID_SKIP_BASE_CHECK = "Invalid Container option. Skip base check must be a boolean";
  K.MULTIPLE_PRE_DESTROY_METHODS = "Cannot apply @preDestroy decorator multiple times in the same class";
  K.MULTIPLE_POST_CONSTRUCT_METHODS = "Cannot apply @postConstruct decorator multiple times in the same class";
  K.ASYNC_UNBIND_REQUIRED = "Attempting to unbind dependency with asynchronous destruction (@preDestroy or onDeactivation)";
  var V8 = function (r, e) {
    return "@postConstruct error in class " + r + ": " + e;
  };
  K.POST_CONSTRUCT_ERROR = V8;
  var q8 = function (r, e) {
    return "@preDestroy error in class " + r + ": " + e;
  };
  K.PRE_DESTROY_ERROR = q8;
  var G8 = function (r, e) {
    return "onDeactivation() error in class " + r + ": " + e;
  };
  K.ON_DEACTIVATION_ERROR = G8;
  var K8 = function (r, e) {
    return "It looks like there is a circular dependency in one of the '" + r + "' bindings. Please investigate bindings with " + ("service identifier '" + e + "'.");
  };
  K.CIRCULAR_DEPENDENCY_IN_FACTORY = K8;
  K.STACK_OVERFLOW = "Maximum call stack size exceeded";
});
var lw = y(oi => {
  "use strict";

  var X8 = oi && oi.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    z8 = oi && oi.__setModuleDefault || (Object.create ? function (r, e) {
      Object.defineProperty(r, "default", {
        enumerable: !0,
        value: e
      });
    } : function (r, e) {
      r.default = e;
    }),
    J8 = oi && oi.__importStar || function (r) {
      if (r && r.__esModule) return r;
      var e = {};
      if (r != null) for (var t in r) t !== "default" && Object.prototype.hasOwnProperty.call(r, t) && X8(e, r, t);
      return z8(e, r), e;
    };
  Object.defineProperty(oi, "__esModule", {
    value: !0
  });
  oi.MetadataReader = void 0;
  var uw = J8(gt()),
    Y8 = function () {
      function r() {}
      return r.prototype.getConstructorMetadata = function (e) {
        var t = Reflect.getMetadata(uw.PARAM_TYPES, e),
          n = Reflect.getMetadata(uw.TAGGED, e);
        return {
          compilerGeneratedMetadata: t,
          userGeneratedMetadata: n || {}
        };
      }, r.prototype.getPropertiesMetadata = function (e) {
        var t = Reflect.getMetadata(uw.TAGGED_PROP, e) || [];
        return t;
      }, r;
    }();
  oi.MetadataReader = Y8;
});
var Kx = y(sm => {
  "use strict";

  Object.defineProperty(sm, "__esModule", {
    value: !0
  });
  sm.BindingCount = void 0;
  sm.BindingCount = {
    MultipleBindingsAvailable: 2,
    NoBindingsAvailable: 0,
    OnlyOneBindingAvailable: 1
  };
});