var f3 = "tkn",
  p3 = class {
    constructor() {
      this._hosts = Object.create(null), this._ports = Object.create(null), this._connectionTokens = Object.create(null), this._preferredWebSchema = "http", this._delegate = null, this._serverRootPath = "/";
    }
    setPreferredWebSchema(e) {
      this._preferredWebSchema = e;
    }
    setDelegate(e) {
      this._delegate = e;
    }
    setServerRootPath(e, t) {
      this._serverRootPath = le.join(t ?? "/", _3(e));
    }
    getServerRootPath() {
      return this._serverRootPath;
    }
    get _remoteResourcesPath() {
      return le.join(this._serverRootPath, Oe.vscodeRemoteResource);
    }
    set(e, t, r) {
      this._hosts[e] = t, this._ports[e] = r;
    }
    setConnectionToken(e, t) {
      this._connectionTokens[e] = t;
    }
    getPreferredWebSchema() {
      return this._preferredWebSchema;
    }
    rewrite(e) {
      if (this._delegate) try {
        return this._delegate(e);
      } catch (o) {
        return Ct(o), e;
      }
      const t = e.authority;
      let r = this._hosts[t];
      r && r.indexOf(":") !== -1 && r.indexOf("[") === -1 && (r = `[${r}]`);
      const n = this._ports[t],
        s = this._connectionTokens[t];
      let i = `path=${encodeURIComponent(e.path)}`;
      return typeof s == "string" && (i += `&${f3}=${encodeURIComponent(s)}`), te.from({
        scheme: wu ? this._preferredWebSchema : Oe.vscodeRemoteResource,
        authority: `${r}:${n}`,
        path: this._remoteResourcesPath,
        query: i
      });
    }
  },
  g3 = new p3();
function _3(e) {
  return `${e.quality ?? "oss"}-${e.commit ?? "dev"}`;
}
var m3 = "vscode-app",
  iv = class da {
    asBrowserUri(t) {
      const r = this.toUri(t);
      return this.uriToBrowserUri(r);
    }
    uriToBrowserUri(t) {
      return t.scheme === Oe.vscodeRemote ? g3.rewrite(t) : t.scheme === Oe.file && (wA || AA === `${Oe.vscodeFileResource}://${da.FALLBACK_AUTHORITY}`) ? t.with({
        scheme: Oe.vscodeFileResource,
        authority: t.authority || da.FALLBACK_AUTHORITY,
        query: null,
        fragment: null
      }) : t;
    }
    asFileUri(t) {
      const r = this.toUri(t);
      return this.uriToFileUri(r);
    }
    uriToFileUri(t) {
      return t.scheme === Oe.vscodeFileResource ? t.with({
        scheme: Oe.file,
        authority: t.authority !== da.FALLBACK_AUTHORITY ? t.authority : null,
        query: null,
        fragment: null
      }) : t;
    }
    toUri(t) {
      if (te.isUri(t)) return t;
      if (globalThis._VSCODE_FILE_ROOT) {
        const r = globalThis._VSCODE_FILE_ROOT;
        if (/^\w[\w\d+.-]*:\/\//.test(r)) return te.joinPath(te.parse(r, !0), t);
        const n = yt(r, t);
        return te.file(n);
      }
      throw new Error("Cannot determine URI for module id!");
    }
  };
iv.FALLBACK_AUTHORITY = m3;
var v3 = iv,
  ov = new v3(),
  wx = Object.freeze({
    "Cache-Control": "no-cache, no-store"
  }),
  Ex = Object.freeze({
    "Document-Policy": "include-js-call-stacks-in-crash-reports, js-profiling"
  }),
  av;
(e => {
  const t = new Map([["1", {
    "Cross-Origin-Opener-Policy": "same-origin"
  }], ["2", {
    "Cross-Origin-Embedder-Policy": "require-corp"
  }], ["3", {
    "Cross-Origin-Opener-Policy": "same-origin",
    "Cross-Origin-Embedder-Policy": "require-corp"
  }]]);
  e.CoopAndCoep = Object.freeze(t.get("3"));
  const r = "vscode-coi";
  function n(i) {
    let o;
    typeof i == "string" ? o = new URL(i).searchParams : i instanceof URL ? o = i.searchParams : te.isUri(i) && (o = new URL(i.toString(!0)).searchParams);
    const a = o?.get(r);
    if (a) return t.get(a);
  }
  e.getHeadersFromQuery = n;
  function s(i, o, a) {
    if (!globalThis.crossOriginIsolated) return;
    const c = o && a ? "3" : a ? "2" : "1";
    i instanceof URLSearchParams ? i.set(r, c) : i[r] = c;
  }
  e.addSearchParam = s;
})(av || (av = {}));
function $t(e) {
  return Ro(e, !0);
}
var Tu = class {
    constructor(e) {
      this._ignorePathCasing = e;
    }
    compare(e, t, r = !1) {
      return e === t ? 0 : GA(this.getComparisonKey(e, r), this.getComparisonKey(t, r));
    }
    isEqual(e, t, r = !1) {
      return e === t ? !0 : !e || !t ? !1 : this.getComparisonKey(e, r) === this.getComparisonKey(t, r);
    }
    getComparisonKey(e, t = !1) {
      return e.with({
        path: this._ignorePathCasing(e) ? e.path.toLowerCase() : void 0,
        fragment: t ? null : void 0
      }).toString();
    }
    ignorePathCasing(e) {
      return this._ignorePathCasing(e);
    }
    isEqualOrParent(e, t, r = !1) {
      if (e.scheme === t.scheme) {
        if (e.scheme === Oe.file) return Q0($t(e), $t(t), this._ignorePathCasing(e)) && e.query === t.query && (r || e.fragment === t.fragment);
        if (cv(e.authority, t.authority)) return Q0(e.path, t.path, this._ignorePathCasing(e), "/") && e.query === t.query && (r || e.fragment === t.fragment);
      }
      return !1;
    }
    joinPath(e, ...t) {
      return te.joinPath(e, ...t);
    }
    basenameOrAuthority(e) {
      return y3(e) || e.authority;
    }
    basename(e) {
      return le.basename(e.path);
    }
    extname(e) {
      return le.extname(e.path);
    }
    dirname(e) {
      if (e.path.length === 0) return e;
      let t;
      return e.scheme === Oe.file ? t = te.file(q0($t(e))).path : (t = le.dirname(e.path), e.authority && t.length && t.charCodeAt(0) !== 47 && (console.error(`dirname("${e.toString})) resulted in a relative path`), t = "/")), e.with({
        path: t
      });
    }
    normalizePath(e) {
      if (!e.path.length) return e;
      let t;
      return e.scheme === Oe.file ? t = te.file(wo($t(e))).path : t = le.normalize(e.path), e.with({
        path: t
      });
    }
    relativePath(e, t) {
      if (e.scheme !== t.scheme || !cv(e.authority, t.authority)) return;
      if (e.scheme === Oe.file) {
        const s = FA($t(e), $t(t));
        return Ar ? J0(s) : s;
      }
      let r = e.path || "/";
      const n = t.path || "/";
      if (this._ignorePathCasing(e)) {
        let s = 0;
        for (const i = Math.min(r.length, n.length); s < i && !(r.charCodeAt(s) !== n.charCodeAt(s) && r.charAt(s).toLowerCase() !== n.charAt(s).toLowerCase()); s++);
        r = n.substr(0, s) + r.substr(s);
      }
      return le.relative(r, n);
    }
    resolvePath(e, t) {
      if (e.scheme === Oe.file) {
        const r = te.file(Eo($t(e), t));
        return e.with({
          authority: r.authority,
          path: r.path
        });
      }
      return t = t3(t), e.with({
        path: le.resolve(e.path, t)
      });
    }
    isAbsolutePath(e) {
      return !!e.path && e.path[0] === "/";
    }
    isEqualAuthority(e, t) {
      return e === t || e !== void 0 && t !== void 0 && qA(e, t);
    }
    hasTrailingPathSeparator(e, t = Ao) {
      if (e.scheme === Oe.file) {
        const r = $t(e);
        return r.length > Z0(r).length && r[r.length - 1] === t;
      } else {
        const r = e.path;
        return r.length > 1 && r.charCodeAt(r.length - 1) === 47 && !/^[a-zA-Z]:(\/$|\\$)/.test(e.fsPath);
      }
    }
    removeTrailingPathSeparator(e, t = Ao) {
      return lv(e, t) ? e.with({
        path: e.path.substr(0, e.path.length - 1)
      }) : e;
    }
    addTrailingPathSeparator(e, t = Ao) {
      let r = !1;
      if (e.scheme === Oe.file) {
        const n = $t(e);
        r = n !== void 0 && n.length === Z0(n).length && n[n.length - 1] === t;
      } else {
        t = "/";
        const n = e.path;
        r = n.length === 1 && n.charCodeAt(n.length - 1) === 47;
      }
      return !r && !lv(e, t) ? e.with({
        path: e.path + "/"
      }) : e;
    }
  },
  ne = new Tu(() => !1),
  Ax = new Tu(e => e.scheme === Oe.file ? !bu : !0),
  Rx = new Tu(e => !0),
  Tx = ne.isEqual.bind(ne),
  kx = ne.isEqualOrParent.bind(ne),
  Ix = ne.getComparisonKey.bind(ne),
  Px = ne.basenameOrAuthority.bind(ne),
  y3 = ne.basename.bind(ne),
  Ox = ne.extname.bind(ne),
  Lx = ne.dirname.bind(ne),
  ut = ne.joinPath.bind(ne),
  Cx = ne.normalizePath.bind(ne),
  xx = ne.relativePath.bind(ne),
  Mx = ne.resolvePath.bind(ne),
  Dx = ne.isAbsolutePath.bind(ne),
  cv = ne.isEqualAuthority.bind(ne),
  lv = ne.hasTrailingPathSeparator.bind(ne),
  Nx = ne.removeTrailingPathSeparator.bind(ne),
  Ux = ne.addTrailingPathSeparator.bind(ne),
  uv;
(e => {
  e.META_DATA_LABEL = "label", e.META_DATA_DESCRIPTION = "description", e.META_DATA_SIZE = "size", e.META_DATA_MIME = "mime";
  function t(r) {
    const n = new Map();
    r.path.substring(r.path.indexOf(";") + 1, r.path.lastIndexOf(";")).split(";").forEach(o => {
      const [a, c] = o.split(":");
      a && c && n.set(a, c);
    });
    const i = r.path.substring(0, r.path.indexOf(";"));
    return i && n.set(e.META_DATA_MIME, i), n;
  }
  e.parseMetaData = t;
})(uv || (uv = {})), h();
var $x = Symbol("MicrotaskDelay");
function ku(e) {
  const t = new $0(),
    r = e(t.token);
  let n = !1;
  const s = new Promise((i, o) => {
    const a = t.token.onCancellationRequested(() => {
      n = !0, a.dispose(), o(new wr());
    });
    Promise.resolve(r).then(c => {
      a.dispose(), t.dispose(), n ? hu(c) && c.dispose() : i(c);
    }, c => {
      a.dispose(), t.dispose(), o(c);
    });
  });
  return new class {
    cancel() {
      t.cancel(), t.dispose();
    }
    then(i, o) {
      return s.then(i, o);
    }
    catch(i) {
      return this.then(void 0, i);
    }
    finally(i) {
      return s.finally(i);
    }
  }();
}
function dv(e, t) {
  return t ? new Promise((r, n) => {
    const s = setTimeout(() => {
        i.dispose(), r();
      }, e),
      i = t.onCancellationRequested(() => {
        clearTimeout(s), i.dispose(), n(new wr());
      });
  }) : ku(r => dv(e, r));
}
function S3(e, t = 0, r) {
  const n = setTimeout(() => {
      e(), r && s.dispose();
    }, t),
    s = nr(() => {
      clearTimeout(n), r?.delete(s);
    });
  return r?.add(s), s;
}
var b3 = class {
    constructor(e) {
      this._size = 0, this._isDisposed = !1, this.maxDegreeOfParalellism = e, this.outstandingPromises = [], this.runningPromises = 0, this._onDrained = new j();
    }
    whenIdle() {
      return this.size > 0 ? Pe.toPromise(this.onDrained) : Promise.resolve();
    }
    get onDrained() {
      return this._onDrained.event;
    }
    get size() {
      return this._size;
    }
    queue(e) {
      if (this._isDisposed) throw new Error("Object has been disposed");
      return this._size++, new Promise((t, r) => {
        this.outstandingPromises.push({
          factory: e,
          c: t,
          e: r
        }), this.consume();
      });
    }
    consume() {
      for (; this.outstandingPromises.length && this.runningPromises < this.maxDegreeOfParalellism;) {
        const e = this.outstandingPromises.shift();
        this.runningPromises++;
        const t = e.factory();
        t.then(e.c, e.e), t.then(() => this.consumed(), () => this.consumed());
      }
    }
    consumed() {
      this._isDisposed || (this.runningPromises--, --this._size === 0 && this._onDrained.fire(), this.outstandingPromises.length > 0 && this.consume());
    }
    clear() {
      if (this._isDisposed) throw new Error("Object has been disposed");
      this.outstandingPromises.length = 0, this._size = this.runningPromises;
    }
    dispose() {
      this._isDisposed = !0, this.outstandingPromises.length = 0, this._size = 0, this._onDrained.dispose();
    }
  },
  w3,
  ko;
(function () {
  typeof globalThis.requestIdleCallback != "function" || typeof globalThis.cancelIdleCallback != "function" ? ko = (e, t, r) => {
    TA(() => {
      if (n) return;
      const s = Date.now() + 15;
      t(Object.freeze({
        didTimeout: !0,
        timeRemaining() {
          return Math.max(0, s - Date.now());
        }
      }));
    });
    let n = !1;
    return {
      dispose() {
        n || (n = !0);
      }
    };
  } : ko = (e, t, r) => {
    const n = e.requestIdleCallback(t, typeof r == "number" ? {
      timeout: r
    } : void 0);
    let s = !1;
    return {
      dispose() {
        s || (s = !0, e.cancelIdleCallback(n));
      }
    };
  }, w3 = (e, t) => ko(globalThis, e, t);
})();
var E3 = class {
    constructor(e, t) {
      this._didRun = !1, this._executor = () => {
        try {
          this._value = t();
        } catch (r) {
          this._error = r;
        } finally {
          this._didRun = !0;
        }
      }, this._handle = ko(e, () => this._executor());
    }
    dispose() {
      this._handle.dispose();
    }
    get value() {
      if (this._didRun || (this._handle.dispose(), this._executor()), this._error) throw this._error;
      return this._value;
    }
    get isInitialized() {
      return this._didRun;
    }
  },
  A3 = class extends E3 {
    constructor(e) {
      super(globalThis, e);
    }
  },
  hv;
(e => {
  async function t(n) {
    let s;
    const i = await Promise.all(n.map(o => o.then(a => a, a => {
      s || (s = a);
    })));
    if (typeof s < "u") throw s;
    return i;
  }
  e.settled = t;
  function r(n) {
    return new Promise(async (s, i) => {
      try {
        await n(s, i);
      } catch (o) {
        i(o);
      }
    });
  }
  e.withAsyncBody = r;
})(hv || (hv = {}));
var fv = class it {
  static fromArray(t) {
    return new it(r => {
      r.emitMany(t);
    });
  }
  static fromPromise(t) {
    return new it(async r => {
      r.emitMany(await t);
    });
  }
  static fromPromisesResolveOrder(t) {
    return new it(async r => {
      await Promise.all(t.map(async n => r.emitOne(await n)));
    });
  }
  static merge(t) {
    return new it(async r => {
      await Promise.all(t.map(async n => {
        for await (const s of n) r.emitOne(s);
      }));
    });
  }
  constructor(t, r) {
    this._state = 0, this._results = [], this._error = null, this._onReturn = r, this._onStateChanged = new j(), queueMicrotask(async () => {
      const n = {
        emitOne: s => this.emitOne(s),
        emitMany: s => this.emitMany(s),
        reject: s => this.reject(s)
      };
      try {
        await Promise.resolve(t(n)), this.resolve();
      } catch (s) {
        this.reject(s);
      } finally {
        n.emitOne = void 0, n.emitMany = void 0, n.reject = void 0;
      }
    });
  }
  [Symbol.asyncIterator]() {
    let t = 0;
    return {
      next: async () => {
        do {
          if (this._state === 2) throw this._error;
          if (t < this._results.length) return {
            done: !1,
            value: this._results[t++]
          };
          if (this._state === 1) return {
            done: !0,
            value: void 0
          };
          await Pe.toPromise(this._onStateChanged.event);
        } while (!0);
      },
      return: async () => (this._onReturn?.(), {
        done: !0,
        value: void 0
      })
    };
  }
  static map(t, r) {
    return new it(async n => {
      for await (const s of t) n.emitOne(r(s));
    });
  }
  map(t) {
    return it.map(this, t);
  }
  static filter(t, r) {
    return new it(async n => {
      for await (const s of t) r(s) && n.emitOne(s);
    });
  }
  filter(t) {
    return it.filter(this, t);
  }
  static coalesce(t) {
    return it.filter(t, r => !!r);
  }
  coalesce() {
    return it.coalesce(this);
  }
  static async toPromise(t) {
    const r = [];
    for await (const n of t) r.push(n);
    return r;
  }
  toPromise() {
    return it.toPromise(this);
  }
  emitOne(t) {
    this._state === 0 && (this._results.push(t), this._onStateChanged.fire());
  }
  emitMany(t) {
    this._state === 0 && (this._results = this._results.concat(t), this._onStateChanged.fire());
  }
  resolve() {
    this._state === 0 && (this._state = 1, this._onStateChanged.fire());
  }
  reject(t) {
    this._state === 0 && (this._state = 2, this._error = t, this._onStateChanged.fire());
  }
};
fv.EMPTY = fv.fromArray([]), h(), h();
function oe(e, t, r) {
  let n = null,
    s = null;
  if (typeof r.value == "function" ? (n = "value", s = r.value, s.length !== 0 && console.warn("Memoize should only be used in functions with zero parameters")) : typeof r.get == "function" && (n = "get", s = r.get), !s) throw new Error("not supported");
  const i = `$memoize$${t}`;
  r[n] = function (...o) {
    return this.hasOwnProperty(i) || Object.defineProperty(this, i, {
      configurable: !1,
      enumerable: !1,
      writable: !1,
      value: s.apply(this, o)
    }), this[i];
  };
}
h();
var R3 = Object.prototype.hasOwnProperty;
function Io(e, t = 0) {
  if (typeof e != "object" || e === null || t > 200) return e;
  switch (e.$mid) {
    case 1:
      return te.revive(e);
    case 2:
      return new RegExp(e.source, e.flags);
    case 17:
      return new Date(e.source);
  }
  if (Array.isArray(e)) for (let r = 0; r < e.length; ++r) {
    const n = e[r];
    if (n !== null && typeof n == "object") {
      const s = Io(n, t + 1);
      s !== n && (e[r] = s);
    }
  } else {
    if (e instanceof We || e instanceof Uint8Array) return e;
    for (const r in e) if (R3.call(e, r)) {
      const n = e[r];
      if (n !== null && typeof n == "object") {
        const s = Io(n, t + 1);
        s !== n && (e[r] = s);
      }
    }
  }
  return e;
}
var pv = 50,
  gv = !1,
  _v;
function kr(e) {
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
function Es(e) {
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
function Ir(e) {
  let t = 0;
  for (let r = 0;; r += 7) {
    const n = e.readUInt8();
    if (t |= (n & 127) << r, !(n & 128)) return t;
  }
}
function Pr(e, t) {
  if (t === 0) {
    e.writeUInt8(0);
    return;
  }
  do {
    let r = t & 127;
    t = t >>> 7, t > 0 && (r |= 128), e.writeUInt8(r);
  } while (t !== 0);
}
var Iu = class {
    constructor(e) {
      this.buffer = e, this.pos = 0;
    }
    read(e) {
      const t = this.buffer.slice(this.pos, this.pos + e);
      return this.pos += t.byteLength, t;
    }
    readUInt8() {
      return this.buffer.readUInt8(this.pos++);
    }
  },
  mv = 4 * 1024,
  T3 = 512 * 1024,
  k3 = 64 * 1024,
  As,
  vv = We.alloc(0),
  yv = class {
    constructor() {
      this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0, As ? (this.data = As, As = void 0) : this.data = We.alloc(mv);
    }
    get buffer() {
      if (!this.fragments) {
        const e = We.alloc(this.length);
        return e.set(this.data.slice(0, this.length), 0), e;
      }
      return this.flushSegment(), We.concat(this.fragments, this.totalLength);
    }
    ensureCapacity(e) {
      const t = this.length + e;
      if (t <= this.data.byteLength) return;
      let r = Math.max(this.data.byteLength * 2, mv);
      for (; r < t;) r *= 2;
      const n = We.alloc(r);
      this.length > 0 && n.set(this.data.slice(0, this.length), 0), this.data = n;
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
      if (e.byteLength < k3) {
        this.write(e);
        return;
      }
      this.fragments || (this.fragments = []), this.flushSegment(), this.fragments.push(e), this.totalLength += e.byteLength;
    }
    dispose() {
      !As && this.data.byteLength <= T3 && this.data !== vv && (As = this.data), this.data = vv, this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0;
    }
  },
  Sv = typeof Buffer < "u",
  I3 = 64 * 1024,
  P3 = 8;
function O3(e) {
  return !(e === null || typeof e != "object" || Array.isArray(e) || e instanceof We || e instanceof Uint8Array || Sv && Buffer.isBuffer(e));
}
function L3(e) {
  if (e.length < P3) return !1;
  for (let t = 0; t < e.length; t++) if (!O3(e[t])) return !1;
  return !0;
}
function Pu(e, t) {
  if (t.length >= I3) {
    const r = We.fromString(t);
    Pr(e, r.byteLength), e.writeReference(r);
    return;
  }
  We.withPooledString(t, r => {
    Pr(e, r.byteLength), e.write(r);
  });
}
function Rs(e, t) {
  if (typeof t > "u") e.writeUInt8(0);else if (typeof t == "string") e.writeUInt8(1), Pu(e, t);else if (Sv && Buffer.isBuffer(t)) e.writeUInt8(2), Pr(e, t.byteLength), e.writeReference(We.wrap(t));else if (t instanceof We) e.writeUInt8(3), Pr(e, t.byteLength), e.writeReference(t);else if (Array.isArray(t)) {
    if (L3(t)) {
      const r = JSON.stringify(t);
      e.writeUInt8(5), Pu(e, r);
      return;
    }
    e.writeUInt8(4), Pr(e, t.length);
    for (const r of t) Rs(e, r);
  } else if (typeof t == "number" && (t | 0) === t) e.writeUInt8(6), Pr(e, t);else if (t instanceof Uint8Array) e.writeUInt8(7), Pr(e, t.length), e.writeReference(We.wrap(t));else {
    const r = JSON.stringify(t);
    e.writeUInt8(5), Pu(e, r);
  }
}
function yn(e) {
  switch (e.readUInt8()) {
    case 0:
      return;
    case 1:
      return e.read(Ir(e)).toString();
    case 2:
      return e.read(Ir(e)).buffer;
    case 3:
      return e.read(Ir(e));
    case 7:
      return e.read(Ir(e)).buffer;
    case 4:
      {
        const r = Ir(e),
          n = [];
        for (let s = 0; s < r; s++) n.push(yn(e));
        return n;
      }
    case 5:
      return JSON.parse(e.read(Ir(e)).toString());
    case 6:
      return Ir(e);
  }
}
var C3 = class {
    constructor(e, t, r = null, n = 1e3) {
      this.protocol = e, this.ctx = t, this.logger = r, this.timeoutDelay = n, this.channels = new Map(), this.activeRequests = new Map(), this.protocolListener = new ys(), this.pendingRequests = new Map(), this.protocolListener.value = this.protocol.onMessage(s => this.onRawMessage(s)), this.sendResponse({
        type: 200
      });
    }
    registerChannel(e, t) {
      this.channels.set(e, t), setTimeout(() => this.flushPendingRequests(e), 0);
    }
    sendResponse(e) {
      switch (e.type) {
        case 200:
          {
            const t = this.send([e.type]);
            this.logger?.logOutgoing(t, 0, 1, Es(e.type));
            return;
          }
        case 201:
        case 202:
        case 204:
        case 203:
          {
            const t = this.send([e.type, e.id], e.data);
            this.logger?.logOutgoing(t, e.id, 1, Es(e.type), e.data);
            return;
          }
      }
    }
    send(e, t = void 0) {
      const r = new yv();
      try {
        return Rs(r, e), Rs(r, t), this.sendBuffer(r.buffer);
      } finally {
        r.dispose();
      }
    }
    sendBuffer(e) {
      try {
        return this.protocol.send(e), e.byteLength;
      } catch {
        return 0;
      }
    }
    onRawMessage(e) {
      const t = new Iu(e),
        r = gv,
        n = r ? performance.now() : 0,
        s = yn(t),
        i = s[0];
      if (i !== 100 && i !== 101 && i !== 102 && i !== 103) return;
      const o = yn(t);
      if (r) {
        const a = performance.now() - n;
        a > pv && _v?.({
          durationMs: a,
          byteLength: e.byteLength,
          requestId: s[1] ?? 0,
          channelName: s[2],
          command: s[3],
          messageType: kr(i)
        });
      }
      switch (i) {
        case 100:
          return this.logger?.logIncoming(e.byteLength, s[1], 1, `${kr(i)}: ${s[2]}.${s[3]}`, o), this.onPromise({
            type: i,
            id: s[1],
            channelName: s[2],
            name: s[3],
            arg: o
          });
        case 102:
          return this.logger?.logIncoming(e.byteLength, s[1], 1, `${kr(i)}: ${s[2]}.${s[3]}`, o), this.onEventListen({
            type: i,
            id: s[1],
            channelName: s[2],
            name: s[3],
            arg: o
          });
        case 101:
          return this.logger?.logIncoming(e.byteLength, s[1], 1, `${kr(i)}`), this.disposeActiveRequest({
            type: i,
            id: s[1]
          });
        case 103:
          return this.logger?.logIncoming(e.byteLength, s[1], 1, `${kr(i)}`), this.disposeActiveRequest({
            type: i,
            id: s[1]
          });
      }
    }
    onPromise(e) {
      const t = this.channels.get(e.channelName);
      if (!t) {
        this.collectPendingRequest(e);
        return;
      }
      const r = new $0();
      let n;
      try {
        n = t.call(this.ctx, e.name, e.arg, r.token);
      } catch (o) {
        n = Promise.reject(o);
      }
      const s = e.id;
      n.then(o => {
        this.sendResponse({
          id: s,
          data: o,
          type: 201
        });
      }, o => {
        o instanceof Error ? this.sendResponse({
          id: s,
          data: {
            message: o.message,
            name: o.name,
            stack: o.stack ? o.stack.split(`
`) : void 0
          },
          type: 202
        }) : this.sendResponse({
          id: s,
          data: o,
          type: 203
        });
      }).finally(() => {
        i.dispose(), this.activeRequests.delete(e.id);
      });
      const i = nr(() => r.cancel());
      this.activeRequests.set(e.id, i);
    }
    onEventListen(e) {
      const t = this.channels.get(e.channelName);
      if (!t) {
        this.collectPendingRequest(e);
        return;
      }
      const r = e.id,
        s = t.listen(this.ctx, e.name, e.arg)(i => this.sendResponse({
          id: r,
          data: i,
          type: 204
        }));
      this.activeRequests.set(e.id, s);
    }
    disposeActiveRequest(e) {
      const t = this.activeRequests.get(e.id);
      t && (t.dispose(), this.activeRequests.delete(e.id));
    }
    collectPendingRequest(e) {
      let t = this.pendingRequests.get(e.channelName);
      t || (t = [], this.pendingRequests.set(e.channelName, t));
      const r = S3(() => {
        console.error(`Unknown channel: ${e.channelName}`), e.type === 100 && this.sendResponse({
          id: e.id,
          data: {
            name: "Unknown channel",
            message: `Channel name '${e.channelName}' timed out after ${this.timeoutDelay}ms`,
            stack: void 0
          },
          type: 202
        }), r.dispose();
      }, this.timeoutDelay);
      t.push({
        request: e,
        timeoutTimer: r
      });
    }
    flushPendingRequests(e) {
      const t = this.pendingRequests.get(e);
      if (t) {
        for (const r of t) switch (r.timeoutTimer.dispose(), r.request.type) {
          case 100:
            this.onPromise(r.request);
            break;
          case 102:
            this.onEventListen(r.request);
            break;
        }
        this.pendingRequests.delete(e);
      }
    }
    dispose() {
      this.protocolListener.dispose(), ho(this.activeRequests.values()), this.activeRequests.clear();
      for (const e of this.pendingRequests.values()) ho(e.map(t => t.timeoutTimer));
      this.pendingRequests.clear();
    }
  },
  bv = class {
    constructor(e, t = null) {
      this.protocol = e, this.isDisposed = !1, this.state = 0, this.activeRequests = new xt(), this.handlers = new Map(), this.lastRequestId = 0, this.protocolListener = new ys(), this._pendingRPCDetails = new Map(), this._onDidInitialize = new j(), this.onDidInitialize = this._onDidInitialize.event, this.initializeListener = new xt(), this.protocolListener.value = this.protocol.onMessage(r => this.onBuffer(r)), this.logger = t;
    }
    getChannel(e) {
      const t = this;
      return {
        call(r, n, s) {
          return t.isDisposed ? Promise.reject(new wr()) : t.requestPromise(e, r, n, s);
        },
        listen(r, n) {
          return t.isDisposed ? Pe.None : t.requestEvent(e, r, n);
        }
      };
    }
    requestPromise(e, t, r, n = bs.None) {
      const s = this.lastRequestId++,
        o = {
          id: s,
          type: 100,
          channelName: e,
          name: t,
          arg: r
        };
      if (n.isCancellationRequested) return Promise.reject(new wr());
      let a, c;
      return new Promise((u, d) => {
        if (n.isCancellationRequested) return d(new wr());
        const f = () => {
          const _ = m => {
            switch (m.type) {
              case 201:
                this.handlers.delete(s), this._pendingRPCDetails.delete(s), u(m.data);
                break;
              case 202:
                {
                  this.handlers.delete(s), this._pendingRPCDetails.delete(s);
                  const v = new Error(m.data.message);
                  v.stack = Array.isArray(m.data.stack) ? m.data.stack.join(`
`) : m.data.stack, v.name = m.data.name, d(v);
                  break;
                }
              case 203:
                this.handlers.delete(s), this._pendingRPCDetails.delete(s), d(m.data);
                break;
            }
          };
          this.handlers.set(s, _), this._pendingRPCDetails.set(s, {
            channelName: e,
            command: t
          });
          try {
            this.sendRequest(o);
          } catch (m) {
            this.handlers.delete(s), this._pendingRPCDetails.delete(s), d(m);
          }
        };
        let p = null;
        this.state === 1 ? f() : (p = ku(_ => this.whenInitialized()), p.then(() => {
          p = null, f();
        }, () => {}));
        const g = () => {
          p ? (p.cancel(), p = null) : this.sendRequest({
            id: s,
            type: 101
          }), d(new wr());
        };
        a = n.onCancellationRequested(g), c = {
          dispose: lu(() => {
            g(), a.dispose();
          })
        }, this.activeRequests.add(c);
      }).finally(() => {
        a?.dispose(), this.activeRequests.deleteAndLeak(c), T0(c);
      });
    }
    requestEvent(e, t, r) {
      const n = this.lastRequestId++,
        i = {
          id: n,
          type: 102,
          channelName: e,
          name: t,
          arg: r
        };
      let o = null;
      const a = new j({
        onWillAddFirstListener: () => {
          if (this.isDisposed) return;
          const c = u => a.fire(u.data);
          this.handlers.set(n, c);
          const l = () => {
            this.activeRequests.add(a), this._pendingRPCDetails.set(n, {
              channelName: e,
              command: t
            }), this.sendRequest(i);
          };
          this.state === 1 ? l() : (o = ku(u => this.whenInitialized()), o.then(() => {
            o = null, l();
          }, () => {}));
        },
        onDidRemoveLastListener: () => {
          const c = this.handlers.delete(n);
          o ? (o.cancel(), o = null) : c && (this.activeRequests.deleteAndLeak(a), T0(a), this._pendingRPCDetails.delete(n), this.sendRequest({
            id: n,
            type: 103
          }));
        }
      });
      return a.event;
    }
    sendRequest(e) {
      switch (e.type) {
        case 100:
        case 102:
          {
            const t = this.send([e.type, e.id, e.channelName, e.name], e.arg);
            this.logger?.logOutgoing(t, e.id, 0, `${kr(e.type)}: ${e.channelName}.${e.name}`, e.arg);
            return;
          }
        case 101:
        case 103:
          {
            const t = this.send([e.type, e.id]);
            this.logger?.logOutgoing(t, e.id, 0, kr(e.type));
            return;
          }
      }
    }
    send(e, t = void 0) {
      const r = new yv();
      try {
        return Rs(r, e), Rs(r, t), this.sendBuffer(r.buffer);
      } finally {
        r.dispose();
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
      const t = new Iu(e),
        r = gv,
        n = r ? performance.now() : 0,
        s = yn(t),
        i = s[0];
      if (i !== 200 && i !== 201 && i !== 202 && i !== 203 && i !== 204) return;
      const o = yn(t);
      if (r) {
        const a = performance.now() - n;
        if (a > pv) {
          const c = s[1] ?? 0,
            l = this._pendingRPCDetails.get(c);
          _v?.({
            durationMs: a,
            byteLength: e.byteLength,
            requestId: c,
            channelName: l?.channelName,
            command: l?.command,
            messageType: Es(i)
          });
        }
      }
      switch (i) {
        case 200:
          return this.logger?.logIncoming(e.byteLength, 0, 0, Es(i)), this.onResponse({
            type: s[0]
          });
        case 201:
        case 202:
        case 204:
        case 203:
          return this.logger?.logIncoming(e.byteLength, s[1], 0, Es(i), o), this.onResponse({
            type: s[0],
            id: s[1],
            data: o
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
      return Pe.toPromise(this.onDidInitialize, this.initializeListener);
    }
    whenInitialized() {
      return this.state === 1 ? Promise.resolve() : this.onDidInitializePromise;
    }
    dispose() {
      this.isDisposed = !0, this.protocolListener.dispose(), this.activeRequests.dispose(), this._pendingRPCDetails.clear(), this.handlers.clear(), this.initializeListener.dispose(), this._onDidInitialize.dispose();
    }
  };
Y([oe], bv.prototype, "onDidInitializePromise", null);
var x3 = class {
  constructor(e, t, r) {
    this.channels = new Map(), this._connections = new Set(), this._onDidAddConnection = new j(), this.onDidAddConnection = this._onDidAddConnection.event, this._onDidRemoveConnection = new j(), this.onDidRemoveConnection = this._onDidRemoveConnection.event, this.disposables = new xt(), this.disposables.add(e(({
      protocol: n,
      onDidClientDisconnect: s
    }) => {
      const i = Pe.once(n.onMessage),
        o = new xt(),
        a = i(c => {
          const l = new Iu(c),
            u = yn(l),
            d = new C3(n, u, t, r),
            f = new bv(n, t);
          this.channels.forEach((g, _) => d.registerChannel(_, g));
          const p = {
            channelServer: d,
            channelClient: f,
            ctx: u
          };
          this._connections.add(p), this._onDidAddConnection.fire(p), o.add(s(() => {
            d.dispose(), f.dispose(), this._connections.delete(p), this._onDidRemoveConnection.fire(p), this.disposables.delete(o), o.dispose();
          }));
        });
      o.add(a), this.disposables.add(o);
    }));
  }
  get connections() {
    const e = [];
    return this._connections.forEach(t => e.push(t)), e;
  }
  getChannel(e, t) {
    const r = this;
    return {
      call(n, s, i) {
        let o;
        if (f0(t)) {
          const c = S6(r.connections.filter(t));
          o = c ? Promise.resolve(c) : Pe.toPromise(Pe.filter(r.onDidAddConnection, t));
        } else o = t.routeCall(r, n, s);
        const a = o.then(c => c.channelClient.getChannel(e));
        return wv(a).call(n, s, i);
      },
      listen(n, s) {
        if (f0(t)) return r.getMulticastEvent(e, t, n, s);
        const i = t.routeEvent(r, n, s).then(o => o.channelClient.getChannel(e));
        return wv(i).listen(n, s);
      }
    };
  }
  getMulticastEvent(e, t, r, n) {
    const s = this;
    let i;
    const o = new j({
      onWillAddFirstListener: () => {
        i = new xt();
        const a = new fA(),
          c = new Map(),
          l = d => {
            const p = d.channelClient.getChannel(e).listen(r, n),
              g = a.add(p);
            c.set(d, g);
          },
          u = d => {
            const f = c.get(d);
            f && (f.dispose(), c.delete(d));
          };
        s.connections.filter(t).forEach(l), Pe.filter(s.onDidAddConnection, t)(l, void 0, i), s.onDidRemoveConnection(u, void 0, i), a.event(o.fire, o, i), i.add(a);
      },
      onDidRemoveLastListener: () => {
        i?.dispose(), i = void 0;
      }
    });
    return s.disposables.add(o), o.event;
  }
  registerChannel(e, t) {
    this.channels.set(e, t);
    for (const r of this._connections) r.channelServer.registerChannel(e, t);
  }
  dispose() {
    this.disposables.dispose();
    for (const e of this._connections) e.channelClient.dispose(), e.channelServer.dispose();
    this._connections.clear(), this.channels.clear(), this._onDidAddConnection.dispose(), this._onDidRemoveConnection.dispose();
  }
};