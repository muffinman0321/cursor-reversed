function U8h(e) {
  return "init" in e;
}
function s2o(e) {
  return typeof e.write == "function";
}
function iO_(e) {
  return !!e.onMount;
}
function $8h(e) {
  return "v" in e || "e" in e;
}
function Ssr(e) {
  if ("e" in e) throw e.e;
  if ((import.meta.env ? import.meta.env.MODE : void 0) !== "production" && !("v" in e)) throw new Error("[Bug] atom state is not initialized");
  return e.v;
}
function ksr(e) {
  return typeof e?.then == "function";
}
function rO_(e) {
  if (!(e instanceof Error)) return !1;
  const t = e.name,
    n = e.message.toLowerCase();
  return (t === "RangeError" || t === "InternalError") && (n.includes("call stack") || n.includes("too much recursion") || n.includes("stack overflow"));
}
function H8h(e, t, n) {
  if (!n.p.has(e)) {
    n.p.add(e);
    const i = () => n.p.delete(e);
    t.then(i, i);
  }
}
function W8h(e, t, n) {
  const i = n.get(e),
    r = i?.t,
    s = t.p;
  if (!r?.size) return s;
  if (!s.size) return r;
  const o = new Set(r);
  for (const a of s) o.add(a);
  return o;
}
function sO_(e) {
  return !!e.INTERNAL_onInit;
}
function oO_(...e) {
  const t = {
      get(o) {
        return i(n, t, o);
      },
      set(o, ...a) {
        return r(n, t, o, ...a);
      },
      sub(o, a) {
        return s(n, t, o, a);
      }
    },
    n = [new WeakMap(), new WeakMap(), new WeakMap(), new Set(), new Set(), new Set(), {}, G8h, j8h, V8h, q8h, z8h, K8h, Y8h, X8h, Z8h, Q8h, J8h, e7h, t7h, n7h, i7h, r7h, s7h, void 0, new WeakMap(), o7h, a7h, [0]].map((o, a) => e[a] || o);
  c7h.set(t, Object.freeze(n));
  const i = n[21],
    r = n[22],
    s = n[23];
  return t;
}
var G8h,
  j8h,
  V8h,
  q8h,
  z8h,
  K8h,
  Y8h,
  wsr,
  X8h,
  Z8h,
  Q8h,
  J8h,
  e7h,
  t7h,
  n7h,
  i7h,
  r7h,
  s7h,
  o7h,
  a7h,
  c7h,
  aO_ = W({
    "internals.mjs"() {
      I(), G8h = (e, t, n, ...i) => n.read(...i), j8h = (e, t, n, ...i) => n.write(...i), V8h = (e, t, n) => n.INTERNAL_onInit(t), q8h = (e, t, n, i) => {
        var r;
        return (r = n.onMount) == null ? void 0 : r.call(n, i);
      }, z8h = (e, t, n) => {
        var i;
        const r = e[0];
        let s = r.get(n);
        if (!s) {
          const o = e[6],
            a = e[9];
          s = {
            d: new Map(),
            p: new Set(),
            n: 0
          }, r.set(n, s), (i = o.i) == null || i.call(o, n), sO_(n) && a(e, t, n);
        }
        return s;
      }, K8h = (e, t) => {
        var n;
        const i = e[1],
          r = e[3],
          s = e[4],
          o = e[5],
          a = e[6],
          c = e[13];
        if (!a.f && !r.size && !s.size && !o.size) return;
        const l = [],
          u = h => {
            try {
              h();
            } catch (p) {
              l.push(p);
            }
          };
        do {
          a.f && u(a.f);
          const h = new Set();
          for (const p of r) {
            const g = (n = i.get(p)) == null ? void 0 : n.l;
            if (g) for (const f of g) h.add(f);
          }
          r.clear();
          for (const p of o) h.add(p);
          o.clear();
          for (const p of s) h.add(p);
          s.clear();
          for (const p of h) u(p);
          r.size && c(e, t);
        } while (r.size || o.size || s.size);
        if (l.length) throw new AggregateError(l);
      }, Y8h = (e, t) => {
        const n = e[1],
          i = e[2],
          r = e[3],
          s = e[11],
          o = e[14],
          a = e[17];
        if (!r.size) return;
        const c = [],
          l = [],
          u = new WeakSet(),
          h = new WeakSet(),
          p = [],
          g = [];
        for (const f of r) p.push(f), g.push(s(e, t, f));
        for (; p.length;) {
          const f = p.length - 1,
            v = p[f],
            b = g[f];
          if (h.has(v)) {
            p.pop(), g.pop();
            continue;
          }
          if (u.has(v)) {
            if (i.get(v) === b.n) c.push(v), l.push(b);else if ((import.meta.env ? import.meta.env.MODE : void 0) !== "production" && i.has(v)) throw new Error("[Bug] invalidated atom exists");
            h.add(v), p.pop(), g.pop();
            continue;
          }
          u.add(v);
          for (const y of W8h(v, b, n)) u.has(y) || (p.push(y), g.push(s(e, t, y)));
        }
        for (let f = c.length - 1; f >= 0; --f) {
          const v = c[f],
            b = l[f];
          let y = !1;
          for (const w of b.d.keys()) if (w !== v && r.has(w)) {
            y = !0;
            break;
          }
          y && (i.set(v, b.n), o(e, t, v), a(e, t, v)), i.delete(v);
        }
      }, wsr = new WeakSet(), X8h = (e, t, n) => {
        var i, r;
        const s = e[1],
          o = e[2],
          a = e[3],
          c = e[6],
          l = e[7],
          u = e[11],
          h = e[12],
          p = e[13],
          g = e[14],
          f = e[16],
          v = e[17],
          b = e[20],
          y = e[26],
          w = e[28],
          E = u(e, t, n),
          x = w[0];
        if ($8h(E)) {
          if (s.has(n) && o.get(n) !== E.n || E.m === x) return E.m = x, E;
          let q = !1;
          for (const [z, Y] of E.d) if (g(e, t, z).n !== Y) {
            q = !0;
            break;
          }
          if (!q) return E.m = x, E;
        }
        let A = !0;
        const M = new Set(E.d.keys()),
          D = () => {
            for (const q of M) E.d.delete(q);
          },
          L = () => {
            if (s.has(n)) {
              const q = !a.size;
              v(e, t, n), q && (p(e, t), h(e, t));
            }
          },
          O = q => {
            var z;
            if (q === n) {
              const Z = u(e, t, q);
              if (!$8h(Z)) if (U8h(q)) b(e, t, q, q.init);else throw new Error("no atom init");
              return Ssr(Z);
            }
            const Y = g(e, t, q);
            try {
              return Ssr(Y);
            } finally {
              M.delete(q), E.d.set(q, Y.n), ksr(E.v) && H8h(n, E.v, Y), s.has(n) && ((z = s.get(q)) == null || z.t.add(n)), A || L();
            }
          };
        let F, H;
        const B = {
            get signal() {
              return F || (F = new AbortController()), F.signal;
            },
            get setSelf() {
              return (import.meta.env ? import.meta.env.MODE : void 0) !== "production" && console.warn("[DEPRECATED] setSelf is deprecated and will be removed in v3."), (import.meta.env ? import.meta.env.MODE : void 0) !== "production" && !s2o(n) && console.warn("setSelf function cannot be used with read-only atom"), !H && s2o(n) && (H = (...q) => {
                if ((import.meta.env ? import.meta.env.MODE : void 0) !== "production" && A && console.warn("setSelf function cannot be called in sync"), !A) try {
                  return f(e, t, n, q);
                } finally {
                  p(e, t), h(e, t);
                }
              }), H;
            }
          },
          G = E.n,
          j = o.get(n) === G;
        try {
          (import.meta.env ? import.meta.env.MODE : void 0) !== "production" && wsr.delete(t);
          const q = l(e, t, n, O, B);
          if ((import.meta.env ? import.meta.env.MODE : void 0) !== "production" && wsr.has(t) && console.warn("Detected store mutation during atom read. This is not supported."), b(e, t, n, q), ksr(q)) {
            y(e, t, q, () => F?.abort());
            const z = () => {
              D(), L();
            };
            q.then(z, z);
          } else D();
          return (i = c.r) == null || i.call(c, n), E.m = x, E;
        } catch (q) {
          if (rO_(q)) throw q;
          return delete E.v, E.e = q, ++E.n, E.m = x, E;
        } finally {
          A = !1, E.n !== G && j && (o.set(n, E.n), a.add(n), (r = c.c) == null || r.call(c, n));
        }
      }, Z8h = (e, t, n) => {
        const i = e[1],
          r = e[2],
          s = e[11],
          o = [n];
        for (; o.length;) {
          const a = o.pop(),
            c = s(e, t, a);
          for (const l of W8h(a, c, i)) {
            const u = s(e, t, l);
            r.get(l) !== u.n && (r.set(l, u.n), o.push(l));
          }
        }
      }, Q8h = (e, t, n, i) => {
        const r = e[3],
          s = e[6],
          o = e[8],
          a = e[11],
          c = e[12],
          l = e[13],
          u = e[14],
          h = e[15],
          p = e[16],
          g = e[17],
          f = e[20],
          v = e[28];
        let b = !0;
        const y = E => Ssr(u(e, t, E)),
          w = (E, ...x) => {
            var A;
            const M = a(e, t, E);
            try {
              if (E === n) {
                if (!U8h(E)) throw new Error("atom not writable");
                (import.meta.env ? import.meta.env.MODE : void 0) !== "production" && wsr.add(t);
                const D = M.n,
                  L = x[0];
                f(e, t, E, L), g(e, t, E), D !== M.n && (++v[0], r.add(E), h(e, t, E), (A = s.c) == null || A.call(s, E));
                return;
              } else return p(e, t, E, x);
            } finally {
              b || (l(e, t), c(e, t));
            }
          };
        try {
          return o(e, t, n, y, w, ...i);
        } finally {
          b = !1;
        }
      }, J8h = (e, t, n) => {
        var i;
        const r = e[1],
          s = e[3],
          o = e[6],
          a = e[11],
          c = e[15],
          l = e[18],
          u = e[19],
          h = a(e, t, n),
          p = r.get(n);
        if (p && h.d.size > 0) {
          for (const [g, f] of h.d) if (!p.d.has(g)) {
            const v = a(e, t, g);
            l(e, t, g).t.add(n), p.d.add(g), f !== v.n && (s.add(g), c(e, t, g), (i = o.c) == null || i.call(o, g));
          }
          for (const g of p.d) if (!h.d.has(g)) {
            p.d.delete(g);
            const f = u(e, t, g);
            f?.t.delete(n);
          }
        }
      }, e7h = (e, t, n) => {
        var i;
        const r = e[1],
          s = e[4],
          o = e[6],
          a = e[10],
          c = e[11],
          l = e[12],
          u = e[13],
          h = e[14],
          p = e[16],
          g = e[18],
          f = c(e, t, n);
        let v = r.get(n);
        if (!v) {
          h(e, t, n);
          for (const b of f.d.keys()) g(e, t, b).t.add(n);
          if (v = {
            l: new Set(),
            d: new Set(f.d.keys()),
            t: new Set()
          }, r.set(n, v), s2o(n) && iO_(n)) {
            const b = () => {
              let y = !0;
              const w = (...E) => {
                try {
                  return p(e, t, n, E);
                } finally {
                  y || (u(e, t), l(e, t));
                }
              };
              try {
                const E = a(e, t, n, w);
                E && (v.u = () => {
                  y = !0;
                  try {
                    E();
                  } finally {
                    y = !1;
                  }
                });
              } finally {
                y = !1;
              }
            };
            s.add(b);
          }
          (i = o.m) == null || i.call(o, n);
        }
        return v;
      }, t7h = (e, t, n) => {
        var i, r;
        const s = e[1],
          o = e[5],
          a = e[6],
          c = e[11],
          l = e[19],
          u = c(e, t, n);
        let h = s.get(n);
        if (!h || h.l.size) return h;
        let p = !1;
        for (const g of h.t) if ((i = s.get(g)) != null && i.d.has(n)) {
          p = !0;
          break;
        }
        if (!p) {
          h.u && o.add(h.u), h = void 0, s.delete(n);
          for (const g of u.d.keys()) {
            const f = l(e, t, g);
            f?.t.delete(n);
          }
          (r = a.u) == null || r.call(a, n);
          return;
        }
        return h;
      }, n7h = (e, t, n, i) => {
        const r = e[11],
          s = e[27],
          o = r(e, t, n),
          a = "v" in o,
          c = o.v;
        if (ksr(i)) for (const l of o.d.keys()) H8h(n, i, r(e, t, l));
        o.v = i, delete o.e, (!a || !Object.is(c, o.v)) && (++o.n, ksr(c) && s(e, t, c));
      }, i7h = (e, t, n) => {
        const i = e[14];
        return Ssr(i(e, t, n));
      }, r7h = (e, t, n, ...i) => {
        const r = e[3],
          s = e[12],
          o = e[13],
          a = e[16],
          c = r.size;
        try {
          return a(e, t, n, i);
        } finally {
          r.size !== c && (o(e, t), s(e, t));
        }
      }, s7h = (e, t, n, i) => {
        const r = e[12],
          s = e[18],
          o = e[19],
          c = s(e, t, n).l;
        return c.add(i), r(e, t), () => {
          c.delete(i), o(e, t, n), r(e, t);
        };
      }, o7h = (e, t, n, i) => {
        const r = e[25];
        let s = r.get(n);
        if (!s) {
          s = new Set(), r.set(n, s);
          const o = () => r.delete(n);
          n.then(o, o);
        }
        s.add(i);
      }, a7h = (e, t, n) => {
        const r = e[25].get(n);
        r?.forEach(s => s());
      }, c7h = new WeakMap();
    }
  });
function To(e, t) {
  const n = `atom${++l7h}`,
    i = {
      toString() {
        return (import.meta.env ? import.meta.env.MODE : void 0) !== "production" && this.debugLabel ? n + ":" + this.debugLabel : n;
      }
    };
  return typeof e == "function" ? i.read = e : (i.init = e, i.read = cO_, i.write = lO_), t && (i.write = t), i;
}
function cO_(e) {
  return e(this);
}
function lO_(e, t, n) {
  return t(this, typeof n == "function" ? n(e(this)) : n);
}
function Ug() {
  return u7h ? u7h() : oO_();
}
var l7h,
  u7h,
  Hf = W({
    "vanilla.mjs"() {
      I(), aO_(), l7h = 0;
    }
  }),
  y4n,
  Csr = W({
    "aiClientService.js"() {
      "use strict";

      I(), nt(), y4n = vn("aiClientService");
    }
  });
function uO_(e) {
  return e instanceof Error && e.message.includes(d7h);
}
var qKt,
  S4n,
  d7h,
  S$e,
  Tsr,
  trt = W({
    "knowledgeBaseService.js"() {
      "use strict";

      I(), nt(), we(), Mn(), eh(), qE(), t9(), ti(), Hf(), B0(), wo(), Csr(), Ct(), Xn(), qKt = To([]), S4n = To(!1), d7h = "No full commit provider registered", S$e = vn("knowledgeBaseService"), Tsr = class extends Ee {
        constructor(e, t, n, i, r, s) {
          super(), this.gitContextService = e, this.cursorAuthenticationService = t, this.privateInferenceEnablementService = n, this.aiClientService = i, this.aiService = r, this.logService = s, this.jotaiStore = Ug(), this._onDidChangeItems = this._register(new be()), this.onDidChangeItems = this._onDidChangeItems.event, this._cachedGitUpstreamURL = void 0;
          const [o, a] = $t(this.jotaiStore.get(qKt));
          this.itemsSignal = o, this._register(en(this.jotaiStore.sub(qKt, () => a(this.jotaiStore.get(qKt)))));
          const [c, l] = $t(this.jotaiStore.get(S4n));
          this.isLoadingSignal = c, this._register(en(this.jotaiStore.sub(S4n, () => l(this.jotaiStore.get(S4n)))));
          const u = async () => {
            this._cachedGitUpstreamURL = void 0, await this.refresh(!0);
          };
          this.cursorAuthenticationService.addLoginChangedListener(u), this._register(en(() => this.cursorAuthenticationService.removeLoginChangedListener(u))), this.refresh(!0), this.maybeAddOldUserRules();
        }
        get items() {
          return this.itemsSignal();
        }
        get isLoading() {
          return this.isLoadingSignal();
        }
        setItems(e) {
          this.jotaiStore.set(qKt, typeof e == "function" ? e(this.jotaiStore.get(qKt)) : e);
        }
        setIsLoading(e) {
          this.jotaiStore.set(S4n, e);
        }
        dispose() {
          super.dispose();
        }
        async getGitUpstreamUrl() {
          if (this._cachedGitUpstreamURL === void 0) try {
            const e = await this.gitContextService.getGitUpstreamURL();
            this._cachedGitUpstreamURL = e;
          } catch (e) {
            uO_(e) ? this.logService.trace("[KnowledgeBaseService] Git context provider unavailable; deferring git upstream URL lookup") : this.logService.error("[KnowledgeBaseService] Error fetching git upstream URL:", e), this._cachedGitUpstreamURL = void 0;
          }
          return this._cachedGitUpstreamURL ?? void 0;
        }
        async refresh(e = !1) {
          if (this.knowledgeBaseOffUnderPrivateInference()) {
            bh(() => {
              this.setItems([]), this.setIsLoading(!1);
            }), this.notifyItemsChanged();
            return;
          }
          this.setIsLoading(!0);
          try {
            const t = await this.aiClientService.aiClient(),
              n = await this.getGitUpstreamUrl(),
              r = (await t.knowledgeBaseList({
                gitOrigin: n,
                limit: 100
              })).allResults.map(s => ({
                id: s.id ?? "",
                title: s.title ?? "",
                knowledge: s.knowledge ?? "",
                createdAt: s.createdAt ?? void 0,
                isGenerated: s.isGenerated ?? !1
              }));
            bh(() => {
              this.setItems(r), this.setIsLoading(!1);
            }), this.notifyItemsChanged(), console.log("[KnowledgeBaseService] Successfully refreshed knowledge base:", r.length, "items");
          } catch (t) {
            console.error("[KnowledgeBaseService] Failed to fetch knowledge:", t), this.setIsLoading(!1);
          }
        }
        knowledgeBaseOffUnderPrivateInference() {
          return !XD(this.privateInferenceEnablementService, "knowledge-base");
        }
        assertKnowledgeBaseAvailable() {
          if (this.knowledgeBaseOffUnderPrivateInference()) throw new $he("knowledge-base");
        }
        async addItem(e, t, n) {
          this.assertKnowledgeBaseAvailable();
          try {
            const i = await this.aiClientService.aiClient(),
              r = await this.getGitUpstreamUrl(),
              s = await i.knowledgeBaseAdd({
                title: e.trim() || "[Untitled]",
                knowledge: t,
                gitOrigin: r,
                composerId: n
              }),
              o = {
                id: s.id ?? "",
                title: e.trim() || "[Untitled]",
                knowledge: t,
                createdAt: new Date().toISOString(),
                isGenerated: !!n
              };
            return this.setItems(a => [o, ...a]), this.notifyItemsChanged(), console.log("[KnowledgeBaseService] Successfully added knowledge item:", s.id), s.id;
          } catch (i) {
            throw console.error("[KnowledgeBaseService] Failed to add knowledge:", i), i;
          }
        }
        async updateItem(e, t, n) {
          this.assertKnowledgeBaseAvailable();
          const i = this.items.find(s => s.id === e);
          if (!i) throw new Error("Knowledge item not found");
          const r = {
            ...i
          };
          this.setItems(s => s.map(o => o.id === e ? {
            ...o,
            title: t.trim() || "[Untitled]",
            knowledge: n
          } : o)), this.notifyItemsChanged();
          try {
            if (!(await (await this.aiClientService.aiClient()).knowledgeBaseUpdate({
              id: e,
              title: t.trim() || "[Untitled]",
              knowledge: n
            })).success) throw new Error("Failed to update knowledge item");
            console.log("[KnowledgeBaseService] Successfully updated knowledge item:", e);
          } catch (s) {
            throw console.error("[KnowledgeBaseService] Failed to update knowledge:", s), this.setItems(o => o.map(a => a.id === e ? r : a)), this.notifyItemsChanged(), s;
          }
        }
        async removeItem(e) {
          const t = this.items.find(n => n.id === e);
          if (t) {
            this.setItems(n => n.filter(i => i.id !== e)), this.notifyItemsChanged();
            try {
              await (await this.aiClientService.aiClient()).knowledgeBaseRemove({
                id: e
              }), console.log("[KnowledgeBaseService] Successfully removed knowledge item:", e);
            } catch (n) {
              throw console.error("[KnowledgeBaseService] Failed to delete knowledge:", n), this.setItems(i => [...i, t].sort((r, s) => (r.createdAt ?? "") < (s.createdAt ?? "") ? 1 : -1)), this.notifyItemsChanged(), n;
            }
          }
        }
        async removeAll() {
          const e = [...this.items];
          if (e.length !== 0) {
            this.setItems([]), this.notifyItemsChanged();
            try {
              const t = await this.aiClientService.aiClient();
              await Promise.all(e.map(n => t.knowledgeBaseRemove({
                id: n.id
              }))), console.log("[KnowledgeBaseService] Successfully removed all knowledge items");
            } catch (t) {
              throw console.error("[KnowledgeBaseService] Failed to delete all knowledge:", t), this.setItems(e), this.notifyItemsChanged(), t;
            }
          }
        }
        notifyItemsChanged() {
          this._onDidChangeItems.fire(this.items.map(e => ({
            ...e
          })));
        }
        async maybeAddOldUserRules() {
          const e = this.aiService.getPersonalContext();
          if (!(!e || e.trim() === "") && !this.knowledgeBaseOffUnderPrivateInference()) try {
            const t = await this.aiClientService.aiClient(),
              n = await this.getGitUpstreamUrl();
            await t.knowledgeBaseAdd({
              title: "Migrated User Rules",
              knowledge: e,
              gitOrigin: n
            }), console.log("[KnowledgeBaseService Migration] Successfully migrated old user rules");
          } catch (t) {
            console.error("[KnowledgeBaseService Migration] Failed to migrate old user rules:", t);
          }
        }
      }, Tsr = re([C(0, Gk), C(1, Xs), C(2, A1), C(3, y4n), C(4, ju), C(5, Gn)], Tsr), un(S$e, Tsr, 1);
    }
  }),
  Esr,
  o2o = W({
    "fileAppendService.js"() {
      "use strict";

      I(), nt(), Esr = vn("fileAppendMainService");
    }
  });
function dO_(e) {
  return /couldn't find remote ref/i.test(e);
}
function hO_(e) {
  return /Not possible to fast-forward/i.test(e) || /Diverging branches can't be fast-forwarded/i.test(e) || e.includes("has diverged from remote branch");
}
function pO_(e) {
  return /would be overwritten by (checkout|merge)/i.test(e) || /Your local changes( to the following files)? would be overwritten/i.test(e) || /commit your changes or stash them/i.test(e);
}
function mO_(e) {
  const t = e.match(/(?:is already used by worktree at|is already checked out at)\s+'([^']+)'/i);
  return t ? t[1] : void 0;
}
var h7h = W({
    "gitFailurePatterns.js"() {
      "use strict";

      I();
    }
  }),
  gO_,
  Isr,
  fO_ = W({
    "agentMigrationFailureClassifier.js"() {
      "use strict";

      I(), fm(), ii(), h7h(), gO_ = {
        [ps.Canceled]: "connect_canceled",
        [ps.Unknown]: "connect_unknown",
        [ps.InvalidArgument]: "connect_invalid_argument",
        [ps.DeadlineExceeded]: "connect_deadline_exceeded",
        [ps.NotFound]: "connect_not_found",
        [ps.AlreadyExists]: "connect_already_exists",
        [ps.PermissionDenied]: "connect_permission_denied",
        [ps.ResourceExhausted]: "connect_resource_exhausted",
        [ps.FailedPrecondition]: "connect_failed_precondition",
        [ps.Aborted]: "connect_aborted",
        [ps.OutOfRange]: "connect_out_of_range",
        [ps.Unimplemented]: "connect_unimplemented",
        [ps.Internal]: "connect_internal",
        [ps.Unavailable]: "connect_unavailable",
        [ps.DataLoss]: "connect_data_loss",
        [ps.Unauthenticated]: "connect_unauthenticated"
      }, Isr = "Missing migration blob";
    }
  });
function k4n(e) {
  return e.type === "gitRepo" ? e.url : e.repoUrl;
}
function vO_(e) {
  return e.trim();
}
function _O_(e) {
  if (e.length === 0) return "Untitled";
  const t = iTt(e[0] ?? "");
  return e.length === 1 ? t : `${t} +${e.length - 1}`;
}
function p7h(e) {
  const t = e.name?.trim();
  return t || _O_(e.repoUrls);
}
function bO_(e, t, n) {
  const i = new Map();
  for (const o of e) {
    const a = t(o),
      c = i.get(a);
    (c === void 0 || a2o(n(o), n(c))) && i.set(a, o);
  }
  const r = new Set(),
    s = [];
  for (const o of e) {
    const a = t(o);
    if (r.has(a)) continue;
    r.add(a);
    const c = i.get(a);
    c !== void 0 && s.push(c);
  }
  return s;
}
function a2o(e, t) {
  const n = !(e > 0),
    i = !(t > 0);
  return n ? !1 : i ? !0 : e < t;
}
function yO_(e) {
  return e.type === "gitRepo" ? {
    createdAtMs: 0
  } : {
    createdAtMs: e.createdAtMs,
    id: e.id
  };
}
function SO_(e) {
  const {
    candidate: t,
    current: n
  } = e;
  return a2o(t.createdAtMs, n.createdAtMs) ? !0 : a2o(n.createdAtMs, t.createdAtMs) ? !1 : t.id !== void 0 && n.id !== void 0 ? t.id < n.id : !1;
}
function kO_(e, t) {
  let n;
  for (const i of e) (n === void 0 || SO_({
    candidate: t(i),
    current: t(n)
  })) && (n = i);
  return n;
}
function m7h(e) {
  const t = e.filter(n => n.type !== "gitRepo");
  return kO_(t.length > 0 ? t : e, yO_);
}
function g7h(e) {
  switch (e.type) {
    case "gitRepo":
      return e.name;
    case "personal":
      {
        const t = e.name?.trim();
        if (t) return t;
        const n = p7h({
          name: e.name,
          repoUrls: [e.repoUrl]
        });
        return $ko(e) ? vO_(n) : n;
      }
    default:
      return e;
  }
}
function c2o(e) {
  return Fjt(k4n(e));
}
function wO_(e) {
  return eFn(CO_(e));
}
function CO_(e) {
  switch (e.type) {
    case "gitRepo":
      return e.scmRepoNodeId || e.mirrorGithubNodeId;
    case "personal":
      return;
    default:
      return e;
  }
}
function f7h(e) {
  return e.type === "gitRepo" ? e.name.trim().length > 0 && e.url.trim().length > 0 : e.repoUrl.trim().length > 0;
}
function TO_(e, t, n = {}) {
  const i = n.preferredPublicId?.trim();
  if (Uko(i)) return t.find(a => $ko(a) === i);
  const r = n.preferredTargetKey?.trim();
  if (r) {
    const o = MO_(t, r);
    if (o !== void 0) return o;
  }
  for (const o of e) {
    const a = Fjt(o);
    if (a.length === 0) continue;
    const c = m7h(S7h(t, a));
    if (c !== void 0) return c;
  }
  const s = eFn(n.mirrorGithubNodeId);
  if (s !== void 0) return m7h(AO_(t, s));
}
function v7h(e) {
  return e.type === "gitRepo" ? e.url : $ko(e) ?? e.id.toString();
}
function EO_(e) {
  return (e.repoConfig?.repos ?? []).map(t => t.repoUrl.trim()).filter(t => t.length > 0);
}
function IO_(e) {
  const t = EO_(e),
    n = t[0];
  if (n === void 0 || Fko(t)) return;
  const i = e.publicId?.trim(),
    r = Number(e.createdAtMs),
    s = Number(e.updatedAtMs);
  return {
    type: "personal",
    id: e.id,
    repoUrl: n,
    environmentJson: e.environmentJson ?? "",
    createdAtMs: r > 0 ? r : 0,
    updatedAtMs: s > 0 ? s : 0,
    ...(i ? {
      publicId: i
    } : {}),
    ...(e.name !== void 0 ? {
      name: e.name
    } : {})
  };
}
function xO_(e) {
  return {
    template: e,
    repoKey: c2o(e),
    targetKey: Bko(e)
  };
}
function _7h(e, t, n) {
  const i = e.get(t);
  i === void 0 ? e.set(t, [n]) : i.push(n);
}
function b7h(e) {
  const t = new Set(),
    n = new Map(),
    i = new Map(),
    r = new Map();
  for (const [s, {
    template: o,
    repoKey: a,
    targetKey: c
  }] of e.entries()) {
    a.length > 0 && (t.add(a), _7h(n, a, s));
    const l = wO_(o);
    l !== void 0 && _7h(i, l, s), r.has(c) || r.set(c, o);
  }
  return {
    repoKeys: t,
    positionsByRepoKey: n,
    positionsByGithubNodeId: i,
    templateByTargetKey: r
  };
}
function w4n(e) {
  const t = Asr.get(e);
  if (t !== void 0) return t;
  const n = b7h(e.map(xO_));
  return Asr.set(e, n), n;
}
function y7h(e) {
  return w4n(e).repoKeys;
}
function S7h(e, t) {
  const n = w4n(e).positionsByRepoKey.get(t);
  return n === void 0 ? Rsr : n.map(i => e[i]);
}
function AO_(e, t) {
  const n = w4n(e).positionsByGithubNodeId.get(t);
  return n === void 0 ? Rsr : n.map(i => e[i]);
}
function RO_(e, t) {
  const {
      positionsByRepoKey: n
    } = w4n(e),
    i = [];
  for (const r of t) {
    const s = n.get(r);
    s !== void 0 && i.push(...s);
  }
  return i.length === 0 ? Rsr : (i.sort((r, s) => r - s), i.map(r => e[r]));
}
function MO_(e, t) {
  return w4n(e).templateByTargetKey.get(t);
}
function DO_(e, t) {
  for (let n = zKt.length - 1; n >= 0; n--) {
    const i = zKt[n];
    if (i.logicalEnvironments === e.logicalEnvironments && i.githubRepos === (t ? e.githubRepos : void 0)) return i.result;
  }
}
function PO_(e, t, n) {
  zKt.push({
    logicalEnvironments: e.logicalEnvironments,
    githubRepos: t ? e.githubRepos : void 0,
    result: n
  }), zKt.length > w7h && zKt.shift();
}
function xsr(e, t = {}) {
  const n = t.includeGitRepoProjects ?? (e.gitRepoFetchedAuthEpoch !== null && e.gitRepoFetchedAuthEpoch === e.gitRepoAuthEpoch),
    i = DO_(e, n);
  if (i !== void 0) return i;
  const r = LO_(e, n);
  return PO_(e, n, r), r;
}
function LO_(e, t) {
  const n = new Set(),
    i = [],
    r = [];
  for (const u of e.logicalEnvironments) {
    const h = IO_(u);
    h === void 0 || !f7h(h) || i.push({
      template: h,
      displayName: g7h(h),
      repoKey: c2o(h),
      targetKey: Bko(h),
      sortKey: v7h(h),
      pickerBaseLabel: p7h({
        name: h.name,
        repoUrls: [h.repoUrl]
      }),
      createdAtMs: h.createdAtMs
    });
  }
  if (t) for (const u of e.githubRepos) {
    if (!f7h(u)) continue;
    const h = c2o(u);
    n.has(h) || (n.add(h), r.push({
      template: u,
      displayName: g7h(u),
      repoKey: h,
      targetKey: Bko(u),
      sortKey: v7h(u)
    }));
  }
  const s = bO_(i, u => u.pickerBaseLabel, u => u.createdAtMs),
    o = new Set(s.map(u => u.repoKey).filter(u => u.length > 0)),
    a = r.filter(u => !o.has(u.repoKey)),
    c = [...s, ...a];
  c.sort((u, h) => {
    const p = k7h.value.compare(u.displayName, h.displayName);
    return p !== 0 ? p : u.repoKey < h.repoKey ? -1 : u.repoKey > h.repoKey ? 1 : u.sortKey < h.sortKey ? -1 : u.sortKey > h.sortKey ? 1 : 0;
  });
  const l = c.map(u => u.template);
  return Asr.set(l, b7h(c)), l;
}
var k7h,
  Asr,
  Rsr,
  w7h,
  zKt,
  RTt = W({
    "cloudProjects.js"() {
      "use strict";

      I(), Il(), zC(), Kw(), Wbe(), fB(), k7h = new zf(() => new Intl.Collator(void 0, {
        numeric: !0,
        sensitivity: "base"
      })), Asr = new WeakMap(), Rsr = [], w7h = 4, zKt = [];
    }
  });
function NO_() {
  return {
    githubRepos: [],
    logicalEnvironments: [],
    hasFetchedInitial: !0,
    hasFetchedCoreEnvironments: !0,
    hasFetchedGitRepoEnvironmentTemplates: !0,
    githubConnected: !1,
    gitRepoAuthEpoch: 0,
    gitRepoFetchedAuthEpoch: 0,
    gitRepoFetchFailedAuthEpoch: null,
    gitRepoCatalogGeneration: 0,
    gitRepoCatalogIncomplete: !1,
    gitRepoLookupsInFlight: 0,
    hasFetchedLogicalEnvironments: !0,
    hasSettledLogicalEnvironments: !0,
    isFetching: !1,
    isFetchingLogicalEnvironments: !1,
    lastError: void 0
  };
}
var TEe,
  C7h,
  JNe = W({
    "cloudEnvironmentTemplateService.js"() {
      "use strict";

      I(), nt(), L1(), TEe = Zu("cloudEnvironmentTemplateService"), C7h = class {
        constructor() {
          this.data = new zd(NO_());
        }
        async refresh() {}
        async refreshIfStale(e) {}
        async refreshGitRepoEnvironmentTemplates() {}
        markGithubRepoAccessible(e) {}
        async refreshLogicalEnvironments(e) {}
        async listLogicalEnvironmentsBySearch(e, t) {
          return [];
        }
        async listGitRepoEnvironmentTemplatesBySearch(e, t) {
          return [];
        }
        lookUpGitReposMissingFromCatalog(e) {
          return !1;
        }
        isGitRepoLookupPending(e) {
          return !1;
        }
        async whenGitRepoLookupsSettled() {}
        clearForSignOut() {}
      };
    }
  }),
  Msr,
  T7h = W({
    "agent_service_connectweb.js"() {
      "use strict";

      I(), _7e(), yi(), szt(), Msr = {
        typeName: "agent.v1.AgentService",
        methods: {
          run: {
            name: "Run",
            I: ZLe,
            O: BG,
            kind: se.BiDiStreaming
          },
          runSSE: {
            name: "RunSSE",
            I: Qbe,
            O: BG,
            kind: se.ServerStreaming
          },
          runPoll: {
            name: "RunPoll",
            I: CNe,
            O: TNe,
            kind: se.ServerStreaming
          },
          nameAgent: {
            name: "NameAgent",
            I: hbo,
            O: pbo,
            kind: se.Unary
          },
          updateConversationMetadata: {
            name: "UpdateConversationMetadata",
            I: mbo,
            O: Ich,
            kind: se.Unary
          },
          createTranscriptOverview: {
            name: "CreateTranscriptOverview",
            I: fbo,
            O: Ach,
            kind: se.Unary
          },
          getUsableModels: {
            name: "GetUsableModels",
            I: vbo,
            O: _bo,
            kind: se.Unary
          },
          getDefaultModelForCli: {
            name: "GetDefaultModelForCli",
            I: bbo,
            O: ybo,
            kind: se.Unary
          },
          getAllowedModelIntents: {
            name: "GetAllowedModelIntents",
            I: Rch,
            O: Mch,
            kind: se.Unary
          },
          uploadConversationBlobs: {
            name: "UploadConversationBlobs",
            I: Cbo,
            O: Dch,
            kind: se.Unary
          },
          uploadLocalAgentRunToPromptQuality: {
            name: "UploadLocalAgentRunToPromptQuality",
            I: Ebo,
            O: Pch,
            kind: se.Unary
          },
          getSignedUrlForAttachedMedia: {
            name: "GetSignedUrlForAttachedMedia",
            I: Ibo,
            O: Lch,
            kind: se.Unary
          },
          notifyConversationClone: {
            name: "NotifyConversationClone",
            I: xbo,
            O: Nch,
            kind: se.Unary
          },
          getNewChatNudgeLegacyModelPicker: {
            name: "GetNewChatNudgeLegacyModelPicker",
            I: Och,
            O: Fch,
            kind: se.Unary
          },
          getNewChatNudgeParameterizedModelPicker: {
            name: "GetNewChatNudgeParameterizedModelPicker",
            I: Dbo,
            O: elh,
            kind: se.Unary
          },
          getPromptContextUsage: {
            name: "GetPromptContextUsage",
            I: gbo,
            O: xch,
            kind: se.Unary
          },
          listLocalSubscriptionTools: {
            name: "ListLocalSubscriptionTools",
            I: Uch,
            O: Hch,
            kind: se.Unary
          },
          callLocalSubscriptionTool: {
            name: "CallLocalSubscriptionTool",
            I: Wch,
            O: Gch,
            kind: se.Unary
          },
          streamLocalAgentMailbox: {
            name: "StreamLocalAgentMailbox",
            I: zch,
            O: Jch,
            kind: se.ServerStreaming
          }
        }
      };
    }
  }),
  MTt,
  l2o = W({
    "subagentComposerConstants.js"() {
      "use strict";

      I(), MTt = "task-";
    }
  });
function OO_(e) {
  try {
    e.adapter.dispose();
  } finally {
    UKi(e.composerData);
  }
}
function FO_(e) {
  const {
      instantiationService: t,
      composerDataService: n,
      parentHandle: i,
      bubbleId: r,
      toolCallId: s,
      conversationActionManager: o,
      toolFormer: a
    } = e,
    c = `${MTt}${s}`,
    l = eer(n, i, r, c),
    u = kTe(t, c, {
      forceCapabilities: [fs.TOOL_FORMER, fs.THINKING, fs.QUEUING],
      providedHandle: l
    }),
    h = jjt(i.data.gitWorktree, {
      ...Q5({
        modelName: A5n,
        maxMode: !1
      }, c),
      workspaceIdentifier: i.data.workspaceIdentifier,
      capabilities: u
    });
  a.setBubbleData(r, {
    additionalData: {
      composerData: h,
      status: "running"
    }
  });
  const p = new crt(t, l, o, void 0);
  return {
    handle: l,
    adapter: p,
    composerData: h
  };
}
var C4n = W({
  "nestedTaskUtils.js"() {
    "use strict";

    I(), qm(), Vqt(), cB(), If(), ent(), lYt(), l2o();
  }
});
function T4n(e) {
  e[kue];
}
function E7h(e) {
  const t = new Map();
  for (const n of e) t.has(n.composerId) || t.set(n.composerId, n);
  return {
    length: e.length,
    byId: t
  };
}