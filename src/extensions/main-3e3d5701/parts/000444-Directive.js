"use strict";

      r.d(t, {
        EVC: () => gn,
        waD: () => pp,
        Rxj: () => wn,
        _Ji: () => Pn,
        BNF: () => i,
        khl: () => Cl,
        E1e: () => Qe,
        KOV: () => fn,
        O0K: () => Fd,
        aAA: () => Ud,
        gRo: () => $d,
        Npg: () => Wd,
        d2r: () => Tu,
        DvK: () => ud,
        VzO: () => In,
        utt: () => po,
        x7h: () => Mo,
        NB: () => _d,
        Px0: () => hn,
        o_K: () => Cn,
        aZ7: () => xu,
        mAh: () => mu,
        r5P: () => u,
        hQM: () => Vt,
        V2h: () => mr,
        BQk: () => rr,
        ky5: () => Le,
        T2h: () => Ad,
        gTO: () => $e,
        a82: () => Ue.a8,
        myO: () => hu,
        yeE: () => Ve,
        o9_: () => Ce,
        ba_: () => Gr,
        Rhp: () => qd,
        gMI: () => Ke
      });
      var n = r(51455),
        s = r(76760),
        o = r.t(s, 2);
      const i = 864e5,
        a = [".txt", ".json", ".jsonl"],
        c = ["agent-transcripts", "agent-tools"];
      async function l(e, t, r, o, i, a) {
        let c = 0,
          u = 0,
          d = !0;
        try {
          const p = await (0, n.readdir)(e, {
            withFileTypes: !0
          });
          for (const m of p) {
            a.entriesSinceYield++, a.entriesSinceYield >= 100 && (a.entriesSinceYield = 0, await new Promise(e => setImmediate(e)));
            const p = (0, s.join)(e, m.name);
            if (m.isDirectory()) {
              if (!i) {
                d = !1;
                continue;
              }
              const e = await l(p, t, r, o, i, a);
              if (c += e.scannedFiles, u += e.deletedFiles, !e.isEmpty) {
                d = !1;
                continue;
              }
              try {
                await (0, n.rmdir)(p);
              } catch {
                d = !1;
              }
            } else if (m.isFile() && o.some(e => m.name.endsWith(e))) {
              c++;
              try {
                const e = await (0, n.stat)(p);
                Number.isFinite(e.mtimeMs) && t - e.mtimeMs > r ? (await (0, n.rm)(p, {
                  force: !0
                }), u++) : d = !1;
              } catch {
                d = !1;
              }
            } else d = !1;
          }
        } catch {
          d = !1;
        }
        return {
          scannedFiles: c,
          deletedFiles: u,
          isEmpty: d
        };
      }
      async function u(e) {
        const t = e.nowMs ?? Date.now(),
          r = e.ttlMs ?? 2592e6,
          o = e.allowedExtensions ?? a,
          i = e.subdirs ?? c;
        let u = 0,
          d = 0,
          p = 0;
        const m = {
          entriesSinceYield: 0
        };
        try {
          const a = await (0, n.readdir)(e.projectsDir, {
            withFileTypes: !0
          });
          for (const c of a) if (c.isDirectory()) {
            u++;
            for (const a of i) {
              const i = (0, s.join)(e.projectsDir, c.name, a);
              try {
                if (!(await (0, n.lstat)(i)).isDirectory()) continue;
              } catch {
                continue;
              }
              const u = await l(i, t, r, o, "agent-tools" === a, m);
              d += u.scannedFiles, p += u.deletedFiles;
            }
          }
        } catch {}
        return {
          scannedProjects: u,
          scannedFiles: d,
          deletedFiles: p
        };
      }
      var d = r(21029);
      const p = "object" == typeof performance && performance && "function" == typeof performance.now ? performance : Date,
        m = new Set(),
        h = "object" == typeof process && process ? process : {},
        f = (e, t, r, n) => {
          "function" == typeof h.emitWarning ? h.emitWarning(e, t, r, n) : console.error(`[${r}] ${t}: ${e}`);
        };
      let g = globalThis.AbortController,
        y = globalThis.AbortSignal;
      if (void 0 === g) {
        y = class {
          onabort;
          _onabort = [];
          reason;
          aborted = !1;
          addEventListener(e, t) {
            this._onabort.push(t);
          }
        }, g = class {
          constructor() {
            t();
          }
          signal = new y();
          abort(e) {
            if (!this.signal.aborted) {
              this.signal.reason = e, this.signal.aborted = !0;
              for (const t of this.signal._onabort) t(e);
              this.signal.onabort?.(e);
            }
          }
        };
        let e = "1" !== h.env?.LRU_CACHE_IGNORE_AC_WARNING;
        const t = () => {
          e && (e = !1, f("AbortController is not defined. If using lru-cache in node 14, load an AbortController polyfill from the `node-abort-controller` package. A minimal polyfill is provided for use by LRUCache.fetch(), but it should not be relied upon in other contexts (eg, passing it to other APIs that use AbortController/AbortSignal might have undesirable effects). You may disable this with LRU_CACHE_IGNORE_AC_WARNING=1 in the env.", "NO_ABORT_CONTROLLER", "ENOTSUP", t));
        };
      }
      Symbol("type");
      const w = e => e && e === Math.floor(e) && e > 0 && isFinite(e),
        v = e => w(e) ? e <= Math.pow(2, 8) ? Uint8Array : e <= Math.pow(2, 16) ? Uint16Array : e <= Math.pow(2, 32) ? Uint32Array : e <= Number.MAX_SAFE_INTEGER ? _ : null : null;
      class _ extends Array {
        constructor(e) {
          super(e), this.fill(0);
        }
      }
      class b {
        heap;
        length;
        static #F = !1;
        static create(e) {
          const t = v(e);
          if (!t) return [];
          b.#F = !0;
          const r = new b(e, t);
          return b.#F = !1, r;
        }
        constructor(e, t) {
          if (!b.#F) throw new TypeError("instantiate Stack using Stack.create(n)");
          this.heap = new t(e), this.length = 0;
        }
        push(e) {
          this.heap[this.length++] = e;
        }
        pop() {
          return this.heap[--this.length];
        }
      }
      class S {
        #U;
        #L;
        #$;
        #j;
        #G;
        #z;
        #W;
        #H;
        get perf() {
          return this.#H;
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
        #K;
        #V;
        #Y;
        #Q;
        #X;
        #Z;
        #ee;
        #te;
        #re;
        #ne;
        #se;
        #oe;
        #ie;
        #ae;
        #ce;
        #le;
        #ue;
        #de;
        #pe;
        static unsafeExposeInternals(e) {
          return {
            starts: e.#ie,
            ttls: e.#ae,
            autopurgeTimers: e.#ce,
            sizes: e.#oe,
            keyMap: e.#Y,
            keyList: e.#Q,
            valList: e.#X,
            next: e.#Z,
            prev: e.#ee,
            get head() {
              return e.#te;
            },
            get tail() {
              return e.#re;
            },
            free: e.#ne,
            isBackgroundFetch: t => e.#me(t),
            backgroundFetch: (t, r, n, s) => e.#he(t, r, n, s),
            moveToTail: t => e.#fe(t),
            indexes: t => e.#ge(t),
            rindexes: t => e.#ye(t),
            isStale: t => e.#we(t)
          };
        }
        get max() {
          return this.#U;
        }
        get maxSize() {
          return this.#L;
        }
        get calculatedSize() {
          return this.#V;
        }
        get size() {
          return this.#K;
        }
        get fetchMethod() {
          return this.#z;
        }
        get memoMethod() {
          return this.#W;
        }
        get dispose() {
          return this.#$;
        }
        get onInsert() {
          return this.#j;
        }
        get disposeAfter() {
          return this.#G;
        }
        constructor(e) {
          const {
            max: t = 0,
            ttl: r,
            ttlResolution: n = 1,
            ttlAutopurge: s,
            updateAgeOnGet: o,
            updateAgeOnHas: i,
            allowStale: a,
            dispose: c,
            onInsert: l,
            disposeAfter: u,
            noDisposeOnSet: d,
            noUpdateTTL: h,
            maxSize: g = 0,
            maxEntrySize: y = 0,
            sizeCalculation: _,
            fetchMethod: k,
            memoMethod: x,
            noDeleteOnFetchRejection: E,
            noDeleteOnStaleGet: I,
            allowStaleOnFetchRejection: T,
            allowStaleOnFetchAbort: C,
            ignoreFetchAbort: P,
            perf: A
          } = e;
          if (void 0 !== A && "function" != typeof A?.now) throw new TypeError("perf option must have a now() method if specified");
          if (this.#H = A ?? p, 0 !== t && !w(t)) throw new TypeError("max option must be a nonnegative integer");
          const R = t ? v(t) : Array;
          if (!R) throw new Error("invalid max value: " + t);
          if (this.#U = t, this.#L = g, this.maxEntrySize = y || this.#L, this.sizeCalculation = _, this.sizeCalculation) {
            if (!this.#L && !this.maxEntrySize) throw new TypeError("cannot set sizeCalculation without setting maxSize or maxEntrySize");
            if ("function" != typeof this.sizeCalculation) throw new TypeError("sizeCalculation set to non-function");
          }
          if (void 0 !== x && "function" != typeof x) throw new TypeError("memoMethod must be a function if defined");
          if (this.#W = x, void 0 !== k && "function" != typeof k) throw new TypeError("fetchMethod must be a function if specified");
          if (this.#z = k, this.#ue = !!k, this.#Y = new Map(), this.#Q = new Array(t).fill(void 0), this.#X = new Array(t).fill(void 0), this.#Z = new R(t), this.#ee = new R(t), this.#te = 0, this.#re = 0, this.#ne = b.create(t), this.#K = 0, this.#V = 0, "function" == typeof c && (this.#$ = c), "function" == typeof l && (this.#j = l), "function" == typeof u ? (this.#G = u, this.#se = []) : (this.#G = void 0, this.#se = void 0), this.#le = !!this.#$, this.#pe = !!this.#j, this.#de = !!this.#G, this.noDisposeOnSet = !!d, this.noUpdateTTL = !!h, this.noDeleteOnFetchRejection = !!E, this.allowStaleOnFetchRejection = !!T, this.allowStaleOnFetchAbort = !!C, this.ignoreFetchAbort = !!P, 0 !== this.maxEntrySize) {
            if (0 !== this.#L && !w(this.#L)) throw new TypeError("maxSize must be a positive integer if specified");
            if (!w(this.maxEntrySize)) throw new TypeError("maxEntrySize must be a positive integer if specified");
            this.#ve();
          }
          if (this.allowStale = !!a, this.noDeleteOnStaleGet = !!I, this.updateAgeOnGet = !!o, this.updateAgeOnHas = !!i, this.ttlResolution = w(n) || 0 === n ? n : 1, this.ttlAutopurge = !!s, this.ttl = r || 0, this.ttl) {
            if (!w(this.ttl)) throw new TypeError("ttl must be a positive integer if specified");
            this.#_e();
          }
          if (0 === this.#U && 0 === this.ttl && 0 === this.#L) throw new TypeError("At least one of max, maxSize, or ttl is required");
          if (!this.ttlAutopurge && !this.#U && !this.#L) {
            const e = "LRU_CACHE_UNBOUNDED";
            if ((e => !m.has(e))(e)) {
              m.add(e);
              f("TTL caching without ttlAutopurge, max, or maxSize can result in unbounded memory consumption.", "UnboundedCacheWarning", e, S);
            }
          }
        }
        getRemainingTTL(e) {
          return this.#Y.has(e) ? 1 / 0 : 0;
        }
        #_e() {
          const e = new _(this.#U),
            t = new _(this.#U);
          this.#ae = e, this.#ie = t;
          const r = this.ttlAutopurge ? new Array(this.#U) : void 0;
          this.#ce = r, this.#be = (n, s, o = this.#H.now()) => {
            if (t[n] = 0 !== s ? o : 0, e[n] = s, r?.[n] && (clearTimeout(r[n]), r[n] = void 0), 0 !== s && r) {
              const e = setTimeout(() => {
                this.#we(n) && this.#Se(this.#Q[n], "expire");
              }, s + 1);
              e.unref && e.unref(), r[n] = e;
            }
          }, this.#ke = r => {
            t[r] = 0 !== e[r] ? this.#H.now() : 0;
          }, this.#xe = (r, o) => {
            if (e[o]) {
              const i = e[o],
                a = t[o];
              if (!i || !a) return;
              r.ttl = i, r.start = a, r.now = n || s();
              const c = r.now - a;
              r.remainingTTL = i - c;
            }
          };
          let n = 0;
          const s = () => {
            const e = this.#H.now();
            if (this.ttlResolution > 0) {
              n = e;
              const t = setTimeout(() => n = 0, this.ttlResolution);
              t.unref && t.unref();
            }
            return e;
          };
          this.getRemainingTTL = r => {
            const o = this.#Y.get(r);
            if (void 0 === o) return 0;
            const i = e[o],
              a = t[o];
            if (!i || !a) return 1 / 0;
            return i - ((n || s()) - a);
          }, this.#we = r => {
            const o = t[r],
              i = e[r];
            return !!i && !!o && (n || s()) - o > i;
          };
        }
        #ke = () => {};
        #xe = () => {};
        #be = () => {};
        #we = () => !1;
        #ve() {
          const e = new _(this.#U);
          this.#V = 0, this.#oe = e, this.#Ee = t => {
            this.#V -= e[t], e[t] = 0;
          }, this.#Ie = (e, t, r, n) => {
            if (this.#me(t)) return 0;
            if (!w(r)) {
              if (!n) throw new TypeError("invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set.");
              if ("function" != typeof n) throw new TypeError("sizeCalculation must be a function");
              if (r = n(t, e), !w(r)) throw new TypeError("sizeCalculation return invalid (expect positive integer)");
            }
            return r;
          }, this.#Te = (t, r, n) => {
            if (e[t] = r, this.#L) {
              const r = this.#L - e[t];
              for (; this.#V > r;) this.#Ce(!0);
            }
            this.#V += e[t], n && (n.entrySize = r, n.totalCalculatedSize = this.#V);
          };
        }
        #Ee = e => {};
        #Te = (e, t, r) => {};
        #Ie = (e, t, r, n) => {
          if (r || n) throw new TypeError("cannot set size without setting maxSize or maxEntrySize on cache");
          return 0;
        };
        *#ge({
          allowStale: e = this.allowStale
        } = {}) {
          if (this.#K) for (let t = this.#re; this.#Pe(t) && (!e && this.#we(t) || (yield t), t !== this.#te);) t = this.#ee[t];
        }
        *#ye({
          allowStale: e = this.allowStale
        } = {}) {
          if (this.#K) for (let t = this.#te; this.#Pe(t) && (!e && this.#we(t) || (yield t), t !== this.#re);) t = this.#Z[t];
        }
        #Pe(e) {
          return void 0 !== e && this.#Y.get(this.#Q[e]) === e;
        }
        *entries() {
          for (const e of this.#ge()) void 0 === this.#X[e] || void 0 === this.#Q[e] || this.#me(this.#X[e]) || (yield [this.#Q[e], this.#X[e]]);
        }
        *rentries() {
          for (const e of this.#ye()) void 0 === this.#X[e] || void 0 === this.#Q[e] || this.#me(this.#X[e]) || (yield [this.#Q[e], this.#X[e]]);
        }
        *keys() {
          for (const e of this.#ge()) {
            const t = this.#Q[e];
            void 0 === t || this.#me(this.#X[e]) || (yield t);
          }
        }
        *rkeys() {
          for (const e of this.#ye()) {
            const t = this.#Q[e];
            void 0 === t || this.#me(this.#X[e]) || (yield t);
          }
        }
        *values() {
          for (const e of this.#ge()) {
            void 0 === this.#X[e] || this.#me(this.#X[e]) || (yield this.#X[e]);
          }
        }
        *rvalues() {
          for (const e of this.#ye()) {
            void 0 === this.#X[e] || this.#me(this.#X[e]) || (yield this.#X[e]);
          }
        }
        [Symbol.iterator]() {
          return this.entries();
        }
        [Symbol.toStringTag] = "LRUCache";
        find(e, t = {}) {
          for (const r of this.#ge()) {
            const n = this.#X[r],
              s = this.#me(n) ? n.__staleWhileFetching : n;
            if (void 0 !== s && e(s, this.#Q[r], this)) return this.get(this.#Q[r], t);
          }
        }
        forEach(e, t = this) {
          for (const r of this.#ge()) {
            const n = this.#X[r],
              s = this.#me(n) ? n.__staleWhileFetching : n;
            void 0 !== s && e.call(t, s, this.#Q[r], this);
          }
        }
        rforEach(e, t = this) {
          for (const r of this.#ye()) {
            const n = this.#X[r],
              s = this.#me(n) ? n.__staleWhileFetching : n;
            void 0 !== s && e.call(t, s, this.#Q[r], this);
          }
        }
        purgeStale() {
          let e = !1;
          for (const t of this.#ye({
            allowStale: !0
          })) this.#we(t) && (this.#Se(this.#Q[t], "expire"), e = !0);
          return e;
        }
        info(e) {
          const t = this.#Y.get(e);
          if (void 0 === t) return;
          const r = this.#X[t],
            n = this.#me(r) ? r.__staleWhileFetching : r;
          if (void 0 === n) return;
          const s = {
            value: n
          };
          if (this.#ae && this.#ie) {
            const e = this.#ae[t],
              r = this.#ie[t];
            if (e && r) {
              const t = e - (this.#H.now() - r);
              s.ttl = t, s.start = Date.now();
            }
          }
          return this.#oe && (s.size = this.#oe[t]), s;
        }
        dump() {
          const e = [];
          for (const t of this.#ge({
            allowStale: !0
          })) {
            const r = this.#Q[t],
              n = this.#X[t],
              s = this.#me(n) ? n.__staleWhileFetching : n;
            if (void 0 === s || void 0 === r) continue;
            const o = {
              value: s
            };
            if (this.#ae && this.#ie) {
              o.ttl = this.#ae[t];
              const e = this.#H.now() - this.#ie[t];
              o.start = Math.floor(Date.now() - e);
            }
            this.#oe && (o.size = this.#oe[t]), e.unshift([r, o]);
          }
          return e;
        }
        load(e) {
          this.clear();
          for (const [t, r] of e) {
            if (r.start) {
              const e = Date.now() - r.start;
              r.start = this.#H.now() - e;
            }
            this.set(t, r.value, r);
          }
        }
        set(e, t, r = {}) {
          if (void 0 === t) return this.delete(e), this;
          const {
            ttl: n = this.ttl,
            start: s,
            noDisposeOnSet: o = this.noDisposeOnSet,
            sizeCalculation: i = this.sizeCalculation,
            status: a
          } = r;
          let {
            noUpdateTTL: c = this.noUpdateTTL
          } = r;
          const l = this.#Ie(e, t, r.size || 0, i);
          if (this.maxEntrySize && l > this.maxEntrySize) return a && (a.set = "miss", a.maxEntrySizeExceeded = !0), this.#Se(e, "set"), this;
          let u = 0 === this.#K ? void 0 : this.#Y.get(e);
          if (void 0 === u) u = 0 === this.#K ? this.#re : 0 !== this.#ne.length ? this.#ne.pop() : this.#K === this.#U ? this.#Ce(!1) : this.#K, this.#Q[u] = e, this.#X[u] = t, this.#Y.set(e, u), this.#Z[this.#re] = u, this.#ee[u] = this.#re, this.#re = u, this.#K++, this.#Te(u, l, a), a && (a.set = "add"), c = !1, this.#pe && this.#j?.(t, e, "add");else {
            this.#fe(u);
            const r = this.#X[u];
            if (t !== r) {
              if (this.#ue && this.#me(r)) {
                r.__abortController.abort(new Error("replaced"));
                const {
                  __staleWhileFetching: t
                } = r;
                void 0 === t || o || (this.#le && this.#$?.(t, e, "set"), this.#de && this.#se?.push([t, e, "set"]));
              } else o || (this.#le && this.#$?.(r, e, "set"), this.#de && this.#se?.push([r, e, "set"]));
              if (this.#Ee(u), this.#Te(u, l, a), this.#X[u] = t, a) {
                a.set = "replace";
                const e = r && this.#me(r) ? r.__staleWhileFetching : r;
                void 0 !== e && (a.oldValue = e);
              }
            } else a && (a.set = "update");
            this.#pe && this.onInsert?.(t, e, t === r ? "update" : "replace");
          }
          if (0 === n || this.#ae || this.#_e(), this.#ae && (c || this.#be(u, n, s), a && this.#xe(a, u)), !o && this.#de && this.#se) {
            const e = this.#se;
            let t;
            for (; t = e?.shift();) this.#G?.(...t);
          }
          return this;
        }
        pop() {
          try {
            for (; this.#K;) {
              const e = this.#X[this.#te];
              if (this.#Ce(!0), this.#me(e)) {
                if (e.__staleWhileFetching) return e.__staleWhileFetching;
              } else if (void 0 !== e) return e;
            }
          } finally {
            if (this.#de && this.#se) {
              const e = this.#se;
              let t;
              for (; t = e?.shift();) this.#G?.(...t);
            }
          }
        }
        #Ce(e) {
          const t = this.#te,
            r = this.#Q[t],
            n = this.#X[t];
          return this.#ue && this.#me(n) ? n.__abortController.abort(new Error("evicted")) : (this.#le || this.#de) && (this.#le && this.#$?.(n, r, "evict"), this.#de && this.#se?.push([n, r, "evict"])), this.#Ee(t), this.#ce?.[t] && (clearTimeout(this.#ce[t]), this.#ce[t] = void 0), e && (this.#Q[t] = void 0, this.#X[t] = void 0, this.#ne.push(t)), 1 === this.#K ? (this.#te = this.#re = 0, this.#ne.length = 0) : this.#te = this.#Z[t], this.#Y.delete(r), this.#K--, t;
        }
        has(e, t = {}) {
          const {
              updateAgeOnHas: r = this.updateAgeOnHas,
              status: n
            } = t,
            s = this.#Y.get(e);
          if (void 0 !== s) {
            const e = this.#X[s];
            if (this.#me(e) && void 0 === e.__staleWhileFetching) return !1;
            if (!this.#we(s)) return r && this.#ke(s), n && (n.has = "hit", this.#xe(n, s)), !0;
            n && (n.has = "stale", this.#xe(n, s));
          } else n && (n.has = "miss");
          return !1;
        }
        peek(e, t = {}) {
          const {
              allowStale: r = this.allowStale
            } = t,
            n = this.#Y.get(e);
          if (void 0 === n || !r && this.#we(n)) return;
          const s = this.#X[n];
          return this.#me(s) ? s.__staleWhileFetching : s;
        }
        #he(e, t, r, n) {
          const s = void 0 === t ? void 0 : this.#X[t];
          if (this.#me(s)) return s;
          const o = new g(),
            {
              signal: i
            } = r;
          i?.addEventListener("abort", () => o.abort(i.reason), {
            signal: o.signal
          });
          const a = {
              signal: o.signal,
              options: r,
              context: n
            },
            c = (n, s = !1) => {
              const {
                  aborted: i
                } = o.signal,
                c = r.ignoreFetchAbort && void 0 !== n,
                d = r.ignoreFetchAbort || !(!r.allowStaleOnFetchAbort || void 0 === n);
              if (r.status && (i && !s ? (r.status.fetchAborted = !0, r.status.fetchError = o.signal.reason, c && (r.status.fetchAbortIgnored = !0)) : r.status.fetchResolved = !0), i && !c && !s) return l(o.signal.reason, d);
              const p = u,
                m = this.#X[t];
              return (m === u || c && s && void 0 === m) && (void 0 === n ? void 0 !== p.__staleWhileFetching ? this.#X[t] = p.__staleWhileFetching : this.#Se(e, "fetch") : (r.status && (r.status.fetchUpdated = !0), this.set(e, n, a.options))), n;
            },
            l = (n, s) => {
              const {
                  aborted: i
                } = o.signal,
                a = i && r.allowStaleOnFetchAbort,
                c = a || r.allowStaleOnFetchRejection,
                l = c || r.noDeleteOnFetchRejection,
                d = u;
              if (this.#X[t] === u) {
                !l || !s && void 0 === d.__staleWhileFetching ? this.#Se(e, "fetch") : a || (this.#X[t] = d.__staleWhileFetching);
              }
              if (c) return r.status && void 0 !== d.__staleWhileFetching && (r.status.returnedStale = !0), d.__staleWhileFetching;
              if (d.__returned === d) throw n;
            };
          r.status && (r.status.fetchDispatched = !0);
          const u = new Promise((t, n) => {
              const i = this.#z?.(e, s, a);
              i && i instanceof Promise && i.then(e => t(void 0 === e ? void 0 : e), n), o.signal.addEventListener("abort", () => {
                r.ignoreFetchAbort && !r.allowStaleOnFetchAbort || (t(void 0), r.allowStaleOnFetchAbort && (t = e => c(e, !0)));
              });
            }).then(c, e => (r.status && (r.status.fetchRejected = !0, r.status.fetchError = e), l(e, !1))),
            d = Object.assign(u, {
              __abortController: o,
              __staleWhileFetching: s,
              __returned: void 0
            });
          return void 0 === t ? (this.set(e, d, {
            ...a.options,
            status: void 0
          }), t = this.#Y.get(e)) : this.#X[t] = d, d;
        }
        #me(e) {
          if (!this.#ue) return !1;
          const t = e;
          return !!t && t instanceof Promise && t.hasOwnProperty("__staleWhileFetching") && t.__abortController instanceof g;
        }
        async fetch(e, t = {}) {
          const {
            allowStale: r = this.allowStale,
            updateAgeOnGet: n = this.updateAgeOnGet,
            noDeleteOnStaleGet: s = this.noDeleteOnStaleGet,
            ttl: o = this.ttl,
            noDisposeOnSet: i = this.noDisposeOnSet,
            size: a = 0,
            sizeCalculation: c = this.sizeCalculation,
            noUpdateTTL: l = this.noUpdateTTL,
            noDeleteOnFetchRejection: u = this.noDeleteOnFetchRejection,
            allowStaleOnFetchRejection: d = this.allowStaleOnFetchRejection,
            ignoreFetchAbort: p = this.ignoreFetchAbort,
            allowStaleOnFetchAbort: m = this.allowStaleOnFetchAbort,
            context: h,
            forceRefresh: f = !1,
            status: g,
            signal: y
          } = t;
          if (!this.#ue) return g && (g.fetch = "get"), this.get(e, {
            allowStale: r,
            updateAgeOnGet: n,
            noDeleteOnStaleGet: s,
            status: g
          });
          const w = {
            allowStale: r,
            updateAgeOnGet: n,
            noDeleteOnStaleGet: s,
            ttl: o,
            noDisposeOnSet: i,
            size: a,
            sizeCalculation: c,
            noUpdateTTL: l,
            noDeleteOnFetchRejection: u,
            allowStaleOnFetchRejection: d,
            allowStaleOnFetchAbort: m,
            ignoreFetchAbort: p,
            status: g,
            signal: y
          };
          let v = this.#Y.get(e);
          if (void 0 === v) {
            g && (g.fetch = "miss");
            const t = this.#he(e, v, w, h);
            return t.__returned = t;
          }
          {
            const t = this.#X[v];
            if (this.#me(t)) {
              const e = r && void 0 !== t.__staleWhileFetching;
              return g && (g.fetch = "inflight", e && (g.returnedStale = !0)), e ? t.__staleWhileFetching : t.__returned = t;
            }
            const s = this.#we(v);
            if (!f && !s) return g && (g.fetch = "hit"), this.#fe(v), n && this.#ke(v), g && this.#xe(g, v), t;
            const o = this.#he(e, v, w, h),
              i = void 0 !== o.__staleWhileFetching && r;
            return g && (g.fetch = s ? "stale" : "refresh", i && s && (g.returnedStale = !0)), i ? o.__staleWhileFetching : o.__returned = o;
          }
        }
        async forceFetch(e, t = {}) {
          const r = await this.fetch(e, t);
          if (void 0 === r) throw new Error("fetch() returned undefined");
          return r;
        }
        memo(e, t = {}) {
          const r = this.#W;
          if (!r) throw new Error("no memoMethod provided to constructor");
          const {
              context: n,
              forceRefresh: s,
              ...o
            } = t,
            i = this.get(e, o);
          if (!s && void 0 !== i) return i;
          const a = r(e, i, {
            options: o,
            context: n
          });
          return this.set(e, a, o), a;
        }
        get(e, t = {}) {
          const {
              allowStale: r = this.allowStale,
              updateAgeOnGet: n = this.updateAgeOnGet,
              noDeleteOnStaleGet: s = this.noDeleteOnStaleGet,
              status: o
            } = t,
            i = this.#Y.get(e);
          if (void 0 !== i) {
            const t = this.#X[i],
              a = this.#me(t);
            return o && this.#xe(o, i), this.#we(i) ? (o && (o.get = "stale"), a ? (o && r && void 0 !== t.__staleWhileFetching && (o.returnedStale = !0), r ? t.__staleWhileFetching : void 0) : (s || this.#Se(e, "expire"), o && r && (o.returnedStale = !0), r ? t : void 0)) : (o && (o.get = "hit"), a ? t.__staleWhileFetching : (this.#fe(i), n && this.#ke(i), t));
          }
          o && (o.get = "miss");
        }
        #Ae(e, t) {
          this.#ee[t] = e, this.#Z[e] = t;
        }
        #fe(e) {
          e !== this.#re && (e === this.#te ? this.#te = this.#Z[e] : this.#Ae(this.#ee[e], this.#Z[e]), this.#Ae(this.#re, e), this.#re = e);
        }
        delete(e) {
          return this.#Se(e, "delete");
        }
        #Se(e, t) {
          let r = !1;
          if (0 !== this.#K) {
            const n = this.#Y.get(e);
            if (void 0 !== n) if (this.#ce?.[n] && (clearTimeout(this.#ce?.[n]), this.#ce[n] = void 0), r = !0, 1 === this.#K) this.#Re(t);else {
              this.#Ee(n);
              const r = this.#X[n];
              if (this.#me(r) ? r.__abortController.abort(new Error("deleted")) : (this.#le || this.#de) && (this.#le && this.#$?.(r, e, t), this.#de && this.#se?.push([r, e, t])), this.#Y.delete(e), this.#Q[n] = void 0, this.#X[n] = void 0, n === this.#re) this.#re = this.#ee[n];else if (n === this.#te) this.#te = this.#Z[n];else {
                const e = this.#ee[n];
                this.#Z[e] = this.#Z[n];
                const t = this.#Z[n];
                this.#ee[t] = this.#ee[n];
              }
              this.#K--, this.#ne.push(n);
            }
          }
          if (this.#de && this.#se?.length) {
            const e = this.#se;
            let t;
            for (; t = e?.shift();) this.#G?.(...t);
          }
          return r;
        }
        clear() {
          return this.#Re("delete");
        }
        #Re(e) {
          for (const t of this.#ye({
            allowStale: !0
          })) {
            const r = this.#X[t];
            if (this.#me(r)) r.__abortController.abort(new Error("deleted"));else {
              const n = this.#Q[t];
              this.#le && this.#$?.(r, n, e), this.#de && this.#se?.push([r, n, e]);
            }
          }
          if (this.#Y.clear(), this.#X.fill(void 0), this.#Q.fill(void 0), this.#ae && this.#ie) {
            this.#ae.fill(0), this.#ie.fill(0);
            for (const e of this.#ce ?? []) void 0 !== e && clearTimeout(e);
            this.#ce?.fill(void 0);
          }
          if (this.#oe && this.#oe.fill(0), this.#te = 0, this.#re = 0, this.#ne.length = 0, this.#V = 0, this.#K = 0, this.#de && this.#se) {
            const e = this.#se;
            let t;
            for (; t = e?.shift();) this.#G?.(...t);
          }
        }
      }
      var k = r(4573),
        x = r(73024),
        E = r(37949),
        I = r(98875),
        T = r(44498),
        C = r(62671),
        P = r(75106),
        A = r(87158),
        R = r(97051),
        M = r(68388);
      const J = "path is empty or only whitespace",
        O = async e => {
          const t = (0, M.o1)(e);
          try {
            return await (0, n.realpath)(t);
          } catch {
            return t;
          }
        },
        B = "CURSOR_FORCED_SHELL_EGRESS_NETWORK_DEFAULT",
        D = "CURSOR_FORCED_SHELL_EGRESS_DEPENDENCY_DENY_DOMAINS",
        q = /\$\(|`|<\(|>\(/,
        N = /[;&|]/;
      let F, U, L, $;
      function j() {
        if (void 0 === F) {
          const e = (process.env.CURSOR_FORCED_SHELL_EGRESS ?? "").trim().toLowerCase();
          F = "" !== e && "0" !== e && "false" !== e && "off" !== e;
        }
        return F;
      }
      function G(e) {
        const t = (process.env[e] ?? "").trim();
        if (t) try {
          return new RegExp(t, "i"), t;
        } catch (t) {
          throw new Error(`[forced-egress] invalid regex in ${e}: ${String(t)}`);
        }
      }
      function z(e) {
        return (process.env[e] ?? "").split(",").map(e => e.trim()).filter(e => e.length > 0);
      }
      function W(e) {
        const t = (process.env[e] ?? "").split(":").map(e => e.trim()).filter(e => e.length > 0),
          r = t.filter(e => e.startsWith("/")),
          n = t.length - r.length;
        return n > 0 && console.error(`[forced-egress] ignoring ${n} non-absolute path(s) in ${e}.`), r;
      }
      function H() {
        if (void 0 === $) {
          const e = (process.env[B] ?? "").trim().toLowerCase();
          let t = "deny";
          "allow" === e || "deny" === e ? t = e : "" !== e && console.error(`[forced-egress] ignoring invalid value in ${B} (expected "allow" or "deny"); using "deny".`);
          const r = z("CURSOR_FORCED_SHELL_EGRESS_DENY_DOMAINS"),
            n = (process.env[D] ?? "").trim();
          let s = r;
          "none" === n.toLowerCase() ? s = [] : "" !== n && (s = z(D)), $ = {
            networkDefault: t,
            denyDomains: r,
            dependencyDenyDomains: s,
            allowDomains: z("CURSOR_FORCED_SHELL_EGRESS_ALLOW_DOMAINS"),
            writablePaths: W("CURSOR_FORCED_SHELL_EGRESS_WRITABLE_PATHS")
          };
        }
        return $;
      }
      function K(e, t, r = {}) {
        const n = [G(e), G(t)].filter(e => void 0 !== e).map(e => `(?:${e})`);
        if (0 === n.length) return null;
        const s = n.join("|"),
          o = r.anchorToExecutable ? `^\\s*(?:[A-Za-z_][A-Za-z0-9_]*=[^\\s]*\\s+)*(?:${s})` : s;
        return new RegExp(o, "i");
      }