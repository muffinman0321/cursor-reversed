class YTe {
      #a;
      #n;
      #t;
      #s;
      #o;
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
      #d;
      #l;
      #p;
      #c;
      #u;
      #T;
      #_;
      #g;
      #k;
      #h;
      #f;
      #v;
      #E;
      #y;
      #S;
      #R;
      #N;
      #C;
      #I;
      static unsafeExposeInternals(e) {
        return {
          starts: e.#E,
          ttls: e.#y,
          autopurgeTimers: e.#S,
          sizes: e.#v,
          keyMap: e.#p,
          keyList: e.#c,
          valList: e.#u,
          next: e.#T,
          prev: e.#_,
          get head() {
            return e.#g;
          },
          get tail() {
            return e.#k;
          },
          free: e.#h,
          isBackgroundFetch: a => e.#b(a),
          backgroundFetch: (a, n, t, s) => e.#w(a, n, t, s),
          moveToTail: a => e.#A(a),
          indexes: a => e.#O(a),
          rindexes: a => e.#M(a),
          isStale: a => e.#P(a)
        };
      }
      get max() {
        return this.#a;
      }
      get maxSize() {
        return this.#n;
      }
      get calculatedSize() {
        return this.#l;
      }
      get size() {
        return this.#d;
      }
      get fetchMethod() {
        return this.#r;
      }
      get memoMethod() {
        return this.#i;
      }
      get dispose() {
        return this.#t;
      }
      get onInsert() {
        return this.#s;
      }
      get disposeAfter() {
        return this.#o;
      }
      constructor(e) {
        const {
          max: a = 0,
          ttl: n,
          ttlResolution: t = 1,
          ttlAutopurge: s,
          updateAgeOnGet: o,
          updateAgeOnHas: r,
          allowStale: i,
          dispose: m,
          onInsert: d,
          disposeAfter: l,
          noDisposeOnSet: p,
          noUpdateTTL: c,
          maxSize: u = 0,
          maxEntrySize: T = 0,
          sizeCalculation: _,
          fetchMethod: g,
          memoMethod: k,
          noDeleteOnFetchRejection: h,
          noDeleteOnStaleGet: f,
          allowStaleOnFetchRejection: v,
          allowStaleOnFetchAbort: E,
          ignoreFetchAbort: y,
          perf: S
        } = e;
        if (void 0 !== S && "function" != typeof S?.now) throw new TypeError("perf option must have a now() method if specified");
        if (this.#m = S ?? xTe, 0 !== a && !HTe(a)) throw new TypeError("max option must be a nonnegative integer");
        const R = a ? $Te(a) : Array;
        if (!R) throw new Error("invalid max value: " + a);
        if (this.#a = a, this.#n = u, this.maxEntrySize = T || this.#n, this.sizeCalculation = _, this.sizeCalculation) {
          if (!this.#n && !this.maxEntrySize) throw new TypeError("cannot set sizeCalculation without setting maxSize or maxEntrySize");
          if ("function" != typeof this.sizeCalculation) throw new TypeError("sizeCalculation set to non-function");
        }
        if (void 0 !== k && "function" != typeof k) throw new TypeError("memoMethod must be a function if defined");
        if (this.#i = k, void 0 !== g && "function" != typeof g) throw new TypeError("fetchMethod must be a function if specified");
        if (this.#r = g, this.#N = !!g, this.#p = new Map(), this.#c = new Array(a).fill(void 0), this.#u = new Array(a).fill(void 0), this.#T = new R(a), this.#_ = new R(a), this.#g = 0, this.#k = 0, this.#h = jTe.create(a), this.#d = 0, this.#l = 0, "function" == typeof m && (this.#t = m), "function" == typeof d && (this.#s = d), "function" == typeof l ? (this.#o = l, this.#f = []) : (this.#o = void 0, this.#f = void 0), this.#R = !!this.#t, this.#I = !!this.#s, this.#C = !!this.#o, this.noDisposeOnSet = !!p, this.noUpdateTTL = !!c, this.noDeleteOnFetchRejection = !!h, this.allowStaleOnFetchRejection = !!v, this.allowStaleOnFetchAbort = !!E, this.ignoreFetchAbort = !!y, 0 !== this.maxEntrySize) {
          if (0 !== this.#n && !HTe(this.#n)) throw new TypeError("maxSize must be a positive integer if specified");
          if (!HTe(this.maxEntrySize)) throw new TypeError("maxEntrySize must be a positive integer if specified");
          this.#D();
        }
        if (this.allowStale = !!i, this.noDeleteOnStaleGet = !!f, this.updateAgeOnGet = !!o, this.updateAgeOnHas = !!r, this.ttlResolution = HTe(t) || 0 === t ? t : 1, this.ttlAutopurge = !!s, this.ttl = n || 0, this.ttl) {
          if (!HTe(this.ttl)) throw new TypeError("ttl must be a positive integer if specified");
          this.#U();
        }
        if (0 === this.#a && 0 === this.ttl && 0 === this.#n) throw new TypeError("At least one of max, maxSize, or ttl is required");
        if (!this.ttlAutopurge && !this.#a && !this.#n) {
          const e = "LRU_CACHE_UNBOUNDED";
          if ((e => !GTe.has(e))(e)) {
            GTe.add(e);
            qTe("TTL caching without ttlAutopurge, max, or maxSize can result in unbounded memory consumption.", "UnboundedCacheWarning", e, YTe);
          }
        }
      }
      getRemainingTTL(e) {
        return this.#p.has(e) ? 1 / 0 : 0;
      }
      #U() {
        const e = new KTe(this.#a),
          a = new KTe(this.#a);
        this.#y = e, this.#E = a;
        const n = this.ttlAutopurge ? new Array(this.#a) : void 0;
        this.#S = n, this.#F = (t, s, o = this.#m.now()) => {
          if (a[t] = 0 !== s ? o : 0, e[t] = s, n?.[t] && (clearTimeout(n[t]), n[t] = void 0), 0 !== s && n) {
            const e = setTimeout(() => {
              this.#P(t) && this.#L(this.#c[t], "expire");
            }, s + 1);
            e.unref && e.unref(), n[t] = e;
          }
        }, this.#x = n => {
          a[n] = 0 !== e[n] ? this.#m.now() : 0;
        }, this.#G = (n, o) => {
          if (e[o]) {
            const r = e[o],
              i = a[o];
            if (!r || !i) return;
            n.ttl = r, n.start = i, n.now = t || s();
            const m = n.now - i;
            n.remainingTTL = r - m;
          }
        };
        let t = 0;
        const s = () => {
          const e = this.#m.now();
          if (this.ttlResolution > 0) {
            t = e;
            const a = setTimeout(() => t = 0, this.ttlResolution);
            a.unref && a.unref();
          }
          return e;
        };
        this.getRemainingTTL = n => {
          const o = this.#p.get(n);
          if (void 0 === o) return 0;
          const r = e[o],
            i = a[o];
          if (!r || !i) return 1 / 0;
          return r - ((t || s()) - i);
        }, this.#P = n => {
          const o = a[n],
            r = e[n];
          return !!r && !!o && (t || s()) - o > r;
        };
      }
      #x = () => {};
      #G = () => {};
      #F = () => {};
      #P = () => !1;
      #D() {
        const e = new KTe(this.#a);
        this.#l = 0, this.#v = e, this.#B = a => {
          this.#l -= e[a], e[a] = 0;
        }, this.#q = (e, a, n, t) => {
          if (this.#b(a)) return 0;
          if (!HTe(n)) {
            if (!t) throw new TypeError("invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set.");
            if ("function" != typeof t) throw new TypeError("sizeCalculation must be a function");
            if (n = t(a, e), !HTe(n)) throw new TypeError("sizeCalculation return invalid (expect positive integer)");
          }
          return n;
        }, this.#V = (a, n, t) => {
          if (e[a] = n, this.#n) {
            const n = this.#n - e[a];
            for (; this.#l > n;) this.#W(!0);
          }
          this.#l += e[a], t && (t.entrySize = n, t.totalCalculatedSize = this.#l);
        };
      }
      #B = e => {};
      #V = (e, a, n) => {};
      #q = (e, a, n, t) => {
        if (n || t) throw new TypeError("cannot set size without setting maxSize or maxEntrySize on cache");
        return 0;
      };
      *#O({
        allowStale: e = this.allowStale
      } = {}) {
        if (this.#d) for (let a = this.#k; this.#H(a) && (!e && this.#P(a) || (yield a), a !== this.#g);) a = this.#_[a];
      }
      *#M({
        allowStale: e = this.allowStale
      } = {}) {
        if (this.#d) for (let a = this.#g; this.#H(a) && (!e && this.#P(a) || (yield a), a !== this.#k);) a = this.#T[a];
      }
      #H(e) {
        return void 0 !== e && this.#p.get(this.#c[e]) === e;
      }
      *entries() {
        for (const e of this.#O()) void 0 === this.#u[e] || void 0 === this.#c[e] || this.#b(this.#u[e]) || (yield [this.#c[e], this.#u[e]]);
      }
      *rentries() {
        for (const e of this.#M()) void 0 === this.#u[e] || void 0 === this.#c[e] || this.#b(this.#u[e]) || (yield [this.#c[e], this.#u[e]]);
      }
      *keys() {
        for (const e of this.#O()) {
          const a = this.#c[e];
          void 0 === a || this.#b(this.#u[e]) || (yield a);
        }
      }
      *rkeys() {
        for (const e of this.#M()) {
          const a = this.#c[e];
          void 0 === a || this.#b(this.#u[e]) || (yield a);
        }
      }
      *values() {
        for (const e of this.#O()) {
          void 0 === this.#u[e] || this.#b(this.#u[e]) || (yield this.#u[e]);
        }
      }
      *rvalues() {
        for (const e of this.#M()) {
          void 0 === this.#u[e] || this.#b(this.#u[e]) || (yield this.#u[e]);
        }
      }
      [Symbol.iterator]() {
        return this.entries();
      }
      [Symbol.toStringTag] = "LRUCache";
      find(e, a = {}) {
        for (const n of this.#O()) {
          const t = this.#u[n],
            s = this.#b(t) ? t.__staleWhileFetching : t;
          if (void 0 !== s && e(s, this.#c[n], this)) return this.get(this.#c[n], a);
        }
      }
      forEach(e, a = this) {
        for (const n of this.#O()) {
          const t = this.#u[n],
            s = this.#b(t) ? t.__staleWhileFetching : t;
          void 0 !== s && e.call(a, s, this.#c[n], this);
        }
      }
      rforEach(e, a = this) {
        for (const n of this.#M()) {
          const t = this.#u[n],
            s = this.#b(t) ? t.__staleWhileFetching : t;
          void 0 !== s && e.call(a, s, this.#c[n], this);
        }
      }
      purgeStale() {
        let e = !1;
        for (const a of this.#M({
          allowStale: !0
        })) this.#P(a) && (this.#L(this.#c[a], "expire"), e = !0);
        return e;
      }
      info(e) {
        const a = this.#p.get(e);
        if (void 0 === a) return;
        const n = this.#u[a],
          t = this.#b(n) ? n.__staleWhileFetching : n;
        if (void 0 === t) return;
        const s = {
          value: t
        };
        if (this.#y && this.#E) {
          const e = this.#y[a],
            n = this.#E[a];
          if (e && n) {
            const a = e - (this.#m.now() - n);
            s.ttl = a, s.start = Date.now();
          }
        }
        return this.#v && (s.size = this.#v[a]), s;
      }
      dump() {
        const e = [];
        for (const a of this.#O({
          allowStale: !0
        })) {
          const n = this.#c[a],
            t = this.#u[a],
            s = this.#b(t) ? t.__staleWhileFetching : t;
          if (void 0 === s || void 0 === n) continue;
          const o = {
            value: s
          };
          if (this.#y && this.#E) {
            o.ttl = this.#y[a];
            const e = this.#m.now() - this.#E[a];
            o.start = Math.floor(Date.now() - e);
          }
          this.#v && (o.size = this.#v[a]), e.unshift([n, o]);
        }
        return e;
      }
      load(e) {
        this.clear();
        for (const [a, n] of e) {
          if (n.start) {
            const e = Date.now() - n.start;
            n.start = this.#m.now() - e;
          }
          this.set(a, n.value, n);
        }
      }
      set(e, a, n = {}) {
        if (void 0 === a) return this.delete(e), this;
        const {
          ttl: t = this.ttl,
          start: s,
          noDisposeOnSet: o = this.noDisposeOnSet,
          sizeCalculation: r = this.sizeCalculation,
          status: i
        } = n;
        let {
          noUpdateTTL: m = this.noUpdateTTL
        } = n;
        const d = this.#q(e, a, n.size || 0, r);
        if (this.maxEntrySize && d > this.maxEntrySize) return i && (i.set = "miss", i.maxEntrySizeExceeded = !0), this.#L(e, "set"), this;
        let l = 0 === this.#d ? void 0 : this.#p.get(e);
        if (void 0 === l) l = 0 === this.#d ? this.#k : 0 !== this.#h.length ? this.#h.pop() : this.#d === this.#a ? this.#W(!1) : this.#d, this.#c[l] = e, this.#u[l] = a, this.#p.set(e, l), this.#T[this.#k] = l, this.#_[l] = this.#k, this.#k = l, this.#d++, this.#V(l, d, i), i && (i.set = "add"), m = !1, this.#I && this.#s?.(a, e, "add");else {
          this.#A(l);
          const n = this.#u[l];
          if (a !== n) {
            if (this.#N && this.#b(n)) {
              n.__abortController.abort(new Error("replaced"));
              const {
                __staleWhileFetching: a
              } = n;
              void 0 === a || o || (this.#R && this.#t?.(a, e, "set"), this.#C && this.#f?.push([a, e, "set"]));
            } else o || (this.#R && this.#t?.(n, e, "set"), this.#C && this.#f?.push([n, e, "set"]));
            if (this.#B(l), this.#V(l, d, i), this.#u[l] = a, i) {
              i.set = "replace";
              const e = n && this.#b(n) ? n.__staleWhileFetching : n;
              void 0 !== e && (i.oldValue = e);
            }
          } else i && (i.set = "update");
          this.#I && this.onInsert?.(a, e, a === n ? "update" : "replace");
        }
        if (0 === t || this.#y || this.#U(), this.#y && (m || this.#F(l, t, s), i && this.#G(i, l)), !o && this.#C && this.#f) {
          const e = this.#f;
          let a;
          for (; a = e?.shift();) this.#o?.(...a);
        }
        return this;
      }
      pop() {
        try {
          for (; this.#d;) {
            const e = this.#u[this.#g];
            if (this.#W(!0), this.#b(e)) {
              if (e.__staleWhileFetching) return e.__staleWhileFetching;
            } else if (void 0 !== e) return e;
          }
        } finally {
          if (this.#C && this.#f) {
            const e = this.#f;
            let a;
            for (; a = e?.shift();) this.#o?.(...a);
          }
        }
      }
      #W(e) {
        const a = this.#g,
          n = this.#c[a],
          t = this.#u[a];
        return this.#N && this.#b(t) ? t.__abortController.abort(new Error("evicted")) : (this.#R || this.#C) && (this.#R && this.#t?.(t, n, "evict"), this.#C && this.#f?.push([t, n, "evict"])), this.#B(a), this.#S?.[a] && (clearTimeout(this.#S[a]), this.#S[a] = void 0), e && (this.#c[a] = void 0, this.#u[a] = void 0, this.#h.push(a)), 1 === this.#d ? (this.#g = this.#k = 0, this.#h.length = 0) : this.#g = this.#T[a], this.#p.delete(n), this.#d--, a;
      }
      has(e, a = {}) {
        const {
            updateAgeOnHas: n = this.updateAgeOnHas,
            status: t
          } = a,
          s = this.#p.get(e);
        if (void 0 !== s) {
          const e = this.#u[s];
          if (this.#b(e) && void 0 === e.__staleWhileFetching) return !1;
          if (!this.#P(s)) return n && this.#x(s), t && (t.has = "hit", this.#G(t, s)), !0;
          t && (t.has = "stale", this.#G(t, s));
        } else t && (t.has = "miss");
        return !1;
      }
      peek(e, a = {}) {
        const {
            allowStale: n = this.allowStale
          } = a,
          t = this.#p.get(e);
        if (void 0 === t || !n && this.#P(t)) return;
        const s = this.#u[t];
        return this.#b(s) ? s.__staleWhileFetching : s;
      }
      #w(e, a, n, t) {
        const s = void 0 === a ? void 0 : this.#u[a];
        if (this.#b(s)) return s;
        const o = new VTe(),
          {
            signal: r
          } = n;
        r?.addEventListener("abort", () => o.abort(r.reason), {
          signal: o.signal
        });
        const i = {
            signal: o.signal,
            options: n,
            context: t
          },
          m = (t, s = !1) => {
            const {
                aborted: r
              } = o.signal,
              m = n.ignoreFetchAbort && void 0 !== t,
              p = n.ignoreFetchAbort || !(!n.allowStaleOnFetchAbort || void 0 === t);
            if (n.status && (r && !s ? (n.status.fetchAborted = !0, n.status.fetchError = o.signal.reason, m && (n.status.fetchAbortIgnored = !0)) : n.status.fetchResolved = !0), r && !m && !s) return d(o.signal.reason, p);
            const c = l,
              u = this.#u[a];
            return (u === l || m && s && void 0 === u) && (void 0 === t ? void 0 !== c.__staleWhileFetching ? this.#u[a] = c.__staleWhileFetching : this.#L(e, "fetch") : (n.status && (n.status.fetchUpdated = !0), this.set(e, t, i.options))), t;
          },
          d = (t, s) => {
            const {
                aborted: r
              } = o.signal,
              i = r && n.allowStaleOnFetchAbort,
              m = i || n.allowStaleOnFetchRejection,
              d = m || n.noDeleteOnFetchRejection,
              p = l;
            if (this.#u[a] === l) {
              !d || !s && void 0 === p.__staleWhileFetching ? this.#L(e, "fetch") : i || (this.#u[a] = p.__staleWhileFetching);
            }
            if (m) return n.status && void 0 !== p.__staleWhileFetching && (n.status.returnedStale = !0), p.__staleWhileFetching;
            if (p.__returned === p) throw t;
          };
        n.status && (n.status.fetchDispatched = !0);
        const l = new Promise((a, t) => {
            const r = this.#r?.(e, s, i);
            r && r instanceof Promise && r.then(e => a(void 0 === e ? void 0 : e), t), o.signal.addEventListener("abort", () => {
              n.ignoreFetchAbort && !n.allowStaleOnFetchAbort || (a(void 0), n.allowStaleOnFetchAbort && (a = e => m(e, !0)));
            });
          }).then(m, e => (n.status && (n.status.fetchRejected = !0, n.status.fetchError = e), d(e, !1))),
          p = Object.assign(l, {
            __abortController: o,
            __staleWhileFetching: s,
            __returned: void 0
          });
        return void 0 === a ? (this.set(e, p, {
          ...i.options,
          status: void 0
        }), a = this.#p.get(e)) : this.#u[a] = p, p;
      }
      #b(e) {
        if (!this.#N) return !1;
        const a = e;
        return !!a && a instanceof Promise && a.hasOwnProperty("__staleWhileFetching") && a.__abortController instanceof VTe;
      }
      async fetch(e, a = {}) {
        const {
          allowStale: n = this.allowStale,
          updateAgeOnGet: t = this.updateAgeOnGet,
          noDeleteOnStaleGet: s = this.noDeleteOnStaleGet,
          ttl: o = this.ttl,
          noDisposeOnSet: r = this.noDisposeOnSet,
          size: i = 0,
          sizeCalculation: m = this.sizeCalculation,
          noUpdateTTL: d = this.noUpdateTTL,
          noDeleteOnFetchRejection: l = this.noDeleteOnFetchRejection,
          allowStaleOnFetchRejection: p = this.allowStaleOnFetchRejection,
          ignoreFetchAbort: c = this.ignoreFetchAbort,
          allowStaleOnFetchAbort: u = this.allowStaleOnFetchAbort,
          context: T,
          forceRefresh: _ = !1,
          status: g,
          signal: k
        } = a;
        if (!this.#N) return g && (g.fetch = "get"), this.get(e, {
          allowStale: n,
          updateAgeOnGet: t,
          noDeleteOnStaleGet: s,
          status: g
        });
        const h = {
          allowStale: n,
          updateAgeOnGet: t,
          noDeleteOnStaleGet: s,
          ttl: o,
          noDisposeOnSet: r,
          size: i,
          sizeCalculation: m,
          noUpdateTTL: d,
          noDeleteOnFetchRejection: l,
          allowStaleOnFetchRejection: p,
          allowStaleOnFetchAbort: u,
          ignoreFetchAbort: c,
          status: g,
          signal: k
        };
        let f = this.#p.get(e);
        if (void 0 === f) {
          g && (g.fetch = "miss");
          const a = this.#w(e, f, h, T);
          return a.__returned = a;
        }
        {
          const a = this.#u[f];
          if (this.#b(a)) {
            const e = n && void 0 !== a.__staleWhileFetching;
            return g && (g.fetch = "inflight", e && (g.returnedStale = !0)), e ? a.__staleWhileFetching : a.__returned = a;
          }
          const s = this.#P(f);
          if (!_ && !s) return g && (g.fetch = "hit"), this.#A(f), t && this.#x(f), g && this.#G(g, f), a;
          const o = this.#w(e, f, h, T),
            r = void 0 !== o.__staleWhileFetching && n;
          return g && (g.fetch = s ? "stale" : "refresh", r && s && (g.returnedStale = !0)), r ? o.__staleWhileFetching : o.__returned = o;
        }
      }
      async forceFetch(e, a = {}) {
        const n = await this.fetch(e, a);
        if (void 0 === n) throw new Error("fetch() returned undefined");
        return n;
      }
      memo(e, a = {}) {
        const n = this.#i;
        if (!n) throw new Error("no memoMethod provided to constructor");
        const {
            context: t,
            forceRefresh: s,
            ...o
          } = a,
          r = this.get(e, o);
        if (!s && void 0 !== r) return r;
        const i = n(e, r, {
          options: o,
          context: t
        });
        return this.set(e, i, o), i;
      }
      get(e, a = {}) {
        const {
            allowStale: n = this.allowStale,
            updateAgeOnGet: t = this.updateAgeOnGet,
            noDeleteOnStaleGet: s = this.noDeleteOnStaleGet,
            status: o
          } = a,
          r = this.#p.get(e);
        if (void 0 !== r) {
          const a = this.#u[r],
            i = this.#b(a);
          return o && this.#G(o, r), this.#P(r) ? (o && (o.get = "stale"), i ? (o && n && void 0 !== a.__staleWhileFetching && (o.returnedStale = !0), n ? a.__staleWhileFetching : void 0) : (s || this.#L(e, "expire"), o && n && (o.returnedStale = !0), n ? a : void 0)) : (o && (o.get = "hit"), i ? a.__staleWhileFetching : (this.#A(r), t && this.#x(r), a));
        }
        o && (o.get = "miss");
      }
      #$(e, a) {
        this.#_[a] = e, this.#T[e] = a;
      }
      #A(e) {
        e !== this.#k && (e === this.#g ? this.#g = this.#T[e] : this.#$(this.#_[e], this.#T[e]), this.#$(this.#k, e), this.#k = e);
      }
      delete(e) {
        return this.#L(e, "delete");
      }
      #L(e, a) {
        let n = !1;
        if (0 !== this.#d) {
          const t = this.#p.get(e);
          if (void 0 !== t) if (this.#S?.[t] && (clearTimeout(this.#S?.[t]), this.#S[t] = void 0), n = !0, 1 === this.#d) this.#K(a);else {
            this.#B(t);
            const n = this.#u[t];
            if (this.#b(n) ? n.__abortController.abort(new Error("deleted")) : (this.#R || this.#C) && (this.#R && this.#t?.(n, e, a), this.#C && this.#f?.push([n, e, a])), this.#p.delete(e), this.#c[t] = void 0, this.#u[t] = void 0, t === this.#k) this.#k = this.#_[t];else if (t === this.#g) this.#g = this.#T[t];else {
              const e = this.#_[t];
              this.#T[e] = this.#T[t];
              const a = this.#T[t];
              this.#_[a] = this.#_[t];
            }
            this.#d--, this.#h.push(t);
          }
        }
        if (this.#C && this.#f?.length) {
          const e = this.#f;
          let a;
          for (; a = e?.shift();) this.#o?.(...a);
        }
        return n;
      }
      clear() {
        return this.#K("delete");
      }
      #K(e) {
        for (const a of this.#M({
          allowStale: !0
        })) {
          const n = this.#u[a];
          if (this.#b(n)) n.__abortController.abort(new Error("deleted"));else {
            const t = this.#c[a];
            this.#R && this.#t?.(n, t, e), this.#C && this.#f?.push([n, t, e]);
          }
        }
        if (this.#p.clear(), this.#u.fill(void 0), this.#c.fill(void 0), this.#y && this.#E) {
          this.#y.fill(0), this.#E.fill(0);
          for (const e of this.#S ?? []) void 0 !== e && clearTimeout(e);
          this.#S?.fill(void 0);
        }
        if (this.#v && this.#v.fill(0), this.#g = 0, this.#k = 0, this.#h.length = 0, this.#l = 0, this.#d = 0, this.#C && this.#f) {
          const e = this.#f;
          let a;
          for (; a = e?.shift();) this.#o?.(...a);
        }
      }
    }
    function JTe(e) {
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