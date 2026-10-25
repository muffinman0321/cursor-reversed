var zd = "tkn",
  Xd = class {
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
      this._serverRootPath = L.join(t ?? "/", Qd(e));
    }
    getServerRootPath() {
      return this._serverRootPath;
    }
    get _remoteResourcesPath() {
      return L.join(this._serverRootPath, Z.vscodeRemoteResource);
    }
    set(e, t, n) {
      this._hosts[e] = t, this._ports[e] = n;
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
        return at(o), e;
      }
      const t = e.authority;
      let n = this._hosts[t];
      n && n.indexOf(":") !== -1 && n.indexOf("[") === -1 && (n = `[${n}]`);
      const a = this._ports[t],
        s = this._connectionTokens[t];
      let r = `path=${encodeURIComponent(e.path)}`;
      return typeof s == "string" && (r += `&${zd}=${encodeURIComponent(s)}`), me.from({
        scheme: fr ? this._preferredWebSchema : Z.vscodeRemoteResource,
        authority: `${n}:${a}`,
        path: this._remoteResourcesPath,
        query: r
      });
    }
  },
  jd = new Xd();
function Qd(e) {
  return `${e.quality ?? "oss"}-${e.commit ?? "dev"}`;
}
var Zd = "vscode-app",
  al = class er {
    asBrowserUri(t) {
      const n = this.toUri(t);
      return this.uriToBrowserUri(n);
    }
    uriToBrowserUri(t) {
      return t.scheme === Z.vscodeRemote ? jd.rewrite(t) : t.scheme === Z.file && (td || ad === `${Z.vscodeFileResource}://${er.FALLBACK_AUTHORITY}`) ? t.with({
        scheme: Z.vscodeFileResource,
        authority: t.authority || er.FALLBACK_AUTHORITY,
        query: null,
        fragment: null
      }) : t;
    }
    asFileUri(t) {
      const n = this.toUri(t);
      return this.uriToFileUri(n);
    }
    uriToFileUri(t) {
      return t.scheme === Z.vscodeFileResource ? t.with({
        scheme: Z.file,
        authority: t.authority !== er.FALLBACK_AUTHORITY ? t.authority : null,
        query: null,
        fragment: null
      }) : t;
    }
    toUri(t) {
      if (me.isUri(t)) return t;
      if (globalThis._VSCODE_FILE_ROOT) {
        const n = globalThis._VSCODE_FILE_ROOT;
        if (/^\w[\w\d+.-]*:\/\//.test(n)) return me.joinPath(me.parse(n, !0), t);
        const a = It(n, t);
        return me.file(a);
      }
      throw new Error("Cannot determine URI for module id!");
    }
  };
al.FALLBACK_AUTHORITY = Zd;
var em = al,
  Fv = new em(),
  Bv = Object.freeze({
    "Cache-Control": "no-cache, no-store"
  }),
  Gv = Object.freeze({
    "Document-Policy": "include-js-call-stacks-in-crash-reports, js-profiling"
  }),
  sl;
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
  const n = "vscode-coi";
  function a(r) {
    let o;
    typeof r == "string" ? o = new URL(r).searchParams : r instanceof URL ? o = r.searchParams : me.isUri(r) && (o = new URL(r.toString(!0)).searchParams);
    const l = o?.get(n);
    if (l) return t.get(l);
  }
  e.getHeadersFromQuery = a;
  function s(r, o, l) {
    if (!globalThis.crossOriginIsolated) return;
    const c = o && l ? "3" : l ? "2" : "1";
    r instanceof URLSearchParams ? r.set(n, c) : r[n] = c;
  }
  e.addSearchParam = s;
})(sl || (sl = {}));
function we(e) {
  return qa(e, !0);
}
var Er = class {
    constructor(e) {
      this._ignorePathCasing = e;
    }
    compare(e, t, n = !1) {
      return e === t ? 0 : wd(this.getComparisonKey(e, n), this.getComparisonKey(t, n));
    }
    isEqual(e, t, n = !1) {
      return e === t ? !0 : !e || !t ? !1 : this.getComparisonKey(e, n) === this.getComparisonKey(t, n);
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
    isEqualOrParent(e, t, n = !1) {
      if (e.scheme === t.scheme) {
        if (e.scheme === Z.file) return jo(we(e), we(t), this._ignorePathCasing(e)) && e.query === t.query && (n || e.fragment === t.fragment);
        if (rl(e.authority, t.authority)) return jo(e.path, t.path, this._ignorePathCasing(e), "/") && e.query === t.query && (n || e.fragment === t.fragment);
      }
      return !1;
    }
    joinPath(e, ...t) {
      return me.joinPath(e, ...t);
    }
    basenameOrAuthority(e) {
      return tm(e) || e.authority;
    }
    basename(e) {
      return L.basename(e.path);
    }
    extname(e) {
      return L.extname(e.path);
    }
    dirname(e) {
      if (e.path.length === 0) return e;
      let t;
      return e.scheme === Z.file ? t = me.file(yd(we(e))).path : (t = L.dirname(e.path), e.authority && t.length && t.charCodeAt(0) !== 47 && (console.error(`dirname("${e.toString})) resulted in a relative path`), t = "/")), e.with({
        path: t
      });
    }
    normalizePath(e) {
      if (!e.path.length) return e;
      let t;
      return e.scheme === Z.file ? t = me.file(kd(we(e))).path : t = L.normalize(e.path), e.with({
        path: t
      });
    }
    relativePath(e, t) {
      if (e.scheme !== t.scheme || !rl(e.authority, t.authority)) return;
      if (e.scheme === Z.file) {
        const s = Ed(we(e), we(t));
        return Be ? zo(s) : s;
      }
      let n = e.path || "/";
      const a = t.path || "/";
      if (this._ignorePathCasing(e)) {
        let s = 0;
        for (const r = Math.min(n.length, a.length); s < r && !(n.charCodeAt(s) !== a.charCodeAt(s) && n.charAt(s).toLowerCase() !== a.charAt(s).toLowerCase()); s++);
        n = a.substr(0, s) + n.substr(s);
      }
      return L.relative(n, a);
    }
    resolvePath(e, t) {
      if (e.scheme === Z.file) {
        const n = me.file(vd(we(e), t));
        return e.with({
          authority: n.authority,
          path: n.path
        });
      }
      return t = Cd(t), e.with({
        path: L.resolve(e.path, t)
      });
    }
    isAbsolutePath(e) {
      return !!e.path && e.path[0] === "/";
    }
    isEqualAuthority(e, t) {
      return e === t || e !== void 0 && t !== void 0 && Id(e, t);
    }
    hasTrailingPathSeparator(e, t = Ga) {
      if (e.scheme === Z.file) {
        const n = we(e);
        return n.length > Xo(n).length && n[n.length - 1] === t;
      } else {
        const n = e.path;
        return n.length > 1 && n.charCodeAt(n.length - 1) === 47 && !/^[a-zA-Z]:(\/$|\\$)/.test(e.fsPath);
      }
    }
    removeTrailingPathSeparator(e, t = Ga) {
      return il(e, t) ? e.with({
        path: e.path.substr(0, e.path.length - 1)
      }) : e;
    }
    addTrailingPathSeparator(e, t = Ga) {
      let n = !1;
      if (e.scheme === Z.file) {
        const a = we(e);
        n = a !== void 0 && a.length === Xo(a).length && a[a.length - 1] === t;
      } else {
        t = "/";
        const a = e.path;
        n = a.length === 1 && a.charCodeAt(a.length - 1) === 47;
      }
      return !n && !il(e, t) ? e.with({
        path: e.path + "/"
      }) : e;
    }
  },
  O = new Er(() => !1),
  qv = new Er(e => e.scheme === Z.file ? !Go : !0),
  Wv = new Er(e => !0),
  $v = O.isEqual.bind(O),
  Jv = O.isEqualOrParent.bind(O),
  Vv = O.getComparisonKey.bind(O),
  Hv = O.basenameOrAuthority.bind(O),
  tm = O.basename.bind(O),
  Yv = O.extname.bind(O),
  Kv = O.dirname.bind(O),
  zv = O.joinPath.bind(O),
  Xv = O.normalizePath.bind(O),
  jv = O.relativePath.bind(O),
  Qv = O.resolvePath.bind(O),
  Zv = O.isAbsolutePath.bind(O),
  rl = O.isEqualAuthority.bind(O),
  il = O.hasTrailingPathSeparator.bind(O),
  e8 = O.removeTrailingPathSeparator.bind(O),
  t8 = O.addTrailingPathSeparator.bind(O),
  ol;
(e => {
  e.META_DATA_LABEL = "label", e.META_DATA_DESCRIPTION = "description", e.META_DATA_SIZE = "size", e.META_DATA_MIME = "mime";
  function t(n) {
    const a = new Map();
    n.path.substring(n.path.indexOf(";") + 1, n.path.lastIndexOf(";")).split(";").forEach(o => {
      const [l, c] = o.split(":");
      l && c && a.set(l, c);
    });
    const r = n.path.substring(0, n.path.indexOf(";"));
    return r && a.set(e.META_DATA_MIME, r), a;
  }
  e.parseMetaData = t;
})(ol || (ol = {}));
var n8 = Symbol("MicrotaskDelay");
function yr(e) {
  const t = new Po(),
    n = e(t.token);
  let a = !1;
  const s = new Promise((r, o) => {
    const l = t.token.onCancellationRequested(() => {
      a = !0, l.dispose(), o(new De());
    });
    Promise.resolve(n).then(c => {
      l.dispose(), t.dispose(), a ? Eu(c) && c.dispose() : r(c);
    }, c => {
      l.dispose(), t.dispose(), o(c);
    });
  });
  return new class {
    cancel() {
      t.cancel(), t.dispose();
    }
    then(r, o) {
      return s.then(r, o);
    }
    catch(r) {
      return this.then(void 0, r);
    }
    finally(r) {
      return s.finally(r);
    }
  }();
}
var nm = class {
  constructor() {
    this.current = Promise.resolve(null);
  }
  queue(e) {
    return this.current = this.current.then(() => e(), () => e());
  }
};
function ct(e, t) {
  return t ? new Promise((n, a) => {
    const s = setTimeout(() => {
        r.dispose(), n();
      }, e),
      r = t.onCancellationRequested(() => {
        clearTimeout(s), r.dispose(), a(new De());
      });
  }) : yr(n => ct(e, n));
}
function am(e, t = 0, n) {
  const a = setTimeout(() => {
      e(), n && s.dispose();
    }, t),
    s = Rt(() => {
      clearTimeout(a), n?.delete(s);
    });
  return n?.add(s), s;
}
var sm, Sr;
(function () {
  typeof globalThis.requestIdleCallback != "function" || typeof globalThis.cancelIdleCallback != "function" ? Sr = (e, t, n) => {
    rd(() => {
      if (a) return;
      const s = Date.now() + 15;
      t(Object.freeze({
        didTimeout: !0,
        timeRemaining() {
          return Math.max(0, s - Date.now());
        }
      }));
    });
    let a = !1;
    return {
      dispose() {
        a || (a = !0);
      }
    };
  } : Sr = (e, t, n) => {
    const a = e.requestIdleCallback(t, typeof n == "number" ? {
      timeout: n
    } : void 0);
    let s = !1;
    return {
      dispose() {
        s || (s = !0, e.cancelIdleCallback(a));
      }
    };
  }, sm = (e, t) => Sr(globalThis, e, t);
})();
var rm = class S1 {
    static fromPromise(t) {
      const n = new S1();
      return n.settleWith(t), n;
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
      this.p = new Promise((t, n) => {
        this.completeCallback = t, this.errorCallback = n;
      });
    }
    complete(t) {
      return new Promise(n => {
        this.completeCallback(t), this.outcome = {
          outcome: 0,
          value: t
        }, n();
      });
    }
    error(t) {
      return new Promise(n => {
        this.errorCallback(t), this.outcome = {
          outcome: 1,
          value: t
        }, n();
      });
    }
    settleWith(t) {
      return t.then(n => this.complete(n), n => this.error(n));
    }
    cancel() {
      return this.error(new De());
    }
  },
  ll;
(e => {
  async function t(a) {
    let s;
    const r = await Promise.all(a.map(o => o.then(l => l, l => {
      s || (s = l);
    })));
    if (typeof s < "u") throw s;
    return r;
  }
  e.settled = t;
  function n(a) {
    return new Promise(async (s, r) => {
      try {
        await a(s, r);
      } catch (o) {
        r(o);
      }
    });
  }
  e.withAsyncBody = n;
})(ll || (ll = {}));
var cl = class ge {
  static fromArray(t) {
    return new ge(n => {
      n.emitMany(t);
    });
  }
  static fromPromise(t) {
    return new ge(async n => {
      n.emitMany(await t);
    });
  }
  static fromPromisesResolveOrder(t) {
    return new ge(async n => {
      await Promise.all(t.map(async a => n.emitOne(await a)));
    });
  }
  static merge(t) {
    return new ge(async n => {
      await Promise.all(t.map(async a => {
        for await (const s of a) n.emitOne(s);
      }));
    });
  }
  constructor(t, n) {
    this._state = 0, this._results = [], this._error = null, this._onReturn = n, this._onStateChanged = new V(), queueMicrotask(async () => {
      const a = {
        emitOne: s => this.emitOne(s),
        emitMany: s => this.emitMany(s),
        reject: s => this.reject(s)
      };
      try {
        await Promise.resolve(t(a)), this.resolve();
      } catch (s) {
        this.reject(s);
      } finally {
        a.emitOne = void 0, a.emitMany = void 0, a.reject = void 0;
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
          await ee.toPromise(this._onStateChanged.event);
        } while (!0);
      },
      return: async () => (this._onReturn?.(), {
        done: !0,
        value: void 0
      })
    };
  }
  static map(t, n) {
    return new ge(async a => {
      for await (const s of t) a.emitOne(n(s));
    });
  }
  map(t) {
    return ge.map(this, t);
  }
  static filter(t, n) {
    return new ge(async a => {
      for await (const s of t) n(s) && a.emitOne(s);
    });
  }
  filter(t) {
    return ge.filter(this, t);
  }
  static coalesce(t) {
    return ge.filter(t, n => !!n);
  }
  coalesce() {
    return ge.coalesce(this);
  }
  static async toPromise(t) {
    const n = [];
    for await (const a of t) n.push(a);
    return n;
  }
  toPromise() {
    return ge.toPromise(this);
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
cl.EMPTY = cl.fromArray([]);
function im(e, t, n) {
  let a = null,
    s = null;
  if (typeof n.value == "function" ? (a = "value", s = n.value, s.length !== 0 && console.warn("Memoize should only be used in functions with zero parameters")) : typeof n.get == "function" && (a = "get", s = n.get), !s) throw new Error("not supported");
  const r = `$memoize$${t}`;
  n[a] = function (...o) {
    return this.hasOwnProperty(r) || Object.defineProperty(this, r, {
      configurable: !1,
      enumerable: !1,
      writable: !1,
      value: s.apply(this, o)
    }), this[r];
  };
}
var om = Object.prototype.hasOwnProperty;
function $a(e, t = 0) {
  if (typeof e != "object" || e === null || t > 200) return e;
  switch (e.$mid) {
    case 1:
      return me.revive(e);
    case 2:
      return new RegExp(e.source, e.flags);
    case 17:
      return new Date(e.source);
  }
  if (Array.isArray(e)) for (let n = 0; n < e.length; ++n) {
    const a = e[n];
    if (a !== null && typeof a == "object") {
      const s = $a(a, t + 1);
      s !== a && (e[n] = s);
    }
  } else {
    if (e instanceof K || e instanceof Uint8Array) return e;
    for (const n in e) if (om.call(e, n)) {
      const a = e[n];
      if (a !== null && typeof a == "object") {
        const s = $a(a, t + 1);
        s !== a && (e[n] = s);
      }
    }
  }
  return e;
}
var ul = 50,
  dl = !1,
  ml;
function We(e) {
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
function Nt(e) {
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
function $e(e) {
  let t = 0;
  for (let n = 0;; n += 7) {
    const a = e.readUInt8();
    if (t |= (a & 127) << n, !(a & 128)) return t;
  }
}
function Je(e, t) {
  if (t === 0) {
    e.writeUInt8(0);
    return;
  }
  do {
    let n = t & 127;
    t = t >>> 7, t > 0 && (n |= 128), e.writeUInt8(n);
  } while (t !== 0);
}
var Rr = class {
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
  gl = 4 * 1024,
  lm = 512 * 1024,
  cm = 64 * 1024,
  Dt,
  hl = K.alloc(0),
  pl = class {
    constructor() {
      this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0, Dt ? (this.data = Dt, Dt = void 0) : this.data = K.alloc(gl);
    }
    get buffer() {
      if (!this.fragments) {
        const e = K.alloc(this.length);
        return e.set(this.data.slice(0, this.length), 0), e;
      }
      return this.flushSegment(), K.concat(this.fragments, this.totalLength);
    }
    ensureCapacity(e) {
      const t = this.length + e;
      if (t <= this.data.byteLength) return;
      let n = Math.max(this.data.byteLength * 2, gl);
      for (; n < t;) n *= 2;
      const a = K.alloc(n);
      this.length > 0 && a.set(this.data.slice(0, this.length), 0), this.data = a;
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
      if (e.byteLength < cm) {
        this.write(e);
        return;
      }
      this.fragments || (this.fragments = []), this.flushSegment(), this.fragments.push(e), this.totalLength += e.byteLength;
    }
    dispose() {
      !Dt && this.data.byteLength <= lm && this.data !== hl && (Dt = this.data), this.data = hl, this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0;
    }
  },
  fl = typeof Buffer < "u",
  um = 64 * 1024,
  dm = 8;
function mm(e) {
  return !(e === null || typeof e != "object" || Array.isArray(e) || e instanceof K || e instanceof Uint8Array || fl && Buffer.isBuffer(e));
}
function gm(e) {
  if (e.length < dm) return !1;
  for (let t = 0; t < e.length; t++) if (!mm(e[t])) return !1;
  return !0;
}
function Ar(e, t) {
  if (t.length >= um) {
    const n = K.fromString(t);
    Je(e, n.byteLength), e.writeReference(n);
    return;
  }
  K.withPooledString(t, n => {
    Je(e, n.byteLength), e.write(n);
  });
}
function Ot(e, t) {
  if (typeof t > "u") e.writeUInt8(0);else if (typeof t == "string") e.writeUInt8(1), Ar(e, t);else if (fl && Buffer.isBuffer(t)) e.writeUInt8(2), Je(e, t.byteLength), e.writeReference(K.wrap(t));else if (t instanceof K) e.writeUInt8(3), Je(e, t.byteLength), e.writeReference(t);else if (Array.isArray(t)) {
    if (gm(t)) {
      const n = JSON.stringify(t);
      e.writeUInt8(5), Ar(e, n);
      return;
    }
    e.writeUInt8(4), Je(e, t.length);
    for (const n of t) Ot(e, n);
  } else if (typeof t == "number" && (t | 0) === t) e.writeUInt8(6), Je(e, t);else if (t instanceof Uint8Array) e.writeUInt8(7), Je(e, t.length), e.writeReference(K.wrap(t));else {
    const n = JSON.stringify(t);
    e.writeUInt8(5), Ar(e, n);
  }
}
function ut(e) {
  switch (e.readUInt8()) {
    case 0:
      return;
    case 1:
      return e.read($e(e)).toString();
    case 2:
      return e.read($e(e)).buffer;
    case 3:
      return e.read($e(e));
    case 7:
      return e.read($e(e)).buffer;
    case 4:
      {
        const n = $e(e),
          a = [];
        for (let s = 0; s < n; s++) a.push(ut(e));
        return a;
      }
    case 5:
      return JSON.parse(e.read($e(e)).toString());
    case 6:
      return $e(e);
  }
}
var hm = class {
    constructor(e, t, n = null, a = 1e3) {
      this.protocol = e, this.ctx = t, this.logger = n, this.timeoutDelay = a, this.channels = new Map(), this.activeRequests = new Map(), this.protocolListener = new At(), this.pendingRequests = new Map(), this.protocolListener.value = this.protocol.onMessage(s => this.onRawMessage(s)), this.sendResponse({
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
            this.logger?.logOutgoing(t, 0, 1, Nt(e.type));
            return;
          }
        case 201:
        case 202:
        case 204:
        case 203:
          {
            const t = this.send([e.type, e.id], e.data);
            this.logger?.logOutgoing(t, e.id, 1, Nt(e.type), e.data);
            return;
          }
      }
    }
    send(e, t = void 0) {
      const n = new pl();
      try {
        return Ot(n, e), Ot(n, t), this.sendBuffer(n.buffer);
      } finally {
        n.dispose();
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
      const t = new Rr(e),
        n = dl,
        a = n ? performance.now() : 0,
        s = ut(t),
        r = s[0];
      if (r !== 100 && r !== 101 && r !== 102 && r !== 103) return;
      const o = ut(t);
      if (n) {
        const l = performance.now() - a;
        l > ul && ml?.({
          durationMs: l,
          byteLength: e.byteLength,
          requestId: s[1] ?? 0,
          channelName: s[2],
          command: s[3],
          messageType: We(r)
        });
      }
      switch (r) {
        case 100:
          return this.logger?.logIncoming(e.byteLength, s[1], 1, `${We(r)}: ${s[2]}.${s[3]}`, o), this.onPromise({
            type: r,
            id: s[1],
            channelName: s[2],
            name: s[3],
            arg: o
          });
        case 102:
          return this.logger?.logIncoming(e.byteLength, s[1], 1, `${We(r)}: ${s[2]}.${s[3]}`, o), this.onEventListen({
            type: r,
            id: s[1],
            channelName: s[2],
            name: s[3],
            arg: o
          });
        case 101:
          return this.logger?.logIncoming(e.byteLength, s[1], 1, `${We(r)}`), this.disposeActiveRequest({
            type: r,
            id: s[1]
          });
        case 103:
          return this.logger?.logIncoming(e.byteLength, s[1], 1, `${We(r)}`), this.disposeActiveRequest({
            type: r,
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
      const n = new Po();
      let a;
      try {
        a = t.call(this.ctx, e.name, e.arg, n.token);
      } catch (o) {
        a = Promise.reject(o);
      }
      const s = e.id;
      a.then(o => {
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
        r.dispose(), this.activeRequests.delete(e.id);
      });
      const r = Rt(() => n.cancel());
      this.activeRequests.set(e.id, r);
    }
    onEventListen(e) {
      const t = this.channels.get(e.channelName);
      if (!t) {
        this.collectPendingRequest(e);
        return;
      }
      const n = e.id,
        s = t.listen(this.ctx, e.name, e.arg)(r => this.sendResponse({
          id: n,
          data: r,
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
      const n = am(() => {
        console.error(`Unknown channel: ${e.channelName}`), e.type === 100 && this.sendResponse({
          id: e.id,
          data: {
            name: "Unknown channel",
            message: `Channel name '${e.channelName}' timed out after ${this.timeoutDelay}ms`,
            stack: void 0
          },
          type: 202
        }), n.dispose();
      }, this.timeoutDelay);
      t.push({
        request: e,
        timeoutTimer: n
      });
    }
    flushPendingRequests(e) {
      const t = this.pendingRequests.get(e);
      if (t) {
        for (const n of t) switch (n.timeoutTimer.dispose(), n.request.type) {
          case 100:
            this.onPromise(n.request);
            break;
          case 102:
            this.onEventListen(n.request);
            break;
        }
        this.pendingRequests.delete(e);
      }
    }
    dispose() {
      this.protocolListener.dispose(), Oa(this.activeRequests.values()), this.activeRequests.clear();
      for (const e of this.pendingRequests.values()) Oa(e.map(t => t.timeoutTimer));
      this.pendingRequests.clear();
    }
  },
  Tl = class {
    constructor(e, t = null) {
      this.protocol = e, this.isDisposed = !1, this.state = 0, this.activeRequests = new ve(), this.handlers = new Map(), this.lastRequestId = 0, this.protocolListener = new At(), this._pendingRPCDetails = new Map(), this._onDidInitialize = new V(), this.onDidInitialize = this._onDidInitialize.event, this.initializeListener = new ve(), this.protocolListener.value = this.protocol.onMessage(n => this.onBuffer(n)), this.logger = t;
    }
    getChannel(e) {
      const t = this;
      return {
        call(n, a, s) {
          return t.isDisposed ? Promise.reject(new De()) : t.requestPromise(e, n, a, s);
        },
        listen(n, a) {
          return t.isDisposed ? ee.None : t.requestEvent(e, n, a);
        }
      };
    }
    requestPromise(e, t, n, a = rt.None) {
      const s = this.lastRequestId++,
        o = {
          id: s,
          type: 100,
          channelName: e,
          name: t,
          arg: n
        };
      if (a.isCancellationRequested) return Promise.reject(new De());
      let l, c;
      return new Promise((d, m) => {
        if (a.isCancellationRequested) return m(new De());
        const h = () => {
          const R = I => {
            switch (I.type) {
              case 201:
                this.handlers.delete(s), this._pendingRPCDetails.delete(s), d(I.data);
                break;
              case 202:
                {
                  this.handlers.delete(s), this._pendingRPCDetails.delete(s);
                  const F = new Error(I.data.message);
                  F.stack = Array.isArray(I.data.stack) ? I.data.stack.join(`
`) : I.data.stack, F.name = I.data.name, m(F);
                  break;
                }
              case 203:
                this.handlers.delete(s), this._pendingRPCDetails.delete(s), m(I.data);
                break;
            }
          };
          this.handlers.set(s, R), this._pendingRPCDetails.set(s, {
            channelName: e,
            command: t
          });
          try {
            this.sendRequest(o);
          } catch (I) {
            this.handlers.delete(s), this._pendingRPCDetails.delete(s), m(I);
          }
        };
        let f = null;
        this.state === 1 ? h() : (f = yr(R => this.whenInitialized()), f.then(() => {
          f = null, h();
        }, () => {}));
        const _ = () => {
          f ? (f.cancel(), f = null) : this.sendRequest({
            id: s,
            type: 101
          }), m(new De());
        };
        l = a.onCancellationRequested(_), c = {
          dispose: ir(() => {
            _(), l.dispose();
          })
        }, this.activeRequests.add(c);
      }).finally(() => {
        l?.dispose(), this.activeRequests.deleteAndLeak(c), So(c);
      });
    }
    requestEvent(e, t, n) {
      const a = this.lastRequestId++,
        r = {
          id: a,
          type: 102,
          channelName: e,
          name: t,
          arg: n
        };
      let o = null;
      const l = new V({
        onWillAddFirstListener: () => {
          if (this.isDisposed) return;
          const c = d => l.fire(d.data);
          this.handlers.set(a, c);
          const u = () => {
            this.activeRequests.add(l), this._pendingRPCDetails.set(a, {
              channelName: e,
              command: t
            }), this.sendRequest(r);
          };
          this.state === 1 ? u() : (o = yr(d => this.whenInitialized()), o.then(() => {
            o = null, u();
          }, () => {}));
        },
        onDidRemoveLastListener: () => {
          const c = this.handlers.delete(a);
          o ? (o.cancel(), o = null) : c && (this.activeRequests.deleteAndLeak(l), So(l), this._pendingRPCDetails.delete(a), this.sendRequest({
            id: a,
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
            const t = this.send([e.type, e.id, e.channelName, e.name], e.arg);
            this.logger?.logOutgoing(t, e.id, 0, `${We(e.type)}: ${e.channelName}.${e.name}`, e.arg);
            return;
          }
        case 101:
        case 103:
          {
            const t = this.send([e.type, e.id]);
            this.logger?.logOutgoing(t, e.id, 0, We(e.type));
            return;
          }
      }
    }
    send(e, t = void 0) {
      const n = new pl();
      try {
        return Ot(n, e), Ot(n, t), this.sendBuffer(n.buffer);
      } finally {
        n.dispose();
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
      const t = new Rr(e),
        n = dl,
        a = n ? performance.now() : 0,
        s = ut(t),
        r = s[0];
      if (r !== 200 && r !== 201 && r !== 202 && r !== 203 && r !== 204) return;
      const o = ut(t);
      if (n) {
        const l = performance.now() - a;
        if (l > ul) {
          const c = s[1] ?? 0,
            u = this._pendingRPCDetails.get(c);
          ml?.({
            durationMs: l,
            byteLength: e.byteLength,
            requestId: c,
            channelName: u?.channelName,
            command: u?.command,
            messageType: Nt(r)
          });
        }
      }
      switch (r) {
        case 200:
          return this.logger?.logIncoming(e.byteLength, 0, 0, Nt(r)), this.onResponse({
            type: s[0]
          });
        case 201:
        case 202:
        case 204:
        case 203:
          return this.logger?.logIncoming(e.byteLength, s[1], 0, Nt(r), o), this.onResponse({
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
      return ee.toPromise(this.onDidInitialize, this.initializeListener);
    }
    whenInitialized() {
      return this.state === 1 ? Promise.resolve() : this.onDidInitializePromise;
    }
    dispose() {
      this.isDisposed = !0, this.protocolListener.dispose(), this.activeRequests.dispose(), this._pendingRPCDetails.clear(), this.handlers.clear(), this.initializeListener.dispose(), this._onDidInitialize.dispose();
    }
  };
$1([im], Tl.prototype, "onDidInitializePromise", null);
var pm = class {
  constructor(e, t, n) {
    this.channels = new Map(), this._connections = new Set(), this._onDidAddConnection = new V(), this.onDidAddConnection = this._onDidAddConnection.event, this._onDidRemoveConnection = new V(), this.onDidRemoveConnection = this._onDidRemoveConnection.event, this.disposables = new ve(), this.disposables.add(e(({
      protocol: a,
      onDidClientDisconnect: s
    }) => {
      const r = ee.once(a.onMessage),
        o = new ve(),
        l = r(c => {
          const u = new Rr(c),
            d = ut(u),
            m = new hm(a, d, t, n),
            h = new Tl(a, t);
          this.channels.forEach((_, R) => m.registerChannel(R, _));
          const f = {
            channelServer: m,
            channelClient: h,
            ctx: d
          };
          this._connections.add(f), this._onDidAddConnection.fire(f), o.add(s(() => {
            m.dispose(), h.dispose(), this._connections.delete(f), this._onDidRemoveConnection.fire(f), this.disposables.delete(o), o.dispose();
          }));
        });
      o.add(l), this.disposables.add(o);
    }));
  }
  get connections() {
    const e = [];
    return this._connections.forEach(t => e.push(t)), e;
  }
  getChannel(e, t) {
    const n = this;
    return {
      call(a, s, r) {
        let o;
        if (oo(t)) {
          const c = tu(n.connections.filter(t));
          o = c ? Promise.resolve(c) : ee.toPromise(ee.filter(n.onDidAddConnection, t));
        } else o = t.routeCall(n, a, s);
        const l = o.then(c => c.channelClient.getChannel(e));
        return _l(l).call(a, s, r);
      },
      listen(a, s) {
        if (oo(t)) return n.getMulticastEvent(e, t, a, s);
        const r = t.routeEvent(n, a, s).then(o => o.channelClient.getChannel(e));
        return _l(r).listen(a, s);
      }
    };
  }
  getMulticastEvent(e, t, n, a) {
    const s = this;
    let r;
    const o = new V({
      onWillAddFirstListener: () => {
        r = new ve();
        const l = new Lu(),
          c = new Map(),
          u = m => {
            const f = m.channelClient.getChannel(e).listen(n, a),
              _ = l.add(f);
            c.set(m, _);
          },
          d = m => {
            const h = c.get(m);
            h && (h.dispose(), c.delete(m));
          };
        s.connections.filter(t).forEach(u), ee.filter(s.onDidAddConnection, t)(u, void 0, r), s.onDidRemoveConnection(d, void 0, r), l.event(o.fire, o, r), r.add(l);
      },
      onDidRemoveLastListener: () => {
        r?.dispose(), r = void 0;
      }
    });
    return s.disposables.add(o), o.event;
  }
  registerChannel(e, t) {
    this.channels.set(e, t);
    for (const n of this._connections) n.channelServer.registerChannel(e, t);
  }
  dispose() {
    this.disposables.dispose();
    for (const e of this._connections) e.channelClient.dispose(), e.channelServer.dispose();
    this._connections.clear(), this.channels.clear(), this._onDidAddConnection.dispose(), this._onDidRemoveConnection.dispose();
  }
};
function _l(e) {
  return {
    call(t, n, a) {
      return e.then(s => s.call(t, n, a));
    },
    listen(t, n) {
      const a = new Uu();
      return e.then(s => a.input = s.listen(t, n)), a.event;
    }
  };
}
var kl;