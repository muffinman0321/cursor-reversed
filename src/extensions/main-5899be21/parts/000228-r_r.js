class r_r {
      #r;
      #e;
      #n;
      #s;
      #i;
      #o;
      #a;
      #u;
      get perf() {
        return this.#u;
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
      #c;
      #l;
      #m;
      #d;
      #f;
      #p;
      #h;
      #g;
      #_;
      #y;
      #w;
      #J;
      #S;
      #B;
      #q;
      #b;
      #v;
      #k;
      #P;
      static unsafeExposeInternals(t) {
        return {
          starts: t.#S,
          ttls: t.#B,
          autopurgeTimers: t.#q,
          sizes: t.#J,
          keyMap: t.#m,
          keyList: t.#d,
          valList: t.#f,
          next: t.#p,
          prev: t.#h,
          get head() {
            return t.#g;
          },
          get tail() {
            return t.#_;
          },
          free: t.#y,
          isBackgroundFetch: r => t.#I(r),
          backgroundFetch: (r, e, n, s) => t.#T(r, e, n, s),
          moveToTail: r => t.#x(r),
          indexes: r => t.#E(r),
          rindexes: r => t.#R(r),
          isStale: r => t.#C(r)
        };
      }
      get max() {
        return this.#r;
      }
      get maxSize() {
        return this.#e;
      }
      get calculatedSize() {
        return this.#l;
      }
      get size() {
        return this.#c;
      }
      get fetchMethod() {
        return this.#o;
      }
      get memoMethod() {
        return this.#a;
      }
      get dispose() {
        return this.#n;
      }
      get onInsert() {
        return this.#s;
      }
      get disposeAfter() {
        return this.#i;
      }
      constructor(t) {
        const {
          max: r = 0,
          ttl: e,
          ttlResolution: n = 1,
          ttlAutopurge: s,
          updateAgeOnGet: i,
          updateAgeOnHas: o,
          allowStale: a,
          dispose: u,
          onInsert: c,
          disposeAfter: l,
          noDisposeOnSet: m,
          noUpdateTTL: d,
          maxSize: f = 0,
          maxEntrySize: p = 0,
          sizeCalculation: h,
          fetchMethod: g,
          memoMethod: _,
          noDeleteOnFetchRejection: y,
          noDeleteOnStaleGet: w,
          allowStaleOnFetchRejection: J,
          allowStaleOnFetchAbort: S,
          ignoreFetchAbort: B,
          perf: q
        } = t;
        if (void 0 !== q && "function" != typeof q?.now) throw new TypeError("perf option must have a now() method if specified");
        if (this.#u = q ?? Kgr, 0 !== r && !Ygr(r)) throw new TypeError("max option must be a nonnegative integer");
        const b = r ? Xgr(r) : Array;
        if (!b) throw new Error("invalid max value: " + r);
        if (this.#r = r, this.#e = f, this.maxEntrySize = p || this.#e, this.sizeCalculation = h, this.sizeCalculation) {
          if (!this.#e && !this.maxEntrySize) throw new TypeError("cannot set sizeCalculation without setting maxSize or maxEntrySize");
          if ("function" != typeof this.sizeCalculation) throw new TypeError("sizeCalculation set to non-function");
        }
        if (void 0 !== _ && "function" != typeof _) throw new TypeError("memoMethod must be a function if defined");
        if (this.#a = _, void 0 !== g && "function" != typeof g) throw new TypeError("fetchMethod must be a function if specified");
        if (this.#o = g, this.#v = !!g, this.#m = new Map(), this.#d = new Array(r).fill(void 0), this.#f = new Array(r).fill(void 0), this.#p = new b(r), this.#h = new b(r), this.#g = 0, this.#_ = 0, this.#y = t_r.create(r), this.#c = 0, this.#l = 0, "function" == typeof u && (this.#n = u), "function" == typeof c && (this.#s = c), "function" == typeof l ? (this.#i = l, this.#w = []) : (this.#i = void 0, this.#w = void 0), this.#b = !!this.#n, this.#P = !!this.#s, this.#k = !!this.#i, this.noDisposeOnSet = !!m, this.noUpdateTTL = !!d, this.noDeleteOnFetchRejection = !!y, this.allowStaleOnFetchRejection = !!J, this.allowStaleOnFetchAbort = !!S, this.ignoreFetchAbort = !!B, 0 !== this.maxEntrySize) {
          if (0 !== this.#e && !Ygr(this.#e)) throw new TypeError("maxSize must be a positive integer if specified");
          if (!Ygr(this.maxEntrySize)) throw new TypeError("maxEntrySize must be a positive integer if specified");
          this.#U();
        }
        if (this.allowStale = !!a, this.noDeleteOnStaleGet = !!w, this.updateAgeOnGet = !!i, this.updateAgeOnHas = !!o, this.ttlResolution = Ygr(n) || 0 === n ? n : 1, this.ttlAutopurge = !!s, this.ttl = e || 0, this.ttl) {
          if (!Ygr(this.ttl)) throw new TypeError("ttl must be a positive integer if specified");
          this.#A();
        }
        if (0 === this.#r && 0 === this.ttl && 0 === this.#e) throw new TypeError("At least one of max, maxSize, or ttl is required");
        if (!this.ttlAutopurge && !this.#r && !this.#e) {
          const t = "LRU_CACHE_UNBOUNDED";
          if ((t => !jgr.has(t))(t)) {
            jgr.add(t);
            Hgr("TTL caching without ttlAutopurge, max, or maxSize can result in unbounded memory consumption.", "UnboundedCacheWarning", t, r_r);
          }
        }
      }
      getRemainingTTL(t) {
        return this.#m.has(t) ? 1 / 0 : 0;
      }
      #A() {
        const t = new Zgr(this.#r),
          r = new Zgr(this.#r);
        this.#B = t, this.#S = r;
        const e = this.ttlAutopurge ? new Array(this.#r) : void 0;
        this.#q = e, this.#O = (n, s, i = this.#u.now()) => {
          if (r[n] = 0 !== s ? i : 0, t[n] = s, e?.[n] && (clearTimeout(e[n]), e[n] = void 0), 0 !== s && e) {
            const t = setTimeout(() => {
              this.#C(n) && this.#N(this.#d[n], "expire");
            }, s + 1);
            t.unref && t.unref(), e[n] = t;
          }
        }, this.#M = e => {
          r[e] = 0 !== t[e] ? this.#u.now() : 0;
        }, this.#$ = (e, i) => {
          if (t[i]) {
            const o = t[i],
              a = r[i];
            if (!o || !a) return;
            e.ttl = o, e.start = a, e.now = n || s();
            const u = e.now - a;
            e.remainingTTL = o - u;
          }
        };
        let n = 0;
        const s = () => {
          const t = this.#u.now();
          if (this.ttlResolution > 0) {
            n = t;
            const r = setTimeout(() => n = 0, this.ttlResolution);
            r.unref && r.unref();
          }
          return t;
        };
        this.getRemainingTTL = e => {
          const i = this.#m.get(e);
          if (void 0 === i) return 0;
          const o = t[i],
            a = r[i];
          if (!o || !a) return 1 / 0;
          return o - ((n || s()) - a);
        }, this.#C = e => {
          const i = r[e],
            o = t[e];
          return !!o && !!i && (n || s()) - i > o;
        };
      }
      #M = () => {};
      #$ = () => {};
      #O = () => {};
      #C = () => !1;
      #U() {
        const t = new Zgr(this.#r);
        this.#l = 0, this.#J = t, this.#D = r => {
          this.#l -= t[r], t[r] = 0;
        }, this.#F = (t, r, e, n) => {
          if (this.#I(r)) return 0;
          if (!Ygr(e)) {
            if (!n) throw new TypeError("invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set.");
            if ("function" != typeof n) throw new TypeError("sizeCalculation must be a function");
            if (e = n(r, t), !Ygr(e)) throw new TypeError("sizeCalculation return invalid (expect positive integer)");
          }
          return e;
        }, this.#L = (r, e, n) => {
          if (t[r] = e, this.#e) {
            const e = this.#e - t[r];
            for (; this.#l > e;) this.#G(!0);
          }
          this.#l += t[r], n && (n.entrySize = e, n.totalCalculatedSize = this.#l);
        };
      }
      #D = t => {};
      #L = (t, r, e) => {};
      #F = (t, r, e, n) => {
        if (e || n) throw new TypeError("cannot set size without setting maxSize or maxEntrySize on cache");
        return 0;
      };
      *#E({
        allowStale: t = this.allowStale
      } = {}) {
        if (this.#c) for (let r = this.#_; this.#z(r) && (!t && this.#C(r) || (yield r), r !== this.#g);) r = this.#h[r];
      }
      *#R({
        allowStale: t = this.allowStale
      } = {}) {
        if (this.#c) for (let r = this.#g; this.#z(r) && (!t && this.#C(r) || (yield r), r !== this.#_);) r = this.#p[r];
      }
      #z(t) {
        return void 0 !== t && this.#m.get(this.#d[t]) === t;
      }
      *entries() {
        for (const t of this.#E()) void 0 === this.#f[t] || void 0 === this.#d[t] || this.#I(this.#f[t]) || (yield [this.#d[t], this.#f[t]]);
      }
      *rentries() {
        for (const t of this.#R()) void 0 === this.#f[t] || void 0 === this.#d[t] || this.#I(this.#f[t]) || (yield [this.#d[t], this.#f[t]]);
      }
      *keys() {
        for (const t of this.#E()) {
          const r = this.#d[t];
          void 0 === r || this.#I(this.#f[t]) || (yield r);
        }
      }
      *rkeys() {
        for (const t of this.#R()) {
          const r = this.#d[t];
          void 0 === r || this.#I(this.#f[t]) || (yield r);
        }
      }
      *values() {
        for (const t of this.#E()) {
          void 0 === this.#f[t] || this.#I(this.#f[t]) || (yield this.#f[t]);
        }
      }
      *rvalues() {
        for (const t of this.#R()) {
          void 0 === this.#f[t] || this.#I(this.#f[t]) || (yield this.#f[t]);
        }
      }
      [Symbol.iterator]() {
        return this.entries();
      }
      [Symbol.toStringTag] = "LRUCache";
      find(t, r = {}) {
        for (const e of this.#E()) {
          const n = this.#f[e],
            s = this.#I(n) ? n.__staleWhileFetching : n;
          if (void 0 !== s && t(s, this.#d[e], this)) return this.get(this.#d[e], r);
        }
      }
      forEach(t, r = this) {
        for (const e of this.#E()) {
          const n = this.#f[e],
            s = this.#I(n) ? n.__staleWhileFetching : n;
          void 0 !== s && t.call(r, s, this.#d[e], this);
        }
      }
      rforEach(t, r = this) {
        for (const e of this.#R()) {
          const n = this.#f[e],
            s = this.#I(n) ? n.__staleWhileFetching : n;
          void 0 !== s && t.call(r, s, this.#d[e], this);
        }
      }
      purgeStale() {
        let t = !1;
        for (const r of this.#R({
          allowStale: !0
        })) this.#C(r) && (this.#N(this.#d[r], "expire"), t = !0);
        return t;
      }
      info(t) {
        const r = this.#m.get(t);
        if (void 0 === r) return;
        const e = this.#f[r],
          n = this.#I(e) ? e.__staleWhileFetching : e;
        if (void 0 === n) return;
        const s = {
          value: n
        };
        if (this.#B && this.#S) {
          const t = this.#B[r],
            e = this.#S[r];
          if (t && e) {
            const r = t - (this.#u.now() - e);
            s.ttl = r, s.start = Date.now();
          }
        }
        return this.#J && (s.size = this.#J[r]), s;
      }
      dump() {
        const t = [];
        for (const r of this.#E({
          allowStale: !0
        })) {
          const e = this.#d[r],
            n = this.#f[r],
            s = this.#I(n) ? n.__staleWhileFetching : n;
          if (void 0 === s || void 0 === e) continue;
          const i = {
            value: s
          };
          if (this.#B && this.#S) {
            i.ttl = this.#B[r];
            const t = this.#u.now() - this.#S[r];
            i.start = Math.floor(Date.now() - t);
          }
          this.#J && (i.size = this.#J[r]), t.unshift([e, i]);
        }
        return t;
      }
      load(t) {
        this.clear();
        for (const [r, e] of t) {
          if (e.start) {
            const t = Date.now() - e.start;
            e.start = this.#u.now() - t;
          }
          this.set(r, e.value, e);
        }
      }
      set(t, r, e = {}) {
        if (void 0 === r) return this.delete(t), this;
        const {
          ttl: n = this.ttl,
          start: s,
          noDisposeOnSet: i = this.noDisposeOnSet,
          sizeCalculation: o = this.sizeCalculation,
          status: a
        } = e;
        let {
          noUpdateTTL: u = this.noUpdateTTL
        } = e;
        const c = this.#F(t, r, e.size || 0, o);
        if (this.maxEntrySize && c > this.maxEntrySize) return a && (a.set = "miss", a.maxEntrySizeExceeded = !0), this.#N(t, "set"), this;
        let l = 0 === this.#c ? void 0 : this.#m.get(t);
        if (void 0 === l) l = 0 === this.#c ? this.#_ : 0 !== this.#y.length ? this.#y.pop() : this.#c === this.#r ? this.#G(!1) : this.#c, this.#d[l] = t, this.#f[l] = r, this.#m.set(t, l), this.#p[this.#_] = l, this.#h[l] = this.#_, this.#_ = l, this.#c++, this.#L(l, c, a), a && (a.set = "add"), u = !1, this.#P && this.#s?.(r, t, "add");else {
          this.#x(l);
          const e = this.#f[l];
          if (r !== e) {
            if (this.#v && this.#I(e)) {
              e.__abortController.abort(new Error("replaced"));
              const {
                __staleWhileFetching: r
              } = e;
              void 0 === r || i || (this.#b && this.#n?.(r, t, "set"), this.#k && this.#w?.push([r, t, "set"]));
            } else i || (this.#b && this.#n?.(e, t, "set"), this.#k && this.#w?.push([e, t, "set"]));
            if (this.#D(l), this.#L(l, c, a), this.#f[l] = r, a) {
              a.set = "replace";
              const t = e && this.#I(e) ? e.__staleWhileFetching : e;
              void 0 !== t && (a.oldValue = t);
            }
          } else a && (a.set = "update");
          this.#P && this.onInsert?.(r, t, r === e ? "update" : "replace");
        }
        if (0 === n || this.#B || this.#A(), this.#B && (u || this.#O(l, n, s), a && this.#$(a, l)), !i && this.#k && this.#w) {
          const t = this.#w;
          let r;
          for (; r = t?.shift();) this.#i?.(...r);
        }
        return this;
      }
      pop() {
        try {
          for (; this.#c;) {
            const t = this.#f[this.#g];
            if (this.#G(!0), this.#I(t)) {
              if (t.__staleWhileFetching) return t.__staleWhileFetching;
            } else if (void 0 !== t) return t;
          }
        } finally {
          if (this.#k && this.#w) {
            const t = this.#w;
            let r;
            for (; r = t?.shift();) this.#i?.(...r);
          }
        }
      }
      #G(t) {
        const r = this.#g,
          e = this.#d[r],
          n = this.#f[r];
        return this.#v && this.#I(n) ? n.__abortController.abort(new Error("evicted")) : (this.#b || this.#k) && (this.#b && this.#n?.(n, e, "evict"), this.#k && this.#w?.push([n, e, "evict"])), this.#D(r), this.#q?.[r] && (clearTimeout(this.#q[r]), this.#q[r] = void 0), t && (this.#d[r] = void 0, this.#f[r] = void 0, this.#y.push(r)), 1 === this.#c ? (this.#g = this.#_ = 0, this.#y.length = 0) : this.#g = this.#p[r], this.#m.delete(e), this.#c--, r;
      }
      has(t, r = {}) {
        const {
            updateAgeOnHas: e = this.updateAgeOnHas,
            status: n
          } = r,
          s = this.#m.get(t);
        if (void 0 !== s) {
          const t = this.#f[s];
          if (this.#I(t) && void 0 === t.__staleWhileFetching) return !1;
          if (!this.#C(s)) return e && this.#M(s), n && (n.has = "hit", this.#$(n, s)), !0;
          n && (n.has = "stale", this.#$(n, s));
        } else n && (n.has = "miss");
        return !1;
      }
      peek(t, r = {}) {
        const {
            allowStale: e = this.allowStale
          } = r,
          n = this.#m.get(t);
        if (void 0 === n || !e && this.#C(n)) return;
        const s = this.#f[n];
        return this.#I(s) ? s.__staleWhileFetching : s;
      }
      #T(t, r, e, n) {
        const s = void 0 === r ? void 0 : this.#f[r];
        if (this.#I(s)) return s;
        const i = new Wgr(),
          {
            signal: o
          } = e;
        o?.addEventListener("abort", () => i.abort(o.reason), {
          signal: i.signal
        });
        const a = {
            signal: i.signal,
            options: e,
            context: n
          },
          u = (n, s = !1) => {
            const {
                aborted: o
              } = i.signal,
              u = e.ignoreFetchAbort && void 0 !== n,
              m = e.ignoreFetchAbort || !(!e.allowStaleOnFetchAbort || void 0 === n);
            if (e.status && (o && !s ? (e.status.fetchAborted = !0, e.status.fetchError = i.signal.reason, u && (e.status.fetchAbortIgnored = !0)) : e.status.fetchResolved = !0), o && !u && !s) return c(i.signal.reason, m);
            const d = l,
              f = this.#f[r];
            return (f === l || u && s && void 0 === f) && (void 0 === n ? void 0 !== d.__staleWhileFetching ? this.#f[r] = d.__staleWhileFetching : this.#N(t, "fetch") : (e.status && (e.status.fetchUpdated = !0), this.set(t, n, a.options))), n;
          },
          c = (n, s) => {
            const {
                aborted: o
              } = i.signal,
              a = o && e.allowStaleOnFetchAbort,
              u = a || e.allowStaleOnFetchRejection,
              c = u || e.noDeleteOnFetchRejection,
              m = l;
            if (this.#f[r] === l) {
              !c || !s && void 0 === m.__staleWhileFetching ? this.#N(t, "fetch") : a || (this.#f[r] = m.__staleWhileFetching);
            }
            if (u) return e.status && void 0 !== m.__staleWhileFetching && (e.status.returnedStale = !0), m.__staleWhileFetching;
            if (m.__returned === m) throw n;
          };
        e.status && (e.status.fetchDispatched = !0);
        const l = new Promise((r, n) => {
            const o = this.#o?.(t, s, a);
            o && o instanceof Promise && o.then(t => r(void 0 === t ? void 0 : t), n), i.signal.addEventListener("abort", () => {
              e.ignoreFetchAbort && !e.allowStaleOnFetchAbort || (r(void 0), e.allowStaleOnFetchAbort && (r = t => u(t, !0)));
            });
          }).then(u, t => (e.status && (e.status.fetchRejected = !0, e.status.fetchError = t), c(t, !1))),
          m = Object.assign(l, {
            __abortController: i,
            __staleWhileFetching: s,
            __returned: void 0
          });
        return void 0 === r ? (this.set(t, m, {
          ...a.options,
          status: void 0
        }), r = this.#m.get(t)) : this.#f[r] = m, m;
      }
      #I(t) {
        if (!this.#v) return !1;
        const r = t;
        return !!r && r instanceof Promise && r.hasOwnProperty("__staleWhileFetching") && r.__abortController instanceof Wgr;
      }
      async fetch(t, r = {}) {
        const {
          allowStale: e = this.allowStale,
          updateAgeOnGet: n = this.updateAgeOnGet,
          noDeleteOnStaleGet: s = this.noDeleteOnStaleGet,
          ttl: i = this.ttl,
          noDisposeOnSet: o = this.noDisposeOnSet,
          size: a = 0,
          sizeCalculation: u = this.sizeCalculation,
          noUpdateTTL: c = this.noUpdateTTL,
          noDeleteOnFetchRejection: l = this.noDeleteOnFetchRejection,
          allowStaleOnFetchRejection: m = this.allowStaleOnFetchRejection,
          ignoreFetchAbort: d = this.ignoreFetchAbort,
          allowStaleOnFetchAbort: f = this.allowStaleOnFetchAbort,
          context: p,
          forceRefresh: h = !1,
          status: g,
          signal: _
        } = r;
        if (!this.#v) return g && (g.fetch = "get"), this.get(t, {
          allowStale: e,
          updateAgeOnGet: n,
          noDeleteOnStaleGet: s,
          status: g
        });
        const y = {
          allowStale: e,
          updateAgeOnGet: n,
          noDeleteOnStaleGet: s,
          ttl: i,
          noDisposeOnSet: o,
          size: a,
          sizeCalculation: u,
          noUpdateTTL: c,
          noDeleteOnFetchRejection: l,
          allowStaleOnFetchRejection: m,
          allowStaleOnFetchAbort: f,
          ignoreFetchAbort: d,
          status: g,
          signal: _
        };
        let w = this.#m.get(t);
        if (void 0 === w) {
          g && (g.fetch = "miss");
          const r = this.#T(t, w, y, p);
          return r.__returned = r;
        }
        {
          const r = this.#f[w];
          if (this.#I(r)) {
            const t = e && void 0 !== r.__staleWhileFetching;
            return g && (g.fetch = "inflight", t && (g.returnedStale = !0)), t ? r.__staleWhileFetching : r.__returned = r;
          }
          const s = this.#C(w);
          if (!h && !s) return g && (g.fetch = "hit"), this.#x(w), n && this.#M(w), g && this.#$(g, w), r;
          const i = this.#T(t, w, y, p),
            o = void 0 !== i.__staleWhileFetching && e;
          return g && (g.fetch = s ? "stale" : "refresh", o && s && (g.returnedStale = !0)), o ? i.__staleWhileFetching : i.__returned = i;
        }
      }
      async forceFetch(t, r = {}) {
        const e = await this.fetch(t, r);
        if (void 0 === e) throw new Error("fetch() returned undefined");
        return e;
      }
      memo(t, r = {}) {
        const e = this.#a;
        if (!e) throw new Error("no memoMethod provided to constructor");
        const {
            context: n,
            forceRefresh: s,
            ...i
          } = r,
          o = this.get(t, i);
        if (!s && void 0 !== o) return o;
        const a = e(t, o, {
          options: i,
          context: n
        });
        return this.set(t, a, i), a;
      }
      get(t, r = {}) {
        const {
            allowStale: e = this.allowStale,
            updateAgeOnGet: n = this.updateAgeOnGet,
            noDeleteOnStaleGet: s = this.noDeleteOnStaleGet,
            status: i
          } = r,
          o = this.#m.get(t);
        if (void 0 !== o) {
          const r = this.#f[o],
            a = this.#I(r);
          return i && this.#$(i, o), this.#C(o) ? (i && (i.get = "stale"), a ? (i && e && void 0 !== r.__staleWhileFetching && (i.returnedStale = !0), e ? r.__staleWhileFetching : void 0) : (s || this.#N(t, "expire"), i && e && (i.returnedStale = !0), e ? r : void 0)) : (i && (i.get = "hit"), a ? r.__staleWhileFetching : (this.#x(o), n && this.#M(o), r));
        }
        i && (i.get = "miss");
      }
      #K(t, r) {
        this.#h[r] = t, this.#p[t] = r;
      }
      #x(t) {
        t !== this.#_ && (t === this.#g ? this.#g = this.#p[t] : this.#K(this.#h[t], this.#p[t]), this.#K(this.#_, t), this.#_ = t);
      }
      delete(t) {
        return this.#N(t, "delete");
      }
      #N(t, r) {
        let e = !1;
        if (0 !== this.#c) {
          const n = this.#m.get(t);
          if (void 0 !== n) if (this.#q?.[n] && (clearTimeout(this.#q?.[n]), this.#q[n] = void 0), e = !0, 1 === this.#c) this.#j(r);else {
            this.#D(n);
            const e = this.#f[n];
            if (this.#I(e) ? e.__abortController.abort(new Error("deleted")) : (this.#b || this.#k) && (this.#b && this.#n?.(e, t, r), this.#k && this.#w?.push([e, t, r])), this.#m.delete(t), this.#d[n] = void 0, this.#f[n] = void 0, n === this.#_) this.#_ = this.#h[n];else if (n === this.#g) this.#g = this.#p[n];else {
              const t = this.#h[n];
              this.#p[t] = this.#p[n];
              const r = this.#p[n];
              this.#h[r] = this.#h[n];
            }
            this.#c--, this.#y.push(n);
          }
        }
        if (this.#k && this.#w?.length) {
          const t = this.#w;
          let r;
          for (; r = t?.shift();) this.#i?.(...r);
        }
        return e;
      }
      clear() {
        return this.#j("delete");
      }
      #j(t) {
        for (const r of this.#R({
          allowStale: !0
        })) {
          const e = this.#f[r];
          if (this.#I(e)) e.__abortController.abort(new Error("deleted"));else {
            const n = this.#d[r];
            this.#b && this.#n?.(e, n, t), this.#k && this.#w?.push([e, n, t]);
          }
        }
        if (this.#m.clear(), this.#f.fill(void 0), this.#d.fill(void 0), this.#B && this.#S) {
          this.#B.fill(0), this.#S.fill(0);
          for (const t of this.#q ?? []) void 0 !== t && clearTimeout(t);
          this.#q?.fill(void 0);
        }
        if (this.#J && this.#J.fill(0), this.#g = 0, this.#_ = 0, this.#y.length = 0, this.#l = 0, this.#c = 0, this.#k && this.#w) {
          const t = this.#w;
          let r;
          for (; r = t?.shift();) this.#i?.(...r);
        }
      }
    }
    class e_r {
      constructor() {
        this.updates = [], this.latestModelVersions = new r_r({
          max: 100
        }), this.maxRecentUpdatesStored = 100;
      }
      updateConfig(t) {
        if (void 0 === t) return;
        this.maxRecentUpdatesStored = t.maxRecentUpdatesStored ?? 100;
        const r = t.maxModelVersionCacheSize ?? 100;
        if (this.latestModelVersions.max !== r) {
          const t = this.latestModelVersions;
          this.latestModelVersions = new r_r({
            max: r
          }), this.latestModelVersions.load(t.dump());
        }
      }
      push(t) {
        this.updates.push(t), this.updates.length > this.maxRecentUpdatesStored && this.updates.shift();
        const r = this.getLatestModelVersion(t.relativeWorkspacePath) ?? -1;
        t.modelVersion > r && this.latestModelVersions.set(t.relativeWorkspacePath, t.modelVersion);
      }
      getRecentUpdates(t, r) {
        const e = t ?? this.maxRecentUpdatesStored,
          n = [];
        for (let t = this.updates.length - 1; t >= 0 && n.length < e; t--) {
          const e = this.updates[t];
          r && e.relativeWorkspacePath !== r || n.push(e);
        }
        return n.reverse();
      }
      clearUpdatesUpToVersion(t, r) {
        this.updates = this.updates.filter(e => e.relativeWorkspacePath !== t || e.modelVersion > r);
      }
      getLatestModelVersion(t) {
        return this.latestModelVersions.get(t);
      }
    }
    class n_r {
      constructor(t) {
        this.syncer = t, this._onDidChangeFileDecorations = new o.EventEmitter(), this.onDidChangeFileDecorations = this._onDidChangeFileDecorations.event, this.disposables = [], this.pending = [], this.disposables.push(o.workspace.onDidOpenTextDocument(t => {
          this._onDidChangeFileDecorations.fire([t.uri]);
        }), o.workspace.onDidSaveTextDocument(t => {
          this._onDidChangeFileDecorations.fire([t.uri]);
        }), o.cursor.onDidChangeCursorIgnoredFiles(() => {
          this._onDidChangeFileDecorations.fire(void 0);
        }));
      }
      provideFileDecoration(t) {
        return new Promise((r, e) => {
          this.pending.push({
            uri: t,
            resolve: r,
            reject: e
          }), this.flushTimer ??= setTimeout(() => this.flush(), 0);
        });
      }
      async flush() {
        this.flushTimer = void 0;
        const t = this.pending;
        let r;
        this.pending = [];
        try {
          r = await o.cursor.shouldIgnoreUris(t.map(t => t.uri), {
            skipRealpath: !0
          });
        } catch (r) {
          for (const e of t) e.reject(r);
          return;
        }
        t.forEach((t, e) => {
          try {
            t.resolve(this.toDecoration(r[e]));
          } catch (r) {
            t.reject(r);
          }
        });
      }
      toDecoration(t) {
        if (t) switch (t.type) {
          case "cursorIgnore":
            return {
              badge: "⊘",
              tooltip: `AI features disabled (File in ${"globalIgnore" === t.source ? "globalignore" : ".cursorignore"})`
            };
          case "adminBlock":
            return {
              badge: "⊘",
              tooltip: "AI features disabled (Blocked by team admin)"
            };
          case "outOfWorkspace":
            return;
          default:
            throw new Error(`Unknown reason: ${t.type}`);
        }
      }
      dispose() {
        void 0 !== this.flushTimer && (clearTimeout(this.flushTimer), this.flushTimer = void 0);
        const t = this.pending;
        this.pending = [];
        for (const r of t) r.resolve(void 0);
        this._onDidChangeFileDecorations.dispose(), this.disposables.forEach(t => t.dispose());
      }
    }
    const s_r = 5e5,
      i_r = 3e5;
    function o_r(t) {
      const r = o.workspace.asRelativePath(t.uri);
      return "vscode-notebook-cell" === t.uri.scheme ? r + "#" + t.uri.fragment : r;
    }