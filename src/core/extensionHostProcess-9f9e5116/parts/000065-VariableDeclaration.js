var EBe = e => !IK.has(e),
  wvt = Symbol("type"),
  Ji = e => e && e === Math.floor(e) && e > 0 && Number.isFinite(e),
  MK = e => Ji(e) ? e <= 2 ** 8 ? Uint8Array : e <= 2 ** 16 ? Uint16Array : e <= 2 ** 32 ? Uint32Array : e <= Number.MAX_SAFE_INTEGER ? B1 : null : null,
  B1 = class extends Array {
    constructor(e) {
      super(e), this.fill(0);
    }
  },
  RBe = class Uv {
    static #e = !1;
    static create(n) {
      const a = MK(n);
      if (!a) return [];
      Uv.#e = !0;
      const r = new Uv(n, a);
      return Uv.#e = !1, r;
    }
    constructor(n, a) {
      if (!Uv.#e) throw new TypeError("instantiate Stack using Stack.create(n)");
      this.heap = new a(n), this.length = 0;
    }
    push(n) {
      this.heap[this.length++] = n;
    }
    pop() {
      return this.heap[--this.length];
    }
  },
  OK,
  PK,
  SBe = class W_e {
    constructor(n) {
      this.#P = () => {}, this.#I = () => {}, this.#L = () => {}, this.#h = () => !1, this.#b = W => {}, this.#D = (W, ee, re) => {}, this.#G = (W, ee, re, Se) => {
        if (re || Se) throw new TypeError("cannot set size without setting maxSize or maxEntrySize on cache");
        return 0;
      }, this[OK] = "LRUCache";
      const {
        max: a = 0,
        ttl: r,
        ttlResolution: s = 1,
        ttlAutopurge: o,
        updateAgeOnGet: i,
        updateAgeOnHas: l,
        allowStale: m,
        dispose: d,
        onInsert: u,
        disposeAfter: p,
        noDisposeOnSet: _,
        noUpdateTTL: g,
        maxSize: v = 0,
        maxEntrySize: R = 0,
        sizeCalculation: E,
        fetchMethod: S,
        memoMethod: C,
        noDeleteOnFetchRejection: I,
        noDeleteOnStaleGet: M,
        allowStaleOnFetchRejection: N,
        allowStaleOnFetchAbort: U,
        ignoreFetchAbort: B,
        perf: q
      } = n;
      if (q !== void 0 && typeof q?.now != "function") throw new TypeError("perf option must have a now() method if specified");
      if (this.#m = q ?? fBe, a !== 0 && !Ji(a)) throw new TypeError("max option must be a nonnegative integer");
      const H = a ? MK(a) : Array;
      if (!H) throw new Error(`invalid max value: ${a}`);
      if (this.#e = a, this.#a = v, this.maxEntrySize = R || this.#a, this.sizeCalculation = E, this.sizeCalculation) {
        if (!this.#a && !this.maxEntrySize) throw new TypeError("cannot set sizeCalculation without setting maxSize or maxEntrySize");
        if (typeof this.sizeCalculation != "function") throw new TypeError("sizeCalculation set to non-function");
      }
      if (C !== void 0 && typeof C != "function") throw new TypeError("memoMethod must be a function if defined");
      if (this.#p = C, S !== void 0 && typeof S != "function") throw new TypeError("fetchMethod must be a function if specified");
      if (this.#d = S, this.#O = !!S, this.#s = new Map(), this.#o = new Array(a).fill(void 0), this.#n = new Array(a).fill(void 0), this.#k = new H(a), this.#f = new H(a), this.#g = 0, this.#_ = 0, this.#R = RBe.create(a), this.#r = 0, this.#u = 0, typeof d == "function" && (this.#t = d), typeof u == "function" && (this.#i = u), typeof p == "function" ? (this.#l = p, this.#T = []) : (this.#l = void 0, this.#T = void 0), this.#C = !!this.#t, this.#w = !!this.#i, this.#v = !!this.#l, this.noDisposeOnSet = !!_, this.noUpdateTTL = !!g, this.noDeleteOnFetchRejection = !!I, this.allowStaleOnFetchRejection = !!N, this.allowStaleOnFetchAbort = !!U, this.ignoreFetchAbort = !!B, this.maxEntrySize !== 0) {
        if (this.#a !== 0 && !Ji(this.#a)) throw new TypeError("maxSize must be a positive integer if specified");
        if (!Ji(this.maxEntrySize)) throw new TypeError("maxEntrySize must be a positive integer if specified");
        this.#W();
      }
      if (this.allowStale = !!m, this.noDeleteOnStaleGet = !!M, this.updateAgeOnGet = !!i, this.updateAgeOnHas = !!l, this.ttlResolution = Ji(s) || s === 0 ? s : 1, this.ttlAutopurge = !!o, this.ttl = r || 0, this.ttl) {
        if (!Ji(this.ttl)) throw new TypeError("ttl must be a positive integer if specified");
        this.#F();
      }
      if (this.#e === 0 && this.ttl === 0 && this.#a === 0) throw new TypeError("At least one of max, maxSize, or ttl is required");
      if (!this.ttlAutopurge && !this.#e && !this.#a) {
        const W = "LRU_CACHE_UNBOUNDED";
        EBe(W) && (IK.add(W), AK("TTL caching without ttlAutopurge, max, or maxSize can result in unbounded memory consumption.", "UnboundedCacheWarning", W, W_e));
      }
    }
    #e;
    #a;
    #t;
    #i;
    #l;
    #d;
    #p;
    #m;
    get perf() {
      return this.#m;
    }
    #r;
    #u;
    #s;
    #o;
    #n;
    #k;
    #f;
    #g;
    #_;
    #R;
    #T;
    #S;
    #y;
    #E;
    #C;
    #O;
    #v;
    #w;
    static unsafeExposeInternals(n) {
      return {
        starts: n.#y,
        ttls: n.#E,
        sizes: n.#S,
        keyMap: n.#s,
        keyList: n.#o,
        valList: n.#n,
        next: n.#k,
        prev: n.#f,
        get head() {
          return n.#g;
        },
        get tail() {
          return n.#_;
        },
        free: n.#R,
        isBackgroundFetch: a => n.#c(a),
        backgroundFetch: (a, r, s, o) => n.#B(a, r, s, o),
        moveToTail: a => n.#U(a),
        indexes: a => n.#A(a),
        rindexes: a => n.#N(a),
        isStale: a => n.#h(a)
      };
    }
    get max() {
      return this.#e;
    }
    get maxSize() {
      return this.#a;
    }
    get calculatedSize() {
      return this.#u;
    }
    get size() {
      return this.#r;
    }
    get fetchMethod() {
      return this.#d;
    }
    get memoMethod() {
      return this.#p;
    }
    get dispose() {
      return this.#t;
    }
    get onInsert() {
      return this.#i;
    }
    get disposeAfter() {
      return this.#l;
    }
    getRemainingTTL(n) {
      return this.#s.has(n) ? 1 / 0 : 0;
    }
    #F() {
      const n = new B1(this.#e),
        a = new B1(this.#e);
      this.#E = n, this.#y = a, this.#L = (o, i, l = this.#m.now()) => {
        if (a[o] = i !== 0 ? l : 0, n[o] = i, i !== 0 && this.ttlAutopurge) {
          const m = setTimeout(() => {
            this.#h(o) && this.#M(this.#o[o], "expire");
          }, i + 1);
          m.unref && m.unref();
        }
      }, this.#P = o => {
        a[o] = n[o] !== 0 ? this.#m.now() : 0;
      }, this.#I = (o, i) => {
        if (n[i]) {
          const l = n[i],
            m = a[i];
          if (!l || !m) return;
          o.ttl = l, o.start = m, o.now = r || s();
          const d = o.now - m;
          o.remainingTTL = l - d;
        }
      };
      let r = 0;
      const s = () => {
        const o = this.#m.now();
        if (this.ttlResolution > 0) {
          r = o;
          const i = setTimeout(() => {
            r = 0;
          }, this.ttlResolution);
          i.unref && i.unref();
        }
        return o;
      };
      this.getRemainingTTL = o => {
        const i = this.#s.get(o);
        if (i === void 0) return 0;
        const l = n[i],
          m = a[i];
        if (!l || !m) return 1 / 0;
        const d = (r || s()) - m;
        return l - d;
      }, this.#h = o => {
        const i = a[o],
          l = n[o];
        return !!l && !!i && (r || s()) - i > l;
      };
    }
    #P;
    #I;
    #L;
    #h;
    #W() {
      const n = new B1(this.#e);
      this.#u = 0, this.#S = n, this.#b = a => {
        this.#u -= n[a], n[a] = 0;
      }, this.#G = (a, r, s, o) => {
        if (this.#c(r)) return 0;
        if (!Ji(s)) if (o) {
          if (typeof o != "function") throw new TypeError("sizeCalculation must be a function");
          if (s = o(r, a), !Ji(s)) throw new TypeError("sizeCalculation return invalid (expect positive integer)");
        } else throw new TypeError("invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set.");
        return s;
      }, this.#D = (a, r, s) => {
        if (n[a] = r, this.#a) {
          const o = this.#a - n[a];
          for (; this.#u > o;) this.#x(!0);
        }
        this.#u += n[a], s && (s.entrySize = r, s.totalCalculatedSize = this.#u);
      };
    }
    #b;
    #D;
    #G;
    *#A({
      allowStale: n = this.allowStale
    } = {}) {
      if (this.#r) for (let a = this.#_; !(!this.#q(a) || ((n || !this.#h(a)) && (yield a), a === this.#g));) a = this.#f[a];
    }
    *#N({
      allowStale: n = this.allowStale
    } = {}) {
      if (this.#r) for (let a = this.#g; !(!this.#q(a) || ((n || !this.#h(a)) && (yield a), a === this.#_));) a = this.#k[a];
    }
    #q(n) {
      return n !== void 0 && this.#s.get(this.#o[n]) === n;
    }
    *entries() {
      for (const n of this.#A()) this.#n[n] !== void 0 && this.#o[n] !== void 0 && !this.#c(this.#n[n]) && (yield [this.#o[n], this.#n[n]]);
    }
    *rentries() {
      for (const n of this.#N()) this.#n[n] !== void 0 && this.#o[n] !== void 0 && !this.#c(this.#n[n]) && (yield [this.#o[n], this.#n[n]]);
    }
    *keys() {
      for (const n of this.#A()) {
        const a = this.#o[n];
        a !== void 0 && !this.#c(this.#n[n]) && (yield a);
      }
    }
    *rkeys() {
      for (const n of this.#N()) {
        const a = this.#o[n];
        a !== void 0 && !this.#c(this.#n[n]) && (yield a);
      }
    }
    *values() {
      for (const n of this.#A()) this.#n[n] !== void 0 && !this.#c(this.#n[n]) && (yield this.#n[n]);
    }
    *rvalues() {
      for (const n of this.#N()) this.#n[n] !== void 0 && !this.#c(this.#n[n]) && (yield this.#n[n]);
    }
    [(PK = Symbol.iterator, OK = Symbol.toStringTag, PK)]() {
      return this.entries();
    }
    find(n, a = {}) {
      for (const r of this.#A()) {
        const s = this.#n[r],
          o = this.#c(s) ? s.__staleWhileFetching : s;
        if (o !== void 0 && n(o, this.#o[r], this)) return this.get(this.#o[r], a);
      }
    }
    forEach(n, a = this) {
      for (const r of this.#A()) {
        const s = this.#n[r],
          o = this.#c(s) ? s.__staleWhileFetching : s;
        o !== void 0 && n.call(a, o, this.#o[r], this);
      }
    }
    rforEach(n, a = this) {
      for (const r of this.#N()) {
        const s = this.#n[r],
          o = this.#c(s) ? s.__staleWhileFetching : s;
        o !== void 0 && n.call(a, o, this.#o[r], this);
      }
    }
    purgeStale() {
      let n = !1;
      for (const a of this.#N({
        allowStale: !0
      })) this.#h(a) && (this.#M(this.#o[a], "expire"), n = !0);
      return n;
    }
    info(n) {
      const a = this.#s.get(n);
      if (a === void 0) return;
      const r = this.#n[a],
        s = this.#c(r) ? r.__staleWhileFetching : r;
      if (s === void 0) return;
      const o = {
        value: s
      };
      if (this.#E && this.#y) {
        const i = this.#E[a],
          l = this.#y[a];
        if (i && l) {
          const m = i - (this.#m.now() - l);
          o.ttl = m, o.start = Date.now();
        }
      }
      return this.#S && (o.size = this.#S[a]), o;
    }
    dump() {
      const n = [];
      for (const a of this.#A({
        allowStale: !0
      })) {
        const r = this.#o[a],
          s = this.#n[a],
          o = this.#c(s) ? s.__staleWhileFetching : s;
        if (o === void 0 || r === void 0) continue;
        const i = {
          value: o
        };
        if (this.#E && this.#y) {
          i.ttl = this.#E[a];
          const l = this.#m.now() - this.#y[a];
          i.start = Math.floor(Date.now() - l);
        }
        this.#S && (i.size = this.#S[a]), n.unshift([r, i]);
      }
      return n;
    }
    load(n) {
      this.clear();
      for (const [a, r] of n) {
        if (r.start) {
          const s = Date.now() - r.start;
          r.start = this.#m.now() - s;
        }
        this.set(a, r.value, r);
      }
    }
    set(n, a, r = {}) {
      if (a === void 0) return this.delete(n), this;
      const {
        ttl: s = this.ttl,
        start: o,
        noDisposeOnSet: i = this.noDisposeOnSet,
        sizeCalculation: l = this.sizeCalculation,
        status: m
      } = r;
      let {
        noUpdateTTL: d = this.noUpdateTTL
      } = r;
      const u = this.#G(n, a, r.size || 0, l);
      if (this.maxEntrySize && u > this.maxEntrySize) return m && (m.set = "miss", m.maxEntrySizeExceeded = !0), this.#M(n, "set"), this;
      let p = this.#r === 0 ? void 0 : this.#s.get(n);
      if (p === void 0) p = this.#r === 0 ? this.#_ : this.#R.length !== 0 ? this.#R.pop() : this.#r === this.#e ? this.#x(!1) : this.#r, this.#o[p] = n, this.#n[p] = a, this.#s.set(n, p), this.#k[this.#_] = p, this.#f[p] = this.#_, this.#_ = p, this.#r++, this.#D(p, u, m), m && (m.set = "add"), d = !1, this.#w && this.#i?.(a, n, "add");else {
        this.#U(p);
        const _ = this.#n[p];
        if (a !== _) {
          if (this.#O && this.#c(_)) {
            _.__abortController.abort(new Error("replaced"));
            const {
              __staleWhileFetching: g
            } = _;
            g !== void 0 && !i && (this.#C && this.#t?.(g, n, "set"), this.#v && this.#T?.push([g, n, "set"]));
          } else i || (this.#C && this.#t?.(_, n, "set"), this.#v && this.#T?.push([_, n, "set"]));
          if (this.#b(p), this.#D(p, u, m), this.#n[p] = a, m) {
            m.set = "replace";
            const g = _ && this.#c(_) ? _.__staleWhileFetching : _;
            g !== void 0 && (m.oldValue = g);
          }
        } else m && (m.set = "update");
        this.#w && this.onInsert?.(a, n, a === _ ? "update" : "replace");
      }
      if (s !== 0 && !this.#E && this.#F(), this.#E && (d || this.#L(p, s, o), m && this.#I(m, p)), !i && this.#v && this.#T) {
        const _ = this.#T;
        let g;
        for (; g = _?.shift();) this.#l?.(...g);
      }
      return this;
    }
    pop() {
      try {
        for (; this.#r;) {
          const n = this.#n[this.#g];
          if (this.#x(!0), this.#c(n)) {
            if (n.__staleWhileFetching) return n.__staleWhileFetching;
          } else if (n !== void 0) return n;
        }
        return;
      } finally {
        if (this.#v && this.#T) {
          const n = this.#T;
          let a;
          for (; a = n?.shift();) this.#l?.(...a);
        }
      }
    }
    #x(n) {
      const a = this.#g,
        r = this.#o[a],
        s = this.#n[a];
      return this.#O && this.#c(s) ? s.__abortController.abort(new Error("evicted")) : (this.#C || this.#v) && (this.#C && this.#t?.(s, r, "evict"), this.#v && this.#T?.push([s, r, "evict"])), this.#b(a), n && (this.#o[a] = void 0, this.#n[a] = void 0, this.#R.push(a)), this.#r === 1 ? (this.#g = this.#_ = 0, this.#R.length = 0) : this.#g = this.#k[a], this.#s.delete(r), this.#r--, a;
    }
    has(n, a = {}) {
      const {
          updateAgeOnHas: r = this.updateAgeOnHas,
          status: s
        } = a,
        o = this.#s.get(n);
      if (o !== void 0) {
        const i = this.#n[o];
        if (this.#c(i) && i.__staleWhileFetching === void 0) return !1;
        if (this.#h(o)) s && (s.has = "stale", this.#I(s, o));else return r && this.#P(o), s && (s.has = "hit", this.#I(s, o)), !0;
      } else s && (s.has = "miss");
      return !1;
    }
    peek(n, a = {}) {
      const {
          allowStale: r = this.allowStale
        } = a,
        s = this.#s.get(n);
      if (s === void 0 || !r && this.#h(s)) return;
      const o = this.#n[s];
      return this.#c(o) ? o.__staleWhileFetching : o;
    }
    #B(n, a, r, s) {
      const o = a === void 0 ? void 0 : this.#n[a];
      if (this.#c(o)) return o;
      const i = new x1(),
        {
          signal: l
        } = r;
      l?.addEventListener("abort", () => i.abort(l.reason), {
        signal: i.signal
      });
      const m = {
          signal: i.signal,
          options: r,
          context: s
        },
        d = (R, E = !1) => {
          const {
              aborted: S
            } = i.signal,
            C = r.ignoreFetchAbort && R !== void 0;
          if (r.status && (S && !E ? (r.status.fetchAborted = !0, r.status.fetchError = i.signal.reason, C && (r.status.fetchAbortIgnored = !0)) : r.status.fetchResolved = !0), S && !C && !E) return p(i.signal.reason);
          const I = g,
            M = this.#n[a];
          return (M === g || C && E && M === void 0) && (R === void 0 ? I.__staleWhileFetching !== void 0 ? this.#n[a] = I.__staleWhileFetching : this.#M(n, "fetch") : (r.status && (r.status.fetchUpdated = !0), this.set(n, R, m.options))), R;
        },
        u = R => (r.status && (r.status.fetchRejected = !0, r.status.fetchError = R), p(R)),
        p = R => {
          const {
              aborted: E
            } = i.signal,
            S = E && r.allowStaleOnFetchAbort,
            C = S || r.allowStaleOnFetchRejection,
            I = C || r.noDeleteOnFetchRejection,
            M = g;
          if (this.#n[a] === g && (!I || M.__staleWhileFetching === void 0 ? this.#M(n, "fetch") : S || (this.#n[a] = M.__staleWhileFetching)), C) return r.status && M.__staleWhileFetching !== void 0 && (r.status.returnedStale = !0), M.__staleWhileFetching;
          if (M.__returned === M) throw R;
        },
        _ = (R, E) => {
          const S = this.#d?.(n, o, m);
          S && S instanceof Promise && S.then(C => R(C === void 0 ? void 0 : C), E), i.signal.addEventListener("abort", () => {
            (!r.ignoreFetchAbort || r.allowStaleOnFetchAbort) && (R(void 0), r.allowStaleOnFetchAbort && (R = C => d(C, !0)));
          });
        };
      r.status && (r.status.fetchDispatched = !0);
      const g = new Promise(_).then(d, u),
        v = Object.assign(g, {
          __abortController: i,
          __staleWhileFetching: o,
          __returned: void 0
        });
      return a === void 0 ? (this.set(n, v, {
        ...m.options,
        status: void 0
      }), a = this.#s.get(n)) : this.#n[a] = v, v;
    }
    #c(n) {
      if (!this.#O) return !1;
      const a = n;
      return !!a && a instanceof Promise && a.hasOwnProperty("__staleWhileFetching") && a.__abortController instanceof x1;
    }
    async fetch(n, a = {}) {
      const {
        allowStale: r = this.allowStale,
        updateAgeOnGet: s = this.updateAgeOnGet,
        noDeleteOnStaleGet: o = this.noDeleteOnStaleGet,
        ttl: i = this.ttl,
        noDisposeOnSet: l = this.noDisposeOnSet,
        size: m = 0,
        sizeCalculation: d = this.sizeCalculation,
        noUpdateTTL: u = this.noUpdateTTL,
        noDeleteOnFetchRejection: p = this.noDeleteOnFetchRejection,
        allowStaleOnFetchRejection: _ = this.allowStaleOnFetchRejection,
        ignoreFetchAbort: g = this.ignoreFetchAbort,
        allowStaleOnFetchAbort: v = this.allowStaleOnFetchAbort,
        context: R,
        forceRefresh: E = !1,
        status: S,
        signal: C
      } = a;
      if (!this.#O) return S && (S.fetch = "get"), this.get(n, {
        allowStale: r,
        updateAgeOnGet: s,
        noDeleteOnStaleGet: o,
        status: S
      });
      const I = {
          allowStale: r,
          updateAgeOnGet: s,
          noDeleteOnStaleGet: o,
          ttl: i,
          noDisposeOnSet: l,
          size: m,
          sizeCalculation: d,
          noUpdateTTL: u,
          noDeleteOnFetchRejection: p,
          allowStaleOnFetchRejection: _,
          allowStaleOnFetchAbort: v,
          ignoreFetchAbort: g,
          status: S,
          signal: C
        },
        M = this.#s.get(n);
      if (M === void 0) {
        S && (S.fetch = "miss");
        const N = this.#B(n, M, I, R);
        return N.__returned = N;
      } else {
        const N = this.#n[M];
        if (this.#c(N)) {
          const W = r && N.__staleWhileFetching !== void 0;
          return S && (S.fetch = "inflight", W && (S.returnedStale = !0)), W ? N.__staleWhileFetching : N.__returned = N;
        }
        const U = this.#h(M);
        if (!E && !U) return S && (S.fetch = "hit"), this.#U(M), s && this.#P(M), S && this.#I(S, M), N;
        const B = this.#B(n, M, I, R),
          H = B.__staleWhileFetching !== void 0 && r;
        return S && (S.fetch = U ? "stale" : "refresh", H && U && (S.returnedStale = !0)), H ? B.__staleWhileFetching : B.__returned = B;
      }
    }
    async forceFetch(n, a = {}) {
      const r = await this.fetch(n, a);
      if (r === void 0) throw new Error("fetch() returned undefined");
      return r;
    }
    memo(n, a = {}) {
      const r = this.#p;
      if (!r) throw new Error("no memoMethod provided to constructor");
      const {
          context: s,
          forceRefresh: o,
          ...i
        } = a,
        l = this.get(n, i);
      if (!o && l !== void 0) return l;
      const m = r(n, l, {
        options: i,
        context: s
      });
      return this.set(n, m, i), m;
    }
    get(n, a = {}) {
      const {
          allowStale: r = this.allowStale,
          updateAgeOnGet: s = this.updateAgeOnGet,
          noDeleteOnStaleGet: o = this.noDeleteOnStaleGet,
          status: i
        } = a,
        l = this.#s.get(n);
      if (l !== void 0) {
        const m = this.#n[l],
          d = this.#c(m);
        return i && this.#I(i, l), this.#h(l) ? (i && (i.get = "stale"), d ? (i && r && m.__staleWhileFetching !== void 0 && (i.returnedStale = !0), r ? m.__staleWhileFetching : void 0) : (o || this.#M(n, "expire"), i && r && (i.returnedStale = !0), r ? m : void 0)) : (i && (i.get = "hit"), d ? m.__staleWhileFetching : (this.#U(l), s && this.#P(l), m));
      } else i && (i.get = "miss");
    }
    #H(n, a) {
      this.#f[a] = n, this.#k[n] = a;
    }
    #U(n) {
      n !== this.#_ && (n === this.#g ? this.#g = this.#k[n] : this.#H(this.#f[n], this.#k[n]), this.#H(this.#_, n), this.#_ = n);
    }
    delete(n) {
      return this.#M(n, "delete");
    }
    #M(n, a) {
      let r = !1;
      if (this.#r !== 0) {
        const s = this.#s.get(n);
        if (s !== void 0) if (r = !0, this.#r === 1) this.#V(a);else {
          this.#b(s);
          const o = this.#n[s];
          if (this.#c(o) ? o.__abortController.abort(new Error("deleted")) : (this.#C || this.#v) && (this.#C && this.#t?.(o, n, a), this.#v && this.#T?.push([o, n, a])), this.#s.delete(n), this.#o[s] = void 0, this.#n[s] = void 0, s === this.#_) this.#_ = this.#f[s];else if (s === this.#g) this.#g = this.#k[s];else {
            const i = this.#f[s];
            this.#k[i] = this.#k[s];
            const l = this.#k[s];
            this.#f[l] = this.#f[s];
          }
          this.#r--, this.#R.push(s);
        }
      }
      if (this.#v && this.#T?.length) {
        const s = this.#T;
        let o;
        for (; o = s?.shift();) this.#l?.(...o);
      }
      return r;
    }
    clear() {
      this.#V("delete");
    }
    #V(n) {
      for (const a of this.#N({
        allowStale: !0
      })) {
        const r = this.#n[a];
        if (this.#c(r)) r.__abortController.abort(new Error("deleted"));else {
          const s = this.#o[a];
          this.#C && this.#t?.(r, s, n), this.#v && this.#T?.push([r, s, n]);
        }
      }
      if (this.#s.clear(), this.#n.fill(void 0), this.#o.fill(void 0), this.#E && this.#y && (this.#E.fill(0), this.#y.fill(0)), this.#S && this.#S.fill(0), this.#g = 0, this.#_ = 0, this.#R.length = 0, this.#u = 0, this.#r = 0, this.#v && this.#T) {
        const a = this.#T;
        let r;
        for (; r = a?.shift();) this.#l?.(...r);
      }
    }
  },
  yBe = typeof process < "u" && process.platform === "win32",
  F1 = new SBe({
    max: 512
  });
function bK(e) {
  try {
    return L1.statSync(e);
  } catch {
    return null;
  }
}
function G9(e, n) {
  if (e.match(/[\\/]/)) return e;
  const a = n ? `${e}\0${n.source}\0${n.flags}` : e,
    r = F1.get(a);
  if (r !== void 0) return r;
  const s = G1.join(".", e);
  if (bK(s)) return F1.set(a, s), s;
  const o = process.env.PATH.split(yBe ? ";" : ":");
  for (const i of o) {
    const l = G1.join(i, e);
    if (bK(l) && (!n || n.test(l))) return F1.set(a, l), l;
  }
  return F1.set(a, e), e;
}
function ps(e, n, a) {
  if (process.platform !== "win32") return {
    cmd: G9(e),
    args: n
  };
  if (!L1.existsSync(e)) {
    const r = [".exe", ".bat", ".cmd", ".ps1"],
      s = e.toLowerCase();
    if (r.some(o => s.endsWith(o))) {
      const o = G9(e, a);
      if (L1.existsSync(o)) return ps(o, n, a);
    }
    for (const o of r) {
      const i = G9(`${e}${o}`, a);
      if (L1.existsSync(i)) return ps(i, n, a);
    }
  }
  if (e.match(/\.ps1$/i)) return {
    cmd: G1.join(process.env.SYSTEMROOT, "System32", "WindowsPowerShell", "v1.0", "PowerShell.exe"),
    args: ["-ExecutionPolicy", "Unrestricted", "-NoLogo", "-NonInteractive", "-File", e].concat(n)
  };
  if (e.match(/\.(bat|cmd)$/i)) {
    const r = G1.join(process.env.SYSTEMROOT, "System32", "cmd.exe"),
      s = ["/C", e, ...n];
    return {
      cmd: r,
      args: s
    };
  }
  return e.match(/\.(js)$/i) ? {
    cmd: process.execPath,
    args: [e].concat(n)
  } : {
    cmd: e,
    args: n
  };
}
T();
var DK = class extends Error {
  constructor(e) {
    super(e), this.name = "WriteIterableClosedError";
  }
};
function xT() {
  const e = [],
    n = [];
  let a = !1,
    r,
    s = () => {},
    o = () => {};
  const i = () => {
    const u = new Promise((p, _) => {
      s = p, o = _;
    });
    return u.catch(() => {}), u;
  };
  let l = i();
  function m(u, p) {
    for (; e.length > 0;) {
      const _ = e.shift();
      p ? _.reject(p) : _.resolve(u);
    }
  }
  function d(u) {
    n.length = 0, o(u), l = Promise.reject(u), l.catch(() => {});
  }
  return {
    async write(u) {
      if (a) throw r ?? new DK("WritableIterable is closed");
      const p = e.shift();
      if (p) {
        if (p.resolve({
          done: !1,
          value: u
        }), e.length > 0) return;
      } else n.push(u);
      const _ = n.length + 1;
      for (let g = 0; g < _; g++) await l;
    },
    throw(u) {
      a || (a = !0, r = u, d(u), m({
        done: !0,
        value: void 0
      }, u));
    },
    close() {
      a || (a = !0, n.length = 0, s(), l = Promise.reject(new DK("WritableIterable is closed")), l.catch(() => {}), m({
        done: !0,
        value: void 0
      }));
    },
    [Symbol.asyncIterator]() {
      return {
        next() {
          s(), l = i();
          const u = n.shift();
          return u !== void 0 ? Promise.resolve({
            done: !1,
            value: u
          }) : a ? r ? Promise.reject(r) : Promise.resolve({
            done: !0,
            value: void 0
          }) : new Promise((p, _) => {
            e.push({
              resolve: p,
              reject: _
            });
          });
        },
        throw(u) {
          return a = !0, r = u, n.length = 0, d(u), m({
            done: !0,
            value: void 0
          }, u), Promise.resolve({
            done: !0,
            value: void 0
          });
        },
        return() {
          return a = !0, n.length = 0, s(), l = Promise.reject(new Error("Iterator was closed")), l.catch(() => {}), m({
            done: !0,
            value: void 0
          }), Promise.resolve({
            done: !0,
            value: void 0
          });
        }
      };
    }
  };
}
T();
import { writeFileSync as CBe } from "node:fs";
function IBe(e) {
  if (!(process.platform !== "linux" || e === void 0 || e <= 0)) try {
    CBe(`/proc/${e}/oom_score_adj`, "0");
  } catch {}
}
T();
var ABe = ["Desktop", "Documents", "Downloads", "Music", "Movies", "Pictures", "Library", ".Trash"],
  NBe = "/Volumes";
function UK(e) {
  const n = e.replace(/\/{2,}/g, "/");
  return n.length > 1 && n.endsWith("/") ? n.slice(0, -1) : n;
}
function MBe(e, n) {
  return e === n ? !1 : e.startsWith(n.endsWith("/") ? n : `${n}/`);
}
function OBe(e, n) {
  if (n.platform !== "darwin") return [];
  const a = UK(e),
    r = a.toLowerCase(),
    s = UK(n.homeDirectory),
    o = a === "/" ? 1 : a.split("/").length;
  return [...ABe.map(i => `${s}/${i}`), NBe].filter(i => MBe(i.toLowerCase(), r)).map(i => {
    const l = i.split("/").slice(o).join("/");
    return `${a === "/" ? "" : a}/${l}`;
  });
}
T();
import { catchError as PBe, defer as bBe, filter as DBe, firstValueFrom as wK, from as LK, lastValueFrom as UBe, map as GK, materialize as wBe, mergeAll as LBe, mergeMap as GBe, of as xBe, reduce as BBe, Subject as FBe, share as qBe } from "rxjs";
var HBe = class {
  constructor(e) {
    this.opQueue = new FBe(), this.nextOperation = 1;
    const {
      max: n = 4
    } = e ?? {};
    this.opResultStream = this.opQueue.pipe(LBe(n), qBe()), this.dispose = this.opResultStream.subscribe();
  }
  enqueue(e) {
    const n = this.nextOperation++,
      a = bBe(() => LK(e()).pipe(GK(s => ({
        id: n,
        result: s
      })), PBe(s => xBe({
        id: n,
        error: s
      })))),
      r = wK(this.opResultStream.pipe(DBe(s => s.id === n))).then(s => s.error ? Promise.reject(s.error) : Promise.resolve(s.result));
    return this.opQueue.next(a), r;
  }
  enqueueList(e, n) {
    return e.length === 0 ? Promise.resolve(new Map()) : wK(LK(e).pipe(GBe(a => this.enqueue(() => n(a)).then(r => ({
      key: a,
      value: r
    }))), BBe((a, r) => (a.set(r.key, r.value), a), new Map())));
  }
  close() {
    this.opQueue.complete();
    const e = UBe(this.opResultStream.pipe(wBe(), GK(() => {})));
    return this.dispose.unsubscribe(), e;
  }
};
T();
import { createHash as VBe } from "node:crypto";
import { readFileSync as WBe } from "node:fs";
import { tmpdir as KBe } from "node:os";
import q1 from "node:path";
import { PassThrough as $Be } from "node:stream";
var xK = "/cursor/stores",
  zBe = "/proc/self/mountinfo",
  YBe = "CURSOR_SPAWN_CWD_HOP",
  BK = "cursor-fuse-cwd",
  H1 = 79,
  BT = "cursor-fuse-cwd:cd",
  FK = Buffer.from(BT),
  x9 = 32;
function B9(e) {
  return Buffer.from(Buffer.concat(e));
}
var F9 = class {
    constructor() {
      this.held = Buffer.alloc(0), this.released = !1, this.seen = 0, this.prefix = Buffer.alloc(0);
    }
    get bytes() {
      return this.seen;
    }
    get stdoutPrefix() {
      return this.prefix;
    }
    get diverged() {
      return this.released;
    }
    note(e) {
      const n = Buffer.from(e);
      if (this.seen += n.length, this.prefix.length < x9) {
        const r = Math.min(n.length, x9 - this.prefix.length);
        this.prefix = B9([this.prefix, n.subarray(0, r)]);
      }
      if (this.released) return n;
      const a = B9([this.held, n]);
      if (a.length <= FK.length && FK.subarray(0, a.length).equals(a)) {
        this.held = a;
        return;
      }
      return this.released = !0, this.held = Buffer.alloc(0), a;
    }
    takeHeld() {
      if (this.held.length === 0) {
        this.released = !0;
        return;
      }
      const e = this.held;
      return this.held = Buffer.alloc(0), this.released = !0, e;
    }
  },
  qK = `cd "$1" || { printf %s '${BT}'; exit ${H1}; }; shift; exec "$@"`;
function jBe() {
  try {
    return WBe(zBe, "utf8");
  } catch {
    return;
  }
}
var XBe = jBe;
function JBe(e) {
  return e?.readMountinfo ?? XBe;
}
function QBe(e) {
  return e.replace(/\\([0-7]{3})/g, (n, a) => String.fromCharCode(Number.parseInt(a, 8)));
}
function ZBe(e) {
  return e === "/" ? "/" : e.replace(/\/+$/, "");
}
function eFe(e, n) {
  return n === "/" || e === n || e.startsWith(`${n}/`);
}
function nFe(e) {
  return e === "fuse" || e === "fuseblk" || e.startsWith("fuse.");
}
function aFe(e) {
  const n = [];
  for (const a of e.split(`
`)) {
    if (a.length === 0) continue;
    const r = a.split(" ");
    if (r.length < 10) continue;
    let s = -1;
    for (let l = 6; l < r.length; l++) if (r[l] === "-") {
      s = l;
      break;
    }
    const o = r[4],
      i = s === -1 ? void 0 : r[s + 1];
    o === void 0 || i === void 0 || i.length === 0 || n.push({
      mountPoint: ZBe(QBe(o)),
      fstype: i
    });
  }
  return n;
}
var HK, V1;
function tFe(e) {
  return HK === e && V1 !== void 0 || (HK = e, V1 = aFe(e)), V1;
}
function rFe(e, n) {
  let a;
  for (const r of n) eFe(e, r.mountPoint) && (a === void 0 || r.mountPoint.length >= a.mountPoint.length) && (a = r);
  return a;
}
function W1(e, n) {
  const a = JBe(n)();
  if (a === void 0) return !1;
  const r = rFe(q1.resolve(e), tFe(a));
  return r !== void 0 && nFe(r.fstype);
}
function K1(e) {
  const n = q1.resolve(e);
  return n === xK || n.startsWith(`${xK}/`);
}
function VK(e) {
  const n = e?.processCwd ?? process.cwd();
  return (e?.platform ?? process.platform) === "linux" && W1(n, e) ? e?.tmpdir ?? KBe() : n;
}
function sFe(e, n, a, r) {
  const s = r?.platform ?? process.platform,
    o = a?.cwd;
  if (s !== "linux" || o === void 0 || a?.shell || !W1(o, r)) return {
    command: e,
    args: [...n],
    options: a,
    hopped: !1
  };
  const i = q1.resolve(o),
    l = VK({
      processCwd: r?.processCwd,
      tmpdir: r?.tmpdir,
      platform: s,
      readMountinfo: r?.readMountinfo
    });
  return {
    command: "/bin/sh",
    args: ["-c", qK, BK, i, e, ...n],
    options: {
      ...a,
      cwd: l
    },
    hopped: !0,
    hopCwd: i
  };
}
function WK(e = process.env) {
  return e[YBe] === "1";
}
var oFe = "exec_daemon.spawn.cwd_hop",
  KK = "exec_daemon.spawn.cwd_hop_cd_failed";
function $K(e) {
  return {
    cwdKind: K1(e) ? "agent_store_fuse" : "fuse",
    cwdHash: VBe("sha256").update(e, "utf8").digest("hex").slice(0, 12)
  };
}
function zK(e, n = process.env) {
  return WK(n) && e !== void 0 && W1(e);
}
function YK(e) {
  return `working directory is not accessible: ${q1.resolve(e)}`;
}
function iFe(e) {
  return typeof e == "string" ? e === BT : Buffer.from(e).equals(Buffer.from(BT));
}
function $1(e) {
  return zK(e.cwd, e.env) && e.exitCode === H1 && e.stdoutBytes === BT.length && iFe(e.stdoutPrefix);
}
function q9(e) {
  const n = new Error(YK(e));
  return n.code = "ENOENT", n;
}
function lFe(e, n) {
  return e instanceof Error && e.code === "ENOENT" && e.message === YK(n);
}
function mFe(e) {
  if (e.stdout == null) return {
    bytes: 0,
    prefix: Buffer.alloc(0)
  };
  const n = typeof e.stdout == "string" ? Buffer.from(e.stdout) : B9([e.stdout]);
  return {
    bytes: n.length,
    prefix: n.subarray(0, x9)
  };
}
function cFe(e, n) {
  if (typeof e != "object" || e === null || !("status" in e)) return !1;
  const a = e,
    r = mFe(a);
  return $1({
    exitCode: typeof a.status == "number" ? a.status : null,
    stdoutBytes: r.bytes,
    stdoutPrefix: r.prefix,
    cwd: n
  });
}
function jK(e) {
  return typeof e == "object" && e !== null && "emit" in e && typeof e.emit == "function" && "on" in e && typeof e.on == "function" && "stdout" in e && "stdin" in e;
}
function dFe(e) {
  return typeof e == "object" && e !== null && "then" in e && typeof e.then == "function";
}
function uFe(e) {
  return typeof e == "object" && e !== null && !jK(e) && "onData" in e && typeof e.onData == "function" && "onExit" in e && typeof e.onExit == "function";
}
function pFe(e, n) {
  const a = new F9(),
    r = new $Be();
  let s = !1,
    o;
  const i = e.stdout,
    l = e.emit.bind(e),
    m = g => {
      if (g) a.takeHeld();else {
        const v = a.takeHeld();
        v !== void 0 && !r.writableEnded && r.write(v);
      }
      r.writableEnded || r.end();
    },
    d = g => {
      const v = g?.[0];
      return v === null || typeof v == "number" ? v : null;
    },
    u = g => $1({
      exitCode: d(g),
      stdoutBytes: a.bytes,
      stdoutPrefix: a.stdoutPrefix,
      cwd: n
    }),
    p = () => (s = !0, m(!0), l("error", q9(n))),
    _ = () => {
      o !== void 0 && d(o) === H1 && (l("exit", ...o), o = void 0);
    };
  i && (i.on("data", g => {
    if (s) return;
    const v = a.note(g);
    if (v !== void 0) {
      r.write(v), _();
      return;
    }
    u(o) && p();
  }), i.on("error", g => {
    r.destroy(g);
  }), Object.defineProperty(e, "stdout", {
    configurable: !0,
    enumerable: !0,
    get() {
      return r;
    }
  })), e.emit = (g, ...v) => s ? g === "exit" || g === "close" ? !1 : l(g, ...v) : g === "exit" ? (o = v, d(v) !== H1 ? l(g, ...v) : u(v) ? p() : a.diverged || i == null ? (o = void 0, l(g, ...v)) : !1) : g === "close" ? u(v) || u(o) ? p() : (m(!1), _(), l(g, ...v)) : l(g, ...v);
}
function _Fe(e, n) {
  const a = new F9(),
    r = [],
    s = e.onData.bind(e),
    o = e.onExit.bind(e);
  e.onData = i => (r.push(i), s(l => {
    const m = typeof l == "string" ? Buffer.from(l) : l,
      d = a.note(m);
    d !== void 0 && i(typeof l == "string" ? d.toString("utf8") : d);
  })), e.onExit = i => o(l => {
    const m = a.takeHeld();
    if ($1({
      exitCode: l.exitCode,
      stdoutBytes: a.bytes,
      stdoutPrefix: a.stdoutPrefix,
      cwd: n
    })) {
      i(l);
      return;
    }
    if (m !== void 0) for (const d of r) d(m);
    i(l);
  });
}