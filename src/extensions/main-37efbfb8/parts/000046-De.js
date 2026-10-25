class De {
      get perf() {
        return Se(this, L, "f");
      }
      static unsafeExposeInternals(e) {
        return {
          starts: Se(e, z, "f"),
          ttls: Se(e, X, "f"),
          sizes: Se(e, J, "f"),
          keyMap: Se(e, B, "f"),
          keyList: Se(e, q, "f"),
          valList: Se(e, V, "f"),
          next: Se(e, W, "f"),
          prev: Se(e, H, "f"),
          get head() {
            return Se(e, $, "f");
          },
          get tail() {
            return Se(e, K, "f");
          },
          free: Se(e, j, "f"),
          isBackgroundFetch: a => Se(e, w, "m", ge).call(e, a),
          backgroundFetch: (a, n, t, s) => Se(e, w, "m", _e).call(e, a, n, t, s),
          moveToTail: a => Se(e, w, "m", he).call(e, a),
          indexes: a => Se(e, w, "m", pe).call(e, a),
          rindexes: a => Se(e, w, "m", ce).call(e, a),
          isStale: a => Se(e, re, "f").call(e, a)
        };
      }
      get max() {
        return Se(this, A, "f");
      }
      get maxSize() {
        return Se(this, O, "f");
      }
      get calculatedSize() {
        return Se(this, G, "f");
      }
      get size() {
        return Se(this, x, "f");
      }
      get fetchMethod() {
        return Se(this, U, "f");
      }
      get memoMethod() {
        return Se(this, F, "f");
      }
      get dispose() {
        return Se(this, M, "f");
      }
      get onInsert() {
        return Se(this, P, "f");
      }
      get disposeAfter() {
        return Se(this, D, "f");
      }
      constructor(e) {
        w.add(this), A.set(this, void 0), O.set(this, void 0), M.set(this, void 0), P.set(this, void 0), D.set(this, void 0), U.set(this, void 0), F.set(this, void 0), L.set(this, void 0), x.set(this, void 0), G.set(this, void 0), B.set(this, void 0), q.set(this, void 0), V.set(this, void 0), W.set(this, void 0), H.set(this, void 0), $.set(this, void 0), K.set(this, void 0), j.set(this, void 0), Y.set(this, void 0), J.set(this, void 0), z.set(this, void 0), X.set(this, void 0), Q.set(this, void 0), Z.set(this, void 0), ee.set(this, void 0), ae.set(this, void 0), te.set(this, () => {}), se.set(this, () => {}), oe.set(this, () => {}), re.set(this, () => !1), me.set(this, e => {}), de.set(this, (e, a, n) => {}), le.set(this, (e, a, n, t) => {
          if (n || t) throw new TypeError("cannot set size without setting maxSize or maxEntrySize on cache");
          return 0;
        }), this[Ee] = "LRUCache";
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
        if (ye(this, L, S ?? Re, "f"), 0 !== a && !Ae(a)) throw new TypeError("max option must be a nonnegative integer");
        const R = a ? Oe(a) : Array;
        if (!R) throw new Error(`invalid max value: ${a}`);
        if (ye(this, A, a, "f"), ye(this, O, u, "f"), this.maxEntrySize = T || Se(this, O, "f"), this.sizeCalculation = _, this.sizeCalculation) {
          if (!Se(this, O, "f") && !this.maxEntrySize) throw new TypeError("cannot set sizeCalculation without setting maxSize or maxEntrySize");
          if ("function" != typeof this.sizeCalculation) throw new TypeError("sizeCalculation set to non-function");
        }
        if (void 0 !== k && "function" != typeof k) throw new TypeError("memoMethod must be a function if defined");
        if (ye(this, F, k, "f"), void 0 !== g && "function" != typeof g) throw new TypeError("fetchMethod must be a function if specified");
        if (ye(this, U, g, "f"), ye(this, Z, !!g, "f"), ye(this, B, new Map(), "f"), ye(this, q, new Array(a).fill(void 0), "f"), ye(this, V, new Array(a).fill(void 0), "f"), ye(this, W, new R(a), "f"), ye(this, H, new R(a), "f"), ye(this, $, 0, "f"), ye(this, K, 0, "f"), ye(this, j, Pe.create(a), "f"), ye(this, x, 0, "f"), ye(this, G, 0, "f"), "function" == typeof m && ye(this, M, m, "f"), "function" == typeof d && ye(this, P, d, "f"), "function" == typeof l ? (ye(this, D, l, "f"), ye(this, Y, [], "f")) : (ye(this, D, void 0, "f"), ye(this, Y, void 0, "f")), ye(this, Q, !!Se(this, M, "f"), "f"), ye(this, ae, !!Se(this, P, "f"), "f"), ye(this, ee, !!Se(this, D, "f"), "f"), this.noDisposeOnSet = !!p, this.noUpdateTTL = !!c, this.noDeleteOnFetchRejection = !!h, this.allowStaleOnFetchRejection = !!v, this.allowStaleOnFetchAbort = !!E, this.ignoreFetchAbort = !!y, 0 !== this.maxEntrySize) {
          if (0 !== Se(this, O, "f") && !Ae(Se(this, O, "f"))) throw new TypeError("maxSize must be a positive integer if specified");
          if (!Ae(this.maxEntrySize)) throw new TypeError("maxEntrySize must be a positive integer if specified");
          Se(this, w, "m", ie).call(this);
        }
        if (this.allowStale = !!i, this.noDeleteOnStaleGet = !!f, this.updateAgeOnGet = !!o, this.updateAgeOnHas = !!r, this.ttlResolution = Ae(t) || 0 === t ? t : 1, this.ttlAutopurge = !!s, this.ttl = n || 0, this.ttl) {
          if (!Ae(this.ttl)) throw new TypeError("ttl must be a positive integer if specified");
          Se(this, w, "m", ne).call(this);
        }
        if (0 === Se(this, A, "f") && 0 === this.ttl && 0 === Se(this, O, "f")) throw new TypeError("At least one of max, maxSize, or ttl is required");
        if (!this.ttlAutopurge && !Se(this, A, "f") && !Se(this, O, "f")) {
          const e = "LRU_CACHE_UNBOUNDED";
          if ((e => !Ne.has(e))(e)) {
            Ne.add(e);
            Ie("TTL caching without ttlAutopurge, max, or maxSize can result in unbounded memory consumption.", "UnboundedCacheWarning", e, De);
          }
        }
      }
      getRemainingTTL(e) {
        return Se(this, B, "f").has(e) ? 1 / 0 : 0;
      }
      *entries() {
        for (const e of Se(this, w, "m", pe).call(this)) void 0 === Se(this, V, "f")[e] || void 0 === Se(this, q, "f")[e] || Se(this, w, "m", ge).call(this, Se(this, V, "f")[e]) || (yield [Se(this, q, "f")[e], Se(this, V, "f")[e]]);
      }
      *rentries() {
        for (const e of Se(this, w, "m", ce).call(this)) void 0 === Se(this, V, "f")[e] || void 0 === Se(this, q, "f")[e] || Se(this, w, "m", ge).call(this, Se(this, V, "f")[e]) || (yield [Se(this, q, "f")[e], Se(this, V, "f")[e]]);
      }
      *keys() {
        for (const e of Se(this, w, "m", pe).call(this)) {
          const a = Se(this, q, "f")[e];
          void 0 === a || Se(this, w, "m", ge).call(this, Se(this, V, "f")[e]) || (yield a);
        }
      }
      *rkeys() {
        for (const e of Se(this, w, "m", ce).call(this)) {
          const a = Se(this, q, "f")[e];
          void 0 === a || Se(this, w, "m", ge).call(this, Se(this, V, "f")[e]) || (yield a);
        }
      }
      *values() {
        for (const e of Se(this, w, "m", pe).call(this)) {
          void 0 === Se(this, V, "f")[e] || Se(this, w, "m", ge).call(this, Se(this, V, "f")[e]) || (yield Se(this, V, "f")[e]);
        }
      }
      *rvalues() {
        for (const e of Se(this, w, "m", ce).call(this)) {
          void 0 === Se(this, V, "f")[e] || Se(this, w, "m", ge).call(this, Se(this, V, "f")[e]) || (yield Se(this, V, "f")[e]);
        }
      }
      [(A = new WeakMap(), O = new WeakMap(), M = new WeakMap(), P = new WeakMap(), D = new WeakMap(), U = new WeakMap(), F = new WeakMap(), L = new WeakMap(), x = new WeakMap(), G = new WeakMap(), B = new WeakMap(), q = new WeakMap(), V = new WeakMap(), W = new WeakMap(), H = new WeakMap(), $ = new WeakMap(), K = new WeakMap(), j = new WeakMap(), Y = new WeakMap(), J = new WeakMap(), z = new WeakMap(), X = new WeakMap(), Q = new WeakMap(), Z = new WeakMap(), ee = new WeakMap(), ae = new WeakMap(), te = new WeakMap(), se = new WeakMap(), oe = new WeakMap(), re = new WeakMap(), me = new WeakMap(), de = new WeakMap(), le = new WeakMap(), w = new WeakSet(), ne = function () {
        const e = new Me(Se(this, A, "f")),
          a = new Me(Se(this, A, "f"));
        ye(this, X, e, "f"), ye(this, z, a, "f"), ye(this, oe, (n, t, s = Se(this, L, "f").now()) => {
          if (a[n] = 0 !== t ? s : 0, e[n] = t, 0 !== t && this.ttlAutopurge) {
            const e = setTimeout(() => {
              Se(this, re, "f").call(this, n) && Se(this, w, "m", fe).call(this, Se(this, q, "f")[n], "expire");
            }, t + 1);
            e.unref && e.unref();
          }
        }, "f"), ye(this, te, n => {
          a[n] = 0 !== e[n] ? Se(this, L, "f").now() : 0;
        }, "f"), ye(this, se, (s, o) => {
          if (e[o]) {
            const r = e[o],
              i = a[o];
            if (!r || !i) return;
            s.ttl = r, s.start = i, s.now = n || t();
            const m = s.now - i;
            s.remainingTTL = r - m;
          }
        }, "f");
        let n = 0;
        const t = () => {
          const e = Se(this, L, "f").now();
          if (this.ttlResolution > 0) {
            n = e;
            const a = setTimeout(() => {
              n = 0;
            }, this.ttlResolution);
            a.unref && a.unref();
          }
          return e;
        };
        this.getRemainingTTL = s => {
          const o = Se(this, B, "f").get(s);
          if (void 0 === o) return 0;
          const r = e[o],
            i = a[o];
          if (!r || !i) return 1 / 0;
          return r - ((n || t()) - i);
        }, ye(this, re, s => {
          const o = a[s],
            r = e[s];
          return !!r && !!o && (n || t()) - o > r;
        }, "f");
      }, ie = function () {
        const e = new Me(Se(this, A, "f"));
        ye(this, G, 0, "f"), ye(this, J, e, "f"), ye(this, me, a => {
          ye(this, G, Se(this, G, "f") - e[a], "f"), e[a] = 0;
        }, "f"), ye(this, le, (e, a, n, t) => {
          if (Se(this, w, "m", ge).call(this, a)) return 0;
          if (!Ae(n)) {
            if (!t) throw new TypeError("invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set.");
            if ("function" != typeof t) throw new TypeError("sizeCalculation must be a function");
            if (n = t(a, e), !Ae(n)) throw new TypeError("sizeCalculation return invalid (expect positive integer)");
          }
          return n;
        }, "f"), ye(this, de, (a, n, t) => {
          if (e[a] = n, Se(this, O, "f")) {
            const n = Se(this, O, "f") - e[a];
            for (; Se(this, G, "f") > n;) Se(this, w, "m", Te).call(this, !0);
          }
          ye(this, G, Se(this, G, "f") + e[a], "f"), t && (t.entrySize = n, t.totalCalculatedSize = Se(this, G, "f"));
        }, "f");
      }, pe = function* ({
        allowStale: e = this.allowStale
      } = {}) {
        if (Se(this, x, "f")) for (let a = Se(this, K, "f"); Se(this, w, "m", ue).call(this, a) && (!e && Se(this, re, "f").call(this, a) || (yield a), a !== Se(this, $, "f"));) a = Se(this, H, "f")[a];
      }, ce = function* ({
        allowStale: e = this.allowStale
      } = {}) {
        if (Se(this, x, "f")) for (let a = Se(this, $, "f"); Se(this, w, "m", ue).call(this, a) && (!e && Se(this, re, "f").call(this, a) || (yield a), a !== Se(this, K, "f"));) a = Se(this, W, "f")[a];
      }, ue = function (e) {
        return void 0 !== e && Se(this, B, "f").get(Se(this, q, "f")[e]) === e;
      }, Symbol.iterator)]() {
        return this.entries();
      }
      find(e, a = {}) {
        for (const n of Se(this, w, "m", pe).call(this)) {
          const t = Se(this, V, "f")[n],
            s = Se(this, w, "m", ge).call(this, t) ? t.__staleWhileFetching : t;
          if (void 0 !== s && e(s, Se(this, q, "f")[n], this)) return this.get(Se(this, q, "f")[n], a);
        }
      }
      forEach(e, a = this) {
        for (const n of Se(this, w, "m", pe).call(this)) {
          const t = Se(this, V, "f")[n],
            s = Se(this, w, "m", ge).call(this, t) ? t.__staleWhileFetching : t;
          void 0 !== s && e.call(a, s, Se(this, q, "f")[n], this);
        }
      }
      rforEach(e, a = this) {
        for (const n of Se(this, w, "m", ce).call(this)) {
          const t = Se(this, V, "f")[n],
            s = Se(this, w, "m", ge).call(this, t) ? t.__staleWhileFetching : t;
          void 0 !== s && e.call(a, s, Se(this, q, "f")[n], this);
        }
      }
      purgeStale() {
        let e = !1;
        for (const a of Se(this, w, "m", ce).call(this, {
          allowStale: !0
        })) Se(this, re, "f").call(this, a) && (Se(this, w, "m", fe).call(this, Se(this, q, "f")[a], "expire"), e = !0);
        return e;
      }
      info(e) {
        const a = Se(this, B, "f").get(e);
        if (void 0 === a) return;
        const n = Se(this, V, "f")[a],
          t = Se(this, w, "m", ge).call(this, n) ? n.__staleWhileFetching : n;
        if (void 0 === t) return;
        const s = {
          value: t
        };
        if (Se(this, X, "f") && Se(this, z, "f")) {
          const e = Se(this, X, "f")[a],
            n = Se(this, z, "f")[a];
          if (e && n) {
            const a = e - (Se(this, L, "f").now() - n);
            s.ttl = a, s.start = Date.now();
          }
        }
        return Se(this, J, "f") && (s.size = Se(this, J, "f")[a]), s;
      }
      dump() {
        const e = [];
        for (const a of Se(this, w, "m", pe).call(this, {
          allowStale: !0
        })) {
          const n = Se(this, q, "f")[a],
            t = Se(this, V, "f")[a],
            s = Se(this, w, "m", ge).call(this, t) ? t.__staleWhileFetching : t;
          if (void 0 === s || void 0 === n) continue;
          const o = {
            value: s
          };
          if (Se(this, X, "f") && Se(this, z, "f")) {
            o.ttl = Se(this, X, "f")[a];
            const e = Se(this, L, "f").now() - Se(this, z, "f")[a];
            o.start = Math.floor(Date.now() - e);
          }
          Se(this, J, "f") && (o.size = Se(this, J, "f")[a]), e.unshift([n, o]);
        }
        return e;
      }
      load(e) {
        this.clear();
        for (const [a, n] of e) {
          if (n.start) {
            const e = Date.now() - n.start;
            n.start = Se(this, L, "f").now() - e;
          }
          this.set(a, n.value, n);
        }
      }
      set(e, a, n = {}) {
        var t;
        if (void 0 === a) return this.delete(e), this;
        const {
          ttl: s = this.ttl,
          start: o,
          noDisposeOnSet: r = this.noDisposeOnSet,
          sizeCalculation: i = this.sizeCalculation,
          status: m
        } = n;
        let {
          noUpdateTTL: d = this.noUpdateTTL
        } = n;
        const l = Se(this, le, "f").call(this, e, a, n.size || 0, i);
        if (this.maxEntrySize && l > this.maxEntrySize) return m && (m.set = "miss", m.maxEntrySizeExceeded = !0), Se(this, w, "m", fe).call(this, e, "set"), this;
        let p = 0 === Se(this, x, "f") ? void 0 : Se(this, B, "f").get(e);
        if (void 0 === p) p = 0 === Se(this, x, "f") ? Se(this, K, "f") : 0 !== Se(this, j, "f").length ? Se(this, j, "f").pop() : Se(this, x, "f") === Se(this, A, "f") ? Se(this, w, "m", Te).call(this, !1) : Se(this, x, "f"), Se(this, q, "f")[p] = e, Se(this, V, "f")[p] = a, Se(this, B, "f").set(e, p), Se(this, W, "f")[Se(this, K, "f")] = p, Se(this, H, "f")[p] = Se(this, K, "f"), ye(this, K, p, "f"), ye(this, x, (t = Se(this, x, "f"), ++t), "f"), Se(this, de, "f").call(this, p, l, m), m && (m.set = "add"), d = !1, Se(this, ae, "f") && Se(this, P, "f")?.call(this, a, e, "add");else {
          Se(this, w, "m", he).call(this, p);
          const n = Se(this, V, "f")[p];
          if (a !== n) {
            if (Se(this, Z, "f") && Se(this, w, "m", ge).call(this, n)) {
              n.__abortController.abort(new Error("replaced"));
              const {
                __staleWhileFetching: a
              } = n;
              void 0 === a || r || (Se(this, Q, "f") && Se(this, M, "f")?.call(this, a, e, "set"), Se(this, ee, "f") && Se(this, Y, "f")?.push([a, e, "set"]));
            } else r || (Se(this, Q, "f") && Se(this, M, "f")?.call(this, n, e, "set"), Se(this, ee, "f") && Se(this, Y, "f")?.push([n, e, "set"]));
            if (Se(this, me, "f").call(this, p), Se(this, de, "f").call(this, p, l, m), Se(this, V, "f")[p] = a, m) {
              m.set = "replace";
              const e = n && Se(this, w, "m", ge).call(this, n) ? n.__staleWhileFetching : n;
              void 0 !== e && (m.oldValue = e);
            }
          } else m && (m.set = "update");
          Se(this, ae, "f") && this.onInsert?.(a, e, a === n ? "update" : "replace");
        }
        if (0 === s || Se(this, X, "f") || Se(this, w, "m", ne).call(this), Se(this, X, "f") && (d || Se(this, oe, "f").call(this, p, s, o), m && Se(this, se, "f").call(this, m, p)), !r && Se(this, ee, "f") && Se(this, Y, "f")) {
          const e = Se(this, Y, "f");
          let a;
          for (; a = e?.shift();) Se(this, D, "f")?.call(this, ...a);
        }
        return this;
      }
      pop() {
        try {
          for (; Se(this, x, "f");) {
            const e = Se(this, V, "f")[Se(this, $, "f")];
            if (Se(this, w, "m", Te).call(this, !0), Se(this, w, "m", ge).call(this, e)) {
              if (e.__staleWhileFetching) return e.__staleWhileFetching;
            } else if (void 0 !== e) return e;
          }
          return;
        } finally {
          if (Se(this, ee, "f") && Se(this, Y, "f")) {
            const e = Se(this, Y, "f");
            let a;
            for (; a = e?.shift();) Se(this, D, "f")?.call(this, ...a);
          }
        }
      }
      has(e, a = {}) {
        const {
            updateAgeOnHas: n = this.updateAgeOnHas,
            status: t
          } = a,
          s = Se(this, B, "f").get(e);
        if (void 0 !== s) {
          const e = Se(this, V, "f")[s];
          if (Se(this, w, "m", ge).call(this, e) && void 0 === e.__staleWhileFetching) return !1;
          if (!Se(this, re, "f").call(this, s)) return n && Se(this, te, "f").call(this, s), t && (t.has = "hit", Se(this, se, "f").call(this, t, s)), !0;
          t && (t.has = "stale", Se(this, se, "f").call(this, t, s));
        } else t && (t.has = "miss");
        return !1;
      }
      peek(e, a = {}) {
        const {
            allowStale: n = this.allowStale
          } = a,
          t = Se(this, B, "f").get(e);
        if (void 0 === t || !n && Se(this, re, "f").call(this, t)) return;
        const s = Se(this, V, "f")[t];
        return Se(this, w, "m", ge).call(this, s) ? s.__staleWhileFetching : s;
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
        if (!Se(this, Z, "f")) return g && (g.fetch = "get"), this.get(e, {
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
          },
          f = Se(this, B, "f").get(e);
        if (void 0 === f) {
          g && (g.fetch = "miss");
          const a = Se(this, w, "m", _e).call(this, e, f, h, T);
          return a.__returned = a;
        }
        {
          const a = Se(this, V, "f")[f];
          if (Se(this, w, "m", ge).call(this, a)) {
            const e = n && void 0 !== a.__staleWhileFetching;
            return g && (g.fetch = "inflight", e && (g.returnedStale = !0)), e ? a.__staleWhileFetching : a.__returned = a;
          }
          const s = Se(this, re, "f").call(this, f);
          if (!_ && !s) return g && (g.fetch = "hit"), Se(this, w, "m", he).call(this, f), t && Se(this, te, "f").call(this, f), g && Se(this, se, "f").call(this, g, f), a;
          const o = Se(this, w, "m", _e).call(this, e, f, h, T),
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
        const n = Se(this, F, "f");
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
          r = Se(this, B, "f").get(e);
        if (void 0 !== r) {
          const a = Se(this, V, "f")[r],
            i = Se(this, w, "m", ge).call(this, a);
          return o && Se(this, se, "f").call(this, o, r), Se(this, re, "f").call(this, r) ? (o && (o.get = "stale"), i ? (o && n && void 0 !== a.__staleWhileFetching && (o.returnedStale = !0), n ? a.__staleWhileFetching : void 0) : (s || Se(this, w, "m", fe).call(this, e, "expire"), o && n && (o.returnedStale = !0), n ? a : void 0)) : (o && (o.get = "hit"), i ? a.__staleWhileFetching : (Se(this, w, "m", he).call(this, r), t && Se(this, te, "f").call(this, r), a));
        }
        o && (o.get = "miss");
      }
      delete(e) {
        return Se(this, w, "m", fe).call(this, e, "delete");
      }
      clear() {
        Se(this, w, "m", ve).call(this, "delete");
      }
    }
    Ee = Symbol.toStringTag, Te = function (e) {
      var a;
      const n = Se(this, $, "f"),
        t = Se(this, q, "f")[n],
        s = Se(this, V, "f")[n];
      return Se(this, Z, "f") && Se(this, w, "m", ge).call(this, s) ? s.__abortController.abort(new Error("evicted")) : (Se(this, Q, "f") || Se(this, ee, "f")) && (Se(this, Q, "f") && Se(this, M, "f")?.call(this, s, t, "evict"), Se(this, ee, "f") && Se(this, Y, "f")?.push([s, t, "evict"])), Se(this, me, "f").call(this, n), e && (Se(this, q, "f")[n] = void 0, Se(this, V, "f")[n] = void 0, Se(this, j, "f").push(n)), 1 === Se(this, x, "f") ? (ye(this, $, ye(this, K, 0, "f"), "f"), Se(this, j, "f").length = 0) : ye(this, $, Se(this, W, "f")[n], "f"), Se(this, B, "f").delete(t), ye(this, x, (a = Se(this, x, "f"), --a), "f"), n;
    }, _e = function (e, a, n, t) {
      const s = void 0 === a ? void 0 : Se(this, V, "f")[a];
      if (Se(this, w, "m", ge).call(this, s)) return s;
      const o = new be(),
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
            m = n.ignoreFetchAbort && void 0 !== t;
          if (n.status && (r && !s ? (n.status.fetchAborted = !0, n.status.fetchError = o.signal.reason, m && (n.status.fetchAbortIgnored = !0)) : n.status.fetchResolved = !0), r && !m && !s) return d(o.signal.reason);
          const p = l,
            c = Se(this, V, "f")[a];
          return (c === l || m && s && void 0 === c) && (void 0 === t ? void 0 !== p.__staleWhileFetching ? Se(this, V, "f")[a] = p.__staleWhileFetching : Se(this, w, "m", fe).call(this, e, "fetch") : (n.status && (n.status.fetchUpdated = !0), this.set(e, t, i.options))), t;
        },
        d = t => {
          const {
              aborted: s
            } = o.signal,
            r = s && n.allowStaleOnFetchAbort,
            i = r || n.allowStaleOnFetchRejection,
            m = i || n.noDeleteOnFetchRejection,
            d = l;
          if (Se(this, V, "f")[a] === l) {
            !m || void 0 === d.__staleWhileFetching ? Se(this, w, "m", fe).call(this, e, "fetch") : r || (Se(this, V, "f")[a] = d.__staleWhileFetching);
          }
          if (i) return n.status && void 0 !== d.__staleWhileFetching && (n.status.returnedStale = !0), d.__staleWhileFetching;
          if (d.__returned === d) throw t;
        };
      n.status && (n.status.fetchDispatched = !0);
      const l = new Promise((a, t) => {
          const r = Se(this, U, "f")?.call(this, e, s, i);
          r && r instanceof Promise && r.then(e => a(void 0 === e ? void 0 : e), t), o.signal.addEventListener("abort", () => {
            n.ignoreFetchAbort && !n.allowStaleOnFetchAbort || (a(void 0), n.allowStaleOnFetchAbort && (a = e => m(e, !0)));
          });
        }).then(m, e => (n.status && (n.status.fetchRejected = !0, n.status.fetchError = e), d(e))),
        p = Object.assign(l, {
          __abortController: o,
          __staleWhileFetching: s,
          __returned: void 0
        });
      return void 0 === a ? (this.set(e, p, {
        ...i.options,
        status: void 0
      }), a = Se(this, B, "f").get(e)) : Se(this, V, "f")[a] = p, p;
    }, ge = function (e) {
      if (!Se(this, Z, "f")) return !1;
      const a = e;
      return !!a && a instanceof Promise && a.hasOwnProperty("__staleWhileFetching") && a.__abortController instanceof be;
    }, ke = function (e, a) {
      Se(this, H, "f")[a] = e, Se(this, W, "f")[e] = a;
    }, he = function (e) {
      e !== Se(this, K, "f") && (e === Se(this, $, "f") ? ye(this, $, Se(this, W, "f")[e], "f") : Se(this, w, "m", ke).call(this, Se(this, H, "f")[e], Se(this, W, "f")[e]), Se(this, w, "m", ke).call(this, Se(this, K, "f"), e), ye(this, K, e, "f"));
    }, fe = function (e, a) {
      var n;
      let t = !1;
      if (0 !== Se(this, x, "f")) {
        const s = Se(this, B, "f").get(e);
        if (void 0 !== s) if (t = !0, 1 === Se(this, x, "f")) Se(this, w, "m", ve).call(this, a);else {
          Se(this, me, "f").call(this, s);
          const t = Se(this, V, "f")[s];
          if (Se(this, w, "m", ge).call(this, t) ? t.__abortController.abort(new Error("deleted")) : (Se(this, Q, "f") || Se(this, ee, "f")) && (Se(this, Q, "f") && Se(this, M, "f")?.call(this, t, e, a), Se(this, ee, "f") && Se(this, Y, "f")?.push([t, e, a])), Se(this, B, "f").delete(e), Se(this, q, "f")[s] = void 0, Se(this, V, "f")[s] = void 0, s === Se(this, K, "f")) ye(this, K, Se(this, H, "f")[s], "f");else if (s === Se(this, $, "f")) ye(this, $, Se(this, W, "f")[s], "f");else {
            const e = Se(this, H, "f")[s];
            Se(this, W, "f")[e] = Se(this, W, "f")[s];
            const a = Se(this, W, "f")[s];
            Se(this, H, "f")[a] = Se(this, H, "f")[s];
          }
          ye(this, x, (n = Se(this, x, "f"), --n), "f"), Se(this, j, "f").push(s);
        }
      }
      if (Se(this, ee, "f") && Se(this, Y, "f")?.length) {
        const e = Se(this, Y, "f");
        let a;
        for (; a = e?.shift();) Se(this, D, "f")?.call(this, ...a);
      }
      return t;
    }, ve = function (e) {
      for (const a of Se(this, w, "m", ce).call(this, {
        allowStale: !0
      })) {
        const n = Se(this, V, "f")[a];
        if (Se(this, w, "m", ge).call(this, n)) n.__abortController.abort(new Error("deleted"));else {
          const t = Se(this, q, "f")[a];
          Se(this, Q, "f") && Se(this, M, "f")?.call(this, n, t, e), Se(this, ee, "f") && Se(this, Y, "f")?.push([n, t, e]);
        }
      }
      if (Se(this, B, "f").clear(), Se(this, V, "f").fill(void 0), Se(this, q, "f").fill(void 0), Se(this, X, "f") && Se(this, z, "f") && (Se(this, X, "f").fill(0), Se(this, z, "f").fill(0)), Se(this, J, "f") && Se(this, J, "f").fill(0), ye(this, $, 0, "f"), ye(this, K, 0, "f"), Se(this, j, "f").length = 0, ye(this, G, 0, "f"), ye(this, x, 0, "f"), Se(this, ee, "f") && Se(this, Y, "f")) {
        const e = Se(this, Y, "f");
        let a;
        for (; a = e?.shift();) Se(this, D, "f")?.call(this, ...a);
      }
    };
    const Ue = "undefined" != typeof process && "win32" === process.platform,
      Fe = new De({
        max: 512
      });
    function Le(e) {
      try {
        return d.statSync(e);
      } catch {
        return null;
      }
    }
    function xe(e, a) {
      if (e.match(/[\\/]/)) return e;
      const n = a ? `${e}\0${a.source}\0${a.flags}` : e,
        t = Fe.get(n);
      if (void 0 !== t) return t;
      const s = m.join(".", e);
      if (Le(s)) return Fe.set(n, s), s;
      const o = process.env.PATH.split(Ue ? ";" : ":");
      for (const t of o) {
        const s = m.join(t, e);
        if (Le(s) && (!a || a.test(s))) return Fe.set(n, s), s;
      }
      return Fe.set(n, e), e;
    }
    function Ge(e, a, n) {
      if ("win32" !== process.platform) return {
        cmd: xe(e),
        args: a
      };
      if (!d.existsSync(e)) {
        const t = [".exe", ".bat", ".cmd", ".ps1"],
          s = e.toLowerCase();
        if (t.some(e => s.endsWith(e))) {
          const t = xe(e, n);
          if (d.existsSync(t)) return Ge(t, a, n);
        }
        for (const s of t) {
          const t = xe(`${e}${s}`, n);
          if (d.existsSync(t)) return Ge(t, a, n);
        }
      }
      if (e.match(/\.ps1$/i)) {
        return {
          cmd: m.join(process.env.SYSTEMROOT, "System32", "WindowsPowerShell", "v1.0", "PowerShell.exe"),
          args: ["-ExecutionPolicy", "Unrestricted", "-NoLogo", "-NonInteractive", "-File", e].concat(a)
        };
      }
      if (e.match(/\.(bat|cmd)$/i)) {
        return {
          cmd: m.join(process.env.SYSTEMROOT, "System32", "cmd.exe"),
          args: ["/C", e, ...a]
        };
      }
      if (e.match(/\.(js)$/i)) {
        return {
          cmd: process.execPath,
          args: [e].concat(a)
        };
      }
      return {
        cmd: e,
        args: a
      };
    }
    function Be(e) {
      try {
        return Ge(e, []).cmd !== e;
      } catch (e) {
        return !1;
      }
    }
    function qe() {
      if ("win32" !== process.platform) return;
      if (!process.env.MSYSTEM) return;
      const e = process.env.EXEPATH;
      if (e) return function (e) {
        const a = e.replace(/[\\/]+$/, ""),
          n = m.win32.basename(a).toLowerCase();
        return "bash.exe" === n ? a : "bin" === n ? m.win32.join(a, "bash.exe") : m.win32.join(a, "bin", "bash.exe");
      }(e);
      const a = ["C:\\Program Files\\Git\\bin\\bash.exe", "C:\\Program Files (x86)\\Git\\bin\\bash.exe"];
      for (const e of a) try {
        if (Ge(e, []).cmd === e) return e;
      } catch {}
      return "C:\\Program Files\\Git\\bin\\bash.exe";
    }
    function Ve(e) {
      if (e === C.ZshLight) return C.ZshLight;
      const a = e || process.env.SHELL || "",
        n = "win32" === process.platform,
        t = n && !e ? qe() : void 0,
        s = void 0 !== t || /git.*bash\.exe$/i.test(a) || /program.*git.*bin.*bash\.exe$/i.test(a),
        o = !n || s;
      return a.includes("zsh") ? C.Zsh : a.includes("bash") && o ? C.Bash : a.includes("pwsh") || a.includes("powershell") ? C.PowerShell : t ? C.Bash : n && (Be("pwsh") || Be("powershell")) ? C.PowerShell : Be("zsh") ? C.Zsh : Be("bash") && o ? C.Bash : Be("pwsh") || Be("powershell") ? C.PowerShell : C.Naive;
    }
    var We = (e => (e.inSync = "inSync", e.localAhead = "localAhead", e.remoteAhead = "remoteAhead", e.diverged = "diverged", e.unknown = "unknown", e))(We || {});
    var He = (e => (e.OPEN = "open", e.CLOSED = "closed", e.MERGED = "merged", e))(He || {});
    Symbol.for("cursor.agentStreamMetadata");
    var $e = (e => (e.GetCachedServerConfig = "aiServerConfigService.getCachedServerConfig", e))($e || {}),
      Ke = (e => (e.GetExtHostInfo = "extHostInfo.getExtHostInfo", e))(Ke || {}),
      je = (e => (e.GetShallowDirectoryTree = "fileRetrievalActions.getShallowDirectoryTree", e.GetLineCounts = "fileRetrievalActions.getLineCounts", e))(je || {}),
      Ye = (e => (e.GetBFSPath = "gitgraph.getBfsPath", e.GetRelevantPaths = "gitgraph.getRelevantPaths", e))(Ye || {}),
      Je = (e => (e.GetCurrentIndexAndRecentCommits = "git.getCurrentIndexAndRecentCommits", e))(Je || {}),
      ze = (e => (e.ComputeLocalContext = "bugbotLocal.computeLocalContext", e.ComputeChangedFiles = "bugbotLocal.computeChangedFiles", e))(ze || {}),
      Xe = (e => (e.FREE = "free", e.PRO = "pro", e.PRO_PLUS = "pro_plus", e.ENTERPRISE = "enterprise", e.FREE_TRIAL = "free_trial", e.ULTRA = "ultra", e.PRO_STUDENT = "pro_student", e.EXPRESS = "express", e.PREMIUM = "premium", e.PLUS = "plus", e.SUPER = "super", e.UNIFIED_ULTRA = "unified_ultra", e))(Xe || {});
    new Set(Object.values(Xe));
    const Qe = "cursor.general.disableHttp2",
      Ze = "cursor.action.startTrackingRequest",
      ea = ".cursor/worktrees",
      aa = require("vscode");
    var na;
    function ta(e) {
      const a = na[e];
      return "string" != typeof a ? e.toString() : a[0].toLowerCase() + a.substring(1).replace(/[A-Z]/g, e => "_" + e.toLowerCase());
    }
    let sa;
    !function (e) {
      e[e.Canceled = 1] = "Canceled", e[e.Unknown = 2] = "Unknown", e[e.InvalidArgument = 3] = "InvalidArgument", e[e.DeadlineExceeded = 4] = "DeadlineExceeded", e[e.NotFound = 5] = "NotFound", e[e.AlreadyExists = 6] = "AlreadyExists", e[e.PermissionDenied = 7] = "PermissionDenied", e[e.ResourceExhausted = 8] = "ResourceExhausted", e[e.FailedPrecondition = 9] = "FailedPrecondition", e[e.Aborted = 10] = "Aborted", e[e.OutOfRange = 11] = "OutOfRange", e[e.Unimplemented = 12] = "Unimplemented", e[e.Internal = 13] = "Internal", e[e.Unavailable = 14] = "Unavailable", e[e.DataLoss = 15] = "DataLoss", e[e.Unauthenticated = 16] = "Unauthenticated";
    }(na || (na = {}));
    class oa extends Error {
      constructor(e, a = na.Unknown, n, t, s) {
        super(function (e, a) {
          return e.length ? `[${ta(a)}] ${e}` : `[${ta(a)}]`;
        }(e, a)), this.name = "ConnectError", Object.setPrototypeOf(this, new.target.prototype), this.rawMessage = e, this.code = a, this.metadata = new Headers(null != n ? n : {}), this.details = null != t ? t : [], this.cause = s;
      }
      static from(e, a = na.Unknown) {
        return e instanceof oa ? e : e instanceof Error ? "AbortError" == e.name ? new oa(e.message, na.Canceled) : new oa(e.message, a, void 0, void 0, e) : new oa(String(e), a, void 0, void 0, e);
      }
      findDetails(e) {
        const a = "typeName" in e ? {
            findMessage: a => a === e.typeName ? e : void 0
          } : e,
          n = [];
        for (const e of this.details) {
          if ("getType" in e) {
            a.findMessage(e.getType().typeName) && n.push(e);
            continue;
          }
          const t = a.findMessage(e.type);
          if (t) try {
            n.push(t.fromBinary(e.value));
          } catch (e) {}
        }
        return n;
      }
    }
    const ra = 4294967295,
      ia = ra;
    function ma(e, a, n = !1) {
      if (a > e) {
        let t = `message size is larger than configured readMaxBytes ${e}`;
        throw n && (t = `message size ${a} is larger than configured readMaxBytes ${e}`), new oa(t, na.ResourceExhausted);
      }
    }
    const da = require("zlib"),
      la = require("util");