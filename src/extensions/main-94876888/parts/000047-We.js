class We {
        get perf() {
          return Je(this, K, "f");
        }
        static unsafeExposeInternals(e) {
          return {
            starts: Je(e, oe, "f"),
            ttls: Je(e, ie, "f"),
            sizes: Je(e, se, "f"),
            keyMap: Je(e, Y, "f"),
            keyList: Je(e, Z, "f"),
            valList: Je(e, G, "f"),
            next: Je(e, X, "f"),
            prev: Je(e, Q, "f"),
            get head() {
              return Je(e, ee, "f");
            },
            get tail() {
              return Je(e, te, "f");
            },
            free: Je(e, re, "f"),
            isBackgroundFetch: t => Je(e, D, "m", xe).call(e, t),
            backgroundFetch: (t, r, n, s) => Je(e, D, "m", Ee).call(e, t, r, n, s),
            moveToTail: t => Je(e, D, "m", Ie).call(e, t),
            indexes: t => Je(e, D, "m", we).call(e, t),
            rindexes: t => Je(e, D, "m", be).call(e, t),
            isStale: t => Je(e, me, "f").call(e, t)
          };
        }
        get max() {
          return Je(this, F, "f");
        }
        get maxSize() {
          return Je(this, q, "f");
        }
        get calculatedSize() {
          return Je(this, H, "f");
        }
        get size() {
          return Je(this, W, "f");
        }
        get fetchMethod() {
          return Je(this, L, "f");
        }
        get memoMethod() {
          return Je(this, V, "f");
        }
        get dispose() {
          return Je(this, U, "f");
        }
        get onInsert() {
          return Je(this, B, "f");
        }
        get disposeAfter() {
          return Je(this, z, "f");
        }
        constructor(e) {
          D.add(this), F.set(this, void 0), q.set(this, void 0), U.set(this, void 0), B.set(this, void 0), z.set(this, void 0), L.set(this, void 0), V.set(this, void 0), K.set(this, void 0), W.set(this, void 0), H.set(this, void 0), Y.set(this, void 0), Z.set(this, void 0), G.set(this, void 0), X.set(this, void 0), Q.set(this, void 0), ee.set(this, void 0), te.set(this, void 0), re.set(this, void 0), ne.set(this, void 0), se.set(this, void 0), oe.set(this, void 0), ie.set(this, void 0), ae.set(this, void 0), ce.set(this, void 0), ue.set(this, void 0), le.set(this, void 0), pe.set(this, () => {}), fe.set(this, () => {}), he.set(this, () => {}), me.set(this, () => !1), ye.set(this, e => {}), _e.set(this, (e, t, r) => {}), ve.set(this, (e, t, r, n) => {
            if (r || n) throw new TypeError("cannot set size without setting maxSize or maxEntrySize on cache");
            return 0;
          }), this[Ce] = "LRUCache";
          const {
            max: t = 0,
            ttl: r,
            ttlResolution: n = 1,
            ttlAutopurge: s,
            updateAgeOnGet: o,
            updateAgeOnHas: i,
            allowStale: a,
            dispose: c,
            onInsert: u,
            disposeAfter: l,
            noDisposeOnSet: d,
            noUpdateTTL: p,
            maxSize: f = 0,
            maxEntrySize: h = 0,
            sizeCalculation: m,
            fetchMethod: g,
            memoMethod: y,
            noDeleteOnFetchRejection: _,
            noDeleteOnStaleGet: v,
            allowStaleOnFetchRejection: w,
            allowStaleOnFetchAbort: b,
            ignoreFetchAbort: S,
            perf: k
          } = e;
          if (void 0 !== k && "function" != typeof k?.now) throw new TypeError("perf option must have a now() method if specified");
          if (Me(this, K, k ?? je, "f"), 0 !== t && !ze(t)) throw new TypeError("max option must be a nonnegative integer");
          const E = t ? Le(t) : Array;
          if (!E) throw new Error(`invalid max value: ${t}`);
          if (Me(this, F, t, "f"), Me(this, q, f, "f"), this.maxEntrySize = h || Je(this, q, "f"), this.sizeCalculation = m, this.sizeCalculation) {
            if (!Je(this, q, "f") && !this.maxEntrySize) throw new TypeError("cannot set sizeCalculation without setting maxSize or maxEntrySize");
            if ("function" != typeof this.sizeCalculation) throw new TypeError("sizeCalculation set to non-function");
          }
          if (void 0 !== y && "function" != typeof y) throw new TypeError("memoMethod must be a function if defined");
          if (Me(this, V, y, "f"), void 0 !== g && "function" != typeof g) throw new TypeError("fetchMethod must be a function if specified");
          if (Me(this, L, g, "f"), Me(this, ce, !!g, "f"), Me(this, Y, new Map(), "f"), Me(this, Z, new Array(t).fill(void 0), "f"), Me(this, G, new Array(t).fill(void 0), "f"), Me(this, X, new E(t), "f"), Me(this, Q, new E(t), "f"), Me(this, ee, 0, "f"), Me(this, te, 0, "f"), Me(this, re, Ke.create(t), "f"), Me(this, W, 0, "f"), Me(this, H, 0, "f"), "function" == typeof c && Me(this, U, c, "f"), "function" == typeof u && Me(this, B, u, "f"), "function" == typeof l ? (Me(this, z, l, "f"), Me(this, ne, [], "f")) : (Me(this, z, void 0, "f"), Me(this, ne, void 0, "f")), Me(this, ae, !!Je(this, U, "f"), "f"), Me(this, le, !!Je(this, B, "f"), "f"), Me(this, ue, !!Je(this, z, "f"), "f"), this.noDisposeOnSet = !!d, this.noUpdateTTL = !!p, this.noDeleteOnFetchRejection = !!_, this.allowStaleOnFetchRejection = !!w, this.allowStaleOnFetchAbort = !!b, this.ignoreFetchAbort = !!S, 0 !== this.maxEntrySize) {
            if (0 !== Je(this, q, "f") && !ze(Je(this, q, "f"))) throw new TypeError("maxSize must be a positive integer if specified");
            if (!ze(this.maxEntrySize)) throw new TypeError("maxEntrySize must be a positive integer if specified");
            Je(this, D, "m", ge).call(this);
          }
          if (this.allowStale = !!a, this.noDeleteOnStaleGet = !!v, this.updateAgeOnGet = !!o, this.updateAgeOnHas = !!i, this.ttlResolution = ze(n) || 0 === n ? n : 1, this.ttlAutopurge = !!s, this.ttl = r || 0, this.ttl) {
            if (!ze(this.ttl)) throw new TypeError("ttl must be a positive integer if specified");
            Je(this, D, "m", de).call(this);
          }
          if (0 === Je(this, F, "f") && 0 === this.ttl && 0 === Je(this, q, "f")) throw new TypeError("At least one of max, maxSize, or ttl is required");
          if (!this.ttlAutopurge && !Je(this, F, "f") && !Je(this, q, "f")) {
            const e = "LRU_CACHE_UNBOUNDED";
            if ((e => !De.has(e))(e)) {
              De.add(e);
              qe("TTL caching without ttlAutopurge, max, or maxSize can result in unbounded memory consumption.", "UnboundedCacheWarning", e, We);
            }
          }
        }
        getRemainingTTL(e) {
          return Je(this, Y, "f").has(e) ? 1 / 0 : 0;
        }
        *entries() {
          for (const e of Je(this, D, "m", we).call(this)) void 0 === Je(this, G, "f")[e] || void 0 === Je(this, Z, "f")[e] || Je(this, D, "m", xe).call(this, Je(this, G, "f")[e]) || (yield [Je(this, Z, "f")[e], Je(this, G, "f")[e]]);
        }
        *rentries() {
          for (const e of Je(this, D, "m", be).call(this)) void 0 === Je(this, G, "f")[e] || void 0 === Je(this, Z, "f")[e] || Je(this, D, "m", xe).call(this, Je(this, G, "f")[e]) || (yield [Je(this, Z, "f")[e], Je(this, G, "f")[e]]);
        }
        *keys() {
          for (const e of Je(this, D, "m", we).call(this)) {
            const t = Je(this, Z, "f")[e];
            void 0 === t || Je(this, D, "m", xe).call(this, Je(this, G, "f")[e]) || (yield t);
          }
        }
        *rkeys() {
          for (const e of Je(this, D, "m", be).call(this)) {
            const t = Je(this, Z, "f")[e];
            void 0 === t || Je(this, D, "m", xe).call(this, Je(this, G, "f")[e]) || (yield t);
          }
        }
        *values() {
          for (const e of Je(this, D, "m", we).call(this)) {
            void 0 === Je(this, G, "f")[e] || Je(this, D, "m", xe).call(this, Je(this, G, "f")[e]) || (yield Je(this, G, "f")[e]);
          }
        }
        *rvalues() {
          for (const e of Je(this, D, "m", be).call(this)) {
            void 0 === Je(this, G, "f")[e] || Je(this, D, "m", xe).call(this, Je(this, G, "f")[e]) || (yield Je(this, G, "f")[e]);
          }
        }
        [(F = new WeakMap(), q = new WeakMap(), U = new WeakMap(), B = new WeakMap(), z = new WeakMap(), L = new WeakMap(), V = new WeakMap(), K = new WeakMap(), W = new WeakMap(), H = new WeakMap(), Y = new WeakMap(), Z = new WeakMap(), G = new WeakMap(), X = new WeakMap(), Q = new WeakMap(), ee = new WeakMap(), te = new WeakMap(), re = new WeakMap(), ne = new WeakMap(), se = new WeakMap(), oe = new WeakMap(), ie = new WeakMap(), ae = new WeakMap(), ce = new WeakMap(), ue = new WeakMap(), le = new WeakMap(), pe = new WeakMap(), fe = new WeakMap(), he = new WeakMap(), me = new WeakMap(), ye = new WeakMap(), _e = new WeakMap(), ve = new WeakMap(), D = new WeakSet(), de = function () {
          const e = new Ve(Je(this, F, "f")),
            t = new Ve(Je(this, F, "f"));
          Me(this, ie, e, "f"), Me(this, oe, t, "f"), Me(this, he, (r, n, s = Je(this, K, "f").now()) => {
            if (t[r] = 0 !== n ? s : 0, e[r] = n, 0 !== n && this.ttlAutopurge) {
              const e = setTimeout(() => {
                Je(this, me, "f").call(this, r) && Je(this, D, "m", Pe).call(this, Je(this, Z, "f")[r], "expire");
              }, n + 1);
              e.unref && e.unref();
            }
          }, "f"), Me(this, pe, r => {
            t[r] = 0 !== e[r] ? Je(this, K, "f").now() : 0;
          }, "f"), Me(this, fe, (s, o) => {
            if (e[o]) {
              const i = e[o],
                a = t[o];
              if (!i || !a) return;
              s.ttl = i, s.start = a, s.now = r || n();
              const c = s.now - a;
              s.remainingTTL = i - c;
            }
          }, "f");
          let r = 0;
          const n = () => {
            const e = Je(this, K, "f").now();
            if (this.ttlResolution > 0) {
              r = e;
              const t = setTimeout(() => {
                r = 0;
              }, this.ttlResolution);
              t.unref && t.unref();
            }
            return e;
          };
          this.getRemainingTTL = s => {
            const o = Je(this, Y, "f").get(s);
            if (void 0 === o) return 0;
            const i = e[o],
              a = t[o];
            if (!i || !a) return 1 / 0;
            return i - ((r || n()) - a);
          }, Me(this, me, s => {
            const o = t[s],
              i = e[s];
            return !!i && !!o && (r || n()) - o > i;
          }, "f");
        }, ge = function () {
          const e = new Ve(Je(this, F, "f"));
          Me(this, H, 0, "f"), Me(this, se, e, "f"), Me(this, ye, t => {
            Me(this, H, Je(this, H, "f") - e[t], "f"), e[t] = 0;
          }, "f"), Me(this, ve, (e, t, r, n) => {
            if (Je(this, D, "m", xe).call(this, t)) return 0;
            if (!ze(r)) {
              if (!n) throw new TypeError("invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set.");
              if ("function" != typeof n) throw new TypeError("sizeCalculation must be a function");
              if (r = n(t, e), !ze(r)) throw new TypeError("sizeCalculation return invalid (expect positive integer)");
            }
            return r;
          }, "f"), Me(this, _e, (t, r, n) => {
            if (e[t] = r, Je(this, q, "f")) {
              const r = Je(this, q, "f") - e[t];
              for (; Je(this, H, "f") > r;) Je(this, D, "m", ke).call(this, !0);
            }
            Me(this, H, Je(this, H, "f") + e[t], "f"), n && (n.entrySize = r, n.totalCalculatedSize = Je(this, H, "f"));
          }, "f");
        }, we = function* ({
          allowStale: e = this.allowStale
        } = {}) {
          if (Je(this, W, "f")) for (let t = Je(this, te, "f"); Je(this, D, "m", Se).call(this, t) && (!e && Je(this, me, "f").call(this, t) || (yield t), t !== Je(this, ee, "f"));) t = Je(this, Q, "f")[t];
        }, be = function* ({
          allowStale: e = this.allowStale
        } = {}) {
          if (Je(this, W, "f")) for (let t = Je(this, ee, "f"); Je(this, D, "m", Se).call(this, t) && (!e && Je(this, me, "f").call(this, t) || (yield t), t !== Je(this, te, "f"));) t = Je(this, X, "f")[t];
        }, Se = function (e) {
          return void 0 !== e && Je(this, Y, "f").get(Je(this, Z, "f")[e]) === e;
        }, Symbol.iterator)]() {
          return this.entries();
        }
        find(e, t = {}) {
          for (const r of Je(this, D, "m", we).call(this)) {
            const n = Je(this, G, "f")[r],
              s = Je(this, D, "m", xe).call(this, n) ? n.__staleWhileFetching : n;
            if (void 0 !== s && e(s, Je(this, Z, "f")[r], this)) return this.get(Je(this, Z, "f")[r], t);
          }
        }
        forEach(e, t = this) {
          for (const r of Je(this, D, "m", we).call(this)) {
            const n = Je(this, G, "f")[r],
              s = Je(this, D, "m", xe).call(this, n) ? n.__staleWhileFetching : n;
            void 0 !== s && e.call(t, s, Je(this, Z, "f")[r], this);
          }
        }
        rforEach(e, t = this) {
          for (const r of Je(this, D, "m", be).call(this)) {
            const n = Je(this, G, "f")[r],
              s = Je(this, D, "m", xe).call(this, n) ? n.__staleWhileFetching : n;
            void 0 !== s && e.call(t, s, Je(this, Z, "f")[r], this);
          }
        }
        purgeStale() {
          let e = !1;
          for (const t of Je(this, D, "m", be).call(this, {
            allowStale: !0
          })) Je(this, me, "f").call(this, t) && (Je(this, D, "m", Pe).call(this, Je(this, Z, "f")[t], "expire"), e = !0);
          return e;
        }
        info(e) {
          const t = Je(this, Y, "f").get(e);
          if (void 0 === t) return;
          const r = Je(this, G, "f")[t],
            n = Je(this, D, "m", xe).call(this, r) ? r.__staleWhileFetching : r;
          if (void 0 === n) return;
          const s = {
            value: n
          };
          if (Je(this, ie, "f") && Je(this, oe, "f")) {
            const e = Je(this, ie, "f")[t],
              r = Je(this, oe, "f")[t];
            if (e && r) {
              const t = e - (Je(this, K, "f").now() - r);
              s.ttl = t, s.start = Date.now();
            }
          }
          return Je(this, se, "f") && (s.size = Je(this, se, "f")[t]), s;
        }
        dump() {
          const e = [];
          for (const t of Je(this, D, "m", we).call(this, {
            allowStale: !0
          })) {
            const r = Je(this, Z, "f")[t],
              n = Je(this, G, "f")[t],
              s = Je(this, D, "m", xe).call(this, n) ? n.__staleWhileFetching : n;
            if (void 0 === s || void 0 === r) continue;
            const o = {
              value: s
            };
            if (Je(this, ie, "f") && Je(this, oe, "f")) {
              o.ttl = Je(this, ie, "f")[t];
              const e = Je(this, K, "f").now() - Je(this, oe, "f")[t];
              o.start = Math.floor(Date.now() - e);
            }
            Je(this, se, "f") && (o.size = Je(this, se, "f")[t]), e.unshift([r, o]);
          }
          return e;
        }
        load(e) {
          this.clear();
          for (const [t, r] of e) {
            if (r.start) {
              const e = Date.now() - r.start;
              r.start = Je(this, K, "f").now() - e;
            }
            this.set(t, r.value, r);
          }
        }
        set(e, t, r = {}) {
          var n;
          if (void 0 === t) return this.delete(e), this;
          const {
            ttl: s = this.ttl,
            start: o,
            noDisposeOnSet: i = this.noDisposeOnSet,
            sizeCalculation: a = this.sizeCalculation,
            status: c
          } = r;
          let {
            noUpdateTTL: u = this.noUpdateTTL
          } = r;
          const l = Je(this, ve, "f").call(this, e, t, r.size || 0, a);
          if (this.maxEntrySize && l > this.maxEntrySize) return c && (c.set = "miss", c.maxEntrySizeExceeded = !0), Je(this, D, "m", Pe).call(this, e, "set"), this;
          let d = 0 === Je(this, W, "f") ? void 0 : Je(this, Y, "f").get(e);
          if (void 0 === d) d = 0 === Je(this, W, "f") ? Je(this, te, "f") : 0 !== Je(this, re, "f").length ? Je(this, re, "f").pop() : Je(this, W, "f") === Je(this, F, "f") ? Je(this, D, "m", ke).call(this, !1) : Je(this, W, "f"), Je(this, Z, "f")[d] = e, Je(this, G, "f")[d] = t, Je(this, Y, "f").set(e, d), Je(this, X, "f")[Je(this, te, "f")] = d, Je(this, Q, "f")[d] = Je(this, te, "f"), Me(this, te, d, "f"), Me(this, W, (n = Je(this, W, "f"), ++n), "f"), Je(this, _e, "f").call(this, d, l, c), c && (c.set = "add"), u = !1, Je(this, le, "f") && Je(this, B, "f")?.call(this, t, e, "add");else {
            Je(this, D, "m", Ie).call(this, d);
            const r = Je(this, G, "f")[d];
            if (t !== r) {
              if (Je(this, ce, "f") && Je(this, D, "m", xe).call(this, r)) {
                r.__abortController.abort(new Error("replaced"));
                const {
                  __staleWhileFetching: t
                } = r;
                void 0 === t || i || (Je(this, ae, "f") && Je(this, U, "f")?.call(this, t, e, "set"), Je(this, ue, "f") && Je(this, ne, "f")?.push([t, e, "set"]));
              } else i || (Je(this, ae, "f") && Je(this, U, "f")?.call(this, r, e, "set"), Je(this, ue, "f") && Je(this, ne, "f")?.push([r, e, "set"]));
              if (Je(this, ye, "f").call(this, d), Je(this, _e, "f").call(this, d, l, c), Je(this, G, "f")[d] = t, c) {
                c.set = "replace";
                const e = r && Je(this, D, "m", xe).call(this, r) ? r.__staleWhileFetching : r;
                void 0 !== e && (c.oldValue = e);
              }
            } else c && (c.set = "update");
            Je(this, le, "f") && this.onInsert?.(t, e, t === r ? "update" : "replace");
          }
          if (0 === s || Je(this, ie, "f") || Je(this, D, "m", de).call(this), Je(this, ie, "f") && (u || Je(this, he, "f").call(this, d, s, o), c && Je(this, fe, "f").call(this, c, d)), !i && Je(this, ue, "f") && Je(this, ne, "f")) {
            const e = Je(this, ne, "f");
            let t;
            for (; t = e?.shift();) Je(this, z, "f")?.call(this, ...t);
          }
          return this;
        }
        pop() {
          try {
            for (; Je(this, W, "f");) {
              const e = Je(this, G, "f")[Je(this, ee, "f")];
              if (Je(this, D, "m", ke).call(this, !0), Je(this, D, "m", xe).call(this, e)) {
                if (e.__staleWhileFetching) return e.__staleWhileFetching;
              } else if (void 0 !== e) return e;
            }
            return;
          } finally {
            if (Je(this, ue, "f") && Je(this, ne, "f")) {
              const e = Je(this, ne, "f");
              let t;
              for (; t = e?.shift();) Je(this, z, "f")?.call(this, ...t);
            }
          }
        }
        has(e, t = {}) {
          const {
              updateAgeOnHas: r = this.updateAgeOnHas,
              status: n
            } = t,
            s = Je(this, Y, "f").get(e);
          if (void 0 !== s) {
            const e = Je(this, G, "f")[s];
            if (Je(this, D, "m", xe).call(this, e) && void 0 === e.__staleWhileFetching) return !1;
            if (!Je(this, me, "f").call(this, s)) return r && Je(this, pe, "f").call(this, s), n && (n.has = "hit", Je(this, fe, "f").call(this, n, s)), !0;
            n && (n.has = "stale", Je(this, fe, "f").call(this, n, s));
          } else n && (n.has = "miss");
          return !1;
        }
        peek(e, t = {}) {
          const {
              allowStale: r = this.allowStale
            } = t,
            n = Je(this, Y, "f").get(e);
          if (void 0 === n || !r && Je(this, me, "f").call(this, n)) return;
          const s = Je(this, G, "f")[n];
          return Je(this, D, "m", xe).call(this, s) ? s.__staleWhileFetching : s;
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
            noUpdateTTL: u = this.noUpdateTTL,
            noDeleteOnFetchRejection: l = this.noDeleteOnFetchRejection,
            allowStaleOnFetchRejection: d = this.allowStaleOnFetchRejection,
            ignoreFetchAbort: p = this.ignoreFetchAbort,
            allowStaleOnFetchAbort: f = this.allowStaleOnFetchAbort,
            context: h,
            forceRefresh: m = !1,
            status: g,
            signal: y
          } = t;
          if (!Je(this, ce, "f")) return g && (g.fetch = "get"), this.get(e, {
            allowStale: r,
            updateAgeOnGet: n,
            noDeleteOnStaleGet: s,
            status: g
          });
          const _ = {
              allowStale: r,
              updateAgeOnGet: n,
              noDeleteOnStaleGet: s,
              ttl: o,
              noDisposeOnSet: i,
              size: a,
              sizeCalculation: c,
              noUpdateTTL: u,
              noDeleteOnFetchRejection: l,
              allowStaleOnFetchRejection: d,
              allowStaleOnFetchAbort: f,
              ignoreFetchAbort: p,
              status: g,
              signal: y
            },
            v = Je(this, Y, "f").get(e);
          if (void 0 === v) {
            g && (g.fetch = "miss");
            const t = Je(this, D, "m", Ee).call(this, e, v, _, h);
            return t.__returned = t;
          }
          {
            const t = Je(this, G, "f")[v];
            if (Je(this, D, "m", xe).call(this, t)) {
              const e = r && void 0 !== t.__staleWhileFetching;
              return g && (g.fetch = "inflight", e && (g.returnedStale = !0)), e ? t.__staleWhileFetching : t.__returned = t;
            }
            const s = Je(this, me, "f").call(this, v);
            if (!m && !s) return g && (g.fetch = "hit"), Je(this, D, "m", Ie).call(this, v), n && Je(this, pe, "f").call(this, v), g && Je(this, fe, "f").call(this, g, v), t;
            const o = Je(this, D, "m", Ee).call(this, e, v, _, h),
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
          const r = Je(this, V, "f");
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
            i = Je(this, Y, "f").get(e);
          if (void 0 !== i) {
            const t = Je(this, G, "f")[i],
              a = Je(this, D, "m", xe).call(this, t);
            return o && Je(this, fe, "f").call(this, o, i), Je(this, me, "f").call(this, i) ? (o && (o.get = "stale"), a ? (o && r && void 0 !== t.__staleWhileFetching && (o.returnedStale = !0), r ? t.__staleWhileFetching : void 0) : (s || Je(this, D, "m", Pe).call(this, e, "expire"), o && r && (o.returnedStale = !0), r ? t : void 0)) : (o && (o.get = "hit"), a ? t.__staleWhileFetching : (Je(this, D, "m", Ie).call(this, i), n && Je(this, pe, "f").call(this, i), t));
          }
          o && (o.get = "miss");
        }
        delete(e) {
          return Je(this, D, "m", Pe).call(this, e, "delete");
        }
        clear() {
          Je(this, D, "m", Oe).call(this, "delete");
        }
      }
      Ce = Symbol.toStringTag, ke = function (e) {
        var t;
        const r = Je(this, ee, "f"),
          n = Je(this, Z, "f")[r],
          s = Je(this, G, "f")[r];
        return Je(this, ce, "f") && Je(this, D, "m", xe).call(this, s) ? s.__abortController.abort(new Error("evicted")) : (Je(this, ae, "f") || Je(this, ue, "f")) && (Je(this, ae, "f") && Je(this, U, "f")?.call(this, s, n, "evict"), Je(this, ue, "f") && Je(this, ne, "f")?.push([s, n, "evict"])), Je(this, ye, "f").call(this, r), e && (Je(this, Z, "f")[r] = void 0, Je(this, G, "f")[r] = void 0, Je(this, re, "f").push(r)), 1 === Je(this, W, "f") ? (Me(this, ee, Me(this, te, 0, "f"), "f"), Je(this, re, "f").length = 0) : Me(this, ee, Je(this, X, "f")[r], "f"), Je(this, Y, "f").delete(n), Me(this, W, (t = Je(this, W, "f"), --t), "f"), r;
      }, Ee = function (e, t, r, n) {
        const s = void 0 === t ? void 0 : Je(this, G, "f")[t];
        if (Je(this, D, "m", xe).call(this, s)) return s;
        const o = new Ue(),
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
              c = r.ignoreFetchAbort && void 0 !== n;
            if (r.status && (i && !s ? (r.status.fetchAborted = !0, r.status.fetchError = o.signal.reason, c && (r.status.fetchAbortIgnored = !0)) : r.status.fetchResolved = !0), i && !c && !s) return u(o.signal.reason);
            const d = l,
              p = Je(this, G, "f")[t];
            return (p === l || c && s && void 0 === p) && (void 0 === n ? void 0 !== d.__staleWhileFetching ? Je(this, G, "f")[t] = d.__staleWhileFetching : Je(this, D, "m", Pe).call(this, e, "fetch") : (r.status && (r.status.fetchUpdated = !0), this.set(e, n, a.options))), n;
          },
          u = n => {
            const {
                aborted: s
              } = o.signal,
              i = s && r.allowStaleOnFetchAbort,
              a = i || r.allowStaleOnFetchRejection,
              c = a || r.noDeleteOnFetchRejection,
              u = l;
            if (Je(this, G, "f")[t] === l) {
              !c || void 0 === u.__staleWhileFetching ? Je(this, D, "m", Pe).call(this, e, "fetch") : i || (Je(this, G, "f")[t] = u.__staleWhileFetching);
            }
            if (a) return r.status && void 0 !== u.__staleWhileFetching && (r.status.returnedStale = !0), u.__staleWhileFetching;
            if (u.__returned === u) throw n;
          };
        r.status && (r.status.fetchDispatched = !0);
        const l = new Promise((t, n) => {
            const i = Je(this, L, "f")?.call(this, e, s, a);
            i && i instanceof Promise && i.then(e => t(void 0 === e ? void 0 : e), n), o.signal.addEventListener("abort", () => {
              r.ignoreFetchAbort && !r.allowStaleOnFetchAbort || (t(void 0), r.allowStaleOnFetchAbort && (t = e => c(e, !0)));
            });
          }).then(c, e => (r.status && (r.status.fetchRejected = !0, r.status.fetchError = e), u(e))),
          d = Object.assign(l, {
            __abortController: o,
            __staleWhileFetching: s,
            __returned: void 0
          });
        return void 0 === t ? (this.set(e, d, {
          ...a.options,
          status: void 0
        }), t = Je(this, Y, "f").get(e)) : Je(this, G, "f")[t] = d, d;
      }, xe = function (e) {
        if (!Je(this, ce, "f")) return !1;
        const t = e;
        return !!t && t instanceof Promise && t.hasOwnProperty("__staleWhileFetching") && t.__abortController instanceof Ue;
      }, Te = function (e, t) {
        Je(this, Q, "f")[t] = e, Je(this, X, "f")[e] = t;
      }, Ie = function (e) {
        e !== Je(this, te, "f") && (e === Je(this, ee, "f") ? Me(this, ee, Je(this, X, "f")[e], "f") : Je(this, D, "m", Te).call(this, Je(this, Q, "f")[e], Je(this, X, "f")[e]), Je(this, D, "m", Te).call(this, Je(this, te, "f"), e), Me(this, te, e, "f"));
      }, Pe = function (e, t) {
        var r;
        let n = !1;
        if (0 !== Je(this, W, "f")) {
          const s = Je(this, Y, "f").get(e);
          if (void 0 !== s) if (n = !0, 1 === Je(this, W, "f")) Je(this, D, "m", Oe).call(this, t);else {
            Je(this, ye, "f").call(this, s);
            const n = Je(this, G, "f")[s];
            if (Je(this, D, "m", xe).call(this, n) ? n.__abortController.abort(new Error("deleted")) : (Je(this, ae, "f") || Je(this, ue, "f")) && (Je(this, ae, "f") && Je(this, U, "f")?.call(this, n, e, t), Je(this, ue, "f") && Je(this, ne, "f")?.push([n, e, t])), Je(this, Y, "f").delete(e), Je(this, Z, "f")[s] = void 0, Je(this, G, "f")[s] = void 0, s === Je(this, te, "f")) Me(this, te, Je(this, Q, "f")[s], "f");else if (s === Je(this, ee, "f")) Me(this, ee, Je(this, X, "f")[s], "f");else {
              const e = Je(this, Q, "f")[s];
              Je(this, X, "f")[e] = Je(this, X, "f")[s];
              const t = Je(this, X, "f")[s];
              Je(this, Q, "f")[t] = Je(this, Q, "f")[s];
            }
            Me(this, W, (r = Je(this, W, "f"), --r), "f"), Je(this, re, "f").push(s);
          }
        }
        if (Je(this, ue, "f") && Je(this, ne, "f")?.length) {
          const e = Je(this, ne, "f");
          let t;
          for (; t = e?.shift();) Je(this, z, "f")?.call(this, ...t);
        }
        return n;
      }, Oe = function (e) {
        for (const t of Je(this, D, "m", be).call(this, {
          allowStale: !0
        })) {
          const r = Je(this, G, "f")[t];
          if (Je(this, D, "m", xe).call(this, r)) r.__abortController.abort(new Error("deleted"));else {
            const n = Je(this, Z, "f")[t];
            Je(this, ae, "f") && Je(this, U, "f")?.call(this, r, n, e), Je(this, ue, "f") && Je(this, ne, "f")?.push([r, n, e]);
          }
        }
        if (Je(this, Y, "f").clear(), Je(this, G, "f").fill(void 0), Je(this, Z, "f").fill(void 0), Je(this, ie, "f") && Je(this, oe, "f") && (Je(this, ie, "f").fill(0), Je(this, oe, "f").fill(0)), Je(this, se, "f") && Je(this, se, "f").fill(0), Me(this, ee, 0, "f"), Me(this, te, 0, "f"), Je(this, re, "f").length = 0, Me(this, H, 0, "f"), Me(this, W, 0, "f"), Je(this, ue, "f") && Je(this, ne, "f")) {
          const e = Je(this, ne, "f");
          let t;
          for (; t = e?.shift();) Je(this, z, "f")?.call(this, ...t);
        }
      };
      const He = "undefined" != typeof process && "win32" === process.platform,
        Ye = new We({
          max: 512
        });
      function Ze(e) {
        try {
          return m.statSync(e);
        } catch {
          return null;
        }
      }
      function Ge(e, t) {
        if (e.match(/[\\/]/)) return e;
        const r = t ? `${e}\0${t.source}\0${t.flags}` : e,
          n = Ye.get(r);
        if (void 0 !== n) return n;
        const s = c.join(".", e);
        if (Ze(s)) return Ye.set(r, s), s;
        const o = process.env.PATH.split(He ? ";" : ":");
        for (const n of o) {
          const s = c.join(n, e);
          if (Ze(s) && (!t || t.test(s))) return Ye.set(r, s), s;
        }
        return Ye.set(r, e), e;
      }
      function Xe(e, t, r) {
        if ("win32" !== process.platform) return {
          cmd: Ge(e),
          args: t
        };
        if (!m.existsSync(e)) {
          const n = [".exe", ".bat", ".cmd", ".ps1"],
            s = e.toLowerCase();
          if (n.some(e => s.endsWith(e))) {
            const n = Ge(e, r);
            if (m.existsSync(n)) return Xe(n, t, r);
          }
          for (const s of n) {
            const n = Ge(`${e}${s}`, r);
            if (m.existsSync(n)) return Xe(n, t, r);
          }
        }
        if (e.match(/\.ps1$/i)) {
          return {
            cmd: c.join(process.env.SYSTEMROOT, "System32", "WindowsPowerShell", "v1.0", "PowerShell.exe"),
            args: ["-ExecutionPolicy", "Unrestricted", "-NoLogo", "-NonInteractive", "-File", e].concat(t)
          };
        }
        if (e.match(/\.(bat|cmd)$/i)) {
          return {
            cmd: c.join(process.env.SYSTEMROOT, "System32", "cmd.exe"),
            args: ["/C", e, ...t]
          };
        }
        if (e.match(/\.(js)$/i)) {
          return {
            cmd: process.execPath,
            args: [e].concat(t)
          };
        }
        return {
          cmd: e,
          args: t
        };
      }
      class Qe extends Error {
        constructor(e, t, r, n, s, o) {
          super(e), this.name = "SpawnError", this.exitCode = t, this.code = t, this.stdout = s, this.stderr = o, this.command = r, this.args = n, Error.captureStackTrace && Error.captureStackTrace(this, Qe);
        }
      }
      function et(e, t, r) {
        r = r ?? {};
        let n = new $e.Observable(n => {
          const {
              encoding: s,
              timeout: o,
              ...i
            } = r,
            {
              cmd: a,
              args: c
            } = Xe(e, t),
            u = i.stdin;
          u && (delete i.stdin, i.stdio ??= ["pipe", "pipe", "pipe"]), i.stdio ??= ["ignore", "pipe", "pipe"];
          const l = (0, Re.spawn)(a, c, i);
          r.processInfo && void 0 !== l.pid && (r.processInfo.pid = l.pid);
          let d = null;
          o && o > 0 && (d = setTimeout(() => {
            l.killed || l.kill();
            const e = new Qe(`Process timed out after ${o}ms`, -1, a, c);
            n.error(e);
          }, o));
          const p = t => o => {
              if (o.length < 1) return;
              r.echoOutput && ("stdout" === t ? process.stdout : process.stderr).write(o);
              let i = "<< String sent back was too long >>";
              try {
                i = "string" == typeof o ? o.toString() : o.toString(s || "utf8");
              } catch {
                i = `<< Lost chunk of process output for ${e} - length was ${o.length}>>`;
              }
              n.next({
                source: t,
                text: i
              });
            },
            f = new $e.Subscription();
          if (u) if (l.stdin) {
            const e = l.stdin;
            f.add(u.subscribe({
              next: t => e.write(t),
              error: n.error.bind(n),
              complete: () => e.end()
            }));
          } else n.error(new Error("opts.stdio conflicts with provided spawn opts.stdin observable, 'pipe' is required"));
          let h = null,
            m = null,
            g = !1;
          return l.stdout ? (m = new $e.AsyncSubject(), l.stdout.on("data", p("stdout")), l.stdout.on("close", () => {
            m.next(!0), m.complete();
          })) : m = (0, $e.of)(!0), l.stderr ? (h = new $e.AsyncSubject(), l.stderr.on("data", p("stderr")), l.stderr.on("close", () => {
            h.next(!0), h.complete();
          })) : h = (0, $e.of)(!0), l.on("error", e => {
            g = !0, d && clearTimeout(d), n.error(e);
          }), l.on("close", e => {
            g = !0, d && clearTimeout(d);
            const t = (0, $e.merge)(m, h).pipe((0, Ne.TS)(e => !0, !0));
            0 === e ? t.subscribe(() => n.complete()) : t.subscribe(() => {
              const t = new Qe(`Process failed with exit code: ${e}`, e, a, c);
              n.error(t);
            });
          }), f.add(new $e.Subscription(() => {
            g || (d && clearTimeout(d), l.kill());
          })), f;
        });
        if (r.retries && r.retries > 0) {
          const e = r.retries,
            t = r.retryDelay ?? 1e3;
          n = n.pipe((0, Ne.L5)({
            count: e,
            delay: (e, r) => {
              if (e instanceof Qe && 0 !== e.exitCode) return (0, $e.timer)(t);
              throw e;
            }
          }));
        }
        return r.split ? n : n.pipe((0, Ne.Tj)(e => e?.text));
      }