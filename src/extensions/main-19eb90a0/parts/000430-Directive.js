"use strict";

      r.d(t, {
        EVC: () => gn,
        waD: () => up,
        Rxj: () => wn,
        _Ji: () => An,
        BNF: () => i,
        $1H: () => js,
        khl: () => El,
        E1e: () => Ze,
        KOV: () => fn,
        O0K: () => Dd,
        aAA: () => Nd,
        gRo: () => Fd,
        Npg: () => Gd,
        DvK: () => cd,
        VzO: () => Cn,
        utt: () => yo,
        x7h: () => Do,
        NB: () => wd,
        Px0: () => hn,
        o_K: () => Pn,
        $3f: () => Mr,
        KpW: () => bn,
        aZ7: () => Su,
        S5n: () => Bs,
        mAh: () => du,
        r5P: () => u,
        hQM: () => Vt,
        V2h: () => mr,
        BQk: () => rr,
        ky5: () => $e,
        T2h: () => Td,
        a82: () => Fe.a8,
        myO: () => pu,
        Zu2: () => mp,
        yeE: () => Ve,
        o9_: () => Te,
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
      var d = r(57736);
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
        static #D = !1;
        static create(e) {
          const t = v(e);
          if (!t) return [];
          b.#D = !0;
          const r = new b(e, t);
          return b.#D = !1, r;
        }
        constructor(e, t) {
          if (!b.#D) throw new TypeError("instantiate Stack using Stack.create(n)");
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
        #N;
        #U;
        #F;
        #$;
        #L;
        #j;
        #G;
        #z;
        get perf() {
          return this.#z;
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
        #H;
        #W;
        #K;
        #V;
        #Y;
        #Z;
        #Q;
        #X;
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
        static unsafeExposeInternals(e) {
          return {
            starts: e.#se,
            ttls: e.#oe,
            autopurgeTimers: e.#ie,
            sizes: e.#ne,
            keyMap: e.#K,
            keyList: e.#V,
            valList: e.#Y,
            next: e.#Z,
            prev: e.#Q,
            get head() {
              return e.#X;
            },
            get tail() {
              return e.#ee;
            },
            free: e.#te,
            isBackgroundFetch: t => e.#de(t),
            backgroundFetch: (t, r, n, s) => e.#pe(t, r, n, s),
            moveToTail: t => e.#me(t),
            indexes: t => e.#he(t),
            rindexes: t => e.#fe(t),
            isStale: t => e.#ge(t)
          };
        }
        get max() {
          return this.#N;
        }
        get maxSize() {
          return this.#U;
        }
        get calculatedSize() {
          return this.#W;
        }
        get size() {
          return this.#H;
        }
        get fetchMethod() {
          return this.#j;
        }
        get memoMethod() {
          return this.#G;
        }
        get dispose() {
          return this.#F;
        }
        get onInsert() {
          return this.#$;
        }
        get disposeAfter() {
          return this.#L;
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
            memoMethod: I,
            noDeleteOnFetchRejection: x,
            noDeleteOnStaleGet: E,
            allowStaleOnFetchRejection: C,
            allowStaleOnFetchAbort: T,
            ignoreFetchAbort: P,
            perf: A
          } = e;
          if (void 0 !== A && "function" != typeof A?.now) throw new TypeError("perf option must have a now() method if specified");
          if (this.#z = A ?? p, 0 !== t && !w(t)) throw new TypeError("max option must be a nonnegative integer");
          const J = t ? v(t) : Array;
          if (!J) throw new Error("invalid max value: " + t);
          if (this.#N = t, this.#U = g, this.maxEntrySize = y || this.#U, this.sizeCalculation = _, this.sizeCalculation) {
            if (!this.#U && !this.maxEntrySize) throw new TypeError("cannot set sizeCalculation without setting maxSize or maxEntrySize");
            if ("function" != typeof this.sizeCalculation) throw new TypeError("sizeCalculation set to non-function");
          }
          if (void 0 !== I && "function" != typeof I) throw new TypeError("memoMethod must be a function if defined");
          if (this.#G = I, void 0 !== k && "function" != typeof k) throw new TypeError("fetchMethod must be a function if specified");
          if (this.#j = k, this.#ce = !!k, this.#K = new Map(), this.#V = new Array(t).fill(void 0), this.#Y = new Array(t).fill(void 0), this.#Z = new J(t), this.#Q = new J(t), this.#X = 0, this.#ee = 0, this.#te = b.create(t), this.#H = 0, this.#W = 0, "function" == typeof c && (this.#F = c), "function" == typeof l && (this.#$ = l), "function" == typeof u ? (this.#L = u, this.#re = []) : (this.#L = void 0, this.#re = void 0), this.#ae = !!this.#F, this.#ue = !!this.#$, this.#le = !!this.#L, this.noDisposeOnSet = !!d, this.noUpdateTTL = !!h, this.noDeleteOnFetchRejection = !!x, this.allowStaleOnFetchRejection = !!C, this.allowStaleOnFetchAbort = !!T, this.ignoreFetchAbort = !!P, 0 !== this.maxEntrySize) {
            if (0 !== this.#U && !w(this.#U)) throw new TypeError("maxSize must be a positive integer if specified");
            if (!w(this.maxEntrySize)) throw new TypeError("maxEntrySize must be a positive integer if specified");
            this.#ye();
          }
          if (this.allowStale = !!a, this.noDeleteOnStaleGet = !!E, this.updateAgeOnGet = !!o, this.updateAgeOnHas = !!i, this.ttlResolution = w(n) || 0 === n ? n : 1, this.ttlAutopurge = !!s, this.ttl = r || 0, this.ttl) {
            if (!w(this.ttl)) throw new TypeError("ttl must be a positive integer if specified");
            this.#we();
          }
          if (0 === this.#N && 0 === this.ttl && 0 === this.#U) throw new TypeError("At least one of max, maxSize, or ttl is required");
          if (!this.ttlAutopurge && !this.#N && !this.#U) {
            const e = "LRU_CACHE_UNBOUNDED";
            if ((e => !m.has(e))(e)) {
              m.add(e);
              f("TTL caching without ttlAutopurge, max, or maxSize can result in unbounded memory consumption.", "UnboundedCacheWarning", e, S);
            }
          }
        }
        getRemainingTTL(e) {
          return this.#K.has(e) ? 1 / 0 : 0;
        }
        #we() {
          const e = new _(this.#N),
            t = new _(this.#N);
          this.#oe = e, this.#se = t;
          const r = this.ttlAutopurge ? new Array(this.#N) : void 0;
          this.#ie = r, this.#ve = (n, s, o = this.#z.now()) => {
            if (t[n] = 0 !== s ? o : 0, e[n] = s, r?.[n] && (clearTimeout(r[n]), r[n] = void 0), 0 !== s && r) {
              const e = setTimeout(() => {
                this.#ge(n) && this.#_e(this.#V[n], "expire");
              }, s + 1);
              e.unref && e.unref(), r[n] = e;
            }
          }, this.#be = r => {
            t[r] = 0 !== e[r] ? this.#z.now() : 0;
          }, this.#Se = (r, o) => {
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
            const e = this.#z.now();
            if (this.ttlResolution > 0) {
              n = e;
              const t = setTimeout(() => n = 0, this.ttlResolution);
              t.unref && t.unref();
            }
            return e;
          };
          this.getRemainingTTL = r => {
            const o = this.#K.get(r);
            if (void 0 === o) return 0;
            const i = e[o],
              a = t[o];
            if (!i || !a) return 1 / 0;
            return i - ((n || s()) - a);
          }, this.#ge = r => {
            const o = t[r],
              i = e[r];
            return !!i && !!o && (n || s()) - o > i;
          };
        }
        #be = () => {};
        #Se = () => {};
        #ve = () => {};
        #ge = () => !1;
        #ye() {
          const e = new _(this.#N);
          this.#W = 0, this.#ne = e, this.#ke = t => {
            this.#W -= e[t], e[t] = 0;
          }, this.#Ie = (e, t, r, n) => {
            if (this.#de(t)) return 0;
            if (!w(r)) {
              if (!n) throw new TypeError("invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set.");
              if ("function" != typeof n) throw new TypeError("sizeCalculation must be a function");
              if (r = n(t, e), !w(r)) throw new TypeError("sizeCalculation return invalid (expect positive integer)");
            }
            return r;
          }, this.#xe = (t, r, n) => {
            if (e[t] = r, this.#U) {
              const r = this.#U - e[t];
              for (; this.#W > r;) this.#Ee(!0);
            }
            this.#W += e[t], n && (n.entrySize = r, n.totalCalculatedSize = this.#W);
          };
        }
        #ke = e => {};
        #xe = (e, t, r) => {};
        #Ie = (e, t, r, n) => {
          if (r || n) throw new TypeError("cannot set size without setting maxSize or maxEntrySize on cache");
          return 0;
        };
        *#he({
          allowStale: e = this.allowStale
        } = {}) {
          if (this.#H) for (let t = this.#ee; this.#Ce(t) && (!e && this.#ge(t) || (yield t), t !== this.#X);) t = this.#Q[t];
        }
        *#fe({
          allowStale: e = this.allowStale
        } = {}) {
          if (this.#H) for (let t = this.#X; this.#Ce(t) && (!e && this.#ge(t) || (yield t), t !== this.#ee);) t = this.#Z[t];
        }
        #Ce(e) {
          return void 0 !== e && this.#K.get(this.#V[e]) === e;
        }
        *entries() {
          for (const e of this.#he()) void 0 === this.#Y[e] || void 0 === this.#V[e] || this.#de(this.#Y[e]) || (yield [this.#V[e], this.#Y[e]]);
        }
        *rentries() {
          for (const e of this.#fe()) void 0 === this.#Y[e] || void 0 === this.#V[e] || this.#de(this.#Y[e]) || (yield [this.#V[e], this.#Y[e]]);
        }
        *keys() {
          for (const e of this.#he()) {
            const t = this.#V[e];
            void 0 === t || this.#de(this.#Y[e]) || (yield t);
          }
        }
        *rkeys() {
          for (const e of this.#fe()) {
            const t = this.#V[e];
            void 0 === t || this.#de(this.#Y[e]) || (yield t);
          }
        }
        *values() {
          for (const e of this.#he()) {
            void 0 === this.#Y[e] || this.#de(this.#Y[e]) || (yield this.#Y[e]);
          }
        }
        *rvalues() {
          for (const e of this.#fe()) {
            void 0 === this.#Y[e] || this.#de(this.#Y[e]) || (yield this.#Y[e]);
          }
        }
        [Symbol.iterator]() {
          return this.entries();
        }
        [Symbol.toStringTag] = "LRUCache";
        find(e, t = {}) {
          for (const r of this.#he()) {
            const n = this.#Y[r],
              s = this.#de(n) ? n.__staleWhileFetching : n;
            if (void 0 !== s && e(s, this.#V[r], this)) return this.get(this.#V[r], t);
          }
        }
        forEach(e, t = this) {
          for (const r of this.#he()) {
            const n = this.#Y[r],
              s = this.#de(n) ? n.__staleWhileFetching : n;
            void 0 !== s && e.call(t, s, this.#V[r], this);
          }
        }
        rforEach(e, t = this) {
          for (const r of this.#fe()) {
            const n = this.#Y[r],
              s = this.#de(n) ? n.__staleWhileFetching : n;
            void 0 !== s && e.call(t, s, this.#V[r], this);
          }
        }
        purgeStale() {
          let e = !1;
          for (const t of this.#fe({
            allowStale: !0
          })) this.#ge(t) && (this.#_e(this.#V[t], "expire"), e = !0);
          return e;
        }
        info(e) {
          const t = this.#K.get(e);
          if (void 0 === t) return;
          const r = this.#Y[t],
            n = this.#de(r) ? r.__staleWhileFetching : r;
          if (void 0 === n) return;
          const s = {
            value: n
          };
          if (this.#oe && this.#se) {
            const e = this.#oe[t],
              r = this.#se[t];
            if (e && r) {
              const t = e - (this.#z.now() - r);
              s.ttl = t, s.start = Date.now();
            }
          }
          return this.#ne && (s.size = this.#ne[t]), s;
        }
        dump() {
          const e = [];
          for (const t of this.#he({
            allowStale: !0
          })) {
            const r = this.#V[t],
              n = this.#Y[t],
              s = this.#de(n) ? n.__staleWhileFetching : n;
            if (void 0 === s || void 0 === r) continue;
            const o = {
              value: s
            };
            if (this.#oe && this.#se) {
              o.ttl = this.#oe[t];
              const e = this.#z.now() - this.#se[t];
              o.start = Math.floor(Date.now() - e);
            }
            this.#ne && (o.size = this.#ne[t]), e.unshift([r, o]);
          }
          return e;
        }
        load(e) {
          this.clear();
          for (const [t, r] of e) {
            if (r.start) {
              const e = Date.now() - r.start;
              r.start = this.#z.now() - e;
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
          if (this.maxEntrySize && l > this.maxEntrySize) return a && (a.set = "miss", a.maxEntrySizeExceeded = !0), this.#_e(e, "set"), this;
          let u = 0 === this.#H ? void 0 : this.#K.get(e);
          if (void 0 === u) u = 0 === this.#H ? this.#ee : 0 !== this.#te.length ? this.#te.pop() : this.#H === this.#N ? this.#Ee(!1) : this.#H, this.#V[u] = e, this.#Y[u] = t, this.#K.set(e, u), this.#Z[this.#ee] = u, this.#Q[u] = this.#ee, this.#ee = u, this.#H++, this.#xe(u, l, a), a && (a.set = "add"), c = !1, this.#ue && this.#$?.(t, e, "add");else {
            this.#me(u);
            const r = this.#Y[u];
            if (t !== r) {
              if (this.#ce && this.#de(r)) {
                r.__abortController.abort(new Error("replaced"));
                const {
                  __staleWhileFetching: t
                } = r;
                void 0 === t || o || (this.#ae && this.#F?.(t, e, "set"), this.#le && this.#re?.push([t, e, "set"]));
              } else o || (this.#ae && this.#F?.(r, e, "set"), this.#le && this.#re?.push([r, e, "set"]));
              if (this.#ke(u), this.#xe(u, l, a), this.#Y[u] = t, a) {
                a.set = "replace";
                const e = r && this.#de(r) ? r.__staleWhileFetching : r;
                void 0 !== e && (a.oldValue = e);
              }
            } else a && (a.set = "update");
            this.#ue && this.onInsert?.(t, e, t === r ? "update" : "replace");
          }
          if (0 === n || this.#oe || this.#we(), this.#oe && (c || this.#ve(u, n, s), a && this.#Se(a, u)), !o && this.#le && this.#re) {
            const e = this.#re;
            let t;
            for (; t = e?.shift();) this.#L?.(...t);
          }
          return this;
        }
        pop() {
          try {
            for (; this.#H;) {
              const e = this.#Y[this.#X];
              if (this.#Ee(!0), this.#de(e)) {
                if (e.__staleWhileFetching) return e.__staleWhileFetching;
              } else if (void 0 !== e) return e;
            }
          } finally {
            if (this.#le && this.#re) {
              const e = this.#re;
              let t;
              for (; t = e?.shift();) this.#L?.(...t);
            }
          }
        }
        #Ee(e) {
          const t = this.#X,
            r = this.#V[t],
            n = this.#Y[t];
          return this.#ce && this.#de(n) ? n.__abortController.abort(new Error("evicted")) : (this.#ae || this.#le) && (this.#ae && this.#F?.(n, r, "evict"), this.#le && this.#re?.push([n, r, "evict"])), this.#ke(t), this.#ie?.[t] && (clearTimeout(this.#ie[t]), this.#ie[t] = void 0), e && (this.#V[t] = void 0, this.#Y[t] = void 0, this.#te.push(t)), 1 === this.#H ? (this.#X = this.#ee = 0, this.#te.length = 0) : this.#X = this.#Z[t], this.#K.delete(r), this.#H--, t;
        }
        has(e, t = {}) {
          const {
              updateAgeOnHas: r = this.updateAgeOnHas,
              status: n
            } = t,
            s = this.#K.get(e);
          if (void 0 !== s) {
            const e = this.#Y[s];
            if (this.#de(e) && void 0 === e.__staleWhileFetching) return !1;
            if (!this.#ge(s)) return r && this.#be(s), n && (n.has = "hit", this.#Se(n, s)), !0;
            n && (n.has = "stale", this.#Se(n, s));
          } else n && (n.has = "miss");
          return !1;
        }
        peek(e, t = {}) {
          const {
              allowStale: r = this.allowStale
            } = t,
            n = this.#K.get(e);
          if (void 0 === n || !r && this.#ge(n)) return;
          const s = this.#Y[n];
          return this.#de(s) ? s.__staleWhileFetching : s;
        }
        #pe(e, t, r, n) {
          const s = void 0 === t ? void 0 : this.#Y[t];
          if (this.#de(s)) return s;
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
                m = this.#Y[t];
              return (m === u || c && s && void 0 === m) && (void 0 === n ? void 0 !== p.__staleWhileFetching ? this.#Y[t] = p.__staleWhileFetching : this.#_e(e, "fetch") : (r.status && (r.status.fetchUpdated = !0), this.set(e, n, a.options))), n;
            },
            l = (n, s) => {
              const {
                  aborted: i
                } = o.signal,
                a = i && r.allowStaleOnFetchAbort,
                c = a || r.allowStaleOnFetchRejection,
                l = c || r.noDeleteOnFetchRejection,
                d = u;
              if (this.#Y[t] === u) {
                !l || !s && void 0 === d.__staleWhileFetching ? this.#_e(e, "fetch") : a || (this.#Y[t] = d.__staleWhileFetching);
              }
              if (c) return r.status && void 0 !== d.__staleWhileFetching && (r.status.returnedStale = !0), d.__staleWhileFetching;
              if (d.__returned === d) throw n;
            };
          r.status && (r.status.fetchDispatched = !0);
          const u = new Promise((t, n) => {
              const i = this.#j?.(e, s, a);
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
          }), t = this.#K.get(e)) : this.#Y[t] = d, d;
        }
        #de(e) {
          if (!this.#ce) return !1;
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
          if (!this.#ce) return g && (g.fetch = "get"), this.get(e, {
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
          let v = this.#K.get(e);
          if (void 0 === v) {
            g && (g.fetch = "miss");
            const t = this.#pe(e, v, w, h);
            return t.__returned = t;
          }
          {
            const t = this.#Y[v];
            if (this.#de(t)) {
              const e = r && void 0 !== t.__staleWhileFetching;
              return g && (g.fetch = "inflight", e && (g.returnedStale = !0)), e ? t.__staleWhileFetching : t.__returned = t;
            }
            const s = this.#ge(v);
            if (!f && !s) return g && (g.fetch = "hit"), this.#me(v), n && this.#be(v), g && this.#Se(g, v), t;
            const o = this.#pe(e, v, w, h),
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
          const r = this.#G;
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
            i = this.#K.get(e);
          if (void 0 !== i) {
            const t = this.#Y[i],
              a = this.#de(t);
            return o && this.#Se(o, i), this.#ge(i) ? (o && (o.get = "stale"), a ? (o && r && void 0 !== t.__staleWhileFetching && (o.returnedStale = !0), r ? t.__staleWhileFetching : void 0) : (s || this.#_e(e, "expire"), o && r && (o.returnedStale = !0), r ? t : void 0)) : (o && (o.get = "hit"), a ? t.__staleWhileFetching : (this.#me(i), n && this.#be(i), t));
          }
          o && (o.get = "miss");
        }
        #Te(e, t) {
          this.#Q[t] = e, this.#Z[e] = t;
        }
        #me(e) {
          e !== this.#ee && (e === this.#X ? this.#X = this.#Z[e] : this.#Te(this.#Q[e], this.#Z[e]), this.#Te(this.#ee, e), this.#ee = e);
        }
        delete(e) {
          return this.#_e(e, "delete");
        }
        #_e(e, t) {
          let r = !1;
          if (0 !== this.#H) {
            const n = this.#K.get(e);
            if (void 0 !== n) if (this.#ie?.[n] && (clearTimeout(this.#ie?.[n]), this.#ie[n] = void 0), r = !0, 1 === this.#H) this.#Pe(t);else {
              this.#ke(n);
              const r = this.#Y[n];
              if (this.#de(r) ? r.__abortController.abort(new Error("deleted")) : (this.#ae || this.#le) && (this.#ae && this.#F?.(r, e, t), this.#le && this.#re?.push([r, e, t])), this.#K.delete(e), this.#V[n] = void 0, this.#Y[n] = void 0, n === this.#ee) this.#ee = this.#Q[n];else if (n === this.#X) this.#X = this.#Z[n];else {
                const e = this.#Q[n];
                this.#Z[e] = this.#Z[n];
                const t = this.#Z[n];
                this.#Q[t] = this.#Q[n];
              }
              this.#H--, this.#te.push(n);
            }
          }
          if (this.#le && this.#re?.length) {
            const e = this.#re;
            let t;
            for (; t = e?.shift();) this.#L?.(...t);
          }
          return r;
        }
        clear() {
          return this.#Pe("delete");
        }
        #Pe(e) {
          for (const t of this.#fe({
            allowStale: !0
          })) {
            const r = this.#Y[t];
            if (this.#de(r)) r.__abortController.abort(new Error("deleted"));else {
              const n = this.#V[t];
              this.#ae && this.#F?.(r, n, e), this.#le && this.#re?.push([r, n, e]);
            }
          }
          if (this.#K.clear(), this.#Y.fill(void 0), this.#V.fill(void 0), this.#oe && this.#se) {
            this.#oe.fill(0), this.#se.fill(0);
            for (const e of this.#ie ?? []) void 0 !== e && clearTimeout(e);
            this.#ie?.fill(void 0);
          }
          if (this.#ne && this.#ne.fill(0), this.#X = 0, this.#ee = 0, this.#te.length = 0, this.#W = 0, this.#H = 0, this.#le && this.#re) {
            const e = this.#re;
            let t;
            for (; t = e?.shift();) this.#L?.(...t);
          }
        }
      }
      var k = r(4573),
        I = r(73024),
        x = r(37949),
        E = r(98875),
        C = r(44498),
        T = r(62671),
        P = r(75106),
        A = r(87158),
        J = r(97051),
        R = r(68388);
      const B = "path is empty or only whitespace",
        M = async e => {
          const t = (0, R.o1)(e);
          try {
            return await (0, n.realpath)(t);
          } catch {
            return t;
          }
        },
        q = "CURSOR_FORCED_SHELL_EGRESS_NETWORK_DEFAULT",
        O = "CURSOR_FORCED_SHELL_EGRESS_DEPENDENCY_DENY_DOMAINS",
        D = /\$\(|`|<\(|>\(/,
        N = /[;&|]/;
      let U, F, $, L;
      function j() {
        if (void 0 === U) {
          const e = (process.env.CURSOR_FORCED_SHELL_EGRESS ?? "").trim().toLowerCase();
          U = "" !== e && "0" !== e && "false" !== e && "off" !== e;
        }
        return U;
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
      function H(e) {
        const t = (process.env[e] ?? "").split(":").map(e => e.trim()).filter(e => e.length > 0),
          r = t.filter(e => e.startsWith("/")),
          n = t.length - r.length;
        return n > 0 && console.error(`[forced-egress] ignoring ${n} non-absolute path(s) in ${e}.`), r;
      }
      function W() {
        if (void 0 === L) {
          const e = (process.env[q] ?? "").trim().toLowerCase();
          let t = "deny";
          "allow" === e || "deny" === e ? t = e : "" !== e && console.error(`[forced-egress] ignoring invalid value in ${q} (expected "allow" or "deny"); using "deny".`);
          const r = z("CURSOR_FORCED_SHELL_EGRESS_DENY_DOMAINS"),
            n = (process.env[O] ?? "").trim();
          let s = r;
          "none" === n.toLowerCase() ? s = [] : "" !== n && (s = z(O)), L = {
            networkDefault: t,
            denyDomains: r,
            dependencyDenyDomains: s,
            allowDomains: z("CURSOR_FORCED_SHELL_EGRESS_ALLOW_DOMAINS"),
            writablePaths: H("CURSOR_FORCED_SHELL_EGRESS_WRITABLE_PATHS")
          };
        }
        return L;
      }
      function K(e, t, r = {}) {
        const n = [G(e), G(t)].filter(e => void 0 !== e).map(e => `(?:${e})`);
        if (0 === n.length) return null;
        const s = n.join("|"),
          o = r.anchorToExecutable ? `^\\s*(?:[A-Za-z_][A-Za-z0-9_]*=[^\\s]*\\s+)*(?:${s})` : s;
        return new RegExp(o, "i");
      }