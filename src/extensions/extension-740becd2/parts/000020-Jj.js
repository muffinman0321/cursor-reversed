function Jj(r, e) {
  return r.request === "attach" ? {
    ...wI,
    browserAttachLocation: e,
    ...r
  } : {
    ...AI,
    browserLaunchLocation: e,
    ...r
  };
}
function Yj(r) {
  let e = {
    ...II,
    ...r
  };
  return e.skipFiles = [...e.skipFiles, "**/node_modules.asar/**", "**/bootstrap-fork.js"], e;
}
function PI(r) {
  return Dh(r), r.request === "launch" ? {
    ...Ch,
    ...r
  } : {
    ...Kj,
    ...r
  };
}
function jo(r, e) {
  let t,
    n = e === "remote" ? "ui" : "workspace";
  switch (r.type) {
    case "pwa-node":
      t = EI(r);
      break;
    case "pwa-msedge":
      t = Jj(r, n);
      break;
    case "pwa-chrome":
      t = zj(r, n);
      break;
    case "pwa-extensionHost":
      t = Yj(r);
      break;
    case "node-terminal":
      t = PI(r);
      break;
    default:
      throw Lc(r, "Unknown config: {value}");
  }
  return xI(t);
}
function CI(r) {
  let e = "${workspaceFolder}",
    t = {
      ...r,
      rootPath: void 0,
      outFiles: r.outFiles.filter(n => !n.includes(e)),
      sourceMapPathOverrides: Sh(r.sourceMapPathOverrides, n => !n.includes("${workspaceFolder}"))
    };
  return "vueComponentPaths" in t && (t.vueComponentPaths = t.vueComponentPaths.filter(n => !n.includes(e))), "resolveSourceMapLocations" in t && (t.resolveSourceMapLocations = t.resolveSourceMapLocations?.filter(n => !n.includes(e)) ?? null), "cwd" in t && t.cwd?.includes(e) && (t.cwd = t.request === "launch" && t.type === "pwa-node" ? (0, KP.homedir)() : void 0), "webRoot" in t && t.webRoot?.includes(e) && (t.webRoot = "/"), t;
}
function xI(r) {
  return r.__workspaceFolder || (r = CI(r)), r = ni(r, "workspaceFolder", r.__workspaceFolder), r = ni(r, "webRoot", "webRoot" in r ? r.webRoot : r.__workspaceFolder), r;
}
function ni(r, e, t) {
  let n;
  if (typeof r == "string") n = r.replace(new RegExp(`\\$\\{${e}\\}`, "g"), () => {
    if (!t) throw new Error(`Unable to resolve \${${e}} in configuration (${JSON.stringify(e)})`);
    return t;
  });else if (r instanceof Array) n = r.map(i => ni(i, e, t));else if (typeof r == "object" && r) {
    let i = {};
    for (let [o, s] of Object.entries(r)) i[ni(o, e, t)] = ni(s, e, t);
    n = i;
  } else n = r;
  return n;
}
var Lh = ["javascript", "typescript", "typescriptreact", "javascriptreact", "fsharp", "html", "wat", "c", "cpp", "rust", "zig"],
  Th = "js-debug",
  na = "1.93.0",
  Qj = "ms-vscode",
  $h = Th.includes("nightly"),
  XP = `${Qj}.${Th}`;
var rI = g(WI()),
  TW = g(nm()),
  tI = require("fs"),
  nI = g(T()),
  WRe = g(yL());
var xd = require("fs"),
  $t = g(T()),
  AH = g(require("path"));
var D = class {
    constructor() {
      this._listeners = new Set();
      this.event = (e, t, n) => {
        let i = {
          listener: e,
          thisArg: t
        };
        this._listeners.add(i);
        let o = {
          dispose: () => {
            o.dispose = () => {}, this._listeners.delete(i);
          }
        };
        return n && n.push(o), o;
      };
    }
    get size() {
      return this._listeners.size;
    }
    fire(e) {
      let t = !this._deliveryQueue;
      this._deliveryQueue || (this._deliveryQueue = []);
      for (let n of this._listeners) this._deliveryQueue.push({
        data: n,
        event: e
      });
      if (t) {
        for (let n = 0; n < this._deliveryQueue.length; n++) {
          let {
            data: i,
            event: o
          } = this._deliveryQueue[n];
          i.listener.call(i.thisArg, o);
        }
        this._deliveryQueue = void 0;
      }
    }
    dispose() {
      this._listeners.clear(), this._deliveryQueue && (this._deliveryQueue = []);
    }
  },
  cd = class {
    constructor() {
      this.map = new Map();
      this.listeners = this.map;
    }
    listen(e, t) {
      let n = this.map.get(e);
      n || (n = new D(), this.map.set(e, n));
      let i = n.event(t);
      return {
        dispose: re(() => {
          i.dispose(), n?.size === 0 && this.map.delete(e);
        })
      };
    }
    emit(e, t) {
      this.listeners.get(e)?.fire(t);
    }
  };
var ca = g(T()),
  pd = g(require("path"));
var wL = require("crypto"),
  AL = g(nm()),
  _L = require("os"),
  Ie = g(require("path"));
var co = g(require("fs")),
  bL = g(require("util"));
async function uo({
  access: r
}, e) {
  if (!e) return !1;
  try {
    return await r(e), !0;
  } catch {
    return !1;
  }
}
async function Bw(r, e, t) {
  try {
    await r.copyFile(e, t);
  } catch (n) {
    try {
      if (await uo(r, t)) await r.unlink(t), await r.copyFile(e, t);else throw n;
    } catch {
      throw n;
    }
  }
}
async function Fr({
  stat: r
}, e) {
  if (e) try {
    return await r(e);
  } catch {
    return;
  }
}
async function vL({
  lstat: r
}, e) {
  if (e) try {
    return await r(e);
  } catch {
    return;
  }
}
async function IL({
  copyFile: r,
  rename: e,
  unlink: t
}, n, i) {
  try {
    await e(n, i);
  } catch {
    await r(n, i), await t(n);
  }
}
function Om(r) {
  return new Promise(e => {
    co.readFile(r, "utf8", async (t, n) => {
      e(t ? "" : n);
    });
  });
}
var Pse = bL.promisify(co.writeFile);
var or = Symbol("FsUtils"),
  Nr = class {
    constructor(e) {
      this.fs = e;
    }
    realPath(e) {
      return this.fs.realpath(e);
    }
    async exists(e) {
      try {
        return await this.fs.access(e, co.constants.F_OK), !0;
      } catch {
        return !1;
      }
    }
    readFile(e) {
      return this.fs.readFile(e);
    }
  },
  Fw = class {
    constructor(e) {
      this.dap = e;
    }
    async realPath() {
      throw new Error("not implemented");
    }
    async exists(e) {
      try {
        let {
          doesExists: t
        } = await this.dap.remoteFileExistsRequest({
          localFilePath: e
        });
        return t;
      } catch {
        return !1;
      }
    }
    readFile() {
      throw new Error("not implemented");
    }
  },
  Mm = class {
    constructor(e, t, n) {
      this.remoteFilePrefix = e;
      this.localFsUtils = t;
      this.remoteFsUtils = n;
    }
    static create(e, t, n) {
      let i = new Nr(t);
      return e !== void 0 ? new this(e.toLowerCase(), i, new Fw(n)) : i;
    }
    async exists(e) {
      return this.selectFs(e).exists(e);
    }
    async readFile(e) {
      return this.selectFs(e).readFile(e);
    }
    async realPath(e) {
      return this.selectFs(e).realPath(e);
    }
    selectFs(e) {
      return e.toLowerCase().startsWith(this.remoteFilePrefix) ? this.remoteFsUtils : this.localFsUtils;
    }
  };
var yX = process.platform === "win32" ? "\\\\.\\pipe\\" : (0, _L.tmpdir)(),
  bX = 0,
  Nm = () => Ie.join(yX, `node-cdp.${process.pid}-${(0, wL.randomBytes)(4).toString("hex")}-${bX++}.sock`);
function vX(r) {
  return process.platform !== "win32" ? [""] : r.lookup("PATHEXT")?.split(";") || [".exe"];
}
async function Fm(r, e, t) {
  let n;
  if (process.platform === "win32") {
    let i = t.WINDIR || "C:\\Windows";
    n = Ie.join(i, "System32", "where.exe");
  } else n = "/usr/bin/which";
  try {
    if (await Fr(r, n)) {
      let o = (await (0, AL.default)(n, [e], {
        env: Dc(t)
      })).stdout.split(/\r?\n/);
      if (process.platform === "win32") {
        let s = String(t.PATHEXT || ".exe").toUpperCase().split(";");
        for (let a of o) {
          let c = Ie.extname(a).toUpperCase();
          if (c && s.includes(c)) return a;
        }
      } else if (o.length > 0) return o[0];
      return;
    }
    return e;
  } catch {}
}
async function Uw(r, e, t) {
  if (e) {
    if (process.platform === "win32" && !Ie.extname(e)) for (let n of vX(t)) {
      let i = e + n;
      if (await Fr(r, i)) return i;
    }
    if (await Fr(r, e)) return e;
  }
}
var SL = r => r.includes(`.asar${Ie.sep}`);
function Go(...r) {
  return Ie.posix.isAbsolute(r[0]) ? Te(Ie.posix.join(...r)) : Ie.win32.isAbsolute(r[0]) ? Ie.win32.join(...r) : Ie.join(...r);
}
function Br(...r) {
  return Ie.posix.isAbsolute(r[0]) ? Ie.posix.resolve(...r) : Ie.win32.isAbsolute(r[0]) ? Ie.win32.resolve(...r) : Ie.resolve(...r);
}
function ld(r, e) {
  return Ie.posix.isAbsolute(r) ? Ie.posix.relative(r, e) : Ie.win32.isAbsolute(r) ? Ie.win32.relative(r, e) : Ie.relative(r, e);
}
var IX = /\/|\\/,
  ud = "file:///",
  EL = r => r.startsWith(ud) && r[ud.length + 1] === ":",
  Ww = r => r.split(IX);
function jw(r, e = !1) {
  if (!r) return r;
  if (EL(r)) {
    let t = ud.length;
    r = ud + r[t].toLowerCase() + r.substr(t + 1);
  } else Wm(r) && (r = (e ? r[0].toUpperCase() : r[0].toLowerCase()) + r.substr(1));
  return r;
}
function pt(r, e = !1) {
  if (!r) return r;
  if (r = jw(r, e), EL(r)) {
    let t = ud.length;
    r = r.substr(0, t + 1) + r.substr(t + 1).replace(/\//g, "\\");
  } else Wm(r) && (r = r.replace(/\//g, "\\"));
  return r;
}
function Te(r) {
  return r.replace(/\\\//g, "/").replace(/\\/g, "/");
}
var Bm = (r, e) => {
    let t = Ie.relative(r, e);
    return t.length && !Ie.isAbsolute(t) && !t.startsWith("..");
  },
  Um = (r, e) => {
    let t = Ie.relative(r, e);
    return !Ie.isAbsolute(t) && !t.startsWith("..");
  },
  Vw = r => r.startsWith("\\\\"),
  Wm = r => /^[A-Za-z]:/.test(r) || Vw(r);
var qc = class {
  get empty() {
    return this.patterns.length === 0;
  }
  constructor({
    rootPath: e,
    patterns: t
  }) {
    !e || !t ? (this.rootPath = "", this.patterns = []) : (this.rootPath = e, this.patterns = t.map(n => {
      let i = n.startsWith("!");
      return {
        negated: i,
        pattern: n.slice(i ? 1 : 0)
      };
    }));
  }
  *explode() {
    for (let e = 0; e < this.patterns.length; e++) {
      let {
        negated: t,
        pattern: n
      } = this.patterns[e];
      if (t) continue;
      let i = pd.resolve(this.rootPath, n).split(/[\\/]/g),
        o = i.findIndex(c => c.includes("*"));
      if (o === -1) {
        yield {
          cwd: i.slice(0, -1).join("/"),
          pattern: i[i.length - 1],
          negations: []
        };
        continue;
      }
      let s = i.slice(0, o).join("/"),
        a = [];
      for (let c = e + 1; c < this.patterns.length; c++) {
        let {
          negated: u,
          pattern: l
        } = this.patterns[c];
        if (u) if (l.startsWith("**")) a.push(Te(l));else {
          let p = pd.relative(s, pd.resolve(this.rootPath, l));
          p.startsWith("..") || a.push(Te(p));
        }
      }
      yield {
        cwd: s,
        negations: a,
        pattern: i.slice(o).join("/")
      };
    }
  }
};
qc = I([(0, ca.injectable)()], qc);
var Ii = class extends qc {
  constructor({
    rootPath: e,
    outFiles: t
  }) {
    super({
      rootPath: e,
      patterns: t
    });
  }
};
Ii = I([(0, ca.injectable)(), m(0, (0, ca.inject)(be))], Ii);
var lo = class extends qc {
  constructor(e) {
    super({
      rootPath: e.rootPath,
      patterns: "vueComponentPaths" in e ? e.vueComponentPaths : []
    });
  }
};
lo = I([(0, ca.injectable)(), m(0, (0, ca.inject)(be))], lo);
var CL = require("crypto"),
  xL = require("os"),
  DL = g(require("path"));
var dd = require("fs"),
  PL = require("path"),
  Vm = require("zlib"),
  AX = (r, e) => e instanceof Error ? {
    message: e.message,
    stack: e.stack
  } : typeof e == "bigint" ? e.toString() : e,
  jm = class {
    constructor(e, t) {
      this.file = e;
      this.dap = t;
      try {
        (0, dd.mkdirSync)((0, PL.dirname)(e), {
          recursive: !0
        });
      } catch {}
      e.endsWith(".gz") ? (this.stream = (0, Vm.createGzip)(), this.stream.pipe((0, dd.createWriteStream)(e))) : this.stream = (0, dd.createWriteStream)(e);
    }
    async setup() {
      this.dap?.output({
        category: "console",
        output: `Verbose logs are written to:
${this.file}
`
      });
    }
    dispose() {
      this.stream && (this.stream.end(), this.stream = void 0);
    }
    write(e) {
      this.stream && (this.stream.write(JSON.stringify(e, AX) + `
`), "flush" in this.stream && typeof this.stream.flush == "function" && this.stream.flush(Vm.constants.Z_SYNC_FLUSH));
    }
  };
var _X = {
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
  Ose = Object.keys(_X),
  W = Symbol("ILogger");
function qw(r, e = (0, xL.tmpdir)()) {
  if (r === !1) return {
    stdio: !1,
    logFile: null
  };
  let t = {
    stdio: !0,
    logFile: DL.join(e, `vscode-debugadapter-${(0, CL.randomBytes)(4).toString("hex")}.json.gz`)
  };
  return r === !0 ? t : {
    ...t,
    ...r
  };
}
function LL(r, e) {
  let t = qw(e),
    n = {
      sinks: []
    };
  return t.logFile && n.sinks.push(new jm(t.logFile, r)), n;
}
var TL = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
  kL = new Uint8Array(64),
  RL = new Uint8Array(128);
for (let r = 0; r < TL.length; r++) {
  let e = TL.charCodeAt(r);
  kL[r] = e, RL[e] = r;
}
var Gw = typeof TextDecoder < "u" ? new TextDecoder() : typeof Buffer < "u" ? {
  decode(r) {
    return Buffer.from(r.buffer, r.byteOffset, r.byteLength).toString();
  }
} : {
  decode(r) {
    let e = "";
    for (let t = 0; t < r.length; t++) e += String.fromCharCode(r[t]);
    return e;
  }
};
function ML(r) {
  let e = new Int32Array(5),
    t = [],
    n = 0;
  do {
    let i = SX(r, n),
      o = [],
      s = !0,
      a = 0;
    e[0] = 0;
    for (let c = n; c < i; c++) {
      let u;
      c = fd(r, c, e, 0);
      let l = e[0];
      l < a && (s = !1), a = l, $L(r, c, i) ? (c = fd(r, c, e, 1), c = fd(r, c, e, 2), c = fd(r, c, e, 3), $L(r, c, i) ? (c = fd(r, c, e, 4), u = [l, e[1], e[2], e[3], e[4]]) : u = [l, e[1], e[2], e[3]]) : u = [l], o.push(u);
    }
    s || EX(o), t.push(o), n = i + 1;
  } while (n <= r.length);
  return t;
}
function SX(r, e) {
  let t = r.indexOf(";", e);
  return t === -1 ? r.length : t;
}
function fd(r, e, t, n) {
  let i = 0,
    o = 0,
    s = 0;
  do {
    let c = r.charCodeAt(e++);
    s = RL[c], i |= (s & 31) << o, o += 5;
  } while (s & 32);
  let a = i & 1;
  return i >>>= 1, a && (i = -2147483648 | -i), t[n] += i, e;
}
function $L(r, e, t) {
  return e >= t ? !1 : r.charCodeAt(e) !== 44;
}
function EX(r) {
  r.sort(PX);
}
function PX(r, e) {
  return r[0] - e[0];
}
function qm(r) {
  let e = new Int32Array(5),
    t = 1024 * 16,
    n = t - 36,
    i = new Uint8Array(t),
    o = i.subarray(0, n),
    s = 0,
    a = "";
  for (let c = 0; c < r.length; c++) {
    let u = r[c];
    if (c > 0 && (s === t && (a += Gw.decode(i), s = 0), i[s++] = 59), u.length !== 0) {
      e[0] = 0;
      for (let l = 0; l < u.length; l++) {
        let p = u[l];
        s > n && (a += Gw.decode(o), i.copyWithin(0, n, s), s -= n), l > 0 && (i[s++] = 44), s = hd(i, s, e, p, 0), p.length !== 1 && (s = hd(i, s, e, p, 1), s = hd(i, s, e, p, 2), s = hd(i, s, e, p, 3), p.length !== 4 && (s = hd(i, s, e, p, 4)));
      }
    }
  }
  return a + Gw.decode(i.subarray(0, s));
}
function hd(r, e, t, n, i) {
  let o = n[i],
    s = o - t[i];
  t[i] = o, s = s < 0 ? -s << 1 | 1 : s << 1;
  do {
    let a = s & 31;
    s >>>= 5, s > 0 && (a |= 32), r[e++] = kL[a];
  } while (s > 0);
  return e;
}
var CX = /^[\w+.-]+:\/\//,
  xX = /^([\w+.-]+:)\/\/([^@/#?]*@)?([^:/#?]*)(:\d+)?(\/[^#?]*)?(\?[^#]*)?(#.*)?/,
  DX = /^file:(?:\/\/((?![a-z]:)[^/#?]*)?)?(\/?[^#?]*)(\?[^#]*)?(#.*)?/i,
  dt;
(function (r) {
  r[r.Empty = 1] = "Empty", r[r.Hash = 2] = "Hash", r[r.Query = 3] = "Query", r[r.RelativePath = 4] = "RelativePath", r[r.AbsolutePath = 5] = "AbsolutePath", r[r.SchemeRelative = 6] = "SchemeRelative", r[r.Absolute = 7] = "Absolute";
})(dt || (dt = {}));
function LX(r) {
  return CX.test(r);
}
function TX(r) {
  return r.startsWith("//");
}
function FL(r) {
  return r.startsWith("/");
}
function $X(r) {
  return r.startsWith("file:");
}
function OL(r) {
  return /^[.?#]/.test(r);
}
function Gm(r) {
  let e = xX.exec(r);
  return BL(e[1], e[2] || "", e[3], e[4] || "", e[5] || "/", e[6] || "", e[7] || "");
}
function kX(r) {
  let e = DX.exec(r),
    t = e[2];
  return BL("file:", "", e[1] || "", "", FL(t) ? t : "/" + t, e[3] || "", e[4] || "");
}
function BL(r, e, t, n, i, o, s) {
  return {
    scheme: r,
    user: e,
    host: t,
    port: n,
    path: i,
    query: o,
    hash: s,
    type: dt.Absolute
  };
}
function NL(r) {
  if (TX(r)) {
    let t = Gm("http:" + r);
    return t.scheme = "", t.type = dt.SchemeRelative, t;
  }
  if (FL(r)) {
    let t = Gm("http://foo.com" + r);
    return t.scheme = "", t.host = "", t.type = dt.AbsolutePath, t;
  }
  if ($X(r)) return kX(r);
  if (LX(r)) return Gm(r);
  let e = Gm("http://foo.com/" + r);
  return e.scheme = "", e.host = "", e.type = r ? r.startsWith("?") ? dt.Query : r.startsWith("#") ? dt.Hash : dt.RelativePath : dt.Empty, e;
}
function RX(r) {
  if (r.endsWith("/..")) return r;
  let e = r.lastIndexOf("/");
  return r.slice(0, e + 1);
}
function MX(r, e) {
  UL(e, e.type), r.path === "/" ? r.path = e.path : r.path = RX(e.path) + r.path;
}
function UL(r, e) {
  let t = e <= dt.RelativePath,
    n = r.path.split("/"),
    i = 1,
    o = 0,
    s = !1;
  for (let c = 1; c < n.length; c++) {
    let u = n[c];
    if (!u) {
      s = !0;
      continue;
    }
    if (s = !1, u !== ".") {
      if (u === "..") {
        o ? (s = !0, o--, i--) : t && (n[i++] = u);
        continue;
      }
      n[i++] = u, o++;
    }
  }
  let a = "";
  for (let c = 1; c < i; c++) a += "/" + n[c];
  (!a || s && !a.endsWith("/..")) && (a += "/"), r.path = a;
}
function WL(r, e) {
  if (!r && !e) return "";
  let t = NL(r),
    n = t.type;
  if (e && n !== dt.Absolute) {
    let o = NL(e),
      s = o.type;
    switch (n) {
      case dt.Empty:
        t.hash = o.hash;
      case dt.Hash:
        t.query = o.query;
      case dt.Query:
      case dt.RelativePath:
        MX(t, o);
      case dt.AbsolutePath:
        t.user = o.user, t.host = o.host, t.port = o.port;
      case dt.SchemeRelative:
        t.scheme = o.scheme;
    }
    s > n && (n = s);
  }
  UL(t, n);
  let i = t.query + t.hash;
  switch (n) {
    case dt.Hash:
    case dt.Query:
      return i;
    case dt.RelativePath:
      {
        let o = t.path.slice(1);
        return o ? OL(e || r) && !OL(o) ? "./" + o + i : o + i : i || ".";
      }
    case dt.AbsolutePath:
      return t.path + i;
    default:
      return t.scheme + "//" + t.user + t.host + t.port + t.path + i;
  }
}
function jL(r, e) {
  return e && !e.endsWith("/") && (e += "/"), WL(r, e);
}
function OX(r) {
  if (!r) return "";
  let e = r.lastIndexOf("/");
  return r.slice(0, e + 1);
}
var Fn = 0,
  zw = 1,
  Jw = 2,
  Yw = 3,
  XL = 4,
  zL = 1,
  JL = 2;
function NX(r, e) {
  let t = VL(r, 0);
  if (t === r.length) return r;
  e || (r = r.slice());
  for (let n = t; n < r.length; n = VL(r, n + 1)) r[n] = BX(r[n], e);
  return r;
}
function VL(r, e) {
  for (let t = e; t < r.length; t++) if (!FX(r[t])) return t;
  return r.length;
}
function FX(r) {
  for (let e = 1; e < r.length; e++) if (r[e][Fn] < r[e - 1][Fn]) return !1;
  return !0;
}
function BX(r, e) {
  return e || (r = r.slice()), r.sort(UX);
}
function UX(r, e) {
  return r[Fn] - e[Fn];
}
var ua = !1;
function WX(r, e, t, n) {
  for (; t <= n;) {
    let i = t + (n - t >> 1),
      o = r[i][Fn] - e;
    if (o === 0) return ua = !0, i;
    o < 0 ? t = i + 1 : n = i - 1;
  }
  return ua = !1, t - 1;
}
function Qw(r, e, t) {
  for (let n = t + 1; n < r.length && r[n][Fn] === e; t = n++);
  return t;
}
function YL(r, e, t) {
  for (let n = t - 1; n >= 0 && r[n][Fn] === e; t = n--);
  return t;
}
function QL() {
  return {
    lastKey: -1,
    lastNeedle: -1,
    lastIndex: -1
  };
}
function ZL(r, e, t, n) {
  let {
      lastKey: i,
      lastNeedle: o,
      lastIndex: s
    } = t,
    a = 0,
    c = r.length - 1;
  if (n === i) {
    if (e === o) return ua = s !== -1 && r[s][Fn] === e, s;
    e >= o ? a = s === -1 ? 0 : s : c = s;
  }
  return t.lastKey = n, t.lastNeedle = e, t.lastIndex = WX(r, e, a, c);
}
function jX(r, e) {
  let t = e.map(qX);
  for (let n = 0; n < r.length; n++) {
    let i = r[n];
    for (let o = 0; o < i.length; o++) {
      let s = i[o];
      if (s.length === 1) continue;
      let a = s[zw],
        c = s[Jw],
        u = s[Yw],
        l = t[a],
        p = l[c] || (l[c] = []),
        d = e[a],
        f = Qw(p, u, ZL(p, u, d, c));
      VX(p, d.lastIndex = f + 1, [u, n, s[Fn]]);
    }
  }
  return t;
}
function VX(r, e, t) {
  for (let n = r.length; n > e; n--) r[n] = r[n - 1];
  r[e] = t;
}
function qX() {
  return {
    __proto__: null
  };
}
var zm = function (r, e) {
  let t = typeof r == "string" ? JSON.parse(r) : r;
  if (!("sections" in t)) return new la(t, e);
  let n = [],
    i = [],
    o = [],
    s = [];
  eT(t, e, n, i, o, s, 0, 0, 1 / 0, 1 / 0);
  let a = {
    version: 3,
    file: t.file,
    names: s,
    sources: i,
    sourcesContent: o,
    mappings: n
  };
  return tT(a);
};
function eT(r, e, t, n, i, o, s, a, c, u) {
  let {
    sections: l
  } = r;
  for (let p = 0; p < l.length; p++) {
    let {
        map: d,
        offset: f
      } = l[p],
      h = c,
      H = u;
    if (p + 1 < l.length) {
      let b = l[p + 1].offset;
      h = Math.min(c, s + b.line), h === c ? H = Math.min(u, a + b.column) : h < c && (H = a + b.column);
    }
    GX(d, e, t, n, i, o, s + f.line, a + f.column, h, H);
  }
}
function GX(r, e, t, n, i, o, s, a, c, u) {
  if ("sections" in r) return eT(...arguments);
  let l = new la(r, e),
    p = n.length,
    d = o.length,
    f = Nn(l),
    {
      resolvedSources: h,
      sourcesContent: H
    } = l;
  if (Kw(n, h), Kw(o, l.names), H) Kw(i, H);else for (let b = 0; b < h.length; b++) i.push(null);
  for (let b = 0; b < f.length; b++) {
    let A = s + b;
    if (A > c) return;
    let L = KX(t, A),
      F = b === 0 ? a : 0,
      X = f[b];
    for (let B = 0; B < X.length; B++) {
      let V = X[B],
        N = F + V[Fn];
      if (A === c && N >= u) return;
      if (V.length === 1) {
        L.push([N]);
        continue;
      }
      let G = p + V[zw],
        ne = V[Jw],
        ke = V[Yw];
      L.push(V.length === 4 ? [N, G, ne, ke] : [N, G, ne, ke, d + V[XL]]);
    }
  }
}
function Kw(r, e) {
  for (let t = 0; t < e.length; t++) r.push(e[t]);
}
function KX(r, e) {
  for (let t = r.length; t <= e; t++) r[t] = [];
  return r[e];
}
var qL = "`line` must be greater than 0 (lines start at line 1)",
  GL = "`column` must be greater than or equal to 0 (columns start at column 0)",
  Gc = -1,
  wi = 1,
  KL,
  Nn,
  XX,
  Zw,
  eA,
  tA,
  rA,
  zX,
  tT,
  JX,
  YX,
  la = class {
    constructor(e, t) {
      let n = typeof e == "string";
      if (!n && e._decodedMemo) return e;
      let i = n ? JSON.parse(e) : e,
        {
          version: o,
          file: s,
          names: a,
          sourceRoot: c,
          sources: u,
          sourcesContent: l
        } = i;
      this.version = o, this.file = s, this.names = a || [], this.sourceRoot = c, this.sources = u, this.sourcesContent = l;
      let p = jL(c || "", OX(t));
      this.resolvedSources = u.map(f => jL(f || "", p));
      let {
        mappings: d
      } = i;
      typeof d == "string" ? (this._encoded = d, this._decoded = void 0) : (this._encoded = void 0, this._decoded = NX(d, n)), this._decodedMemo = QL(), this._bySources = void 0, this._bySourceMemos = void 0;
    }
  };
(() => {
  KL = e => {
    var t;
    return (t = e._encoded) !== null && t !== void 0 ? t : e._encoded = qm(e._decoded);
  }, Nn = e => e._decoded || (e._decoded = ML(e._encoded)), XX = (e, t, n) => {
    let i = Nn(e);
    if (t >= i.length) return null;
    let o = i[t],
      s = Xm(o, e._decodedMemo, t, n, wi);
    return s === -1 ? null : o[s];
  }, Zw = (e, {
    line: t,
    column: n,
    bias: i
  }) => {
    if (t--, t < 0) throw new Error(qL);
    if (n < 0) throw new Error(GL);
    let o = Nn(e);
    if (t >= o.length) return Km(null, null, null, null);
    let s = o[t],
      a = Xm(s, e._decodedMemo, t, n, i || wi);
    if (a === -1) return Km(null, null, null, null);
    let c = s[a];
    if (c.length === 1) return Km(null, null, null, null);
    let {
      names: u,
      resolvedSources: l
    } = e;
    return Km(l[c[zw]], c[Jw] + 1, c[Yw], c.length === 5 ? u[c[XL]] : null);
  }, tA = (e, {
    source: t,
    line: n,
    column: i,
    bias: o
  }) => r(e, t, n, i, o || Gc, !0), eA = (e, {
    source: t,
    line: n,
    column: i,
    bias: o
  }) => r(e, t, n, i, o || wi, !1), rA = (e, t) => {
    let n = Nn(e),
      {
        names: i,
        resolvedSources: o
      } = e;
    for (let s = 0; s < n.length; s++) {
      let a = n[s];
      for (let c = 0; c < a.length; c++) {
        let u = a[c],
          l = s + 1,
          p = u[0],
          d = null,
          f = null,
          h = null,
          H = null;
        u.length !== 1 && (d = o[u[1]], f = u[2] + 1, h = u[3]), u.length === 5 && (H = i[u[4]]), t({
          generatedLine: l,
          generatedColumn: p,
          source: d,
          originalLine: f,
          originalColumn: h,
          name: H
        });
      }
    }
  }, zX = (e, t) => {
    let {
      sources: n,
      resolvedSources: i,
      sourcesContent: o
    } = e;
    if (o == null) return null;
    let s = n.indexOf(t);
    return s === -1 && (s = i.indexOf(t)), s === -1 ? null : o[s];
  }, tT = (e, t) => {
    let n = new la(Xw(e, []), t);
    return n._decoded = e.mappings, n;
  }, JX = e => Xw(e, Nn(e)), YX = e => Xw(e, KL(e));
  function r(e, t, n, i, o, s) {
    if (n--, n < 0) throw new Error(qL);
    if (i < 0) throw new Error(GL);
    let {
        sources: a,
        resolvedSources: c
      } = e,
      u = a.indexOf(t);
    if (u === -1 && (u = c.indexOf(t)), u === -1) return s ? [] : md(null, null);
    let p = (e._bySources || (e._bySources = jX(Nn(e), e._bySourceMemos = a.map(QL))))[u][n];
    if (p == null) return s ? [] : md(null, null);
    let d = e._bySourceMemos[u];
    if (s) return QX(p, d, n, i, o);
    let f = Xm(p, d, n, i, o);
    if (f === -1) return md(null, null);
    let h = p[f];
    return md(h[zL] + 1, h[JL]);
  }
})();
function Xw(r, e) {
  return {
    version: r.version,
    file: r.file,
    names: r.names,
    sourceRoot: r.sourceRoot,
    sources: r.sources,
    sourcesContent: r.sourcesContent,
    mappings: e
  };
}
function Km(r, e, t, n) {
  return {
    source: r,
    line: e,
    column: t,
    name: n
  };
}
function md(r, e) {
  return {
    line: r,
    column: e
  };
}
function Xm(r, e, t, n, i) {
  let o = ZL(r, n, e, t);
  return ua ? o = (i === Gc ? Qw : YL)(r, n, o) : i === Gc && o++, o === -1 || o === r.length ? -1 : o;
}
function QX(r, e, t, n, i) {
  let o = Xm(r, e, t, n, wi);
  if (!ua && i === Gc && o++, o === -1 || o === r.length) return [];
  let s = ua ? n : r[o][Fn];
  ua || (o = YL(r, s, o));
  let a = Qw(r, s, o),
    c = [];
  for (; o <= a; o++) {
    let u = r[o];
    c.push(md(u[zL] + 1, u[JL]));
  }
  return c;
}
var Ci = g(T());
var Jm = class extends Error {
    constructor(t, n, i) {
      super(`Unexpected ${t} response from ${n}: ${i ?? "<empty body>"}`);
      this.statusCode = t;
      this.url = n;
      this.body = i;
    }
  },
  pa = Symbol("IResourceProvider");
var he = r => isFinite(r) ? new Promise(e => setTimeout(e, r)) : new Promise(() => {}),
  rT = (r, e) => {
    let t = setTimeout(r, e);
    return {
      dispose: () => clearTimeout(t)
    };
  };
function Ai(r) {
  return new Promise((e, t) => {
    let n = r.length;
    for (let i of r) i.then(o => {
      o ? (e(o), n = -1) : --n === 0 && e(void 0);
    }).catch(t);
  });
}
async function nT(r, e) {
  for (let t = 0; t < r.length; t++) if (await e(r[t])) return t;
  return -1;
}
function Ee() {
  let r = null,
    e = null,
    t = !1,
    n,
    i = new Promise((o, s) => {
      r = a => {
        t = !0, n = a, o(a);
      }, e = a => {
        t = !0, s(a);
      };
    });
  return {
    resolve: r,
    reject: e,
    promise: i,
    get settledValue() {
      return n;
    },
    hasSettled: () => t
  };
}
var Me = g(ie());
var $ = class extends Error {
  get cause() {
    return this._cause;
  }
  constructor(e) {
    super("__errorMarker" in e ? e.error.format : e.format), this._cause = "__errorMarker" in e ? e.error : e;
  }
};
function iT(r, e) {
  r.output({
    category: "console",
    output: e + `
`
  });
}
function $e(r, e = 9222) {
  return {
    __errorMarker: !0,
    error: {
      id: e,
      format: r,
      showUser: !1
    }
  };
}
function xe(r, e = 9223) {
  return {
    __errorMarker: !0,
    error: {
      id: e,
      format: r,
      showUser: !0
    }
  };
}
var nA = () => xe(Me.t("Attribute 'runtimeVersion' requires Node.js version manager 'nvs', 'nvm' or 'fnm' to be installed."), 9224),
  oT = () => xe(Me.t("Attribute 'runtimeVersion' with a flavor/architecture requires 'nvs' to be installed."), 9225),
  sT = () => xe(Me.t("Attribute 'runtimeVersion' requires Node.js version manager 'nvm-windows' or 'nvs'."), 9226),
  iA = (r, e) => xe(Me.t("Node.js version '{0}' not installed using version manager {1}.", r, e), 9226),
  aT = r => xe(Me.t("Cannot launch debug target in terminal ({0}).", r), 9227),
  cT = r => xe(Me.t("Can't load environment variables from file ({0}).", r), 9228),
  uT = r => xe(Me.t("The configured `cwd` {0} does not exist.", r), 9245),
  oA = (r, e) => xe(Me.t(`Can't find Node.js binary "{0}": {1}. Make sure Node.js is installed and in your PATH, or set the "runtimeExecutable" in your launch.json`, r, e), 9229),
  lT = (r, e) => xe(Me.t('The Node version in "{0}" is outdated (version {1}), we require at least Node 8.x.', e, r), 9230),
  sA = r => xe(Me.t('Invalid hit condition "{0}". Expected an expression like "> 42" or "== 2".', r), 9231),
  Kc = () => xe(Me.t("An error occurred taking a profile from the target."), 9235),
  pT = () => xe(Me.t("Please stop the running profile before starting a new one."), 9236),
  dT = r => $e(r, 9238),
  Ym = (r, e, t) => xe(e === "*" && !t.length ? Me.t('Unable to find an installation of the browser on your system. Try installing it, or providing an absolute path to the browser in the "runtimeExecutable" in your launch.json.') : Me.t('Unable to find {0} version {1}. Available auto-discovered versions are: {2}. You can set the "runtimeExecutable" in your launch.json to one of these, or provide an absolute path to the browser executable.', r, e, JSON.stringify([...new Set(t)])), 9233),
  aA = r => xe(Me.t('Unable to launch browser: "{0}"', r.message), 9240),
  Hd = r => xe(r ?? Me.t("Unable to attach to browser"), 9242),
  Qm = () => xe(Me.t('Target page not found. You may need to update your "urlFilter" to match the page you want to debug.'), 9241);
var fT = () => $e(Me.t("Variables not available in async stacks"), 9234),
  Ko = (r, e) => xe(Me.t("Syntax error setting breakpoint with condition {0} on line {1}: {2}", JSON.stringify(r.condition), r.line, e), 9237),
  cA = () => $e(Me.t("Thread not found"), 9244),
  Zm = (r, e) => xe(Me.t("Could not read source map for {0}: {1}", r, e)),
  hT = () => xe(Me.t("UWP webview debugging is not available on your platform.")),
  mT = () => xe(Me.t("Networking not available.")),
  HT = () => xe(Me.t("Could not connect to any UWP Webview pipe. Make sure your webview is hosted in debug mode, and that the `pipeName` in your `launch.json` is correct.")),
  Xc = () => xe(Me.t("Could not find a location for the variable")),
  gT = r => typeof r == "object" && !!r && "__errorMarker" in r,
  yT = (r, e) => r instanceof $ && r.cause.id === e,
  bT = r => xe(Me.t("The browser process exited with code {0} before connecting to the debug server. Make sure the `runtimeExecutable` is configured correctly and that it can run without errors.", r));
var vT = new WeakSet();