var Sfe = class {
    constructor(e, n = () => Date.now()) {
      this.interval = e, this.nowFn = n, this.lastIncrementTime = 0, this.value = 0;
    }
    increment() {
      const e = this.nowFn();
      return e - this.lastIncrementTime > this.interval && (this.lastIncrementTime = e, this.value = 0), this.value++, this.value;
    }
  },
  Co = class a_e {
    static fromPromise(n) {
      const a = new a_e();
      return a.settleWith(n), a;
    }
    get isRejected() {
      return this.outcome?.outcome === 1;
    }
    get isResolved() {
      return this.outcome?.outcome === 0;
    }
    get isSettled() {
      return !!this.outcome;
    }
    get value() {
      return this.outcome?.outcome === 0 ? this.outcome?.value : void 0;
    }
    constructor() {
      this.p = new Promise((n, a) => {
        this.completeCallback = n, this.errorCallback = a;
      });
    }
    complete(n) {
      return new Promise(a => {
        this.completeCallback(n), this.outcome = {
          outcome: 0,
          value: n
        }, a();
      });
    }
    error(n) {
      return new Promise(a => {
        this.errorCallback(n), this.outcome = {
          outcome: 1,
          value: n
        }, a();
      });
    }
    settleWith(n) {
      return n.then(a => this.complete(a), a => this.error(a));
    }
    cancel() {
      return this.error(new Fa());
    }
  },
  yi;
(e => {
  async function n(r) {
    let s;
    const o = await Promise.all(r.map(i => i.then(l => l, l => {
      s || (s = l);
    })));
    if (typeof s < "u") throw s;
    return o;
  }
  e.settled = n;
  function a(r) {
    return new Promise(async (s, o) => {
      try {
        await r(s, o);
      } catch (i) {
        o(i);
      }
    });
  }
  e.withAsyncBody = a;
})(yi || (yi = {}));
var mN = class Hr {
  static fromArray(n) {
    return new Hr(a => {
      a.emitMany(n);
    });
  }
  static fromPromise(n) {
    return new Hr(async a => {
      a.emitMany(await n);
    });
  }
  static fromPromisesResolveOrder(n) {
    return new Hr(async a => {
      await Promise.all(n.map(async r => a.emitOne(await r)));
    });
  }
  static merge(n) {
    return new Hr(async a => {
      await Promise.all(n.map(async r => {
        for await (const s of r) a.emitOne(s);
      }));
    });
  }
  constructor(n, a) {
    this._state = 0, this._results = [], this._error = null, this._onReturn = a, this._onStateChanged = new w(), queueMicrotask(async () => {
      const r = {
        emitOne: s => this.emitOne(s),
        emitMany: s => this.emitMany(s),
        reject: s => this.reject(s)
      };
      try {
        await Promise.resolve(n(r)), this.resolve();
      } catch (s) {
        this.reject(s);
      } finally {
        r.emitOne = void 0, r.emitMany = void 0, r.reject = void 0;
      }
    });
  }
  [Symbol.asyncIterator]() {
    let n = 0;
    return {
      next: async () => {
        do {
          if (this._state === 2) throw this._error;
          if (n < this._results.length) return {
            done: !1,
            value: this._results[n++]
          };
          if (this._state === 1) return {
            done: !0,
            value: void 0
          };
          await De.toPromise(this._onStateChanged.event);
        } while (!0);
      },
      return: async () => (this._onReturn?.(), {
        done: !0,
        value: void 0
      })
    };
  }
  static map(n, a) {
    return new Hr(async r => {
      for await (const s of n) r.emitOne(a(s));
    });
  }
  map(n) {
    return Hr.map(this, n);
  }
  static filter(n, a) {
    return new Hr(async r => {
      for await (const s of n) a(s) && r.emitOne(s);
    });
  }
  filter(n) {
    return Hr.filter(this, n);
  }
  static coalesce(n) {
    return Hr.filter(n, a => !!a);
  }
  coalesce() {
    return Hr.coalesce(this);
  }
  static async toPromise(n) {
    const a = [];
    for await (const r of n) a.push(r);
    return a;
  }
  toPromise() {
    return Hr.toPromise(this);
  }
  emitOne(n) {
    this._state === 0 && (this._results.push(n), this._onStateChanged.fire());
  }
  emitMany(n) {
    this._state === 0 && (this._results = this._results.concat(n), this._onStateChanged.fire());
  }
  resolve() {
    this._state === 0 && (this._state = 1, this._onStateChanged.fire());
  }
  reject(n) {
    this._state === 0 && (this._state = 2, this._error = n, this._onStateChanged.fire());
  }
};
mN.EMPTY = mN.fromArray([]);
var cN = mN;
T();
function dN(e) {
  const n = [];
  typeof e == "number" && n.push("code/timeOrigin", e);
  function a(o, i) {
    n.push(o, i?.startTime ?? Date.now());
  }
  function r() {
    const o = [];
    for (let i = 0; i < n.length; i += 2) o.push({
      name: n[i],
      startTime: n[i + 1]
    });
    return o;
  }
  function s(o) {
    for (let i = n.length - 2; i >= 0; i -= 2) n[i] === o && n.splice(i, 2);
  }
  return {
    mark: a,
    getMarks: r,
    clearMarks: s
  };
}
function yfe() {
  if (typeof performance == "object" && typeof performance.mark == "function" && !performance.nodeTiming) {
    if (typeof performance.timeOrigin != "number" && !performance.timing) return dN();
    {
      const e = new Map();
      return {
        mark(n, a) {
          if (!e.has(n)) {
            const [r] = performance.getEntriesByName(n, "mark");
            r && e.set(n, r.startTime);
          }
          e.has(n) && performance.clearMarks(n), performance.mark(n, a);
        },
        clearMarks(n) {
          e.delete(n), performance.clearMarks(n);
        },
        getMarks() {
          let n = performance.timeOrigin;
          typeof n != "number" && (n = performance.timing.navigationStart || performance.timing.redirectStart || performance.timing.fetchStart);
          const a = [];
          for (const [s, o] of e) a.push({
            name: s,
            startTime: o
          });
          for (const s of performance.getEntriesByType("mark")) a.push({
            name: s.name,
            startTime: s.startTime
          });
          a.sort((s, o) => s.startTime - o.startTime);
          const r = [{
            name: "code/timeOrigin",
            startTime: Math.round(n)
          }];
          for (const s of a) r.push({
            name: s.name,
            startTime: Math.round(n + s.startTime)
          });
          return r;
        }
      };
    }
  } else if (typeof process == "object") {
    const e = performance?.timeOrigin;
    return dN(e);
  } else return console.trace("perf-util loaded in UNKNOWN environment"), dN();
}
function Cfe(e) {
  return e.MonacoPerformanceMarks || (e.MonacoPerformanceMarks = yfe()), e.MonacoPerformanceMarks;
}
var uN = Cfe(globalThis),
  ia = uN.mark,
  NF = uN.getMarks,
  pN = uN.clearMarks;
T();
import * as Np from "fs";
var Gh = {};
Q2(Gh, {
  Promises: () => Pn,
  RimRafMode: () => _N,
  SymlinkSupport: () => Rt,
  configureFlushOnWrite: () => kN,
  readdirSync: () => Dfe,
  rimrafSync: () => Pfe,
  whenDeleted: () => wfe,
  writeFileSync: () => Bfe
}), T();
import * as un from "fs";
import { tmpdir as Ife } from "os";
import { promisify as Mp } from "util";
T();
var Afe = new Rp(1e4);
function xh(e) {
  return OF(e, "NFC", Afe);
}
var Nfe = new Rp(1e4);
function MF(e) {
  return OF(e, "NFD", Nfe);
}
var Mfe = /[^\u0000-\u0080]/;
function OF(e, n, a) {
  if (!e) return e;
  const r = a.get(e);
  if (r) return r;
  let s;
  return Mfe.test(e) ? s = e.normalize(n) : s = e, a.set(e, s), s;
}
var _N = (e => (e[e.UNLINK = 0] = "UNLINK", e[e.MOVE = 1] = "MOVE", e))(_N || {});
async function PF(e, n = 0, a) {
  if (eF(e)) throw new Error("rimraf - will refuse to recursively delete root");
  return n === 0 ? TN(e) : Ofe(e, a);
}
async function Ofe(e, n = Che(Ife())) {
  try {
    try {
      await un.promises.rename(e, n);
    } catch (a) {
      return a.code === "ENOENT" ? void 0 : TN(e);
    }
    TN(n).catch(a => {});
  } catch (a) {
    if (a.code !== "ENOENT") throw a;
  }
}
async function TN(e) {
  return un.promises.rm(e, {
    recursive: !0,
    force: !0,
    maxRetries: 3
  });
}
function Pfe(e) {
  if (eF(e)) throw new Error("rimraf - will refuse to recursively delete root");
  un.rmSync(e, {
    recursive: !0,
    force: !0,
    maxRetries: 3
  });
}
async function Bh(e, n) {
  return bF(await (n ? bfe(e) : un.promises.readdir(e)));
}
async function bfe(e) {
  try {
    return await un.promises.readdir(e, {
      withFileTypes: !0
    });
  } catch (r) {
    console.warn("[node.js fs] readdir with filetypes failed with error: ", r);
  }
  const n = [],
    a = await Bh(e);
  for (const r of a) {
    let s = !1,
      o = !1,
      i = !1;
    try {
      const l = await un.promises.lstat(dn(e, r));
      s = l.isFile(), o = l.isDirectory(), i = l.isSymbolicLink();
    } catch (l) {
      console.warn("[node.js fs] unexpected error from lstat after readdir: ", l);
    }
    n.push({
      name: r,
      isFile: () => s,
      isDirectory: () => o,
      isSymbolicLink: () => i
    });
  }
  return n;
}
function Dfe(e) {
  return bF(un.readdirSync(e));
}
function bF(e) {
  return e.map(n => typeof n == "string" ? Ia ? xh(n) : n : (n.name = Ia ? xh(n.name) : n.name, n));
}
async function Ufe(e) {
  const n = await Bh(e),
    a = [];
  for (const r of n) (await Rt.existsDirectory(dn(e, r))) && a.push(r);
  return a;
}
function wfe(e, n = 1e3) {
  return new Promise(a => {
    let r = !1;
    const s = setInterval(() => {
      r || (r = !0, un.access(e, o => {
        r = !1, o && (clearInterval(s), a(void 0));
      }));
    }, n);
  });
}
var Rt;
(e => {
  async function n(s) {
    let o;
    try {
      if (o = await un.promises.lstat(s), !o.isSymbolicLink()) return {
        stat: o
      };
    } catch {}
    try {
      return {
        stat: await un.promises.stat(s),
        symbolicLink: o?.isSymbolicLink() ? {
          dangling: !1
        } : void 0
      };
    } catch (i) {
      if (i.code === "ENOENT" && o) return {
        stat: o,
        symbolicLink: {
          dangling: !0
        }
      };
      if (_n && i.code === "EACCES") try {
        return {
          stat: await un.promises.stat(await un.promises.readlink(s)),
          symbolicLink: {
            dangling: !1
          }
        };
      } catch (l) {
        if (l.code === "ENOENT" && o) return {
          stat: o,
          symbolicLink: {
            dangling: !0
          }
        };
        throw l;
      }
      throw i;
    }
  }
  e.stat = n;
  async function a(s) {
    try {
      const {
        stat: o,
        symbolicLink: i
      } = await e.stat(s);
      return o.isFile() && i?.dangling !== !0;
    } catch {}
    return !1;
  }
  e.existsFile = a;
  async function r(s) {
    try {
      const {
        stat: o,
        symbolicLink: i
      } = await e.stat(s);
      return o.isDirectory() && i?.dangling !== !0;
    } catch {}
    return !1;
  }
  e.existsDirectory = r;
})(Rt || (Rt = {}));
var Lfe = new SF();
function Gfe(e, n, a) {
  return Lfe.queueFor(A.file(e), () => {
    const r = DF(a);
    return new Promise((s, o) => xfe(e, n, r, i => i ? o(i) : s()));
  }, iN);
}
var gN = !0;
function kN(e) {
  gN = e;
}
function xfe(e, n, a, r) {
  if (!gN) return un.writeFile(e, n, {
    mode: a.mode,
    flag: a.flag
  }, r);
  un.open(e, a.flag, a.mode, (s, o) => {
    if (s) return r(s);
    un.writeFile(o, n, i => {
      if (i) return un.close(o, () => r(i));
      un.fdatasync(o, l => (l && (console.warn("[node.js fs] fdatasync is now disabled for this session because it failed: ", l), kN(!1)), un.close(o, m => r(m))));
    });
  });
}
function Bfe(e, n, a) {
  const r = DF(a);
  if (!gN) return un.writeFileSync(e, n, {
    mode: r.mode,
    flag: r.flag
  });
  const s = un.openSync(e, r.flag, r.mode);
  try {
    un.writeFileSync(s, n);
    try {
      un.fdatasyncSync(s);
    } catch (o) {
      console.warn("[node.js fs] fdatasyncSync is now disabled for this session because it failed: ", o), kN(!1);
    }
  } finally {
    un.closeSync(s);
  }
}
function DF(e) {
  return e ? {
    mode: typeof e.mode == "number" ? e.mode : 438,
    flag: typeof e.flag == "string" ? e.flag : "w"
  } : {
    mode: 438,
    flag: "w"
  };
}
async function Ffe(e, n, a = 6e4) {
  if (e !== n) try {
    _n && typeof a == "number" ? await UF(e, n, Date.now(), a) : await un.promises.rename(e, n);
  } catch (r) {
    if (e.toLowerCase() !== n.toLowerCase() && r.code === "EXDEV" || e.endsWith(".")) await wF(e, n, {
      preserveSymlinks: !1
    }), await PF(e, 1);else throw r;
  }
}
async function UF(e, n, a, r, s = 0) {
  try {
    return await un.promises.rename(e, n);
  } catch (o) {
    if (o.code !== "EACCES" && o.code !== "EPERM" && o.code !== "EBUSY") throw o;
    if (Date.now() - a >= r) throw console.error(`[node.js fs] rename failed after ${s} retries with error: ${o}`), o;
    if (s === 0) {
      let i = !1;
      try {
        const {
          stat: l
        } = await Rt.stat(n);
        l.isFile() || (i = !0);
      } catch {}
      if (i) throw o;
    }
    return await qa(Math.min(100, s * 10)), UF(e, n, a, r, s + 1);
  }
}
async function wF(e, n, a) {
  return GF(e, n, {
    root: {
      source: e,
      target: n
    },
    options: a,
    handledSourcePaths: new Set()
  });
}
var LF = 511;
async function GF(e, n, a) {
  if (a.handledSourcePaths.has(e)) return;
  a.handledSourcePaths.add(e);
  const {
    stat: r,
    symbolicLink: s
  } = await Rt.stat(e);
  if (s) {
    if (a.options.preserveSymlinks) try {
      return await Vfe(e, n, a);
    } catch {}
    if (s.dangling) return;
  }
  return r.isDirectory() ? qfe(e, n, r.mode & LF, a) : Hfe(e, n, r.mode & LF);
}
async function qfe(e, n, a, r) {
  await un.promises.mkdir(n, {
    recursive: !0,
    mode: a
  });
  const s = await Bh(e);
  for (const o of s) await GF(dn(e, o), dn(n, o), r);
}
async function Hfe(e, n, a) {
  await un.promises.copyFile(e, n), await un.promises.chmod(n, a);
}
async function Vfe(e, n, a) {
  let r = await un.promises.readlink(e);
  jr(r, a.root.source, !oa) && (r = dn(a.root.target, r.substr(a.root.source.length + 1))), await un.promises.symlink(r, n);
}
var Pn = new class {
  get read() {
    return (e, n, a, r, s) => new Promise((o, i) => {
      un.read(e, n, a, r, s, (l, m, d) => l ? i(l) : o({
        bytesRead: m,
        buffer: d
      }));
    });
  }
  get write() {
    return (e, n, a, r, s) => new Promise((o, i) => {
      un.write(e, n, a, r, s, (l, m, d) => l ? i(l) : o({
        bytesWritten: m,
        buffer: d
      }));
    });
  }
  get fdatasync() {
    return Mp(un.fdatasync);
  }
  get open() {
    return Mp(un.open);
  }
  get close() {
    return Mp(un.close);
  }
  get realpath() {
    return Mp(un.realpath);
  }
  get ftruncate() {
    return Mp(un.ftruncate);
  }
  async exists(e) {
    try {
      return await un.promises.access(e), !0;
    } catch {
      return !1;
    }
  }
  get readdir() {
    return Bh;
  }
  get readDirsInDir() {
    return Ufe;
  }
  get writeFile() {
    return Gfe;
  }
  get rm() {
    return PF;
  }
  get rename() {
    return Ffe;
  }
  get copy() {
    return wF;
  }
}();
async function vN(e) {
  try {
    return await Pn.realpath(e);
  } catch {
    const a = xF(e);
    return await Np.promises.access(a, Np.constants.R_OK), a;
  }
}
function Wfe(e) {
  try {
    return Np.realpathSync(e);
  } catch {
    const a = xF(e);
    return Np.accessSync(a, Np.constants.R_OK), a;
  }
}
function xF(e) {
  return Ri(ho(e), Yn);
}
T(), T(), T(), T();
function BF(e) {
  return (n, a, r) => {
    let s = null,
      o = null;
    if (typeof r.value == "function" ? (s = "value", o = r.value) : typeof r.get == "function" && (s = "get", o = r.get), !o || typeof a == "symbol") throw new Error("not supported");
    r[s] = e(o, a);
  };
}
function FF(e, n, a) {
  let r = null,
    s = null;
  if (typeof a.value == "function" ? (r = "value", s = a.value, s.length !== 0 && console.warn("Memoize should only be used in functions with zero parameters")) : typeof a.get == "function" && (r = "get", s = a.get), !s) throw new Error("not supported");
  const o = `$memoize$${n}`;
  a[r] = function (...i) {
    return this.hasOwnProperty(o) || Object.defineProperty(this, o, {
      configurable: !1,
      enumerable: !1,
      writable: !1,
      value: s.apply(this, i)
    }), this[o];
  };
}
function Fh(e, n, a) {
  return BF((r, s) => {
    const o = `$debounce$${s}`,
      i = `$debounce$result$${s}`;
    return function (...l) {
      this[i] || (this[i] = a ? a() : void 0), clearTimeout(this[o]), n && (this[i] = n(this[i], ...l), l = [this[i]]), this[o] = setTimeout(() => {
        r.apply(this, l), this[i] = a ? a() : void 0;
      }, e);
    };
  });
}
function Kfe(e, n, a) {
  return BF((r, s) => {
    const o = `$throttle$timer$${s}`,
      i = `$throttle$result$${s}`,
      l = `$throttle$lastRun$${s}`,
      m = `$throttle$pending$${s}`;
    return function (...d) {
      if (this[i] || (this[i] = a ? a() : void 0), (this[l] === null || this[l] === void 0) && (this[l] = -Number.MAX_VALUE), n && (this[i] = n(this[i], ...d)), this[m]) return;
      const u = this[l] + e;
      u <= Date.now() ? (this[l] = Date.now(), r.apply(this, [this[i]]), this[i] = a ? a() : void 0) : (this[m] = !0, this[o] = setTimeout(() => {
        this[m] = !1, this[l] = Date.now(), r.apply(this, [this[i]]), this[i] = a ? a() : void 0;
      }, u - Date.now()));
    };
  });
}
T();
function $fe(e) {
  return JSON.stringify(e, zfe);
}
function qF(e) {
  let n = JSON.parse(e);
  return n = Qr(n), n;
}
function zfe(e, n) {
  return n instanceof RegExp ? {
    $mid: 2,
    source: n.source,
    flags: n.flags
  } : n;
}
var Yfe = Object.prototype.hasOwnProperty;
function Qr(e, n = 0) {
  if (typeof e != "object" || e === null || n > 200) return e;
  switch (e.$mid) {
    case 1:
      return A.revive(e);
    case 2:
      return new RegExp(e.source, e.flags);
    case 17:
      return new Date(e.source);
  }
  if (Array.isArray(e)) for (let a = 0; a < e.length; ++a) {
    const r = e[a];
    if (r !== null && typeof r == "object") {
      const s = Qr(r, n + 1);
      s !== r && (e[a] = s);
    }
  } else {
    if (e instanceof $ || e instanceof Uint8Array) return e;
    for (const a in e) if (Yfe.call(e, a)) {
      const r = e[a];
      if (r !== null && typeof r == "object") {
        const s = Qr(r, n + 1);
        s !== r && (e[a] = s);
      }
    }
  }
  return e;
}
var jfe = 50,
  Xfe = !1,
  Jfe;
function HF(e) {
  switch (e) {
    case 100:
      return "req";
    case 101:
      return "cancel";
    case 102:
      return "subscribe";
    case 103:
      return "unsubscribe";
  }
}
function hN(e) {
  switch (e) {
    case 200:
      return "init";
    case 201:
      return "reply:";
    case 202:
    case 203:
      return "replyErr:";
    case 204:
      return "event:";
  }
}
function xl(e) {
  let n = 0;
  for (let a = 0;; a += 7) {
    const r = e.readUInt8();
    if (n |= (r & 127) << a, !(r & 128)) return n;
  }
}
function Bl(e, n) {
  if (n === 0) {
    e.writeUInt8(0);
    return;
  }
  do {
    let a = n & 127;
    n = n >>> 7, n > 0 && (a |= 128), e.writeUInt8(a);
  } while (n !== 0);
}
var Qfe = class {
    constructor(e) {
      this.buffer = e, this.pos = 0;
    }
    read(e) {
      const n = this.buffer.slice(this.pos, this.pos + e);
      return this.pos += n.byteLength, n;
    }
    readUInt8() {
      return this.buffer.readUInt8(this.pos++);
    }
  },
  VF = 4 * 1024,
  Zfe = 512 * 1024,
  eEe = 64 * 1024,
  Op,
  WF = $.alloc(0),
  nEe = class {
    constructor() {
      this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0, Op ? (this.data = Op, Op = void 0) : this.data = $.alloc(VF);
    }
    get buffer() {
      if (!this.fragments) {
        const e = $.alloc(this.length);
        return e.set(this.data.slice(0, this.length), 0), e;
      }
      return this.flushSegment(), $.concat(this.fragments, this.totalLength);
    }
    ensureCapacity(e) {
      const n = this.length + e;
      if (n <= this.data.byteLength) return;
      let a = Math.max(this.data.byteLength * 2, VF);
      for (; a < n;) a *= 2;
      const r = $.alloc(a);
      this.length > 0 && r.set(this.data.slice(0, this.length), 0), this.data = r;
    }
    flushSegment() {
      this.length > this.segmentStart && (this.fragments.push(this.data.slice(this.segmentStart, this.length)), this.segmentStart = this.length);
    }
    write(e) {
      this.ensureCapacity(e.byteLength), this.data.set(e, this.length), this.length += e.byteLength, this.totalLength += e.byteLength;
    }
    writeUInt8(e) {
      this.ensureCapacity(1), this.data.buffer[this.length++] = e, this.totalLength++;
    }
    writeReference(e) {
      if (e.byteLength < eEe) {
        this.write(e);
        return;
      }
      this.fragments || (this.fragments = []), this.flushSegment(), this.fragments.push(e), this.totalLength += e.byteLength;
    }
    dispose() {
      !Op && this.data.byteLength <= Zfe && this.data !== WF && (Op = this.data), this.data = WF, this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0;
    }
  },
  KF = typeof Buffer < "u",
  aEe = 64 * 1024,
  tEe = 8;
function rEe(e) {
  return !(e === null || typeof e != "object" || Array.isArray(e) || e instanceof $ || e instanceof Uint8Array || KF && Buffer.isBuffer(e));
}
function sEe(e) {
  if (e.length < tEe) return !1;
  for (let n = 0; n < e.length; n++) if (!rEe(e[n])) return !1;
  return !0;
}
function fN(e, n) {
  if (n.length >= aEe) {
    const a = $.fromString(n);
    Bl(e, a.byteLength), e.writeReference(a);
    return;
  }
  $.withPooledString(n, a => {
    Bl(e, a.byteLength), e.write(a);
  });
}
function EN(e, n) {
  if (typeof n > "u") e.writeUInt8(0);else if (typeof n == "string") e.writeUInt8(1), fN(e, n);else if (KF && Buffer.isBuffer(n)) e.writeUInt8(2), Bl(e, n.byteLength), e.writeReference($.wrap(n));else if (n instanceof $) e.writeUInt8(3), Bl(e, n.byteLength), e.writeReference(n);else if (Array.isArray(n)) {
    if (sEe(n)) {
      const a = JSON.stringify(n);
      e.writeUInt8(5), fN(e, a);
      return;
    }
    e.writeUInt8(4), Bl(e, n.length);
    for (const a of n) EN(e, a);
  } else if (typeof n == "number" && (n | 0) === n) e.writeUInt8(6), Bl(e, n);else if (n instanceof Uint8Array) e.writeUInt8(7), Bl(e, n.length), e.writeReference($.wrap(n));else {
    const a = JSON.stringify(n);
    e.writeUInt8(5), fN(e, a);
  }
}
function RN(e) {
  switch (e.readUInt8()) {
    case 0:
      return;
    case 1:
      return e.read(xl(e)).toString();
    case 2:
      return e.read(xl(e)).buffer;
    case 3:
      return e.read(xl(e));
    case 7:
      return e.read(xl(e)).buffer;
    case 4:
      {
        const a = xl(e),
          r = [];
        for (let s = 0; s < a; s++) r.push(RN(e));
        return r;
      }
    case 5:
      return JSON.parse(e.read(xl(e)).toString());
    case 6:
      return xl(e);
  }
}
var $F = class {
  constructor(e, n = null) {
    this.protocol = e, this.isDisposed = !1, this.state = 0, this.activeRequests = new ke(), this.handlers = new Map(), this.lastRequestId = 0, this.protocolListener = new va(), this._pendingRPCDetails = new Map(), this._onDidInitialize = new w(), this.onDidInitialize = this._onDidInitialize.event, this.initializeListener = new ke(), this.protocolListener.value = this.protocol.onMessage(a => this.onBuffer(a)), this.logger = n;
  }
  getChannel(e) {
    const n = this;
    return {
      call(a, r, s) {
        return n.isDisposed ? Promise.reject(new Fa()) : n.requestPromise(e, a, r, s);
      },
      listen(a, r) {
        return n.isDisposed ? De.None : n.requestEvent(e, a, r);
      }
    };
  }
  requestPromise(e, n, a, r = Cn.None) {
    const s = this.lastRequestId++,
      i = {
        id: s,
        type: 100,
        channelName: e,
        name: n,
        arg: a
      };
    if (r.isCancellationRequested) return Promise.reject(new Fa());
    let l, m;
    return new Promise((u, p) => {
      if (r.isCancellationRequested) return p(new Fa());
      const _ = () => {
        const R = E => {
          switch (E.type) {
            case 201:
              this.handlers.delete(s), this._pendingRPCDetails.delete(s), u(E.data);
              break;
            case 202:
              {
                this.handlers.delete(s), this._pendingRPCDetails.delete(s);
                const S = new Error(E.data.message);
                S.stack = Array.isArray(E.data.stack) ? E.data.stack.join(`
`) : E.data.stack, S.name = E.data.name, p(S);
                break;
              }
            case 203:
              this.handlers.delete(s), this._pendingRPCDetails.delete(s), p(E.data);
              break;
          }
        };
        this.handlers.set(s, R), this._pendingRPCDetails.set(s, {
          channelName: e,
          command: n
        });
        try {
          this.sendRequest(i);
        } catch (E) {
          this.handlers.delete(s), this._pendingRPCDetails.delete(s), p(E);
        }
      };
      let g = null;
      this.state === 1 ? _() : (g = Ro(R => this.whenInitialized()), g.then(() => {
        g = null, _();
      }, () => {}));
      const v = () => {
        g ? (g.cancel(), g = null) : this.sendRequest({
          id: s,
          type: 101
        }), p(new Fa());
      };
      l = r.onCancellationRequested(v), m = {
        dispose: ph(() => {
          v(), l.dispose();
        })
      }, this.activeRequests.add(m);
    }).finally(() => {
      l?.dispose(), this.activeRequests.deleteAndLeak(m), yB(m);
    });
  }
  requestEvent(e, n, a) {
    const r = this.lastRequestId++,
      o = {
        id: r,
        type: 102,
        channelName: e,
        name: n,
        arg: a
      };
    let i = null;
    const l = new w({
      onWillAddFirstListener: () => {
        if (this.isDisposed) return;
        const m = u => l.fire(u.data);
        this.handlers.set(r, m);
        const d = () => {
          this.activeRequests.add(l), this._pendingRPCDetails.set(r, {
            channelName: e,
            command: n
          }), this.sendRequest(o);
        };
        this.state === 1 ? d() : (i = Ro(u => this.whenInitialized()), i.then(() => {
          i = null, d();
        }, () => {}));
      },
      onDidRemoveLastListener: () => {
        const m = this.handlers.delete(r);
        i ? (i.cancel(), i = null) : m && (this.activeRequests.deleteAndLeak(l), yB(l), this._pendingRPCDetails.delete(r), this.sendRequest({
          id: r,
          type: 103
        }));
      }
    });
    return l.event;
  }
  sendRequest(e) {
    switch (e.type) {
      case 100:
      case 102:
        {
          const n = this.send([e.type, e.id, e.channelName, e.name], e.arg);
          this.logger?.logOutgoing(n, e.id, 0, `${HF(e.type)}: ${e.channelName}.${e.name}`, e.arg);
          return;
        }
      case 101:
      case 103:
        {
          const n = this.send([e.type, e.id]);
          this.logger?.logOutgoing(n, e.id, 0, HF(e.type));
          return;
        }
    }
  }
  send(e, n = void 0) {
    const a = new nEe();
    try {
      return EN(a, e), EN(a, n), this.sendBuffer(a.buffer);
    } finally {
      a.dispose();
    }
  }
  sendBuffer(e) {
    try {
      return this.protocol.send(e), e.byteLength;
    } catch {
      return 0;
    }
  }
  onBuffer(e) {
    const n = new Qfe(e),
      a = Xfe,
      r = a ? performance.now() : 0,
      s = RN(n),
      o = s[0];
    if (o !== 200 && o !== 201 && o !== 202 && o !== 203 && o !== 204) return;
    const i = RN(n);
    if (a) {
      const l = performance.now() - r;
      if (l > jfe) {
        const m = s[1] ?? 0,
          d = this._pendingRPCDetails.get(m);
        Jfe?.({
          durationMs: l,
          byteLength: e.byteLength,
          requestId: m,
          channelName: d?.channelName,
          command: d?.command,
          messageType: hN(o)
        });
      }
    }
    switch (o) {
      case 200:
        return this.logger?.logIncoming(e.byteLength, 0, 0, hN(o)), this.onResponse({
          type: s[0]
        });
      case 201:
      case 202:
      case 204:
      case 203:
        return this.logger?.logIncoming(e.byteLength, s[1], 0, hN(o), i), this.onResponse({
          type: s[0],
          id: s[1],
          data: i
        });
    }
  }
  onResponse(e) {
    if (e.type === 200) {
      this.state = 1, this._onDidInitialize.fire();
      return;
    }
    this.handlers.get(e.id)?.(e);
  }
  get onDidInitializePromise() {
    return De.toPromise(this.onDidInitialize, this.initializeListener);
  }
  whenInitialized() {
    return this.state === 1 ? Promise.resolve() : this.onDidInitializePromise;
  }
  dispose() {
    this.isDisposed = !0, this.protocolListener.dispose(), this.activeRequests.dispose(), this._pendingRPCDetails.clear(), this.handlers.clear(), this.initializeListener.dispose(), this._onDidInitialize.dispose();
  }
};
J([FF], $F.prototype, "onDidInitializePromise", null);
function oEe(e) {
  let n = !1;
  return {
    call(a, r, s) {
      return n ? e.call(a, r, s) : qa(0).then(() => n = !0).then(() => e.call(a, r, s));
    },
    listen(a, r) {
      if (n) return e.listen(a, r);
      const s = new DB();
      return qa(0).then(() => n = !0).then(() => s.input = e.listen(a, r)), s.event;
    }
  };
}
var SN;
(e => {
  const n = () => {};
  function a(i, l, m) {
    const d = i,
      u = m && m.disableMarshalling,
      p = g => {
        const v = d[g];
        return m?.disableEventBuffering ? v : De.buffer(v, !0, void 0, l);
      },
      _ = new Map();
    for (const g in d) s(g) && _.set(g, p(g));
    return new class {
      listen(g, v, R) {
        const E = _.get(v);
        if (E) return E;
        const S = d[v];
        if (typeof S == "function") {
          if (o(v)) return S.call(d, R);
          if (s(v)) return _.set(v, p(v)), _.get(v);
        }
        throw new zr(`Event not found: ${v}`);
      }
      call(g, v, R) {
        const E = d[v];
        if (typeof E == "function") {
          if (!u && Array.isArray(R)) for (let C = 0; C < R.length; C++) R[C] = Qr(R[C]);
          let S = E.apply(d, R);
          return S instanceof Promise || (S = Promise.resolve(S)), S;
        }
        throw new zr(`Method not found: ${v}`);
      }
    }();
  }
  e.fromService = a;
  function r(i, l) {
    const m = l && l.disableMarshalling;
    return new Proxy({}, {
      get(d, u) {
        if (typeof u != "symbol") {
          if (typeof u == "string") return l?.properties?.has(u) ? l.properties.get(u) : u === "dispose" ? n : o(u) ? function (p) {
            return i.listen(u, p);
          } : s(u) ? i.listen(u) : async function (...p) {
            let _;
            l && !pa(l.context) ? _ = [l.context, ...p] : _ = p;
            const g = await i.call(u, _);
            return m ? g : Qr(g);
          };
          throw new zr(`Property not found: ${String(u)}`);
        }
      }
    });
  }
  e.toService = r;
  function s(i) {
    return i[0] === "o" && i[1] === "n" && VB(i.charCodeAt(2));
  }
  function o(i) {
    return /^onDynamic/.test(i) && VB(i.charCodeAt(9));
  }
})(SN || (SN = {}));
var qh;
(e => {
  e.enableDiagnostics = !1, e.records = [];
  const n = new WeakMap();
  let a = 0;
  function r(o, i) {
    if (!n.has(o)) {
      const l = String(++a);
      n.set(o, l);
    }
    return n.get(o);
  }
  function s(o, i, l, m) {
    if (!e.enableDiagnostics) return;
    const d = r(o, i);
    if (m instanceof $ || m instanceof Uint8Array || m instanceof ArrayBuffer || ArrayBuffer.isView(m)) {
      const u = $.alloc(m.byteLength);
      u.set(m), e.records.push({
        timestamp: Date.now(),
        id: d,
        label: i,
        type: l,
        buff: u
      });
    } else e.records.push({
      timestamp: Date.now(),
      id: d,
      label: i,
      type: l,
      data: m
    });
  }
  e.traceSocketEvent = s;
})(qh || (qh = {}));
var yN = null;
function Ci() {
  return yN || (yN = $.alloc(0)), yN;
}
var zF = class {
  get byteLength() {
    return this._totalLength;
  }
  constructor() {
    this._chunks = [], this._totalLength = 0;
  }
  acceptChunk(e) {
    this._chunks.push(e), this._totalLength += e.byteLength;
  }
  read(e) {
    return this._read(e, !0);
  }
  peek(e) {
    return this._read(e, !1);
  }
  _read(e, n) {
    if (e === 0) return Ci();
    if (e > this._totalLength) throw new Error("Cannot read so many bytes!");
    if (this._chunks[0].byteLength === e) {
      const o = this._chunks[0];
      return n && (this._chunks.shift(), this._totalLength -= e), o;
    }
    if (this._chunks[0].byteLength > e) {
      const o = this._chunks[0].slice(0, e);
      return n && (this._chunks[0] = this._chunks[0].slice(e), this._totalLength -= e), o;
    }
    const a = $.alloc(e);
    let r = 0,
      s = 0;
    for (; e > 0;) {
      const o = this._chunks[s];
      if (o.byteLength > e) {
        const i = o.slice(0, e);
        a.set(i, r), r += e, n && (this._chunks[s] = o.slice(e), this._totalLength -= e), e -= e;
      } else a.set(o, r), r += o.byteLength, n ? (this._chunks.shift(), this._totalLength -= o.byteLength) : s++, e -= o.byteLength;
    }
    return a;
  }
};
function YF(e) {
  switch (e) {
    case 0:
      return "None";
    case 1:
      return "Regular";
    case 2:
      return "Control";
    case 3:
      return "Ack";
    case 5:
      return "Disconnect";
    case 6:
      return "ReplayRequest";
    case 7:
      return "PauseWriting";
    case 8:
      return "ResumeWriting";
    case 9:
      return "KeepAlive";
  }
}