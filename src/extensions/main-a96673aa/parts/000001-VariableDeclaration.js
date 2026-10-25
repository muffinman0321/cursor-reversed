var Yl = Object.create;
var mi = Object.defineProperty;
var ps = Object.getOwnPropertyDescriptor;
var Xl = Object.getOwnPropertyNames;
var Zl = Object.getPrototypeOf,
  ec = Object.prototype.hasOwnProperty;
var he = (n, e) => () => (e || n((e = {
    exports: {}
  }).exports, e), e.exports),
  tc = (n, e) => {
    for (var t in e) mi(n, t, {
      get: e[t],
      enumerable: !0
    });
  },
  gs = (n, e, t, i) => {
    if (e && typeof e == "object" || typeof e == "function") for (let r of Xl(e)) !ec.call(n, r) && r !== t && mi(n, r, {
      get: () => e[r],
      enumerable: !(i = ps(e, r)) || i.enumerable
    });
    return n;
  };
var ie = (n, e, t) => (t = n != null ? Yl(Zl(n)) : {}, gs(e || !n || !n.__esModule ? mi(t, "default", {
    value: n,
    enumerable: !0
  }) : t, n)),
  ic = n => gs(mi({}, "__esModule", {
    value: !0
  }), n),
  b = (n, e, t, i) => {
    for (var r = i > 1 ? void 0 : i ? ps(e, t) : e, o = n.length - 1, s; o >= 0; o--) (s = n[o]) && (r = (i ? s(e, t, r) : s(r)) || r);
    return i && r && mi(e, t, r), r;
  };
var ys = he($t => {
  "use strict";

  Object.defineProperty($t, "__esModule", {
    value: !0
  });
  $t.sync = $t.isexe = void 0;
  var rc = require("fs"),
    oc = require("fs/promises"),
    nc = async (n, e = {}) => {
      let {
        ignoreErrors: t = !1
      } = e;
      try {
        return fs(await (0, oc.stat)(n), e);
      } catch (i) {
        let r = i;
        if (t || r.code === "EACCES") return !1;
        throw r;
      }
    };
  $t.isexe = nc;
  var sc = (n, e = {}) => {
    let {
      ignoreErrors: t = !1
    } = e;
    try {
      return fs((0, rc.statSync)(n), e);
    } catch (i) {
      let r = i;
      if (t || r.code === "EACCES") return !1;
      throw r;
    }
  };
  $t.sync = sc;
  var fs = (n, e) => n.isFile() && ac(n, e),
    ac = (n, e) => {
      let t = e.uid ?? process.getuid?.(),
        i = e.groups ?? process.getgroups?.() ?? [],
        r = e.gid ?? process.getgid?.() ?? i[0];
      if (t === void 0 || r === void 0) throw new Error("cannot get uid or gid");
      let o = new Set([r, ...i]),
        s = n.mode,
        a = n.uid,
        l = n.gid,
        u = parseInt("100", 8),
        d = parseInt("010", 8),
        h = parseInt("001", 8),
        p = u | d;
      return !!(s & h || s & d && o.has(l) || s & u && a === t || s & p && t === 0);
    };
});
var Cs = he(Wt => {
  "use strict";

  Object.defineProperty(Wt, "__esModule", {
    value: !0
  });
  Wt.sync = Wt.isexe = void 0;
  var lc = require("fs"),
    cc = require("fs/promises"),
    uc = async (n, e = {}) => {
      let {
        ignoreErrors: t = !1
      } = e;
      try {
        return bs(await (0, cc.stat)(n), n, e);
      } catch (i) {
        let r = i;
        if (t || r.code === "EACCES") return !1;
        throw r;
      }
    };
  Wt.isexe = uc;
  var dc = (n, e = {}) => {
    let {
      ignoreErrors: t = !1
    } = e;
    try {
      return bs((0, lc.statSync)(n), n, e);
    } catch (i) {
      let r = i;
      if (t || r.code === "EACCES") return !1;
      throw r;
    }
  };
  Wt.sync = dc;
  var hc = (n, e) => {
      let {
          pathExt: t = process.env.PATHEXT || ""
        } = e,
        i = t.split(";");
      if (i.indexOf("") !== -1) return !0;
      for (let r = 0; r < i.length; r++) {
        let o = i[r].toLowerCase(),
          s = n.substring(n.length - o.length).toLowerCase();
        if (o && s === o) return !0;
      }
      return !1;
    },
    bs = (n, e, t) => n.isFile() && hc(e, t);
});
var vs = he(ws => {
  "use strict";

  Object.defineProperty(ws, "__esModule", {
    value: !0
  });
});
var Ss = he(Be => {
  "use strict";

  var Rs = Be && Be.__createBinding || (Object.create ? (function (n, e, t, i) {
      i === void 0 && (i = t);
      var r = Object.getOwnPropertyDescriptor(e, t);
      (!r || ("get" in r ? !e.__esModule : r.writable || r.configurable)) && (r = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, i, r);
    }) : (function (n, e, t, i) {
      i === void 0 && (i = t), n[i] = e[t];
    })),
    mc = Be && Be.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    Es = Be && Be.__importStar || function (n) {
      if (n && n.__esModule) return n;
      var e = {};
      if (n != null) for (var t in n) t !== "default" && Object.prototype.hasOwnProperty.call(n, t) && Rs(e, n, t);
      return mc(e, n), e;
    },
    pc = Be && Be.__exportStar || function (n, e) {
      for (var t in n) t !== "default" && !Object.prototype.hasOwnProperty.call(e, t) && Rs(e, n, t);
    };
  Object.defineProperty(Be, "__esModule", {
    value: !0
  });
  Be.sync = Be.isexe = Be.posix = Be.win32 = void 0;
  var Ds = Es(ys());
  Be.posix = Ds;
  var xs = Es(Cs());
  Be.win32 = xs;
  pc(vs(), Be);
  var gc = process.env._ISEXE_TEST_PLATFORM_ || process.platform,
    Ps = gc === "win32" ? xs : Ds;
  Be.isexe = Ps.isexe;
  Be.sync = Ps.sync;
});
var fo = he((kh, Ls) => {
  var {
      isexe: fc,
      sync: yc
    } = Ss(),
    {
      join: bc,
      delimiter: Cc,
      sep: ks,
      posix: Ts
    } = require("path"),
    As = process.platform === "win32",
    Is = new RegExp(`[${Ts.sep}${ks === Ts.sep ? "" : ks}]`.replace(/(\\)/g, "\\$1")),
    wc = new RegExp(`^\\.${Is.source}`),
    Bs = n => Object.assign(new Error(`not found: ${n}`), {
      code: "ENOENT"
    }),
    _s = (n, {
      path: e = process.env.PATH,
      pathExt: t = process.env.PATHEXT,
      delimiter: i = Cc
    }) => {
      let r = n.match(Is) ? [""] : [...(As ? [process.cwd()] : []), ...(e || "").split(i)];
      if (As) {
        let o = t || [".EXE", ".CMD", ".BAT", ".COM"].join(i),
          s = o.split(i).flatMap(a => [a, a.toLowerCase()]);
        return n.includes(".") && s[0] !== "" && s.unshift(""), {
          pathEnv: r,
          pathExt: s,
          pathExtExe: o
        };
      }
      return {
        pathEnv: r,
        pathExt: [""]
      };
    },
    Os = (n, e) => {
      let t = /^".*"$/.test(n) ? n.slice(1, -1) : n;
      return (!t && wc.test(e) ? e.slice(0, 2) : "") + bc(t, e);
    },
    Ms = async (n, e = {}) => {
      let {
          pathEnv: t,
          pathExt: i,
          pathExtExe: r
        } = _s(n, e),
        o = [];
      for (let s of t) {
        let a = Os(s, n);
        for (let l of i) {
          let u = a + l;
          if (await fc(u, {
            pathExt: r,
            ignoreErrors: !0
          })) {
            if (!e.all) return u;
            o.push(u);
          }
        }
      }
      if (e.all && o.length) return o;
      if (e.nothrow) return null;
      throw Bs(n);
    },
    vc = (n, e = {}) => {
      let {
          pathEnv: t,
          pathExt: i,
          pathExtExe: r
        } = _s(n, e),
        o = [];
      for (let s of t) {
        let a = Os(s, n);
        for (let l of i) {
          let u = a + l;
          if (yc(u, {
            pathExt: r,
            ignoreErrors: !0
          })) {
            if (!e.all) return u;
            o.push(u);
          }
        }
      }
      if (e.all && o.length) return o;
      if (e.nothrow) return null;
      throw Bs(n);
    };
  Ls.exports = Ms;
  Ms.sync = vc;
});
var yo = he(Te => {
  "use strict";

  Object.defineProperty(Te, "__esModule", {
    value: !0
  });
  Te.readFile = Te.writeFileSync = Te.writeFile = Te.read = Te.open = Te.close = Te.stat = Te.createReadStream = Te.pathExists = void 0;
  var bt = require("fs");
  Te.pathExists = bt.existsSync;
  Te.createReadStream = bt.createReadStream;
  async function Rc(n) {
    return new Promise((e, t) => {
      bt.stat(n, (i, r) => {
        i ? t(i) : e(r);
      });
    });
  }
  Te.stat = Rc;
  async function Ec(n) {
    return new Promise((e, t) => {
      bt.close(n, i => {
        i ? t(i) : e();
      });
    });
  }
  Te.close = Ec;
  async function Dc(n, e) {
    return new Promise((t, i) => {
      bt.open(n, e, (r, o) => {
        r ? i(r) : t(o);
      });
    });
  }
  Te.open = Dc;
  async function xc(n, e, t, i, r) {
    return new Promise((o, s) => {
      bt.read(n, e, t, i, r, (a, l, u) => {
        a ? s(a) : o({
          bytesRead: l,
          buffer: u
        });
      });
    });
  }
  Te.read = xc;
  async function Pc(n, e) {
    return new Promise((t, i) => {
      bt.writeFile(n, e, r => {
        r ? i(r) : t();
      });
    });
  }
  Te.writeFile = Pc;
  function Sc(n, e) {
    bt.writeFileSync(n, e);
  }
  Te.writeFileSync = Sc;
  async function kc(n) {
    return new Promise((e, t) => {
      bt.readFile(n, (i, r) => {
        i ? t(i) : e(r);
      });
    });
  }
  Te.readFile = kc;
});
var zi = he(Bt => {
  "use strict";

  Object.defineProperty(Bt, "__esModule", {
    value: !0
  });
  Bt.EndOfStreamError = Bt.defaultMessages = void 0;
  Bt.defaultMessages = "End-Of-Stream";
  var bo = class extends Error {
    constructor() {
      super(Bt.defaultMessages);
    }
  };
  Bt.EndOfStreamError = bo;
});
var Gs = he(qi => {
  "use strict";

  Object.defineProperty(qi, "__esModule", {
    value: !0
  });
  qi.Deferred = void 0;
  var Co = class {
    constructor() {
      this.resolve = () => null, this.reject = () => null, this.promise = new Promise((e, t) => {
        this.reject = t, this.resolve = e;
      });
    }
  };
  qi.Deferred = Co;
});
var Ns = he(Kt => {
  "use strict";

  Object.defineProperty(Kt, "__esModule", {
    value: !0
  });
  Kt.StreamReader = Kt.EndOfStreamError = void 0;
  var Hs = zi(),
    Tc = Gs(),
    Ac = zi();
  Object.defineProperty(Kt, "EndOfStreamError", {
    enumerable: !0,
    get: function () {
      return Ac.EndOfStreamError;
    }
  });
  var Ic = 1 * 1024 * 1024,
    wo = class {
      constructor(e) {
        if (this.s = e, this.deferred = null, this.endOfStream = !1, this.peekQueue = [], !e.read || !e.once) throw new Error("Expected an instance of stream.Readable");
        this.s.once("end", () => this.reject(new Hs.EndOfStreamError())), this.s.once("error", t => this.reject(t)), this.s.once("close", () => this.reject(new Error("Stream closed")));
      }
      async peek(e, t, i) {
        let r = await this.read(e, t, i);
        return this.peekQueue.push(e.subarray(t, t + r)), r;
      }
      async read(e, t, i) {
        if (i === 0) return 0;
        if (this.peekQueue.length === 0 && this.endOfStream) throw new Hs.EndOfStreamError();
        let r = i,
          o = 0;
        for (; this.peekQueue.length > 0 && r > 0;) {
          let s = this.peekQueue.pop();
          if (!s) throw new Error("peekData should be defined");
          let a = Math.min(s.length, r);
          e.set(s.subarray(0, a), t + o), o += a, r -= a, a < s.length && this.peekQueue.push(s.subarray(a));
        }
        for (; r > 0 && !this.endOfStream;) {
          let s = Math.min(r, Ic),
            a = await this.readFromStream(e, t + o, s);
          if (o += a, a < s) break;
          r -= a;
        }
        return o;
      }
      async readFromStream(e, t, i) {
        let r = this.s.read(i);
        if (r) return e.set(r, t), r.length;
        {
          let o = {
            buffer: e,
            offset: t,
            length: i,
            deferred: new Tc.Deferred()
          };
          return this.deferred = o.deferred, this.s.once("readable", () => {
            this.readDeferred(o);
          }), o.deferred.promise;
        }
      }
      readDeferred(e) {
        let t = this.s.read(e.length);
        t ? (e.buffer.set(t, e.offset), e.deferred.resolve(t.length), this.deferred = null) : this.s.once("readable", () => {
          this.readDeferred(e);
        });
      }
      reject(e) {
        this.endOfStream = !0, this.deferred && (this.deferred.reject(e), this.deferred = null);
      }
    };
  Kt.StreamReader = wo;
});
var Jt = he(jt => {
  "use strict";

  Object.defineProperty(jt, "__esModule", {
    value: !0
  });
  jt.StreamReader = jt.EndOfStreamError = void 0;
  var Bc = zi();
  Object.defineProperty(jt, "EndOfStreamError", {
    enumerable: !0,
    get: function () {
      return Bc.EndOfStreamError;
    }
  });
  var _c = Ns();
  Object.defineProperty(jt, "StreamReader", {
    enumerable: !0,
    get: function () {
      return _c.StreamReader;
    }
  });
});
var Xi = he(Yi => {
  "use strict";

  Object.defineProperty(Yi, "__esModule", {
    value: !0
  });
  Yi.AbstractTokenizer = void 0;
  var Qi = Jt(),
    vo = class {
      constructor(e) {
        this.position = 0, this.numBuffer = new Uint8Array(8), this.fileInfo = e || {};
      }
      async readToken(e, t = this.position) {
        let i = Buffer.alloc(e.len);
        if ((await this.readBuffer(i, {
          position: t
        })) < e.len) throw new Qi.EndOfStreamError();
        return e.get(i, 0);
      }
      async peekToken(e, t = this.position) {
        let i = Buffer.alloc(e.len);
        if ((await this.peekBuffer(i, {
          position: t
        })) < e.len) throw new Qi.EndOfStreamError();
        return e.get(i, 0);
      }
      async readNumber(e) {
        if ((await this.readBuffer(this.numBuffer, {
          length: e.len
        })) < e.len) throw new Qi.EndOfStreamError();
        return e.get(this.numBuffer, 0);
      }
      async peekNumber(e) {
        if ((await this.peekBuffer(this.numBuffer, {
          length: e.len
        })) < e.len) throw new Qi.EndOfStreamError();
        return e.get(this.numBuffer, 0);
      }
      async ignore(e) {
        if (this.fileInfo.size !== void 0) {
          let t = this.fileInfo.size - this.position;
          if (e > t) return this.position += t, t;
        }
        return this.position += e, e;
      }
      async close() {}
      normalizeOptions(e, t) {
        if (t && t.position !== void 0 && t.position < this.position) throw new Error("`options.position` must be equal or greater than `tokenizer.position`");
        return t ? {
          mayBeLess: t.mayBeLess === !0,
          offset: t.offset ? t.offset : 0,
          length: t.length ? t.length : e.length - (t.offset ? t.offset : 0),
          position: t.position ? t.position : this.position
        } : {
          mayBeLess: !1,
          offset: 0,
          length: e.length,
          position: this.position
        };
      }
    };
  Yi.AbstractTokenizer = vo;
});
var Fs = he(er => {
  "use strict";

  Object.defineProperty(er, "__esModule", {
    value: !0
  });
  er.ReadStreamTokenizer = void 0;
  var Oc = Xi(),
    Zi = Jt(),
    Mc = 256e3,
    Ro = class extends Oc.AbstractTokenizer {
      constructor(e, t) {
        super(t), this.streamReader = new Zi.StreamReader(e);
      }
      async getFileInfo() {
        return this.fileInfo;
      }
      async readBuffer(e, t) {
        let i = this.normalizeOptions(e, t),
          r = i.position - this.position;
        if (r > 0) return await this.ignore(r), this.readBuffer(e, t);
        if (r < 0) throw new Error("`options.position` must be equal or greater than `tokenizer.position`");
        if (i.length === 0) return 0;
        let o = await this.streamReader.read(e, i.offset, i.length);
        if (this.position += o, (!t || !t.mayBeLess) && o < i.length) throw new Zi.EndOfStreamError();
        return o;
      }
      async peekBuffer(e, t) {
        let i = this.normalizeOptions(e, t),
          r = 0;
        if (i.position) {
          let o = i.position - this.position;
          if (o > 0) {
            let s = new Uint8Array(i.length + o);
            return r = await this.peekBuffer(s, {
              mayBeLess: i.mayBeLess
            }), e.set(s.subarray(o), i.offset), r - o;
          } else if (o < 0) throw new Error("Cannot peek from a negative offset in a stream");
        }
        if (i.length > 0) {
          try {
            r = await this.streamReader.peek(e, i.offset, i.length);
          } catch (o) {
            if (t && t.mayBeLess && o instanceof Zi.EndOfStreamError) return 0;
            throw o;
          }
          if (!i.mayBeLess && r < i.length) throw new Zi.EndOfStreamError();
        }
        return r;
      }
      async ignore(e) {
        let t = Math.min(Mc, e),
          i = new Uint8Array(t),
          r = 0;
        for (; r < e;) {
          let o = e - r,
            s = await this.readBuffer(i, {
              length: Math.min(t, o)
            });
          if (s < 0) return s;
          r += s;
        }
        return r;
      }
    };
  er.ReadStreamTokenizer = Ro;
});
var Us = he(tr => {
  "use strict";

  Object.defineProperty(tr, "__esModule", {
    value: !0
  });
  tr.BufferTokenizer = void 0;
  var Lc = Jt(),
    Gc = Xi(),
    Eo = class extends Gc.AbstractTokenizer {
      constructor(e, t) {
        super(t), this.uint8Array = e, this.fileInfo.size = this.fileInfo.size ? this.fileInfo.size : e.length;
      }
      async readBuffer(e, t) {
        if (t && t.position) {
          if (t.position < this.position) throw new Error("`options.position` must be equal or greater than `tokenizer.position`");
          this.position = t.position;
        }
        let i = await this.peekBuffer(e, t);
        return this.position += i, i;
      }
      async peekBuffer(e, t) {
        let i = this.normalizeOptions(e, t),
          r = Math.min(this.uint8Array.length - i.position, i.length);
        if (!i.mayBeLess && r < i.length) throw new Lc.EndOfStreamError();
        return e.set(this.uint8Array.subarray(i.position, i.position + r), i.offset), r;
      }
      async close() {}
    };
  tr.BufferTokenizer = Eo;
});
var ir = he(Et => {
  "use strict";

  Object.defineProperty(Et, "__esModule", {
    value: !0
  });
  Et.fromBuffer = Et.fromStream = Et.EndOfStreamError = void 0;
  var Hc = Fs(),
    Nc = Us(),
    Fc = Jt();
  Object.defineProperty(Et, "EndOfStreamError", {
    enumerable: !0,
    get: function () {
      return Fc.EndOfStreamError;
    }
  });
  function Uc(n, e) {
    return e = e || {}, new Hc.ReadStreamTokenizer(n, e);
  }
  Et.fromStream = Uc;
  function $c(n, e) {
    return new Nc.BufferTokenizer(n, e);
  }
  Et.fromBuffer = $c;
});
var Ws = he(Vt => {
  "use strict";

  Object.defineProperty(Vt, "__esModule", {
    value: !0
  });
  Vt.fromFile = Vt.FileTokenizer = void 0;
  var Wc = Xi(),
    $s = Jt(),
    pi = yo(),
    rr = class extends Wc.AbstractTokenizer {
      constructor(e, t) {
        super(t), this.fd = e;
      }
      async readBuffer(e, t) {
        let i = this.normalizeOptions(e, t);
        this.position = i.position;
        let r = await pi.read(this.fd, e, i.offset, i.length, i.position);
        if (this.position += r.bytesRead, r.bytesRead < i.length && (!t || !t.mayBeLess)) throw new $s.EndOfStreamError();
        return r.bytesRead;
      }
      async peekBuffer(e, t) {
        let i = this.normalizeOptions(e, t),
          r = await pi.read(this.fd, e, i.offset, i.length, i.position);
        if (!i.mayBeLess && r.bytesRead < i.length) throw new $s.EndOfStreamError();
        return r.bytesRead;
      }
      async close() {
        return pi.close(this.fd);
      }
    };
  Vt.FileTokenizer = rr;
  async function Kc(n) {
    let e = await pi.stat(n);
    if (!e.isFile) throw new Error(`File not a file: ${n}`);
    let t = await pi.open(n, "r");
    return new rr(t, {
      path: n,
      size: e.size
    });
  }
  Vt.fromFile = Kc;
});
var js = he(ut => {
  "use strict";

  Object.defineProperty(ut, "__esModule", {
    value: !0
  });
  ut.fromStream = ut.fromBuffer = ut.EndOfStreamError = ut.fromFile = void 0;
  var jc = yo(),
    Jc = ir(),
    Vc = Ws();
  Object.defineProperty(ut, "fromFile", {
    enumerable: !0,
    get: function () {
      return Vc.fromFile;
    }
  });
  var Ks = ir();
  Object.defineProperty(ut, "EndOfStreamError", {
    enumerable: !0,
    get: function () {
      return Ks.EndOfStreamError;
    }
  });
  Object.defineProperty(ut, "fromBuffer", {
    enumerable: !0,
    get: function () {
      return Ks.fromBuffer;
    }
  });
  async function zc(n, e) {
    if (e = e || {}, n.path) {
      let t = await jc.stat(n.path);
      e.path = n.path, e.size = t.size;
    }
    return Jc.fromStream(n, e);
  }
  ut.fromStream = zc;
});
var Js = he(Do => {
  Do.read = function (n, e, t, i, r) {
    var o,
      s,
      a = r * 8 - i - 1,
      l = (1 << a) - 1,
      u = l >> 1,
      d = -7,
      h = t ? r - 1 : 0,
      p = t ? -1 : 1,
      f = n[e + h];
    for (h += p, o = f & (1 << -d) - 1, f >>= -d, d += a; d > 0; o = o * 256 + n[e + h], h += p, d -= 8);
    for (s = o & (1 << -d) - 1, o >>= -d, d += i; d > 0; s = s * 256 + n[e + h], h += p, d -= 8);
    if (o === 0) o = 1 - u;else {
      if (o === l) return s ? NaN : (f ? -1 : 1) * (1 / 0);
      s = s + Math.pow(2, i), o = o - u;
    }
    return (f ? -1 : 1) * s * Math.pow(2, o - i);
  };
  Do.write = function (n, e, t, i, r, o) {
    var s,
      a,
      l,
      u = o * 8 - r - 1,
      d = (1 << u) - 1,
      h = d >> 1,
      p = r === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0,
      f = i ? 0 : o - 1,
      y = i ? 1 : -1,
      C = e < 0 || e === 0 && 1 / e < 0 ? 1 : 0;
    for (e = Math.abs(e), isNaN(e) || e === 1 / 0 ? (a = isNaN(e) ? 1 : 0, s = d) : (s = Math.floor(Math.log(e) / Math.LN2), e * (l = Math.pow(2, -s)) < 1 && (s--, l *= 2), s + h >= 1 ? e += p / l : e += p * Math.pow(2, 1 - h), e * l >= 2 && (s++, l /= 2), s + h >= d ? (a = 0, s = d) : s + h >= 1 ? (a = (e * l - 1) * Math.pow(2, r), s = s + h) : (a = e * Math.pow(2, h - 1) * Math.pow(2, r), s = 0)); r >= 8; n[t + f] = a & 255, f += y, a /= 256, r -= 8);
    for (s = s << r | a, u += r; u > 0; n[t + f] = s & 255, f += y, s /= 256, u -= 8);
    n[t + f - y] |= C * 128;
  };
});
var Vs = he(F => {
  "use strict";

  Object.defineProperty(F, "__esModule", {
    value: !0
  });
  F.AnsiStringType = F.StringType = F.BufferType = F.Uint8ArrayType = F.IgnoreType = F.Float80_LE = F.Float80_BE = F.Float64_LE = F.Float64_BE = F.Float32_LE = F.Float32_BE = F.Float16_LE = F.Float16_BE = F.INT64_BE = F.UINT64_BE = F.INT64_LE = F.UINT64_LE = F.INT32_LE = F.INT32_BE = F.INT24_BE = F.INT24_LE = F.INT16_LE = F.INT16_BE = F.INT8 = F.UINT32_BE = F.UINT32_LE = F.UINT24_BE = F.UINT24_LE = F.UINT16_BE = F.UINT16_LE = F.UINT8 = void 0;
  var Dt = Js();
  function Y(n) {
    return new DataView(n.buffer, n.byteOffset);
  }
  F.UINT8 = {
    len: 1,
    get(n, e) {
      return Y(n).getUint8(e);
    },
    put(n, e, t) {
      return Y(n).setUint8(e, t), e + 1;
    }
  };
  F.UINT16_LE = {
    len: 2,
    get(n, e) {
      return Y(n).getUint16(e, !0);
    },
    put(n, e, t) {
      return Y(n).setUint16(e, t, !0), e + 2;
    }
  };
  F.UINT16_BE = {
    len: 2,
    get(n, e) {
      return Y(n).getUint16(e);
    },
    put(n, e, t) {
      return Y(n).setUint16(e, t), e + 2;
    }
  };
  F.UINT24_LE = {
    len: 3,
    get(n, e) {
      let t = Y(n);
      return t.getUint8(e) + (t.getUint16(e + 1, !0) << 8);
    },
    put(n, e, t) {
      let i = Y(n);
      return i.setUint8(e, t & 255), i.setUint16(e + 1, t >> 8, !0), e + 3;
    }
  };
  F.UINT24_BE = {
    len: 3,
    get(n, e) {
      let t = Y(n);
      return (t.getUint16(e) << 8) + t.getUint8(e + 2);
    },
    put(n, e, t) {
      let i = Y(n);
      return i.setUint16(e, t >> 8), i.setUint8(e + 2, t & 255), e + 3;
    }
  };
  F.UINT32_LE = {
    len: 4,
    get(n, e) {
      return Y(n).getUint32(e, !0);
    },
    put(n, e, t) {
      return Y(n).setUint32(e, t, !0), e + 4;
    }
  };
  F.UINT32_BE = {
    len: 4,
    get(n, e) {
      return Y(n).getUint32(e);
    },
    put(n, e, t) {
      return Y(n).setUint32(e, t), e + 4;
    }
  };
  F.INT8 = {
    len: 1,
    get(n, e) {
      return Y(n).getInt8(e);
    },
    put(n, e, t) {
      return Y(n).setInt8(e, t), e + 1;
    }
  };
  F.INT16_BE = {
    len: 2,
    get(n, e) {
      return Y(n).getInt16(e);
    },
    put(n, e, t) {
      return Y(n).setInt16(e, t), e + 2;
    }
  };
  F.INT16_LE = {
    len: 2,
    get(n, e) {
      return Y(n).getInt16(e, !0);
    },
    put(n, e, t) {
      return Y(n).setInt16(e, t, !0), e + 2;
    }
  };
  F.INT24_LE = {
    len: 3,
    get(n, e) {
      let t = F.UINT24_LE.get(n, e);
      return t > 8388607 ? t - 16777216 : t;
    },
    put(n, e, t) {
      let i = Y(n);
      return i.setUint8(e, t & 255), i.setUint16(e + 1, t >> 8, !0), e + 3;
    }
  };
  F.INT24_BE = {
    len: 3,
    get(n, e) {
      let t = F.UINT24_BE.get(n, e);
      return t > 8388607 ? t - 16777216 : t;
    },
    put(n, e, t) {
      let i = Y(n);
      return i.setUint16(e, t >> 8), i.setUint8(e + 2, t & 255), e + 3;
    }
  };
  F.INT32_BE = {
    len: 4,
    get(n, e) {
      return Y(n).getInt32(e);
    },
    put(n, e, t) {
      return Y(n).setInt32(e, t), e + 4;
    }
  };
  F.INT32_LE = {
    len: 4,
    get(n, e) {
      return Y(n).getInt32(e, !0);
    },
    put(n, e, t) {
      return Y(n).setInt32(e, t, !0), e + 4;
    }
  };
  F.UINT64_LE = {
    len: 8,
    get(n, e) {
      return Y(n).getBigUint64(e, !0);
    },
    put(n, e, t) {
      return Y(n).setBigUint64(e, t, !0), e + 8;
    }
  };
  F.INT64_LE = {
    len: 8,
    get(n, e) {
      return Y(n).getBigInt64(e, !0);
    },
    put(n, e, t) {
      return Y(n).setBigInt64(e, t, !0), e + 8;
    }
  };
  F.UINT64_BE = {
    len: 8,
    get(n, e) {
      return Y(n).getBigUint64(e);
    },
    put(n, e, t) {
      return Y(n).setBigUint64(e, t), e + 8;
    }
  };
  F.INT64_BE = {
    len: 8,
    get(n, e) {
      return Y(n).getBigInt64(e);
    },
    put(n, e, t) {
      return Y(n).setBigInt64(e, t), e + 8;
    }
  };
  F.Float16_BE = {
    len: 2,
    get(n, e) {
      return Dt.read(n, e, !1, 10, this.len);
    },
    put(n, e, t) {
      return Dt.write(n, t, e, !1, 10, this.len), e + this.len;
    }
  };
  F.Float16_LE = {
    len: 2,
    get(n, e) {
      return Dt.read(n, e, !0, 10, this.len);
    },
    put(n, e, t) {
      return Dt.write(n, t, e, !0, 10, this.len), e + this.len;
    }
  };
  F.Float32_BE = {
    len: 4,
    get(n, e) {
      return Y(n).getFloat32(e);
    },
    put(n, e, t) {
      return Y(n).setFloat32(e, t), e + 4;
    }
  };
  F.Float32_LE = {
    len: 4,
    get(n, e) {
      return Y(n).getFloat32(e, !0);
    },
    put(n, e, t) {
      return Y(n).setFloat32(e, t, !0), e + 4;
    }
  };
  F.Float64_BE = {
    len: 8,
    get(n, e) {
      return Y(n).getFloat64(e);
    },
    put(n, e, t) {
      return Y(n).setFloat64(e, t), e + 8;
    }
  };
  F.Float64_LE = {
    len: 8,
    get(n, e) {
      return Y(n).getFloat64(e, !0);
    },
    put(n, e, t) {
      return Y(n).setFloat64(e, t, !0), e + 8;
    }
  };
  F.Float80_BE = {
    len: 10,
    get(n, e) {
      return Dt.read(n, e, !1, 63, this.len);
    },
    put(n, e, t) {
      return Dt.write(n, t, e, !1, 63, this.len), e + this.len;
    }
  };
  F.Float80_LE = {
    len: 10,
    get(n, e) {
      return Dt.read(n, e, !0, 63, this.len);
    },
    put(n, e, t) {
      return Dt.write(n, t, e, !0, 63, this.len), e + this.len;
    }
  };
  var xo = class {
    constructor(e) {
      this.len = e;
    }
    get(e, t) {}
  };
  F.IgnoreType = xo;
  var Po = class {
    constructor(e) {
      this.len = e;
    }
    get(e, t) {
      return e.subarray(t, t + this.len);
    }
  };
  F.Uint8ArrayType = Po;
  var So = class {
    constructor(e) {
      this.len = e;
    }
    get(e, t) {
      return Buffer.from(e.subarray(t, t + this.len));
    }
  };
  F.BufferType = So;
  var ko = class {
    constructor(e, t) {
      this.len = e, this.encoding = t;
    }
    get(e, t) {
      return Buffer.from(e).toString(this.encoding, t, t + this.len);
    }
  };
  F.StringType = ko;
  var or = class n {
    constructor(e) {
      this.len = e;
    }
    static decode(e, t, i) {
      let r = "";
      for (let o = t; o < i; ++o) r += n.codePointToString(n.singleByteDecoder(e[o]));
      return r;
    }
    static inRange(e, t, i) {
      return t <= e && e <= i;
    }
    static codePointToString(e) {
      return e <= 65535 ? String.fromCharCode(e) : (e -= 65536, String.fromCharCode((e >> 10) + 55296, (e & 1023) + 56320));
    }
    static singleByteDecoder(e) {
      if (n.inRange(e, 0, 127)) return e;
      let t = n.windows1252[e - 128];
      if (t === null) throw Error("invaliding encoding");
      return t;
    }
    get(e, t = 0) {
      return n.decode(e, t, t + this.len);
    }
  };
  F.AnsiStringType = or;
  or.windows1252 = [8364, 129, 8218, 402, 8222, 8230, 8224, 8225, 710, 8240, 352, 8249, 338, 141, 381, 143, 144, 8216, 8217, 8220, 8221, 8226, 8211, 8212, 732, 8482, 353, 8250, 339, 157, 382, 376, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255];
});
var zs = he(nr => {
  "use strict";

  nr.stringToBytes = n => [...n].map(e => e.charCodeAt(0));
  nr.tarHeaderChecksumMatches = (n, e = 0) => {
    let t = parseInt(n.toString("utf8", 148, 154).replace(/\0.*$/, "").trim(), 8);
    if (isNaN(t)) return !1;
    let i = 256;
    for (let r = e; r < e + 148; r++) i += n[r];
    for (let r = e + 156; r < e + 512; r++) i += n[r];
    return t === i;
  };
  nr.uint32SyncSafeToken = {
    get: (n, e) => n[e + 3] & 127 | n[e + 2] << 7 | n[e + 1] << 14 | n[e] << 21,
    len: 4
  };
});
var Qs = he((Wh, qs) => {
  "use strict";

  qs.exports = {
    extensions: ["jpg", "png", "apng", "gif", "webp", "flif", "xcf", "cr2", "cr3", "orf", "arw", "dng", "nef", "rw2", "raf", "tif", "bmp", "icns", "jxr", "psd", "indd", "zip", "tar", "rar", "gz", "bz2", "7z", "dmg", "mp4", "mid", "mkv", "webm", "mov", "avi", "mpg", "mp2", "mp3", "m4a", "oga", "ogg", "ogv", "opus", "flac", "wav", "spx", "amr", "pdf", "epub", "exe", "swf", "rtf", "wasm", "woff", "woff2", "eot", "ttf", "otf", "ico", "flv", "ps", "xz", "sqlite", "nes", "crx", "xpi", "cab", "deb", "ar", "rpm", "Z", "lz", "cfb", "mxf", "mts", "blend", "bpg", "docx", "pptx", "xlsx", "3gp", "3g2", "jp2", "jpm", "jpx", "mj2", "aif", "qcp", "odt", "ods", "odp", "xml", "mobi", "heic", "cur", "ktx", "ape", "wv", "dcm", "ics", "glb", "pcap", "dsf", "lnk", "alias", "voc", "ac3", "m4v", "m4p", "m4b", "f4v", "f4p", "f4b", "f4a", "mie", "asf", "ogm", "ogx", "mpc", "arrow", "shp", "aac", "mp1", "it", "s3m", "xm", "ai", "skp", "avif", "eps", "lzh", "pgp", "asar", "stl", "chm", "3mf", "zst", "jxl", "vcf"],
    mimeTypes: ["image/jpeg", "image/png", "image/gif", "image/webp", "image/flif", "image/x-xcf", "image/x-canon-cr2", "image/x-canon-cr3", "image/tiff", "image/bmp", "image/vnd.ms-photo", "image/vnd.adobe.photoshop", "application/x-indesign", "application/epub+zip", "application/x-xpinstall", "application/vnd.oasis.opendocument.text", "application/vnd.oasis.opendocument.spreadsheet", "application/vnd.oasis.opendocument.presentation", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "application/vnd.openxmlformats-officedocument.presentationml.presentation", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "application/zip", "application/x-tar", "application/x-rar-compressed", "application/gzip", "application/x-bzip2", "application/x-7z-compressed", "application/x-apple-diskimage", "application/x-apache-arrow", "video/mp4", "audio/midi", "video/x-matroska", "video/webm", "video/quicktime", "video/vnd.avi", "audio/vnd.wave", "audio/qcelp", "audio/x-ms-asf", "video/x-ms-asf", "application/vnd.ms-asf", "video/mpeg", "video/3gpp", "audio/mpeg", "audio/mp4", "audio/opus", "video/ogg", "audio/ogg", "application/ogg", "audio/x-flac", "audio/ape", "audio/wavpack", "audio/amr", "application/pdf", "application/x-msdownload", "application/x-shockwave-flash", "application/rtf", "application/wasm", "font/woff", "font/woff2", "application/vnd.ms-fontobject", "font/ttf", "font/otf", "image/x-icon", "video/x-flv", "application/postscript", "application/eps", "application/x-xz", "application/x-sqlite3", "application/x-nintendo-nes-rom", "application/x-google-chrome-extension", "application/vnd.ms-cab-compressed", "application/x-deb", "application/x-unix-archive", "application/x-rpm", "application/x-compress", "application/x-lzip", "application/x-cfb", "application/x-mie", "application/mxf", "video/mp2t", "application/x-blender", "image/bpg", "image/jp2", "image/jpx", "image/jpm", "image/mj2", "audio/aiff", "application/xml", "application/x-mobipocket-ebook", "image/heif", "image/heif-sequence", "image/heic", "image/heic-sequence", "image/icns", "image/ktx", "application/dicom", "audio/x-musepack", "text/calendar", "text/vcard", "model/gltf-binary", "application/vnd.tcpdump.pcap", "audio/x-dsf", "application/x.ms.shortcut", "application/x.apple.alias", "audio/x-voc", "audio/vnd.dolby.dd-raw", "audio/x-m4a", "image/apng", "image/x-olympus-orf", "image/x-sony-arw", "image/x-adobe-dng", "image/x-nikon-nef", "image/x-panasonic-rw2", "image/x-fujifilm-raf", "video/x-m4v", "video/3gpp2", "application/x-esri-shape", "audio/aac", "audio/x-it", "audio/x-s3m", "audio/x-xm", "video/MP1S", "video/MP2P", "application/vnd.sketchup.skp", "image/avif", "application/x-lzh-compressed", "application/pgp-encrypted", "application/x-asar", "model/stl", "application/vnd.ms-htmlhelp", "model/3mf", "image/jxl", "application/zstd"]
  };
});