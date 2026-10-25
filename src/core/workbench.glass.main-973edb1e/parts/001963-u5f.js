function u5f(t) {
  return "init" in t;
}
function l1l(t) {
  return typeof t.write == "function";
}
function yl0(t) {
  return !!t.onMount;
}
function d5f(t) {
  return "v" in t || "e" in t;
}
function kps(t) {
  if ("e" in t) throw t.e;
  if ((import.meta.env ? import.meta.env.MODE : void 0) !== "production" && !("v" in t)) throw new Error("[Bug] atom state is not initialized");
  return t.v;
}
function wps(t) {
  return typeof t?.then == "function";
}
function Sl0(t) {
  if (!(t instanceof Error)) return !1;
  const e = t.name,
    n = t.message.toLowerCase();
  return (e === "RangeError" || e === "InternalError") && (n.includes("call stack") || n.includes("too much recursion") || n.includes("stack overflow"));
}
function h5f(t, e, n) {
  if (!n.p.has(t)) {
    n.p.add(t);
    const i = () => n.p.delete(t);
    e.then(i, i);
  }
}
function p5f(t, e, n) {
  const i = n.get(t),
    r = i?.t,
    s = e.p;
  if (!r?.size) return s;
  if (!s.size) return r;
  const o = new Set(r);
  for (const a of s) o.add(a);
  return o;
}
function kl0(t) {
  return !!t.INTERNAL_onInit;
}
function wl0(...t) {
  const e = {
      get(o) {
        return i(n, e, o);
      },
      set(o, ...a) {
        return r(n, e, o, ...a);
      },
      sub(o, a) {
        return s(n, e, o, a);
      }
    },
    n = [new WeakMap(), new WeakMap(), new WeakMap(), new Set(), new Set(), new Set(), {}, m5f, f5f, g5f, v5f, _5f, b5f, y5f, S5f, k5f, w5f, C5f, T5f, E5f, I5f, x5f, A5f, R5f, void 0, new WeakMap(), P5f, M5f, [0]].map((o, a) => t[a] || o);
  D5f.set(e, Object.freeze(n));
  const i = n[21],
    r = n[22],
    s = n[23];
  return e;
}
var m5f,
  f5f,
  g5f,
  v5f,
  _5f,
  b5f,
  y5f,
  Cps,
  S5f,
  k5f,
  w5f,
  C5f,
  T5f,
  E5f,
  I5f,
  x5f,
  A5f,
  R5f,
  P5f,
  M5f,
  D5f,
  Cl0 = L({
    "internals.mjs"() {
      E(), m5f = (t, e, n, ...i) => n.read(...i), f5f = (t, e, n, ...i) => n.write(...i), g5f = (t, e, n) => n.INTERNAL_onInit(e), v5f = (t, e, n, i) => {
        var r;
        return (r = n.onMount) == null ? void 0 : r.call(n, i);
      }, _5f = (t, e, n) => {
        var i;
        const r = t[0];
        let s = r.get(n);
        if (!s) {
          const o = t[6],
            a = t[9];
          s = {
            d: new Map(),
            p: new Set(),
            n: 0
          }, r.set(n, s), (i = o.i) == null || i.call(o, n), kl0(n) && a(t, e, n);
        }
        return s;
      }, b5f = (t, e) => {
        var n;
        const i = t[1],
          r = t[3],
          s = t[4],
          o = t[5],
          a = t[6],
          l = t[13];
        if (!a.f && !r.size && !s.size && !o.size) return;
        const c = [],
          u = d => {
            try {
              d();
            } catch (h) {
              c.push(h);
            }
          };
        do {
          a.f && u(a.f);
          const d = new Set();
          for (const h of r) {
            const p = (n = i.get(h)) == null ? void 0 : n.l;
            if (p) for (const f of p) d.add(f);
          }
          r.clear();
          for (const h of o) d.add(h);
          o.clear();
          for (const h of s) d.add(h);
          s.clear();
          for (const h of d) u(h);
          r.size && l(t, e);
        } while (r.size || o.size || s.size);
        if (c.length) throw new AggregateError(c);
      }, y5f = (t, e) => {
        const n = t[1],
          i = t[2],
          r = t[3],
          s = t[11],
          o = t[14],
          a = t[17];
        if (!r.size) return;
        const l = [],
          c = [],
          u = new WeakSet(),
          d = new WeakSet(),
          h = [],
          p = [];
        for (const f of r) h.push(f), p.push(s(t, e, f));
        for (; h.length;) {
          const f = h.length - 1,
            g = h[f],
            _ = p[f];
          if (d.has(g)) {
            h.pop(), p.pop();
            continue;
          }
          if (u.has(g)) {
            if (i.get(g) === _.n) l.push(g), c.push(_);else if ((import.meta.env ? import.meta.env.MODE : void 0) !== "production" && i.has(g)) throw new Error("[Bug] invalidated atom exists");
            d.add(g), h.pop(), p.pop();
            continue;
          }
          u.add(g);
          for (const b of p5f(g, _, n)) u.has(b) || (h.push(b), p.push(s(t, e, b)));
        }
        for (let f = l.length - 1; f >= 0; --f) {
          const g = l[f],
            _ = c[f];
          let b = !1;
          for (const y of _.d.keys()) if (y !== g && r.has(y)) {
            b = !0;
            break;
          }
          b && (i.set(g, _.n), o(t, e, g), a(t, e, g)), i.delete(g);
        }
      }, Cps = new WeakSet(), S5f = (t, e, n) => {
        var i, r;
        const s = t[1],
          o = t[2],
          a = t[3],
          l = t[6],
          c = t[7],
          u = t[11],
          d = t[12],
          h = t[13],
          p = t[14],
          f = t[16],
          g = t[17],
          _ = t[20],
          b = t[26],
          y = t[28],
          S = u(t, e, n),
          k = y[0];
        if (d5f(S)) {
          if (s.has(n) && o.get(n) !== S.n || S.m === k) return S.m = k, S;
          let $ = !1;
          for (const [H, W] of S.d) if (p(t, e, H).n !== W) {
            $ = !0;
            break;
          }
          if (!$) return S.m = k, S;
        }
        let w = !0;
        const T = new Set(S.d.keys()),
          I = () => {
            for (const $ of T) S.d.delete($);
          },
          A = () => {
            if (s.has(n)) {
              const $ = !a.size;
              g(t, e, n), $ && (h(t, e), d(t, e));
            }
          },
          P = $ => {
            var H;
            if ($ === n) {
              const z = u(t, e, $);
              if (!d5f(z)) if (u5f($)) _(t, e, $, $.init);else throw new Error("no atom init");
              return kps(z);
            }
            const W = p(t, e, $);
            try {
              return kps(W);
            } finally {
              T.delete($), S.d.set($, W.n), wps(S.v) && h5f(n, S.v, W), s.has(n) && ((H = s.get($)) == null || H.t.add(n)), w || A();
            }
          };
        let M, N;
        const O = {
            get signal() {
              return M || (M = new AbortController()), M.signal;
            },
            get setSelf() {
              return (import.meta.env ? import.meta.env.MODE : void 0) !== "production" && console.warn("[DEPRECATED] setSelf is deprecated and will be removed in v3."), (import.meta.env ? import.meta.env.MODE : void 0) !== "production" && !l1l(n) && console.warn("setSelf function cannot be used with read-only atom"), !N && l1l(n) && (N = (...$) => {
                if ((import.meta.env ? import.meta.env.MODE : void 0) !== "production" && w && console.warn("setSelf function cannot be called in sync"), !w) try {
                  return f(t, e, n, $);
                } finally {
                  h(t, e), d(t, e);
                }
              }), N;
            }
          },
          U = S.n,
          j = o.get(n) === U;
        try {
          (import.meta.env ? import.meta.env.MODE : void 0) !== "production" && Cps.delete(e);
          const $ = c(t, e, n, P, O);
          if ((import.meta.env ? import.meta.env.MODE : void 0) !== "production" && Cps.has(e) && console.warn("Detected store mutation during atom read. This is not supported."), _(t, e, n, $), wps($)) {
            b(t, e, $, () => M?.abort());
            const H = () => {
              I(), A();
            };
            $.then(H, H);
          } else I();
          return (i = l.r) == null || i.call(l, n), S.m = k, S;
        } catch ($) {
          if (Sl0($)) throw $;
          return delete S.v, S.e = $, ++S.n, S.m = k, S;
        } finally {
          w = !1, S.n !== U && j && (o.set(n, S.n), a.add(n), (r = l.c) == null || r.call(l, n));
        }
      }, k5f = (t, e, n) => {
        const i = t[1],
          r = t[2],
          s = t[11],
          o = [n];
        for (; o.length;) {
          const a = o.pop(),
            l = s(t, e, a);
          for (const c of p5f(a, l, i)) {
            const u = s(t, e, c);
            r.get(c) !== u.n && (r.set(c, u.n), o.push(c));
          }
        }
      }, w5f = (t, e, n, i) => {
        const r = t[3],
          s = t[6],
          o = t[8],
          a = t[11],
          l = t[12],
          c = t[13],
          u = t[14],
          d = t[15],
          h = t[16],
          p = t[17],
          f = t[20],
          g = t[28];
        let _ = !0;
        const b = S => kps(u(t, e, S)),
          y = (S, ...k) => {
            var w;
            const T = a(t, e, S);
            try {
              if (S === n) {
                if (!u5f(S)) throw new Error("atom not writable");
                (import.meta.env ? import.meta.env.MODE : void 0) !== "production" && Cps.add(e);
                const I = T.n,
                  A = k[0];
                f(t, e, S, A), p(t, e, S), I !== T.n && (++g[0], r.add(S), d(t, e, S), (w = s.c) == null || w.call(s, S));
                return;
              } else return h(t, e, S, k);
            } finally {
              _ || (c(t, e), l(t, e));
            }
          };
        try {
          return o(t, e, n, b, y, ...i);
        } finally {
          _ = !1;
        }
      }, C5f = (t, e, n) => {
        var i;
        const r = t[1],
          s = t[3],
          o = t[6],
          a = t[11],
          l = t[15],
          c = t[18],
          u = t[19],
          d = a(t, e, n),
          h = r.get(n);
        if (h && d.d.size > 0) {
          for (const [p, f] of d.d) if (!h.d.has(p)) {
            const g = a(t, e, p);
            c(t, e, p).t.add(n), h.d.add(p), f !== g.n && (s.add(p), l(t, e, p), (i = o.c) == null || i.call(o, p));
          }
          for (const p of h.d) if (!d.d.has(p)) {
            h.d.delete(p);
            const f = u(t, e, p);
            f?.t.delete(n);
          }
        }
      }, T5f = (t, e, n) => {
        var i;
        const r = t[1],
          s = t[4],
          o = t[6],
          a = t[10],
          l = t[11],
          c = t[12],
          u = t[13],
          d = t[14],
          h = t[16],
          p = t[18],
          f = l(t, e, n);
        let g = r.get(n);
        if (!g) {
          d(t, e, n);
          for (const _ of f.d.keys()) p(t, e, _).t.add(n);
          if (g = {
            l: new Set(),
            d: new Set(f.d.keys()),
            t: new Set()
          }, r.set(n, g), l1l(n) && yl0(n)) {
            const _ = () => {
              let b = !0;
              const y = (...S) => {
                try {
                  return h(t, e, n, S);
                } finally {
                  b || (u(t, e), c(t, e));
                }
              };
              try {
                const S = a(t, e, n, y);
                S && (g.u = () => {
                  b = !0;
                  try {
                    S();
                  } finally {
                    b = !1;
                  }
                });
              } finally {
                b = !1;
              }
            };
            s.add(_);
          }
          (i = o.m) == null || i.call(o, n);
        }
        return g;
      }, E5f = (t, e, n) => {
        var i, r;
        const s = t[1],
          o = t[5],
          a = t[6],
          l = t[11],
          c = t[19],
          u = l(t, e, n);
        let d = s.get(n);
        if (!d || d.l.size) return d;
        let h = !1;
        for (const p of d.t) if ((i = s.get(p)) != null && i.d.has(n)) {
          h = !0;
          break;
        }
        if (!h) {
          d.u && o.add(d.u), d = void 0, s.delete(n);
          for (const p of u.d.keys()) {
            const f = c(t, e, p);
            f?.t.delete(n);
          }
          (r = a.u) == null || r.call(a, n);
          return;
        }
        return d;
      }, I5f = (t, e, n, i) => {
        const r = t[11],
          s = t[27],
          o = r(t, e, n),
          a = "v" in o,
          l = o.v;
        if (wps(i)) for (const c of o.d.keys()) h5f(n, i, r(t, e, c));
        o.v = i, delete o.e, (!a || !Object.is(l, o.v)) && (++o.n, wps(l) && s(t, e, l));
      }, x5f = (t, e, n) => {
        const i = t[14];
        return kps(i(t, e, n));
      }, A5f = (t, e, n, ...i) => {
        const r = t[3],
          s = t[12],
          o = t[13],
          a = t[16],
          l = r.size;
        try {
          return a(t, e, n, i);
        } finally {
          r.size !== l && (o(t, e), s(t, e));
        }
      }, R5f = (t, e, n, i) => {
        const r = t[12],
          s = t[18],
          o = t[19],
          l = s(t, e, n).l;
        return l.add(i), r(t, e), () => {
          l.delete(i), o(t, e, n), r(t, e);
        };
      }, P5f = (t, e, n, i) => {
        const r = t[25];
        let s = r.get(n);
        if (!s) {
          s = new Set(), r.set(n, s);
          const o = () => r.delete(n);
          n.then(o, o);
        }
        s.add(i);
      }, M5f = (t, e, n) => {
        const r = t[25].get(n);
        r?.forEach(s => s());
      }, D5f = new WeakMap();
    }
  });
function ys(t, e) {
  const n = `atom${++N5f}`,
    i = {
      toString() {
        return (import.meta.env ? import.meta.env.MODE : void 0) !== "production" && this.debugLabel ? n + ":" + this.debugLabel : n;
      }
    };
  return typeof t == "function" ? i.read = t : (i.init = t, i.read = Tl0, i.write = El0), e && (i.write = e), i;
}
function Tl0(t) {
  return t(this);
}
function El0(t, e, n) {
  return e(this, typeof n == "function" ? n(t(this)) : n);
}
function Hp() {
  return L5f ? L5f() : wl0();
}
var N5f,
  L5f,
  Fm = L({
    "vanilla.mjs"() {
      E(), Cl0(), N5f = 0;
    }
  }),
  v2i,
  Tps = L({
    "aiClientService.js"() {
      "use strict";

      E(), kt(), v2i = Qn("aiClientService");
    }
  });
function Il0(t) {
  return t instanceof Error && t.message.includes(O5f);
}
var X2n,
  _2i,
  O5f,
  nVe,
  Eps,
  Clt = L({
    "knowledgeBaseService.js"() {
      "use strict";

      E(), kt(), Ve(), Un(), jc(), uI(), sU(), _i(), Fm(), j1(), Rs(), Tps(), qt(), Xi(), X2n = ys([]), _2i = ys(!1), O5f = "No full commit provider registered", nVe = Qn("knowledgeBaseService"), Eps = class extends at {
        constructor(t, e, n, i, r, s) {
          super(), this.gitContextService = t, this.cursorAuthenticationService = e, this.privateInferenceEnablementService = n, this.aiClientService = i, this.aiService = r, this.logService = s, this.jotaiStore = Hp(), this._onDidChangeItems = this._register(new Ze()), this.onDidChangeItems = this._onDidChangeItems.event, this._cachedGitUpstreamURL = void 0;
          const [o, a] = Yt(this.jotaiStore.get(X2n));
          this.itemsSignal = o, this._register(On(this.jotaiStore.sub(X2n, () => a(this.jotaiStore.get(X2n)))));
          const [l, c] = Yt(this.jotaiStore.get(_2i));
          this.isLoadingSignal = l, this._register(On(this.jotaiStore.sub(_2i, () => c(this.jotaiStore.get(_2i)))));
          const u = async () => {
            this._cachedGitUpstreamURL = void 0, await this.refresh(!0);
          };
          this.cursorAuthenticationService.addLoginChangedListener(u), this._register(On(() => this.cursorAuthenticationService.removeLoginChangedListener(u))), this.refresh(!0), this.maybeAddOldUserRules();
        }
        get items() {
          return this.itemsSignal();
        }
        get isLoading() {
          return this.isLoadingSignal();
        }
        setItems(t) {
          this.jotaiStore.set(X2n, typeof t == "function" ? t(this.jotaiStore.get(X2n)) : t);
        }
        setIsLoading(t) {
          this.jotaiStore.set(_2i, t);
        }
        dispose() {
          super.dispose();
        }
        async getGitUpstreamUrl() {
          if (this._cachedGitUpstreamURL === void 0) try {
            const t = await this.gitContextService.getGitUpstreamURL();
            this._cachedGitUpstreamURL = t;
          } catch (t) {
            Il0(t) ? this.logService.trace("[KnowledgeBaseService] Git context provider unavailable; deferring git upstream URL lookup") : this.logService.error("[KnowledgeBaseService] Error fetching git upstream URL:", t), this._cachedGitUpstreamURL = void 0;
          }
          return this._cachedGitUpstreamURL ?? void 0;
        }
        async refresh(t = !1) {
          if (this.knowledgeBaseOffUnderPrivateInference()) {
            Am(() => {
              this.setItems([]), this.setIsLoading(!1);
            }), this.notifyItemsChanged();
            return;
          }
          this.setIsLoading(!0);
          try {
            const e = await this.aiClientService.aiClient(),
              n = await this.getGitUpstreamUrl(),
              r = (await e.knowledgeBaseList({
                gitOrigin: n,
                limit: 100
              })).allResults.map(s => ({
                id: s.id ?? "",
                title: s.title ?? "",
                knowledge: s.knowledge ?? "",
                createdAt: s.createdAt ?? void 0,
                isGenerated: s.isGenerated ?? !1
              }));
            Am(() => {
              this.setItems(r), this.setIsLoading(!1);
            }), this.notifyItemsChanged(), console.log("[KnowledgeBaseService] Successfully refreshed knowledge base:", r.length, "items");
          } catch (e) {
            console.error("[KnowledgeBaseService] Failed to fetch knowledge:", e), this.setIsLoading(!1);
          }
        }
        knowledgeBaseOffUnderPrivateInference() {
          return !dL(this.privateInferenceEnablementService, "knowledge-base");
        }
        assertKnowledgeBaseAvailable() {
          if (this.knowledgeBaseOffUnderPrivateInference()) throw new ECe("knowledge-base");
        }
        async addItem(t, e, n) {
          this.assertKnowledgeBaseAvailable();
          try {
            const i = await this.aiClientService.aiClient(),
              r = await this.getGitUpstreamUrl(),
              s = await i.knowledgeBaseAdd({
                title: t.trim() || "[Untitled]",
                knowledge: e,
                gitOrigin: r,
                composerId: n
              }),
              o = {
                id: s.id ?? "",
                title: t.trim() || "[Untitled]",
                knowledge: e,
                createdAt: new Date().toISOString(),
                isGenerated: !!n
              };
            return this.setItems(a => [o, ...a]), this.notifyItemsChanged(), console.log("[KnowledgeBaseService] Successfully added knowledge item:", s.id), s.id;
          } catch (i) {
            throw console.error("[KnowledgeBaseService] Failed to add knowledge:", i), i;
          }
        }
        async updateItem(t, e, n) {
          this.assertKnowledgeBaseAvailable();
          const i = this.items.find(s => s.id === t);
          if (!i) throw new Error("Knowledge item not found");
          const r = {
            ...i
          };
          this.setItems(s => s.map(o => o.id === t ? {
            ...o,
            title: e.trim() || "[Untitled]",
            knowledge: n
          } : o)), this.notifyItemsChanged();
          try {
            if (!(await (await this.aiClientService.aiClient()).knowledgeBaseUpdate({
              id: t,
              title: e.trim() || "[Untitled]",
              knowledge: n
            })).success) throw new Error("Failed to update knowledge item");
            console.log("[KnowledgeBaseService] Successfully updated knowledge item:", t);
          } catch (s) {
            throw console.error("[KnowledgeBaseService] Failed to update knowledge:", s), this.setItems(o => o.map(a => a.id === t ? r : a)), this.notifyItemsChanged(), s;
          }
        }
        async removeItem(t) {
          const e = this.items.find(n => n.id === t);
          if (e) {
            this.setItems(n => n.filter(i => i.id !== t)), this.notifyItemsChanged();
            try {
              await (await this.aiClientService.aiClient()).knowledgeBaseRemove({
                id: t
              }), console.log("[KnowledgeBaseService] Successfully removed knowledge item:", t);
            } catch (n) {
              throw console.error("[KnowledgeBaseService] Failed to delete knowledge:", n), this.setItems(i => [...i, e].sort((r, s) => (r.createdAt ?? "") < (s.createdAt ?? "") ? 1 : -1)), this.notifyItemsChanged(), n;
            }
          }
        }
        async removeAll() {
          const t = [...this.items];
          if (t.length !== 0) {
            this.setItems([]), this.notifyItemsChanged();
            try {
              const e = await this.aiClientService.aiClient();
              await Promise.all(t.map(n => e.knowledgeBaseRemove({
                id: n.id
              }))), console.log("[KnowledgeBaseService] Successfully removed all knowledge items");
            } catch (e) {
              throw console.error("[KnowledgeBaseService] Failed to delete all knowledge:", e), this.setItems(t), this.notifyItemsChanged(), e;
            }
          }
        }
        notifyItemsChanged() {
          this._onDidChangeItems.fire(this.items.map(t => ({
            ...t
          })));
        }
        async maybeAddOldUserRules() {
          const t = this.aiService.getPersonalContext();
          if (!(!t || t.trim() === "") && !this.knowledgeBaseOffUnderPrivateInference()) try {
            const e = await this.aiClientService.aiClient(),
              n = await this.getGitUpstreamUrl();
            await e.knowledgeBaseAdd({
              title: "Migrated User Rules",
              knowledge: t,
              gitOrigin: n
            }), console.log("[KnowledgeBaseService Migration] Successfully migrated old user rules");
          } catch (e) {
            console.error("[KnowledgeBaseService Migration] Failed to migrate old user rules:", e);
          }
        }
      }, Eps = Ae([F(0, ob), F(1, ts), F(2, zT), F(3, v2i), F(4, Ql), F(5, Ni)], Eps), Cn(nVe, Eps, 1);
    }
  }),
  Ips,
  c1l = L({
    "fileAppendService.js"() {
      "use strict";

      E(), kt(), Ips = Qn("fileAppendMainService");
    }
  });
function F5f(t) {
  return t.includes("pathspec") && t.includes("did not match any file(s) known to git");
}
function u1l(t) {
  return /couldn't find remote ref/i.test(t);
}
function B5f(t) {
  return t.includes("Remote branch not found on origin") || t.includes("no matching remote branch found");
}
function d1l(t) {
  return /Not possible to fast-forward/i.test(t) || /Diverging branches can't be fast-forwarded/i.test(t) || t.includes("has diverged from remote branch");
}
function xl0(t) {
  return t.includes("[rejected]") && (t.includes("non-fast-forward") || t.includes("fetch first"));
}
function h1l(t) {
  return /would be overwritten by (checkout|merge)/i.test(t) || /Your local changes( to the following files)? would be overwritten/i.test(t) || /commit your changes or stash them/i.test(t);
}
function U5f(t) {
  const e = t.match(/(?:is already used by worktree at|is already checked out at)\s+'([^']+)'/i);
  return e ? e[1] : void 0;
}
function Al0(t) {
  return /spawn (?:.*[\\/ ])?git(?:\.exe)? ENOENT/i.test(t);
}
function Rl0(t) {
  return t.includes("Authentication failed") || t.includes("could not read Username") || t.includes("could not read Password") || /Permission denied \(publickey/i.test(t) || t.includes("terminal prompts disabled") || /'credential[-a-z]*' is not a git command/i.test(t) || /cannot run [^,\n]*credential/i.test(t);
}
function xps(t) {
  return t instanceof Error ? t.message : String(t);
}
function Aps(t) {
  const e = xps(t);
  return F5f(e) || u1l(e);
}
function j5f(t) {
  const e = xps(t);
  return Aps(t) || B5f(e);
}
function $5f(t) {
  return h1l(xps(t));
}
function Pl0(t) {
  return d1l(xps(t));
}
var Rps = L({
  "gitFailurePatterns.js"() {
    "use strict";

    E();
  }
});
function Q2n(t) {
  if (t instanceof Ts) return H5f[t.code] ?? "connect_unknown";
  const e = t instanceof Error ? t.message : String(t);
  return e.includes("Missing blob while creating migration handle") || e.includes(b2i) ? "missing_blob" : e.includes("no conversation state available") ? "no_conversation_state" : Al0(e) ? "git_binary_missing" : e.includes("Cannot pull a multi-repo cloud agent") || e.includes("Cannot move a multi-repository local agent") || e.includes("Cannot import cloud agent PR branches") ? "workspace_shape_mismatch" : e.includes("Checkout timed out after") ? "checkout_timeout" : e.includes("Divergence recovery found no usable anchor commit") ? "divergence_recovery_no_anchor" : e.includes("Divergence recovery checkout could not be verified") ? "divergence_recovery_unverified" : U5f(e) !== void 0 ? "git_worktree_conflict" : h1l(e) ? "git_dirty_working_tree" : d1l(e) ? "git_diverged_no_ff" : xl0(e) ? "git_fetch_rejected_non_ff" : u1l(e) || B5f(e) || F5f(e) || e.includes("could not resolve remote tracking ref") ? "git_remote_branch_missing" : Rl0(e) ? "git_auth_failed" : e.includes("failed to detach worktree HEAD") ? "worktree_detach_failed" : Ra(t) || t instanceof Error && t.name === "AbortError" || e.includes("The operation was aborted") || /\bCanceled\b/.test(e) ? "operation_aborted" : e.includes("Error executing git") || e.includes("Command failed: git") || /(^|\n)fatal: /.test(e) ? "git_other" : "unknown";
}
var H5f,
  b2i,
  y2i = L({
    "agentMigrationFailureClassifier.js"() {
      "use strict";

      E(), Gd(), bi(), Rps(), H5f = {
        [tr.Canceled]: "connect_canceled",
        [tr.Unknown]: "connect_unknown",
        [tr.InvalidArgument]: "connect_invalid_argument",
        [tr.DeadlineExceeded]: "connect_deadline_exceeded",
        [tr.NotFound]: "connect_not_found",
        [tr.AlreadyExists]: "connect_already_exists",
        [tr.PermissionDenied]: "connect_permission_denied",
        [tr.ResourceExhausted]: "connect_resource_exhausted",
        [tr.FailedPrecondition]: "connect_failed_precondition",
        [tr.Aborted]: "connect_aborted",
        [tr.OutOfRange]: "connect_out_of_range",
        [tr.Unimplemented]: "connect_unimplemented",
        [tr.Internal]: "connect_internal",
        [tr.Unavailable]: "connect_unavailable",
        [tr.DataLoss]: "connect_data_loss",
        [tr.Unauthenticated]: "connect_unauthenticated"
      }, b2i = "Missing migration blob";
    }
  });
function wYt(t) {
  return t.type === "gitRepo" ? t.url : t.repoUrl;
}
function W5f(t) {
  return t.trim();
}
function iVe(t) {
  if (t.length === 0) return "Untitled";
  const e = FC(t[0] ?? "");
  return t.length === 1 ? e : `${e} +${t.length - 1}`;
}
function Pps(t) {
  const e = t.name?.trim();
  return e || iVe(t.repoUrls);
}
function G5f(t, e, n) {
  const i = new Map();
  for (const o of t) {
    const a = e(o),
      l = i.get(a);
    (l === void 0 || p1l(n(o), n(l))) && i.set(a, o);
  }
  const r = new Set(),
    s = [];
  for (const o of t) {
    const a = e(o);
    if (r.has(a)) continue;
    r.add(a);
    const l = i.get(a);
    l !== void 0 && s.push(l);
  }
  return s;
}
function p1l(t, e) {
  const n = !(t > 0),
    i = !(e > 0);
  return n ? !1 : i ? !0 : t < e;
}
function Ml0(t) {
  return t.type === "gitRepo" ? {
    createdAtMs: 0
  } : {
    createdAtMs: t.createdAtMs,
    id: t.id
  };
}
function Dl0(t) {
  const {
    candidate: e,
    current: n
  } = t;
  return p1l(e.createdAtMs, n.createdAtMs) ? !0 : p1l(n.createdAtMs, e.createdAtMs) ? !1 : e.id !== void 0 && n.id !== void 0 ? e.id < n.id : !1;
}
function q5f(t, e) {
  let n;
  for (const i of t) (n === void 0 || Dl0({
    candidate: e(i),
    current: e(n)
  })) && (n = i);
  return n;
}
function z5f(t) {
  const e = t.filter(n => n.type !== "gitRepo");
  return q5f(e.length > 0 ? e : t, Ml0);
}
function S2i(t) {
  switch (t.type) {
    case "gitRepo":
      return t.name;
    case "personal":
      {
        const e = t.name?.trim();
        if (e) return e;
        const n = Pps({
          name: t.name,
          repoUrls: [t.repoUrl]
        });
        return d4e(t) ? W5f(n) : n;
      }
    default:
      return t;
  }
}
function m1l(t) {
  return EM(wYt(t));
}
function Nl0(t) {
  return FFe(Ll0(t));
}
function Ll0(t) {
  switch (t.type) {
    case "gitRepo":
      return t.scmRepoNodeId || t.mirrorGithubNodeId;
    case "personal":
      return;
    default:
      return t;
  }
}
function f1l(t) {
  return t.type === "gitRepo" ? t.name.trim().length > 0 && t.url.trim().length > 0 : t.repoUrl.trim().length > 0;
}
function g1l(t, e, n = {}) {
  const i = n.preferredPublicId?.trim();
  if (Eat(i)) return e.find(a => d4e(a) === i);
  const r = n.preferredTargetKey?.trim();
  if (r) {
    const o = Z5f(e, r);
    if (o !== void 0) return o;
  }
  for (const o of t) {
    const a = EM(o);
    if (a.length === 0) continue;
    const l = z5f(X5f(e, a));
    if (l !== void 0) return l;
  }
  const s = FFe(n.mirrorGithubNodeId);
  if (s !== void 0) return z5f(Ul0(e, s));
}
function Mps(t, e, n = {}) {
  return g1l(qes({
    primaryRepoUrl: t,
    githubMirrorRepoUrl: n.githubMirrorRepoUrl
  }), e, {
    mirrorGithubNodeId: n.mirrorGithubNodeId,
    preferredTargetKey: n.preferredTargetKey,
    preferredPublicId: n.preferredPublicId
  });
}
function V5f(t) {
  return t.type === "gitRepo" ? t.url : d4e(t) ?? t.id.toString();
}
function Ol0(t) {
  return (t.repoConfig?.repos ?? []).map(e => e.repoUrl.trim()).filter(e => e.length > 0);
}
function Fl0(t) {
  const e = Ol0(t),
    n = e[0];
  if (n === void 0 || hAn(e)) return;
  const i = t.publicId?.trim(),
    r = Number(t.createdAtMs),
    s = Number(t.updatedAtMs);
  return {
    type: "personal",
    id: t.id,
    repoUrl: n,
    environmentJson: t.environmentJson ?? "",
    createdAtMs: r > 0 ? r : 0,
    updatedAtMs: s > 0 ? s : 0,
    ...(i ? {
      publicId: i
    } : {}),
    ...(t.name !== void 0 ? {
      name: t.name
    } : {})
  };
}
function Bl0(t) {
  return {
    template: t,
    repoKey: m1l(t),
    targetKey: lIi(t)
  };
}
function K5f(t, e, n) {
  const i = t.get(e);
  i === void 0 ? t.set(e, [n]) : i.push(n);
}
function Y5f(t) {
  const e = new Set(),
    n = new Map(),
    i = new Map(),
    r = new Map();
  for (const [s, {
    template: o,
    repoKey: a,
    targetKey: l
  }] of t.entries()) {
    a.length > 0 && (e.add(a), K5f(n, a, s));
    const c = Nl0(o);
    c !== void 0 && K5f(i, c, s), r.has(l) || r.set(l, o);
  }
  return {
    repoKeys: e,
    positionsByRepoKey: n,
    positionsByGithubNodeId: i,
    templateByTargetKey: r
  };
}
function k2i(t) {
  const e = Dps.get(t);
  if (e !== void 0) return e;
  const n = Y5f(t.map(Bl0));
  return Dps.set(t, n), n;
}
function v1l(t) {
  return k2i(t).repoKeys;
}
function X5f(t, e) {
  const n = k2i(t).positionsByRepoKey.get(e);
  return n === void 0 ? Nps : n.map(i => t[i]);
}
function Ul0(t, e) {
  const n = k2i(t).positionsByGithubNodeId.get(e);
  return n === void 0 ? Nps : n.map(i => t[i]);
}
function Q5f(t, e) {
  const {
      positionsByRepoKey: n
    } = k2i(t),
    i = [];
  for (const r of e) {
    const s = n.get(r);
    s !== void 0 && i.push(...s);
  }
  return i.length === 0 ? Nps : (i.sort((r, s) => r - s), i.map(r => t[r]));
}
function Z5f(t, e) {
  return k2i(t).templateByTargetKey.get(e);
}
function jl0(t, e) {
  for (let n = Z2n.length - 1; n >= 0; n--) {
    const i = Z2n[n];
    if (i.logicalEnvironments === t.logicalEnvironments && i.githubRepos === (e ? t.githubRepos : void 0)) return i.result;
  }
}
function $l0(t, e, n) {
  Z2n.push({
    logicalEnvironments: t.logicalEnvironments,
    githubRepos: e ? t.githubRepos : void 0,
    result: n
  }), Z2n.length > eFf && Z2n.shift();
}
function pMe(t, e = {}) {
  const n = e.includeGitRepoProjects ?? (t.gitRepoFetchedAuthEpoch !== null && t.gitRepoFetchedAuthEpoch === t.gitRepoAuthEpoch),
    i = jl0(t, n);
  if (i !== void 0) return i;
  const r = Hl0(t, n);
  return $l0(t, n, r), r;
}
function Hl0(t, e) {
  const n = new Set(),
    i = [],
    r = [];
  for (const u of t.logicalEnvironments) {
    const d = Fl0(u);
    d === void 0 || !f1l(d) || i.push({
      template: d,
      displayName: S2i(d),
      repoKey: m1l(d),
      targetKey: lIi(d),
      sortKey: V5f(d),
      pickerBaseLabel: Pps({
        name: d.name,
        repoUrls: [d.repoUrl]
      }),
      createdAtMs: d.createdAtMs
    });
  }
  if (e) for (const u of t.githubRepos) {
    if (!f1l(u)) continue;
    const d = m1l(u);
    n.has(d) || (n.add(d), r.push({
      template: u,
      displayName: S2i(u),
      repoKey: d,
      targetKey: lIi(u),
      sortKey: V5f(u)
    }));
  }
  const s = G5f(i, u => u.pickerBaseLabel, u => u.createdAtMs),
    o = new Set(s.map(u => u.repoKey).filter(u => u.length > 0)),
    a = r.filter(u => !o.has(u.repoKey)),
    l = [...s, ...a];
  l.sort((u, d) => {
    const h = J5f.value.compare(u.displayName, d.displayName);
    return h !== 0 ? h : u.repoKey < d.repoKey ? -1 : u.repoKey > d.repoKey ? 1 : u.sortKey < d.sortKey ? -1 : u.sortKey > d.sortKey ? 1 : 0;
  });
  const c = l.map(u => u.template);
  return Dps.set(c, Y5f(l)), c;
}
var J5f,
  Dps,
  Nps,
  eFf,
  Z2n,
  n7 = L({
    "cloudProjects.js"() {
      "use strict";

      E(), zo(), cP(), S_(), fV(), i1(), J5f = new A1(() => new Intl.Collator(void 0, {
        numeric: !0,
        sensitivity: "base"
      })), Dps = new WeakMap(), Nps = [], eFf = 4, Z2n = [];
    }
  });
function Wl0() {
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