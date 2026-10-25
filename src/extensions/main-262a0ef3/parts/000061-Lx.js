class Lx {
    constructor(e) {
      this.context = e, this.disposables = [], this.aiClient = void 0, this.onlineMetricsClient = void 0, this.disposables.push(t.cursor.onDidChangeCursorAuthToken(e => {
        this.accessToken = e;
      })), this.disposables.push(t.cursor.onDidChangeCursorCreds(e => {
        this.cursorCreds = e, this.aiClient = void 0, this.onlineMetricsClient = void 0;
      }));
      (async () => {
        const {
          creds: e,
          token: n
        } = await async function (e, n) {
          const a = Date.now();
          let s,
            o,
            t,
            r,
            m = 0;
          for (; void 0 === t || void 0 === r;) {
            try {
              t = e.getCreds(), r = e.getToken();
            } catch (e) {
              i.error("Failed to get auth values", e);
            }
            m++, void 0 === s && void 0 !== t && (s = m), void 0 === o && void 0 !== r && (o = m);
            const l = Date.now() - a;
            if (l > 2e3) {
              n.onTimeout({
                hasCreds: void 0 !== t,
                hasToken: void 0 !== r,
                pollCount: m,
                elapsedMs: l
              });
              break;
            }
            await new Promise(e => setTimeout(e, 200));
          }
          const l = Date.now() - a;
          return void 0 !== s && void 0 !== o && s < o && n.onRaceConditionPrevented({
            credsReadyAtPoll: s,
            tokenReadyAtPoll: o,
            pollCount: m,
            elapsedMs: l
          }), {
            creds: t,
            token: r
          };
        }({
          getCreds: () => t.cursor.getCursorCreds(),
          getToken: () => t.cursor.getCursorAuthToken()
        }, {
          onTimeout: e => {
            i.warn("[BackendClientService] getInitialValues: timeout waiting for auth", e);
          },
          onRaceConditionPrevented: e => {
            i.warn("[BackendClientService] getInitialValues: race condition prevented", {
              source: "cursor-commits",
              ...e
            });
          }
        });
        this.cursorCreds = e, this.accessToken = n;
      })().then(() => {}).catch();
    }
    async getAIClient() {
      if (void 0 === this.aiClient) {
        if (await Fx(() => void 0 !== this.cursorCreds, () => void 0 !== this.accessToken), void 0 === this.cursorCreds) throw new Error("cursorCreds not available");
        const e = this.createTransport({
          baseUrl: this.cursorCreds.backendUrl
        });
        this.aiClient = $e(yx, e);
      }
      return this.aiClient;
    }
    async getOnlineMetricsClient() {
      if (void 0 === this.onlineMetricsClient) {
        if (await Fx(() => void 0 !== this.cursorCreds, () => void 0 !== this.accessToken), void 0 === this.cursorCreds) throw new Error("cursorCreds not available");
        const e = this.createTransport({
          baseUrl: this.cursorCreds.backendUrl
        });
        this.onlineMetricsClient = $e(wx, e);
      }
      return this.onlineMetricsClient;
    }
    createTransport(e) {
      const n = null !== e.baseUrl.match(/(?:[^\/]+\.)?lclhst\.build(?::\d+)?(?:\/|$)/) || null !== e.baseUrl.match(/(?:[^\/]+\.)?localhost(?::\d+)?(?:\/|$)/),
        a = this.context.isDevelopment && n ? {
          rejectUnauthorized: !1,
          ALPNProtocols: ["http/1.1"]
        } : {};
      return Je(X({
        httpVersion: "1.1",
        baseUrl: e.baseUrl,
        useBinaryFormat: !0,
        interceptors: [e => async n => (n.header.set("Authorization", `Bearer ${this.accessToken}`), await e(n)), e => async n => (t.cursor.getAllRequestHeadersExceptAccessToken({
          req: n,
          backupRequestId: (0, Nx.randomUUID)()
        }), await e(n))],
        sendCompression: M,
        acceptCompression: [M],
        nodeOptions: {
          ...a
        }
      }));
    }
    dispose() {
      this.disposables.forEach(e => e.dispose());
    }
  }
  const Ux = require("path"),
    xx = require("fs");
  Symbol.for("cursor.agentStreamMetadata");
  var Bx = (e => (e.GetCachedServerConfig = "aiServerConfigService.getCachedServerConfig", e))(Bx || {}),
    Gx = (e => (e.GetCurrentIndexAndRecentCommits = "git.getCurrentIndexAndRecentCommits", e))(Gx || {}),
    qx = (e => (e.FREE = "free", e.PRO = "pro", e.PRO_PLUS = "pro_plus", e.ENTERPRISE = "enterprise", e.FREE_TRIAL = "free_trial", e.ULTRA = "ultra", e.PRO_STUDENT = "pro_student", e.EXPRESS = "express", e.PREMIUM = "premium", e.PLUS = "plus", e.SUPER = "super", e.UNIFIED_ULTRA = "unified_ultra", e))(qx || {});
  new Set(Object.values(qx));
  const Yx = "cursor.action.startTrackingRequest";
  function Vx({
    gitRoot: e,
    gitRootToHead: n
  }) {
    return null === e ? {
      info: {
        case: "noRepoFound",
        value: !0
      }
    } : {
      info: {
        case: "gitInfo",
        value: {
          gitRoot: e,
          branch: n.get(e)?.branch ?? "",
          commitHash: n.get(e)?.commitHash ?? ""
        }
      }
    };
  }
  const Jx = "object" == typeof performance && performance && "function" == typeof performance.now ? performance : Date,
    Kx = new Set(),
    jx = "object" == typeof process && process ? process : {},
    Hx = (e, n, a, s) => {
      "function" == typeof jx.emitWarning ? jx.emitWarning(e, n, a, s) : console.error(`[${a}] ${n}: ${e}`);
    };
  let Wx = globalThis.AbortController,
    Xx = globalThis.AbortSignal;
  if (void 0 === Wx) {
    Xx = class {
      onabort;
      _onabort = [];
      reason;
      aborted = !1;
      addEventListener(e, n) {
        this._onabort.push(n);
      }
    }, Wx = class {
      constructor() {
        n();
      }
      signal = new Xx();
      abort(e) {
        if (!this.signal.aborted) {
          this.signal.reason = e, this.signal.aborted = !0;
          for (const n of this.signal._onabort) n(e);
          this.signal.onabort?.(e);
        }
      }
    };
    let e = "1" !== jx.env?.LRU_CACHE_IGNORE_AC_WARNING;
    const n = () => {
      e && (e = !1, Hx("AbortController is not defined. If using lru-cache in node 14, load an AbortController polyfill from the `node-abort-controller` package. A minimal polyfill is provided for use by LRUCache.fetch(), but it should not be relied upon in other contexts (eg, passing it to other APIs that use AbortController/AbortSignal might have undesirable effects). You may disable this with LRU_CACHE_IGNORE_AC_WARNING=1 in the env.", "NO_ABORT_CONTROLLER", "ENOTSUP", n));
    };
  }
  Symbol("type");
  const $x = e => e && e === Math.floor(e) && e > 0 && isFinite(e),
    zx = e => $x(e) ? e <= Math.pow(2, 8) ? Uint8Array : e <= Math.pow(2, 16) ? Uint16Array : e <= Math.pow(2, 32) ? Uint32Array : e <= Number.MAX_SAFE_INTEGER ? Qx : null : null;
  class Qx extends Array {
    constructor(e) {
      super(e), this.fill(0);
    }
  }
  class Zx {
    heap;
    length;
    static #e = !1;
    static create(e) {
      const n = zx(e);
      if (!n) return [];
      Zx.#e = !0;
      const a = new Zx(e, n);
      return Zx.#e = !1, a;
    }
    constructor(e, n) {
      if (!Zx.#e) throw new TypeError("instantiate Stack using Stack.create(n)");
      this.heap = new n(e), this.length = 0;
    }
    push(e) {
      this.heap[this.length++] = e;
    }
    pop() {
      return this.heap[--this.length];
    }
  }
  class eB {
    #n;
    #a;
    #s;
    #o;
    #t;
    #r;
    #i;
    #m;
    get perf() {
      return this.#m;
    }
    ttl;
    ttlResolution;
    ttlAutopurge;
    updateAgeOnGet;
    updateAgeOnHas;
    allowStale;
    noDisposeOnSet;
    noUpdateTTL;
    maxEntrySize;
    sizeCalculation;
    noDeleteOnFetchRejection;
    noDeleteOnStaleGet;
    allowStaleOnFetchAbort;
    allowStaleOnFetchRejection;
    ignoreFetchAbort;
    #l;
    #d;
    #c;
    #T;
    #p;
    #u;
    #_;
    #k;
    #g;
    #f;
    #E;
    #v;
    #h;
    #y;
    #N;
    #S;
    #I;
    #R;
    #C;
    static unsafeExposeInternals(e) {
      return {
        starts: e.#h,
        ttls: e.#y,
        autopurgeTimers: e.#N,
        sizes: e.#v,
        keyMap: e.#c,
        keyList: e.#T,
        valList: e.#p,
        next: e.#u,
        prev: e.#_,
        get head() {
          return e.#k;
        },
        get tail() {
          return e.#g;
        },
        free: e.#f,
        isBackgroundFetch: n => e.#O(n),
        backgroundFetch: (n, a, s, o) => e.#M(n, a, s, o),
        moveToTail: n => e.#b(n),
        indexes: n => e.#D(n),
        rindexes: n => e.#P(n),
        isStale: n => e.#A(n)
      };
    }
    get max() {
      return this.#n;
    }
    get maxSize() {
      return this.#a;
    }
    get calculatedSize() {
      return this.#d;
    }
    get size() {
      return this.#l;
    }
    get fetchMethod() {
      return this.#r;
    }
    get memoMethod() {
      return this.#i;
    }
    get dispose() {
      return this.#s;
    }
    get onInsert() {
      return this.#o;
    }
    get disposeAfter() {
      return this.#t;
    }
    constructor(e) {
      const {
        max: n = 0,
        ttl: a,
        ttlResolution: s = 1,
        ttlAutopurge: o,
        updateAgeOnGet: t,
        updateAgeOnHas: r,
        allowStale: i,
        dispose: m,
        onInsert: l,
        disposeAfter: d,
        noDisposeOnSet: c,
        noUpdateTTL: T,
        maxSize: p = 0,
        maxEntrySize: u = 0,
        sizeCalculation: _,
        fetchMethod: k,
        memoMethod: g,
        noDeleteOnFetchRejection: f,
        noDeleteOnStaleGet: E,
        allowStaleOnFetchRejection: v,
        allowStaleOnFetchAbort: h,
        ignoreFetchAbort: y,
        perf: N
      } = e;
      if (void 0 !== N && "function" != typeof N?.now) throw new TypeError("perf option must have a now() method if specified");
      if (this.#m = N ?? Jx, 0 !== n && !$x(n)) throw new TypeError("max option must be a nonnegative integer");
      const S = n ? zx(n) : Array;
      if (!S) throw new Error("invalid max value: " + n);
      if (this.#n = n, this.#a = p, this.maxEntrySize = u || this.#a, this.sizeCalculation = _, this.sizeCalculation) {
        if (!this.#a && !this.maxEntrySize) throw new TypeError("cannot set sizeCalculation without setting maxSize or maxEntrySize");
        if ("function" != typeof this.sizeCalculation) throw new TypeError("sizeCalculation set to non-function");
      }
      if (void 0 !== g && "function" != typeof g) throw new TypeError("memoMethod must be a function if defined");
      if (this.#i = g, void 0 !== k && "function" != typeof k) throw new TypeError("fetchMethod must be a function if specified");
      if (this.#r = k, this.#I = !!k, this.#c = new Map(), this.#T = new Array(n).fill(void 0), this.#p = new Array(n).fill(void 0), this.#u = new S(n), this.#_ = new S(n), this.#k = 0, this.#g = 0, this.#f = Zx.create(n), this.#l = 0, this.#d = 0, "function" == typeof m && (this.#s = m), "function" == typeof l && (this.#o = l), "function" == typeof d ? (this.#t = d, this.#E = []) : (this.#t = void 0, this.#E = void 0), this.#S = !!this.#s, this.#C = !!this.#o, this.#R = !!this.#t, this.noDisposeOnSet = !!c, this.noUpdateTTL = !!T, this.noDeleteOnFetchRejection = !!f, this.allowStaleOnFetchRejection = !!v, this.allowStaleOnFetchAbort = !!h, this.ignoreFetchAbort = !!y, 0 !== this.maxEntrySize) {
        if (0 !== this.#a && !$x(this.#a)) throw new TypeError("maxSize must be a positive integer if specified");
        if (!$x(this.maxEntrySize)) throw new TypeError("maxEntrySize must be a positive integer if specified");
        this.#w();
      }
      if (this.allowStale = !!i, this.noDeleteOnStaleGet = !!E, this.updateAgeOnGet = !!t, this.updateAgeOnHas = !!r, this.ttlResolution = $x(s) || 0 === s ? s : 1, this.ttlAutopurge = !!o, this.ttl = a || 0, this.ttl) {
        if (!$x(this.ttl)) throw new TypeError("ttl must be a positive integer if specified");
        this.#F();
      }
      if (0 === this.#n && 0 === this.ttl && 0 === this.#a) throw new TypeError("At least one of max, maxSize, or ttl is required");
      if (!this.ttlAutopurge && !this.#n && !this.#a) {
        const e = "LRU_CACHE_UNBOUNDED";
        if ((e => !Kx.has(e))(e)) {
          Kx.add(e);
          Hx("TTL caching without ttlAutopurge, max, or maxSize can result in unbounded memory consumption.", "UnboundedCacheWarning", e, eB);
        }
      }
    }
    getRemainingTTL(e) {
      return this.#c.has(e) ? 1 / 0 : 0;
    }
    #F() {
      const e = new Qx(this.#n),
        n = new Qx(this.#n);
      this.#y = e, this.#h = n;
      const a = this.ttlAutopurge ? new Array(this.#n) : void 0;
      this.#N = a, this.#L = (s, o, t = this.#m.now()) => {
        if (n[s] = 0 !== o ? t : 0, e[s] = o, a?.[s] && (clearTimeout(a[s]), a[s] = void 0), 0 !== o && a) {
          const e = setTimeout(() => {
            this.#A(s) && this.#U(this.#T[s], "expire");
          }, o + 1);
          e.unref && e.unref(), a[s] = e;
        }
      }, this.#x = a => {
        n[a] = 0 !== e[a] ? this.#m.now() : 0;
      }, this.#B = (a, t) => {
        if (e[t]) {
          const r = e[t],
            i = n[t];
          if (!r || !i) return;
          a.ttl = r, a.start = i, a.now = s || o();
          const m = a.now - i;
          a.remainingTTL = r - m;
        }
      };
      let s = 0;
      const o = () => {
        const e = this.#m.now();
        if (this.ttlResolution > 0) {
          s = e;
          const n = setTimeout(() => s = 0, this.ttlResolution);
          n.unref && n.unref();
        }
        return e;
      };
      this.getRemainingTTL = a => {
        const t = this.#c.get(a);
        if (void 0 === t) return 0;
        const r = e[t],
          i = n[t];
        if (!r || !i) return 1 / 0;
        return r - ((s || o()) - i);
      }, this.#A = a => {
        const t = n[a],
          r = e[a];
        return !!r && !!t && (s || o()) - t > r;
      };
    }
    #x = () => {};
    #B = () => {};
    #L = () => {};
    #A = () => !1;
    #w() {
      const e = new Qx(this.#n);
      this.#d = 0, this.#v = e, this.#G = n => {
        this.#d -= e[n], e[n] = 0;
      }, this.#q = (e, n, a, s) => {
        if (this.#O(n)) return 0;
        if (!$x(a)) {
          if (!s) throw new TypeError("invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set.");
          if ("function" != typeof s) throw new TypeError("sizeCalculation must be a function");
          if (a = s(n, e), !$x(a)) throw new TypeError("sizeCalculation return invalid (expect positive integer)");
        }
        return a;
      }, this.#Y = (n, a, s) => {
        if (e[n] = a, this.#a) {
          const a = this.#a - e[n];
          for (; this.#d > a;) this.#V(!0);
        }
        this.#d += e[n], s && (s.entrySize = a, s.totalCalculatedSize = this.#d);
      };
    }
    #G = e => {};
    #Y = (e, n, a) => {};
    #q = (e, n, a, s) => {
      if (a || s) throw new TypeError("cannot set size without setting maxSize or maxEntrySize on cache");
      return 0;
    };
    *#D({
      allowStale: e = this.allowStale
    } = {}) {
      if (this.#l) for (let n = this.#g; this.#J(n) && (!e && this.#A(n) || (yield n), n !== this.#k);) n = this.#_[n];
    }
    *#P({
      allowStale: e = this.allowStale
    } = {}) {
      if (this.#l) for (let n = this.#k; this.#J(n) && (!e && this.#A(n) || (yield n), n !== this.#g);) n = this.#u[n];
    }
    #J(e) {
      return void 0 !== e && this.#c.get(this.#T[e]) === e;
    }
    *entries() {
      for (const e of this.#D()) void 0 === this.#p[e] || void 0 === this.#T[e] || this.#O(this.#p[e]) || (yield [this.#T[e], this.#p[e]]);
    }
    *rentries() {
      for (const e of this.#P()) void 0 === this.#p[e] || void 0 === this.#T[e] || this.#O(this.#p[e]) || (yield [this.#T[e], this.#p[e]]);
    }
    *keys() {
      for (const e of this.#D()) {
        const n = this.#T[e];
        void 0 === n || this.#O(this.#p[e]) || (yield n);
      }
    }
    *rkeys() {
      for (const e of this.#P()) {
        const n = this.#T[e];
        void 0 === n || this.#O(this.#p[e]) || (yield n);
      }
    }
    *values() {
      for (const e of this.#D()) {
        void 0 === this.#p[e] || this.#O(this.#p[e]) || (yield this.#p[e]);
      }
    }
    *rvalues() {
      for (const e of this.#P()) {
        void 0 === this.#p[e] || this.#O(this.#p[e]) || (yield this.#p[e]);
      }
    }
    [Symbol.iterator]() {
      return this.entries();
    }
    [Symbol.toStringTag] = "LRUCache";
    find(e, n = {}) {
      for (const a of this.#D()) {
        const s = this.#p[a],
          o = this.#O(s) ? s.__staleWhileFetching : s;
        if (void 0 !== o && e(o, this.#T[a], this)) return this.get(this.#T[a], n);
      }
    }
    forEach(e, n = this) {
      for (const a of this.#D()) {
        const s = this.#p[a],
          o = this.#O(s) ? s.__staleWhileFetching : s;
        void 0 !== o && e.call(n, o, this.#T[a], this);
      }
    }
    rforEach(e, n = this) {
      for (const a of this.#P()) {
        const s = this.#p[a],
          o = this.#O(s) ? s.__staleWhileFetching : s;
        void 0 !== o && e.call(n, o, this.#T[a], this);
      }
    }
    purgeStale() {
      let e = !1;
      for (const n of this.#P({
        allowStale: !0
      })) this.#A(n) && (this.#U(this.#T[n], "expire"), e = !0);
      return e;
    }
    info(e) {
      const n = this.#c.get(e);
      if (void 0 === n) return;
      const a = this.#p[n],
        s = this.#O(a) ? a.__staleWhileFetching : a;
      if (void 0 === s) return;
      const o = {
        value: s
      };
      if (this.#y && this.#h) {
        const e = this.#y[n],
          a = this.#h[n];
        if (e && a) {
          const n = e - (this.#m.now() - a);
          o.ttl = n, o.start = Date.now();
        }
      }
      return this.#v && (o.size = this.#v[n]), o;
    }
    dump() {
      const e = [];
      for (const n of this.#D({
        allowStale: !0
      })) {
        const a = this.#T[n],
          s = this.#p[n],
          o = this.#O(s) ? s.__staleWhileFetching : s;
        if (void 0 === o || void 0 === a) continue;
        const t = {
          value: o
        };
        if (this.#y && this.#h) {
          t.ttl = this.#y[n];
          const e = this.#m.now() - this.#h[n];
          t.start = Math.floor(Date.now() - e);
        }
        this.#v && (t.size = this.#v[n]), e.unshift([a, t]);
      }
      return e;
    }
    load(e) {
      this.clear();
      for (const [n, a] of e) {
        if (a.start) {
          const e = Date.now() - a.start;
          a.start = this.#m.now() - e;
        }
        this.set(n, a.value, a);
      }
    }
    set(e, n, a = {}) {
      if (void 0 === n) return this.delete(e), this;
      const {
        ttl: s = this.ttl,
        start: o,
        noDisposeOnSet: t = this.noDisposeOnSet,
        sizeCalculation: r = this.sizeCalculation,
        status: i
      } = a;
      let {
        noUpdateTTL: m = this.noUpdateTTL
      } = a;
      const l = this.#q(e, n, a.size || 0, r);
      if (this.maxEntrySize && l > this.maxEntrySize) return i && (i.set = "miss", i.maxEntrySizeExceeded = !0), this.#U(e, "set"), this;
      let d = 0 === this.#l ? void 0 : this.#c.get(e);
      if (void 0 === d) d = 0 === this.#l ? this.#g : 0 !== this.#f.length ? this.#f.pop() : this.#l === this.#n ? this.#V(!1) : this.#l, this.#T[d] = e, this.#p[d] = n, this.#c.set(e, d), this.#u[this.#g] = d, this.#_[d] = this.#g, this.#g = d, this.#l++, this.#Y(d, l, i), i && (i.set = "add"), m = !1, this.#C && this.#o?.(n, e, "add");else {
        this.#b(d);
        const a = this.#p[d];
        if (n !== a) {
          if (this.#I && this.#O(a)) {
            a.__abortController.abort(new Error("replaced"));
            const {
              __staleWhileFetching: n
            } = a;
            void 0 === n || t || (this.#S && this.#s?.(n, e, "set"), this.#R && this.#E?.push([n, e, "set"]));
          } else t || (this.#S && this.#s?.(a, e, "set"), this.#R && this.#E?.push([a, e, "set"]));
          if (this.#G(d), this.#Y(d, l, i), this.#p[d] = n, i) {
            i.set = "replace";
            const e = a && this.#O(a) ? a.__staleWhileFetching : a;
            void 0 !== e && (i.oldValue = e);
          }
        } else i && (i.set = "update");
        this.#C && this.onInsert?.(n, e, n === a ? "update" : "replace");
      }
      if (0 === s || this.#y || this.#F(), this.#y && (m || this.#L(d, s, o), i && this.#B(i, d)), !t && this.#R && this.#E) {
        const e = this.#E;
        let n;
        for (; n = e?.shift();) this.#t?.(...n);
      }
      return this;
    }
    pop() {
      try {
        for (; this.#l;) {
          const e = this.#p[this.#k];
          if (this.#V(!0), this.#O(e)) {
            if (e.__staleWhileFetching) return e.__staleWhileFetching;
          } else if (void 0 !== e) return e;
        }
      } finally {
        if (this.#R && this.#E) {
          const e = this.#E;
          let n;
          for (; n = e?.shift();) this.#t?.(...n);
        }
      }
    }
    #V(e) {
      const n = this.#k,
        a = this.#T[n],
        s = this.#p[n];
      return this.#I && this.#O(s) ? s.__abortController.abort(new Error("evicted")) : (this.#S || this.#R) && (this.#S && this.#s?.(s, a, "evict"), this.#R && this.#E?.push([s, a, "evict"])), this.#G(n), this.#N?.[n] && (clearTimeout(this.#N[n]), this.#N[n] = void 0), e && (this.#T[n] = void 0, this.#p[n] = void 0, this.#f.push(n)), 1 === this.#l ? (this.#k = this.#g = 0, this.#f.length = 0) : this.#k = this.#u[n], this.#c.delete(a), this.#l--, n;
    }
    has(e, n = {}) {
      const {
          updateAgeOnHas: a = this.updateAgeOnHas,
          status: s
        } = n,
        o = this.#c.get(e);
      if (void 0 !== o) {
        const e = this.#p[o];
        if (this.#O(e) && void 0 === e.__staleWhileFetching) return !1;
        if (!this.#A(o)) return a && this.#x(o), s && (s.has = "hit", this.#B(s, o)), !0;
        s && (s.has = "stale", this.#B(s, o));
      } else s && (s.has = "miss");
      return !1;
    }
    peek(e, n = {}) {
      const {
          allowStale: a = this.allowStale
        } = n,
        s = this.#c.get(e);
      if (void 0 === s || !a && this.#A(s)) return;
      const o = this.#p[s];
      return this.#O(o) ? o.__staleWhileFetching : o;
    }
    #M(e, n, a, s) {
      const o = void 0 === n ? void 0 : this.#p[n];
      if (this.#O(o)) return o;
      const t = new Wx(),
        {
          signal: r
        } = a;
      r?.addEventListener("abort", () => t.abort(r.reason), {
        signal: t.signal
      });
      const i = {
          signal: t.signal,
          options: a,
          context: s
        },
        m = (s, o = !1) => {
          const {
              aborted: r
            } = t.signal,
            m = a.ignoreFetchAbort && void 0 !== s,
            c = a.ignoreFetchAbort || !(!a.allowStaleOnFetchAbort || void 0 === s);
          if (a.status && (r && !o ? (a.status.fetchAborted = !0, a.status.fetchError = t.signal.reason, m && (a.status.fetchAbortIgnored = !0)) : a.status.fetchResolved = !0), r && !m && !o) return l(t.signal.reason, c);
          const T = d,
            p = this.#p[n];
          return (p === d || m && o && void 0 === p) && (void 0 === s ? void 0 !== T.__staleWhileFetching ? this.#p[n] = T.__staleWhileFetching : this.#U(e, "fetch") : (a.status && (a.status.fetchUpdated = !0), this.set(e, s, i.options))), s;
        },
        l = (s, o) => {
          const {
              aborted: r
            } = t.signal,
            i = r && a.allowStaleOnFetchAbort,
            m = i || a.allowStaleOnFetchRejection,
            l = m || a.noDeleteOnFetchRejection,
            c = d;
          if (this.#p[n] === d) {
            !l || !o && void 0 === c.__staleWhileFetching ? this.#U(e, "fetch") : i || (this.#p[n] = c.__staleWhileFetching);
          }
          if (m) return a.status && void 0 !== c.__staleWhileFetching && (a.status.returnedStale = !0), c.__staleWhileFetching;
          if (c.__returned === c) throw s;
        };
      a.status && (a.status.fetchDispatched = !0);
      const d = new Promise((n, s) => {
          const r = this.#r?.(e, o, i);
          r && r instanceof Promise && r.then(e => n(void 0 === e ? void 0 : e), s), t.signal.addEventListener("abort", () => {
            a.ignoreFetchAbort && !a.allowStaleOnFetchAbort || (n(void 0), a.allowStaleOnFetchAbort && (n = e => m(e, !0)));
          });
        }).then(m, e => (a.status && (a.status.fetchRejected = !0, a.status.fetchError = e), l(e, !1))),
        c = Object.assign(d, {
          __abortController: t,
          __staleWhileFetching: o,
          __returned: void 0
        });
      return void 0 === n ? (this.set(e, c, {
        ...i.options,
        status: void 0
      }), n = this.#c.get(e)) : this.#p[n] = c, c;
    }
    #O(e) {
      if (!this.#I) return !1;
      const n = e;
      return !!n && n instanceof Promise && n.hasOwnProperty("__staleWhileFetching") && n.__abortController instanceof Wx;
    }
    async fetch(e, n = {}) {
      const {
        allowStale: a = this.allowStale,
        updateAgeOnGet: s = this.updateAgeOnGet,
        noDeleteOnStaleGet: o = this.noDeleteOnStaleGet,
        ttl: t = this.ttl,
        noDisposeOnSet: r = this.noDisposeOnSet,
        size: i = 0,
        sizeCalculation: m = this.sizeCalculation,
        noUpdateTTL: l = this.noUpdateTTL,
        noDeleteOnFetchRejection: d = this.noDeleteOnFetchRejection,
        allowStaleOnFetchRejection: c = this.allowStaleOnFetchRejection,
        ignoreFetchAbort: T = this.ignoreFetchAbort,
        allowStaleOnFetchAbort: p = this.allowStaleOnFetchAbort,
        context: u,
        forceRefresh: _ = !1,
        status: k,
        signal: g
      } = n;
      if (!this.#I) return k && (k.fetch = "get"), this.get(e, {
        allowStale: a,
        updateAgeOnGet: s,
        noDeleteOnStaleGet: o,
        status: k
      });
      const f = {
        allowStale: a,
        updateAgeOnGet: s,
        noDeleteOnStaleGet: o,
        ttl: t,
        noDisposeOnSet: r,
        size: i,
        sizeCalculation: m,
        noUpdateTTL: l,
        noDeleteOnFetchRejection: d,
        allowStaleOnFetchRejection: c,
        allowStaleOnFetchAbort: p,
        ignoreFetchAbort: T,
        status: k,
        signal: g
      };
      let E = this.#c.get(e);
      if (void 0 === E) {
        k && (k.fetch = "miss");
        const n = this.#M(e, E, f, u);
        return n.__returned = n;
      }
      {
        const n = this.#p[E];
        if (this.#O(n)) {
          const e = a && void 0 !== n.__staleWhileFetching;
          return k && (k.fetch = "inflight", e && (k.returnedStale = !0)), e ? n.__staleWhileFetching : n.__returned = n;
        }
        const o = this.#A(E);
        if (!_ && !o) return k && (k.fetch = "hit"), this.#b(E), s && this.#x(E), k && this.#B(k, E), n;
        const t = this.#M(e, E, f, u),
          r = void 0 !== t.__staleWhileFetching && a;
        return k && (k.fetch = o ? "stale" : "refresh", r && o && (k.returnedStale = !0)), r ? t.__staleWhileFetching : t.__returned = t;
      }
    }
    async forceFetch(e, n = {}) {
      const a = await this.fetch(e, n);
      if (void 0 === a) throw new Error("fetch() returned undefined");
      return a;
    }
    memo(e, n = {}) {
      const a = this.#i;
      if (!a) throw new Error("no memoMethod provided to constructor");
      const {
          context: s,
          forceRefresh: o,
          ...t
        } = n,
        r = this.get(e, t);
      if (!o && void 0 !== r) return r;
      const i = a(e, r, {
        options: t,
        context: s
      });
      return this.set(e, i, t), i;
    }
    get(e, n = {}) {
      const {
          allowStale: a = this.allowStale,
          updateAgeOnGet: s = this.updateAgeOnGet,
          noDeleteOnStaleGet: o = this.noDeleteOnStaleGet,
          status: t
        } = n,
        r = this.#c.get(e);
      if (void 0 !== r) {
        const n = this.#p[r],
          i = this.#O(n);
        return t && this.#B(t, r), this.#A(r) ? (t && (t.get = "stale"), i ? (t && a && void 0 !== n.__staleWhileFetching && (t.returnedStale = !0), a ? n.__staleWhileFetching : void 0) : (o || this.#U(e, "expire"), t && a && (t.returnedStale = !0), a ? n : void 0)) : (t && (t.get = "hit"), i ? n.__staleWhileFetching : (this.#b(r), s && this.#x(r), n));
      }
      t && (t.get = "miss");
    }
    #K(e, n) {
      this.#_[n] = e, this.#u[e] = n;
    }
    #b(e) {
      e !== this.#g && (e === this.#k ? this.#k = this.#u[e] : this.#K(this.#_[e], this.#u[e]), this.#K(this.#g, e), this.#g = e);
    }
    delete(e) {
      return this.#U(e, "delete");
    }
    #U(e, n) {
      let a = !1;
      if (0 !== this.#l) {
        const s = this.#c.get(e);
        if (void 0 !== s) if (this.#N?.[s] && (clearTimeout(this.#N?.[s]), this.#N[s] = void 0), a = !0, 1 === this.#l) this.#j(n);else {
          this.#G(s);
          const a = this.#p[s];
          if (this.#O(a) ? a.__abortController.abort(new Error("deleted")) : (this.#S || this.#R) && (this.#S && this.#s?.(a, e, n), this.#R && this.#E?.push([a, e, n])), this.#c.delete(e), this.#T[s] = void 0, this.#p[s] = void 0, s === this.#g) this.#g = this.#_[s];else if (s === this.#k) this.#k = this.#u[s];else {
            const e = this.#_[s];
            this.#u[e] = this.#u[s];
            const n = this.#u[s];
            this.#_[n] = this.#_[s];
          }
          this.#l--, this.#f.push(s);
        }
      }
      if (this.#R && this.#E?.length) {
        const e = this.#E;
        let n;
        for (; n = e?.shift();) this.#t?.(...n);
      }
      return a;
    }
    clear() {
      return this.#j("delete");
    }
    #j(e) {
      for (const n of this.#P({
        allowStale: !0
      })) {
        const a = this.#p[n];
        if (this.#O(a)) a.__abortController.abort(new Error("deleted"));else {
          const s = this.#T[n];
          this.#S && this.#s?.(a, s, e), this.#R && this.#E?.push([a, s, e]);
        }
      }
      if (this.#c.clear(), this.#p.fill(void 0), this.#T.fill(void 0), this.#y && this.#h) {
        this.#y.fill(0), this.#h.fill(0);
        for (const e of this.#N ?? []) void 0 !== e && clearTimeout(e);
        this.#N?.fill(void 0);
      }
      if (this.#v && this.#v.fill(0), this.#k = 0, this.#g = 0, this.#f.length = 0, this.#d = 0, this.#l = 0, this.#R && this.#E) {
        const e = this.#E;
        let n;
        for (; n = e?.shift();) this.#t?.(...n);
      }
    }
  }
  function nB(e) {
    switch (e.case) {
      case "string":
        return {
          case: "contents",
          contents: e.value
        };
      case "null":
        return {
          case: "contents",
          contents: null
        };
      case "tooBig":
        return {
          case: "tooBig"
        };
      default:
        throw new Error(`Invalid cache value: ${e}`);
    }
  }
  class aB {
    constructor(e, n, a) {
      if (this.context = e, this.requestTracker = n, this.disposables = [], this.repositories = [], this.fileContentCache = new eB({
        maxSize: 104857600,
        sizeCalculation: e => "string" === e.case ? e.value.length + 1 : 1
      }), this.disposables.push(this.requestTracker.onDidFinishProcessingQueue(e => {
        this.fileContentCache.clear();
      })), a) {
        this.repositories = [...a.repositories];
        for (const e of this.repositories) this.subscribeToRepository(e);
        this.disposables.push(a.onDidOpenRepository(e => {
          this.repositories.some(n => n.rootUri.fsPath === e.rootUri.fsPath) || (this.repositories.push(e), this.subscribeToRepository(e));
        })), this.disposables.push(a.onDidCloseRepository(e => {
          this.repositories = this.repositories.filter(n => n.rootUri.fsPath !== e.rootUri.fsPath);
        }));
      }
    }
    track(e) {}
    isDoneTracking(e, n) {
      return e.numCommitsTracked >= n.numCommitsTracked;
    }
    subscribeToRepository(e) {
      this.disposables.push(e.onDidCommit(() => {
        this.handleCommit(e).catch(e => i.error("Failed to process commit", e));
      }));
    }
    async handleCommit(e) {
      const n = Date.now(),
        a = e.rootUri.fsPath,
        s = e.state.HEAD?.name || "",
        o = new Map(),
        t = await this.requestTracker.getConfig();
      for (const [e, r] of this.requestTracker.requestTrackingCache) {
        if (this.isDoneTracking(r, t)) continue;
        let m = !1;
        for (const e of r.deduplicatedGitInfos) if ("gitInfo" === e.info?.case && e.info.value && "object" == typeof e.info.value && "gitRoot" in e.info.value && "branch" in e.info.value && e.info.value.gitRoot === a && e.info.value.branch === s) {
          m = !0;
          break;
        }
        if (!m) continue;
        for (const e of r.deduplicatedGitInfos) if ("gitInfo" === e.info?.case && e.info.value && "object" == typeof e.info.value && "gitRoot" in e.info.value) {
          const n = e.info.value.gitRoot;
          if (o.has(n)) continue;
          const a = this.repositories.find(e => e.rootUri.fsPath === n);
          a && a.state.HEAD && o.set(n, {
            branch: a.state.HEAD.name || "",
            commitHash: a.state.HEAD.commit || ""
          });
        }
        const l = r.numCommitsTracked + 1;
        r.numCommitsTracked = l, await this.requestTracker.persistRequestMetadata(e);
        const d = new Map();
        for (const e of r.requestFiles) d.set(e.fsPath, Vx({
          gitRoot: "gitInfo" === e.gitInfo?.info?.case ? e.gitInfo.info.value.gitRoot : null,
          gitRootToHead: o
        }));
        await this.requestTracker.queueSnapshot({
          requestId: e,
          name: `commit-${l}`,
          readFile: async e => {
            const n = d.get(e);
            if ("gitInfo" === n?.info?.case) {
              const a = n.info.value.commitHash,
                s = n.info.value.gitRoot,
                o = Ux.relative(s, e),
                r = `${s}-${o}-${a}`,
                m = this.fileContentCache.get(r);
              if (m) return nB(m);
              try {
                if ((await xx.promises.stat(e)).size > t.tooBigFileSizeBytes) return this.fileContentCache.set(r, {
                  case: "tooBig"
                }), {
                  case: "tooBig"
                };
              } catch (e) {
                i.error("Failed to stat file", e);
              }
              const l = await (async () => {
                try {
                  const e = this.repositories.find(e => e.rootUri.fsPath === s);
                  if (!e) return {
                    case: "null"
                  };
                  const n = await e.show(a, o);
                  return null == n ? {
                    case: "null"
                  } : n.length > t.tooBigFileSizeBytes ? {
                    case: "tooBig"
                  } : {
                    case: "string",
                    value: n
                  };
                } catch (e) {
                  return {
                    case: "null"
                  };
                }
              })();
              return this.fileContentCache.set(r, l), nB(l);
            }
            return {
              case: "contents",
              contents: null
            };
          },
          gitInfos: d,
          snapshotDateUnixMilliseconds: n
        });
      }
    }
    dispose() {
      for (const e of this.disposables) e.dispose();
    }
  }
  const sB = require("node:fs");