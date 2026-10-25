function Lyn(e, t = _S) {
  const n = HBt && t && t.context && t.context[HBt],
    i = tCi(e);
  if (!n) throw i;
  LU ? LU.push({
    fn() {
      dKc(i, n, t);
    },
    state: LY
  }) : dKc(i, n, t);
}
function ocs(e) {
  if (typeof e == "function" && !e.length) return ocs(e());
  if (Array.isArray(e)) {
    const t = [];
    for (let n = 0; n < e.length; n++) {
      const i = ocs(e[n]);
      Array.isArray(i) ? t.push.apply(t, i) : t.push(i);
    }
    return t;
  }
  return e;
}
function pGg(e, t) {
  return function (i) {
    let r;
    return Dn(() => r = yr(() => (_S.context = {
      ..._S.context,
      [e]: i.value
    }, YYe(() => i.children))), void 0), r;
  };
}
function nCi(e) {
  for (let t = 0; t < e.length; t++) e[t]();
}
function acs(e, t, n = {}) {
  let i = [],
    r = [],
    s = [],
    o = 0,
    a = t.length > 1 ? [] : null;
  return Rn(() => nCi(s)), () => {
    let c = e() || [],
      l = c.length,
      u,
      h;
    return c[kue], yr(() => {
      let g, f, v, b, y, w, E, x, A;
      if (l === 0) o !== 0 && (nCi(s), s = [], i = [], r = [], o = 0, a && (a = [])), n.fallback && (i = [oCi], r[0] = kD(M => (s[0] = M, n.fallback())), o = 1);else if (o === 0) {
        for (r = new Array(l), h = 0; h < l; h++) i[h] = c[h], r[h] = kD(p);
        o = l;
      } else {
        for (v = new Array(l), b = new Array(l), a && (y = new Array(l)), w = 0, E = Math.min(o, l); w < E && i[w] === c[w]; w++);
        for (E = o - 1, x = l - 1; E >= w && x >= w && i[E] === c[x]; E--, x--) v[x] = r[E], b[x] = s[E], a && (y[x] = a[E]);
        for (g = new Map(), f = new Array(x + 1), h = x; h >= w; h--) A = c[h], u = g.get(A), f[h] = u === void 0 ? -1 : u, g.set(A, h);
        for (u = w; u <= E; u++) A = i[u], h = g.get(A), h !== void 0 && h !== -1 ? (v[h] = r[u], b[h] = s[u], a && (y[h] = a[u]), h = f[h], g.set(A, h)) : s[u]();
        for (h = w; h < l; h++) h in v ? (r[h] = v[h], s[h] = b[h], a && (a[h] = y[h], a[h](h))) : r[h] = kD(p);
        r = r.slice(0, o = l), i = c.slice(0);
      }
      return r;
    });
    function p(g) {
      if (s[h] = g, a) {
        const [f, v] = $t(h);
        return a[h] = v, t(c[h], f);
      }
      return t(c[h]);
    }
  };
}
function mGg(e, t, n = {}) {
  let i = [],
    r = [],
    s = [],
    o = [],
    a = 0,
    c;
  return Rn(() => nCi(s)), () => {
    const l = e() || [],
      u = l.length;
    return l[kue], yr(() => {
      if (u === 0) return a !== 0 && (nCi(s), s = [], i = [], r = [], a = 0, o = []), n.fallback && (i = [oCi], r[0] = kD(p => (s[0] = p, n.fallback())), a = 1), r;
      for (i[0] === oCi && (s[0](), s = [], i = [], r = [], a = 0), c = 0; c < u; c++) c < i.length && i[c] !== l[c] ? o[c](() => l[c]) : c >= i.length && (r[c] = kD(h));
      for (; c < i.length; c++) s[c]();
      return a = o.length = s.length = u, i = l.slice(0), r = r.slice(0, a);
    });
    function h(p) {
      s[c] = p;
      const [g, f] = $t(l[c]);
      return o[c] = f, t(g, c);
    }
  };
}
function _e(e, t) {
  if (mKc && vS.context) {
    const n = vS.context;
    kft(oGg());
    const i = yr(() => e(t || {}));
    return kft(n), i;
  }
  return yr(() => e(t || {}));
}
function iCi() {
  return !0;
}
function ccs(e) {
  return (e = typeof e == "function" ? e() : e) ? e : {};
}
function gGg() {
  for (let e = 0, t = this.length; e < t; ++e) {
    const n = this[e]();
    if (n !== void 0) return n;
  }
}
function Fk(...e) {
  let t = !1;
  for (let o = 0; o < e.length; o++) {
    const a = e[o];
    t = t || !!a && dve in a, e[o] = typeof a == "function" ? (t = !0, He(a)) : a;
  }
  if (ucs && t) return new Proxy({
    get(o) {
      for (let a = e.length - 1; a >= 0; a--) {
        const c = ccs(e[a])[o];
        if (c !== void 0) return c;
      }
    },
    has(o) {
      for (let a = e.length - 1; a >= 0; a--) if (o in ccs(e[a])) return !0;
      return !1;
    },
    keys() {
      const o = [];
      for (let a = 0; a < e.length; a++) o.push(...Object.keys(ccs(e[a])));
      return [...new Set(o)];
    }
  }, aCi);
  const n = {},
    i = Object.create(null);
  for (let o = e.length - 1; o >= 0; o--) {
    const a = e[o];
    if (!a) continue;
    const c = Object.getOwnPropertyNames(a);
    for (let l = c.length - 1; l >= 0; l--) {
      const u = c[l];
      if (u === "__proto__" || u === "constructor") continue;
      const h = Object.getOwnPropertyDescriptor(a, u);
      if (!i[u]) i[u] = h.get ? {
        enumerable: !0,
        configurable: !0,
        get: gGg.bind(n[u] = [h.get.bind(a)])
      } : h.value !== void 0 ? h : void 0;else {
        const p = n[u];
        p && (h.get ? p.push(h.get.bind(a)) : h.value !== void 0 && p.push(() => h.value));
      }
    }
  }
  const r = {},
    s = Object.keys(i);
  for (let o = s.length - 1; o >= 0; o--) {
    const a = s[o],
      c = i[a];
    c && c.get ? Object.defineProperty(r, a, c) : r[a] = c ? c.value : void 0;
  }
  return r;
}
function fGg(e, ...t) {
  if (ucs && dve in e) {
    const r = new Set(t.length > 1 ? t.flat() : t[0]),
      s = t.map(o => new Proxy({
        get(a) {
          return o.includes(a) ? e[a] : void 0;
        },
        has(a) {
          return o.includes(a) && a in e;
        },
        keys() {
          return o.filter(a => a in e);
        }
      }, aCi));
    return s.push(new Proxy({
      get(o) {
        return r.has(o) ? void 0 : e[o];
      },
      has(o) {
        return r.has(o) ? !1 : o in e;
      },
      keys() {
        return Object.keys(e).filter(o => !r.has(o));
      }
    }, aCi)), s;
  }
  const n = {},
    i = t.map(() => ({}));
  for (const r of Object.getOwnPropertyNames(e)) {
    const s = Object.getOwnPropertyDescriptor(e, r),
      o = !s.get && !s.set && s.enumerable && s.writable && s.configurable;
    let a = !1,
      c = 0;
    for (const l of t) l.includes(r) && (a = !0, o ? i[c][r] = s.value : Object.defineProperty(i[c], r, s)), ++c;
    a || (o ? n[r] = s.value : Object.defineProperty(n, r, s));
  }
  return [...i, n];
}
function hKc() {
  return vS.context ? vS.getNextContextId() : `cl-${gKc++}`;
}
function Nm(e) {
  const t = "fallback" in e && {
    fallback: () => e.fallback
  };
  return He(acs(() => e.each, e.children, t || void 0));
}
function FBt(e) {
  const t = "fallback" in e && {
    fallback: () => e.fallback
  };
  return He(mGg(() => e.each, e.children, t || void 0));
}
function Dt(e) {
  const t = e.keyed,
    n = He(() => e.when, void 0, void 0),
    i = t ? n : He(n, void 0, {
      equals: (r, s) => !r == !s
    });
  return He(() => {
    const r = i();
    if (r) {
      const s = e.children;
      return typeof s == "function" && s.length > 0 ? yr(() => s(t ? r : () => {
        if (!yr(i)) throw mcs("Show");
        return n();
      })) : s;
    }
    return e.fallback;
  }, void 0, void 0);
}
function XT(e) {
  const t = YYe(() => e.children),
    n = He(() => {
      const i = t(),
        r = Array.isArray(i) ? i : [i];
      let s = () => {};
      for (let o = 0; o < r.length; o++) {
        const a = o,
          c = r[o],
          l = s,
          u = He(() => l() ? void 0 : c.when, void 0, void 0),
          h = c.keyed ? u : He(u, void 0, {
            equals: (p, g) => !p == !g
          });
        s = () => l() || (h() ? [a, u, c] : void 0);
      }
      return s;
    });
  return He(() => {
    const i = n()();
    if (!i) return e.fallback;
    const [r, s, o] = i,
      a = o.children;
    return typeof a == "function" && a.length > 0 ? yr(() => a(o.keyed ? s() : () => {
      if (yr(n)()?.[0] !== r) throw mcs("Match");
      return s();
    })) : a;
  }, void 0, void 0);
}
function Gd(e) {
  return e;
}
function vGg(e) {
  let t;
  vS.context && vS.load && (t = vS.load(vS.getContextId()));
  const [n, i] = $t(t, void 0);
  return cCi || (cCi = new Set()), cCi.add(i), Rn(() => cCi.delete(i)), He(() => {
    let r;
    if (r = n()) {
      const s = e.fallback;
      return typeof s == "function" && s.length ? yr(() => s(r, () => i())) : s;
    }
    return iKc(() => e.children, i);
  }, void 0, void 0);
}
function _Gg(e) {
  let t = 0,
    n,
    i,
    r,
    s,
    o;
  const [a, c] = $t(!1),
    l = lGg(),
    u = {
      increment: () => {
        ++t === 1 && c(!0);
      },
      decrement: () => {
        --t === 0 && c(!1);
      },
      inFallback: a,
      effects: [],
      resolved: !1
    },
    h = DMe();
  if (vS.context && vS.load) {
    const f = vS.getContextId();
    let v = vS.load(f);
    if (v && (typeof v != "object" || v.s !== 1 ? r = v : vS.gather(f)), r && r !== "$$f") {
      const [b, y] = $t(void 0, {
        equals: !1
      });
      s = b, r.then(() => {
        if (vS.done) return y();
        vS.gather(f), kft(i), y(), kft();
      }, w => {
        o = w, y();
      });
    }
  }
  const p = gk(fKc);
  p && (n = p.register(u.inFallback));
  let g;
  return Rn(() => g && g()), _e(l.Provider, {
    value: u,
    get children() {
      return He(() => {
        if (o) throw o;
        if (i = vS.context, s) return s(), s = void 0;
        i && r === "$$f" && kft();
        const f = He(() => e.children);
        return He(v => {
          const b = u.inFallback(),
            {
              showContent: y = !0,
              showFallback: w = !0
            } = n ? n() : {};
          if ((!b || r && r !== "$$f") && y) return u.resolved = !0, g && g(), g = i = r = void 0, cGg(u.effects), f();
          if (w) return g ? v : kD(E => (g = E, i && (kft({
            id: i.id + "F",
            count: 0
          }), i = void 0), e.fallback), h);
        });
      });
    }
  });
}
var Nyn,
  BBt,
  UBt,
  rCi,
  $Bt,
  vS,
  pKc,
  lcs,
  dve,
  ucs,
  kue,
  bGg,
  Oyn,
  HBt,
  dcs,
  LY,
  WBt,
  hcs,
  sCi,
  _S,
  Eh,
  Cft,
  Tft,
  h1,
  R5,
  LU,
  Fyn,
  yGg,
  pcs,
  Eft,
  oCi,
  mKc,
  aCi,
  gKc,
  mcs,
  cCi,
  fKc,
  GBt,
  ti = W({
    "solid.js"() {
      I(), Nyn = 0, BBt = 0, UBt = null, rCi = null, $Bt = null, vS = {
        context: void 0,
        registry: void 0,
        effects: void 0,
        done: !1,
        getContextId() {
          return nKc(this.context.count);
        },
        getNextContextId() {
          return nKc(this.context.count++);
        }
      }, pKc = !1, lcs = (e, t) => e === t, dve = Symbol("solid-proxy"), ucs = typeof Proxy == "function", kue = Symbol("solid-track"), bGg = Symbol("solid-dev-component"), Oyn = {
        equals: lcs
      }, HBt = null, dcs = cKc, LY = 1, WBt = 2, hcs = {
        owned: null,
        cleanups: null,
        context: null,
        owner: null
      }, sCi = {}, _S = null, Eh = null, Cft = null, Tft = null, h1 = null, R5 = null, LU = null, Fyn = 0, [yGg, pcs] = $t(!1), oCi = Symbol("fallback"), mKc = !1, aCi = {
        get(e, t, n) {
          return t === dve ? n : e.get(t);
        },
        has(e, t) {
          return t === dve ? !0 : e.has(t);
        },
        set: iCi,
        deleteProperty: iCi,
        getOwnPropertyDescriptor(e, t) {
          return {
            configurable: !0,
            enumerable: !0,
            get() {
              return e.get(t);
            },
            set: iCi,
            deleteProperty: iCi
          };
        },
        ownKeys(e) {
          return e.keys();
        }
      }, gKc = 0, mcs = e => `Stale read from <${e}>.`, fKc = pR(), GBt = void 0;
    }
  });
function vKc(e) {
  let t = e[dve];
  if (!t && (Object.defineProperty(e, dve, {
    value: t = new Proxy(e, yKc)
  }), !Array.isArray(e))) {
    const n = Object.keys(e),
      i = Object.getOwnPropertyDescriptors(e);
    for (let r = 0, s = n.length; r < s; r++) {
      const o = n[r];
      i[o].get && Object.defineProperty(e, o, {
        enumerable: i[o].enumerable,
        get: i[o].get.bind(t)
      });
    }
  }
  return t;
}
function LMe(e) {
  let t;
  return e != null && typeof e == "object" && (e[dve] || !(t = Object.getPrototypeOf(e)) || t === Object.prototype || Array.isArray(e));
}
function xl(e, t = new Set()) {
  let n, i, r, s;
  if (n = e != null && e[$yn]) return n;
  if (!LMe(e) || t.has(e)) return e;
  if (Array.isArray(e)) {
    Object.isFrozen(e) ? e = e.slice(0) : t.add(e);
    for (let o = 0, a = e.length; o < a; o++) r = e[o], (i = xl(r, t)) !== r && (e[o] = i);
  } else {
    Object.isFrozen(e) ? e = Object.assign({}, e) : t.add(e);
    const o = Object.keys(e),
      a = Object.getOwnPropertyDescriptors(e);
    for (let c = 0, l = o.length; c < l; c++) s = o[c], !a[s].get && (r = e[s], (i = xl(r, t)) !== r && (e[s] = i));
  }
  return e;
}
function lCi(e, t) {
  let n = e[t];
  return n || Object.defineProperty(e, t, {
    value: n = Object.create(null)
  }), n;
}
function Byn(e, t, n) {
  if (e[t]) return e[t];
  const [i, r] = $t(n, {
    equals: !1,
    internal: !0
  });
  return i.$ = r, e[t] = i;
}
function SGg(e, t) {
  const n = Reflect.getOwnPropertyDescriptor(e, t);
  return !n || n.get || !n.configurable || t === dve || t === Ift || (delete n.value, delete n.writable, n.get = () => e[dve][t]), n;
}
function _Kc(e) {
  scs() && Byn(lCi(e, Ift), gcs)();
}
function kGg(e) {
  return _Kc(e), Reflect.ownKeys(e);
}
function pse(e, t, n, i = !1) {
  if (!i && e[t] === n) return;
  const r = e[t],
    s = e.length;
  n === void 0 ? (delete e[t], e[NMe] && e[NMe][t] && r !== void 0 && e[NMe][t].$()) : (e[t] = n, e[NMe] && e[NMe][t] && r === void 0 && e[NMe][t].$());
  let o = lCi(e, Ift),
    a;
  if ((a = Byn(o, t, r)) && a.$(() => n), Array.isArray(e) && e.length !== s) {
    for (let c = e.length; c < s; c++) (a = o[c]) && a.$();
    (a = Byn(o, "length", s)) && a.$(e.length);
  }
  (a = o[gcs]) && a.$();
}
function bKc(e, t) {
  const n = Object.keys(t);
  for (let i = 0; i < n.length; i += 1) {
    const r = n[i];
    pse(e, r, t[r]);
  }
}
function wGg(e, t) {
  if (typeof t == "function" && (t = t(e)), t = xl(t), Array.isArray(t)) {
    if (e === t) return;
    let n = 0,
      i = t.length;
    for (; n < i; n++) {
      const r = t[n];
      e[n] !== r && pse(e, n, r);
    }
    pse(e, "length", i);
  } else bKc(e, t);
}
function Uyn(e, t, n = []) {
  let i,
    r = e;
  if (t.length > 1) {
    i = t.shift();
    const o = typeof i,
      a = Array.isArray(e);
    if (Array.isArray(i)) {
      for (let c = 0; c < i.length; c++) Uyn(e, [i[c]].concat(t), n);
      return;
    } else if (a && o === "function") {
      for (let c = 0; c < e.length; c++) i(e[c], c) && Uyn(e, [c].concat(t), n);
      return;
    } else if (a && o === "object") {
      const {
        from: c = 0,
        to: l = e.length - 1,
        by: u = 1
      } = i;
      for (let h = c; h <= l; h += u) Uyn(e, [h].concat(t), n);
      return;
    } else if (t.length > 1) {
      Uyn(e[i], t, [i].concat(n));
      return;
    }
    r = e[i], n = [i].concat(n);
  }
  let s = t[0];
  typeof s == "function" && (s = s(r, n), s === r) || i === void 0 && s == null || (s = xl(s), i === void 0 || LMe(r) && LMe(s) && !Array.isArray(s) ? bKc(r, s) : pse(e, i, s));
}
function DV(...[e, t]) {
  const n = xl(e || {}),
    i = Array.isArray(n),
    r = vKc(n);
  function s(...o) {
    bh(() => {
      i && o.length === 1 ? wGg(n, o[0]) : Uyn(n, o);
    });
  }
  return [r, s];
}
function jBt(e, t, n, i, r) {
  const s = t[n];
  if (e === s) return;
  const o = Array.isArray(e);
  if (n !== dCi && (!LMe(e) || !LMe(s) || o !== Array.isArray(s) || r && e[r] !== s[r])) {
    pse(t, n, e);
    return;
  }
  if (o) {
    if (e.length && s.length && (!i || r && e[0] && e[0][r] != null)) {
      let l, u, h, p, g, f, v, b;
      for (h = 0, p = Math.min(s.length, e.length); h < p && (s[h] === e[h] || r && s[h] && e[h] && s[h][r] === e[h][r]); h++) jBt(e[h], s, h, i, r);
      const y = new Array(e.length),
        w = new Map();
      for (p = s.length - 1, g = e.length - 1; p >= h && g >= h && (s[p] === e[g] || r && s[p] && e[g] && s[p][r] === e[g][r]); p--, g--) y[g] = s[p];
      if (h > g || h > p) {
        for (u = h; u <= g; u++) pse(s, u, e[u]);
        for (; u < e.length; u++) pse(s, u, y[u]), jBt(e[u], s, u, i, r);
        s.length > e.length && pse(s, "length", e.length);
        return;
      }
      for (v = new Array(g + 1), u = g; u >= h; u--) f = e[u], b = r && f ? f[r] : f, l = w.get(b), v[u] = l === void 0 ? -1 : l, w.set(b, u);
      for (l = h; l <= p; l++) f = s[l], b = r && f ? f[r] : f, u = w.get(b), u !== void 0 && u !== -1 && (y[u] = s[l], u = v[u], w.set(b, u));
      for (u = h; u < e.length; u++) u in y ? (pse(s, u, y[u]), jBt(e[u], s, u, i, r)) : pse(s, u, e[u]);
    } else for (let l = 0, u = e.length; l < u; l++) jBt(e[l], s, l, i, r);
    s.length > e.length && pse(s, "length", e.length);
    return;
  }
  const a = Object.keys(e);
  for (let l = 0, u = a.length; l < u; l++) jBt(e[a[l]], s, a[l], i, r);
  const c = Object.keys(s);
  for (let l = 0, u = c.length; l < u; l++) e[c[l]] === void 0 && pse(s, c[l], void 0);
}
function uCi(e, t = {}) {
  const {
      merge: n,
      key: i = "id"
    } = t,
    r = xl(e);
  return s => {
    if (!LMe(s) || !LMe(r)) return r;
    const o = jBt(r, {
      [dCi]: s
    }, dCi, n, i);
    return o === void 0 ? s : o;
  };
}
function VBt(e) {
  return t => {
    if (LMe(t)) {
      let n;
      (n = Hyn.get(t)) || Hyn.set(t, n = new Proxy(t, fcs)), e(n);
    }
    return t;
  };
}
var $yn,
  Ift,
  NMe,
  gcs,
  yKc,
  dCi,
  Hyn,
  fcs,
  zy = W({
    "store.js"() {
      I(), ti(), $yn = Symbol("store-raw"), Ift = Symbol("store-node"), NMe = Symbol("store-has"), gcs = Symbol("store-self"), yKc = {
        get(e, t, n) {
          if (t === $yn) return e;
          if (t === dve) return n;
          if (t === kue) return _Kc(e), n;
          const i = lCi(e, Ift),
            r = i[t];
          let s = r ? r() : e[t];
          if (t === Ift || t === NMe || t === "__proto__") return s;
          if (!r) {
            const o = Object.getOwnPropertyDescriptor(e, t);
            scs() && (typeof s != "function" || e.hasOwnProperty(t)) && !(o && o.get) && (s = Byn(i, t, s)());
          }
          return LMe(s) ? vKc(s) : s;
        },
        has(e, t) {
          return t === $yn || t === dve || t === kue || t === Ift || t === NMe || t === "__proto__" ? !0 : (scs() && Byn(lCi(e, NMe), t)(), t in e);
        },
        set() {
          return !0;
        },
        deleteProperty() {
          return !0;
        },
        ownKeys: kGg,
        getOwnPropertyDescriptor: SGg
      }, dCi = Symbol("store-root"), Hyn = new WeakMap(), fcs = {
        get(e, t) {
          if (t === $yn) return e;
          const n = e[t];
          let i;
          return LMe(n) ? Hyn.get(n) || (Hyn.set(n, i = new Proxy(n, fcs)), i) : n;
        },
        set(e, t, n) {
          return pse(e, t, xl(n)), !0;
        },
        deleteProperty(e, t) {
          return pse(e, t, void 0, !0), !0;
        }
      };
    }
  });
function Wyn(e) {
  const t = new RBt();
  return t.acceptChunk(e), t.finish();
}
function hCi(e) {
  return new Promise((t, n) => {
    const i = new RBt();
    let r = !1;
    n9e(e, {
      onData: s => {
        i.acceptChunk(typeof s == "string" ? s : s.toString());
      },
      onError: s => {
        r || (r = !0, n(s));
      },
      onEnd: () => {
        r || (r = !0, t(i.finish()));
      }
    });
  });
}
function Gyn(e) {
  const t = new RBt();
  let n;
  for (; typeof (n = e.read()) == "string";) t.acceptChunk(n);
  return t.finish();
}
function jyn(e, t) {
  let n;
  return typeof e == "string" ? n = Wyn(e) : mWg(e) ? n = Gyn(e) : n = e, n.create(t);
}
function pCi(e) {
  let t = 0;
  for (const n of e) if (n === " " || n === "	") t++;else break;
  return t;
}
function vcs(e) {
  return !!(e.options.overviewRuler && e.options.overviewRuler.color);
}
function CGg(e) {
  return !!e.after || !!e.before;
}
function mCi(e) {
  return !!e.options.after || !!e.options.before;
}
function OMe(e) {
  return e.replace(/[^a-z0-9\-_]/gi, " ");
}
function SKc(e) {
  return e instanceof Zd ? e : Zd.createDynamic(e);
}