fa(YCd, {
  IStructuredLogService: () => qh,
  MAX_LOGGED_ERROR_DETAILS: () => CFo,
  MAX_LOGGED_ERROR_DETAIL_LENGTH: () => cfn,
  STRUCTURED_LOG_KEYS: () => pSd
});
var qh,
  CFo,
  cfn,
  jm = L({
    "structuredLog.js"() {
      "use strict";

      E(), kt(), _a(), qh = Qn("structuredLogService"), CFo = 5, cfn = 4096;
    }
  }),
  gni,
  XCd,
  _$e,
  vve,
  uZ,
  TFo,
  QCd,
  ch,
  Sm,
  ZCd,
  vni,
  uW,
  A_ = L({
    "contextkeys.js"() {
      "use strict";

      E(), Ri(), Lt(), Vi(), gni = new pn("isMac", vr, D(1829, null)), XCd = new pn("isLinux", n_, D(1830, null)), _$e = new pn("isWindows", La, D(1831, null)), vve = new pn("isWeb", ih, D(1832, null)), uZ = new pn("isMacNative", vr && !ih, D(1833, null)), TFo = new pn("isIOS", pY, D(1834, null)), QCd = new pn("isMobile", pMo, D(1835, null)), ch = new pn("isDevelopment", !1, !0), Sm = new pn("isDevUser", !1, D(1836, null)), ZCd = new pn("productQualityType", "", D(1837, null)), vni = "inputFocus", uW = new pn(vni, !1, D(1838, null));
    }
  });
function b$e() {
  return yni;
}
function JCd() {
  return hfn;
}
function EFo(t) {
  pfn = t;
}
function a0r(t) {
  h0r = t;
}
function IFo(t) {
  mfn = t;
}
function eTd(t) {
  const e = String(t),
    n = e.length - 1;
  return V0.context.id + (n ? String.fromCharCode(96 + n) : "") + e;
}
function G9t(t) {
  V0.context = t;
}
function As1() {
  return {
    ...V0.context,
    id: V0.getNextContextId(),
    count: 0
  };
}
function Mx(t, e) {
  const n = Dx,
    i = K0,
    r = t.length === 0,
    s = e === void 0 ? i : e,
    o = r ? OFo : {
      owned: null,
      cleanups: null,
      context: s ? s.context : null,
      owner: s
    },
    a = r ? t : () => t(() => ws(() => ftt(o)));
  K0 = o, Dx = null;
  try {
    return _ve(a, !0);
  } finally {
    Dx = n, K0 = i;
  }
}
function Yt(t, e) {
  e = e ? Object.assign({}, Sni, e) : Sni;
  const n = {
      value: t,
      observers: null,
      observerSlots: null,
      comparator: e.equals || void 0
    },
    i = r => (typeof r == "function" && (hm && hm.running && hm.sources.has(n) ? r = r(n.tValue) : r = r(n.value)), rTd(n, r));
  return [iTd.bind(n), i];
}
function xFo(t, e, n) {
  const i = ufn(t, e, !0, Gse);
  z9t && hm && hm.running ? Pj.push(i) : q9t(i);
}
function Wn(t, e, n) {
  const i = ufn(t, e, !1, Gse);
  z9t && hm && hm.running ? Pj.push(i) : q9t(i);
}
function jn(t, e, n) {
  LFo = Ls1;
  const i = ufn(t, e, !1, Gse),
    r = K9t && DT(K9t);
  r && (i.suspense = r), (!n || !n.render) && (i.user = !0), mz ? mz.push(i) : q9t(i);
}
function vt(t, e, n) {
  n = n ? Object.assign({}, Sni, n) : Sni;
  const i = ufn(t, e, !0, 0);
  return i.observers = null, i.observerSlots = null, i.comparator = n.equals || void 0, h0r && h0r(i), z9t && hm && hm.running ? (i.tState = Gse, Pj.push(i)) : q9t(i), iTd.bind(i);
}
function Rs1(t) {
  return t && typeof t == "object" && "then" in t;
}
function mtt(t, e, n) {
  let i, r, s;
  typeof e == "function" ? (i = t, r = e, s = n || {}) : (i = !0, r = t, s = e || {});
  let o = null,
    a = p0r,
    l = null,
    c = !1,
    u = !1,
    d = "initialValue" in s,
    h = typeof i == "function" && vt(i);
  const p = new Set(),
    [f, g] = (s.storage || Yt)(s.initialValue),
    [_, b] = Yt(void 0),
    [y, S] = Yt(void 0, {
      equals: !1
    }),
    [k, w] = Yt(d ? "ready" : "unresolved");
  V0.context && (l = V0.getNextContextId(), s.ssrLoadFrom === "initial" ? a = s.initialValue : V0.load && V0.has(l) && (a = V0.load(l)));
  function T(N, O, U, j) {
    return o === N && (o = null, j !== void 0 && (d = !0), (N === a || O === a) && s.onHydrated && queueMicrotask(() => s.onHydrated(j, {
      value: O
    })), a = p0r, hm && N && c ? (hm.promises.delete(N), c = !1, _ve(() => {
      hm.running = !0, I(O, U);
    }, !1)) : I(O, U)), O;
  }
  function I(N, O) {
    _ve(() => {
      O === void 0 && g(() => N), w(O !== void 0 ? "errored" : d ? "ready" : "unresolved"), b(O);
      for (const U of p.keys()) U.decrement();
      p.clear();
    }, !1);
  }
  function A() {
    const N = K9t && DT(K9t),
      O = f(),
      U = _();
    if (U !== void 0 && !o) throw U;
    return Dx && !Dx.user && N && xFo(() => {
      y(), o && (N.resolved && hm && c ? hm.promises.add(o) : p.has(N) || (N.increment(), p.add(N)));
    }), O;
  }
  function P(N = !0) {
    if (N !== !1 && u) return;
    u = !1;
    const O = h ? h() : i;
    if (c = hm && hm.running, O == null || O === !1) {
      T(o, ws(f));
      return;
    }
    hm && o && hm.promises.delete(o);
    let U;
    const j = a !== p0r ? a : ws(() => {
      try {
        return r(O, {
          value: f(),
          refetching: N
        });
      } catch ($) {
        U = $;
      }
    });
    if (U !== void 0) {
      T(o, void 0, c0r(U), O);
      return;
    } else if (!Rs1(j)) return T(o, j, void 0, O), j;
    return o = j, "v" in j ? (j.s === 1 ? T(o, j.v, void 0, O) : T(o, void 0, c0r(j.v), O), j) : (u = !0, queueMicrotask(() => u = !1), _ve(() => {
      w(d ? "refreshing" : "pending"), S();
    }, !1), j.then($ => T(j, $, void 0, O), $ => T(j, void 0, c0r($), O)));
  }
  Object.defineProperties(A, {
    state: {
      get: () => k()
    },
    error: {
      get: () => _()
    },
    loading: {
      get() {
        const N = k();
        return N === "pending" || N === "refreshing";
      }
    },
    latest: {
      get() {
        if (!d) return A();
        const N = _();
        if (N && !o) throw N;
        return f();
      }
    }
  });
  let M = K0;
  return h ? xFo(() => (M = K0, P(!1))) : P(!1), [A, {
    refetch: N => S$e(M, () => P(N)),
    mutate: g
  }];
}
function Wse(t, e = DFo, n) {
  const i = new Map(),
    r = ufn(s => {
      const o = t();
      for (const [a, l] of i.entries()) if (e(a, o) !== e(a, s)) for (const c of l.values()) c.state = Gse, c.pure ? Pj.push(c) : mz.push(c);
      return o;
    }, void 0, !0, Gse);
  return q9t(r), s => {
    const o = Dx;
    if (o) {
      let a;
      (a = i.get(s)) ? a.add(o) : i.set(s, a = new Set([o])), Zn(() => {
        a.delete(o), !a.size && i.delete(s);
      });
    }
    return e(s, hm && hm.running && hm.sources.has(r) ? r.tValue : r.value);
  };
}
function Am(t) {
  return _ve(t, !1);
}
function ws(t) {
  if (!V9t && Dx === null) return t();
  const e = Dx;
  Dx = null;
  try {
    return V9t ? V9t.untrack(t) : t();
  } finally {
    Dx = e;
  }
}
function q_(t, e, n) {
  const i = Array.isArray(t);
  let r,
    s = n && n.defer;
  return o => {
    let a;
    if (i) {
      a = Array(t.length);
      for (let c = 0; c < t.length; c++) a[c] = t[c]();
    } else a = t();
    if (s) return s = !1, o;
    const l = ws(() => e(a, r, o));
    return r = a, l;
  };
}
function tu(t) {
  jn(() => ws(t));
}
function Zn(t) {
  return K0 === null || (K0.cleanups === null ? K0.cleanups = [t] : K0.cleanups.push(t)), t;
}
function tTd(t, e) {
  ffn || (ffn = Symbol("error")), K0 = ufn(void 0, void 0, !0), K0.context = {
    ...K0.context,
    [ffn]: [e]
  }, hm && hm.running && hm.sources.add(K0);
  try {
    return t();
  } catch (n) {
    bni(n);
  } finally {
    K0 = K0.owner;
  }
}
function AFo() {
  return Dx;
}
function y$e() {
  return K0;
}
function S$e(t, e) {
  const n = K0,
    i = Dx;
  K0 = t, Dx = null;
  try {
    return _ve(e, !0);
  } catch (r) {
    bni(r);
  } finally {
    K0 = n, Dx = i;
  }
}
function nTd(t) {
  if (hm && hm.running) return t(), hm.done;
  const e = Dx,
    n = K0;
  return Promise.resolve().then(() => {
    Dx = e, K0 = n;
    let i;
    return (z9t || K9t) && (i = hm || (hm = {
      sources: new Set(),
      effects: [],
      promises: new Set(),
      disposed: new Set(),
      queue: new Set(),
      running: !0
    }), i.done || (i.done = new Promise(r => i.resolve = r)), i.running = !0), _ve(t, !1), Dx = K0 = null, i ? i.done : void 0;
  });
}
function Ps1(t) {
  mz.push.apply(mz, t), t.length = 0;
}
function L3(t, e) {
  const n = Symbol("context");
  return {
    id: n,
    Provider: Os1(n),
    defaultValue: t
  };
}
function DT(t) {
  let e;
  return K0 && K0.context && (e = K0.context[t.id]) !== void 0 ? e : t.defaultValue;
}
function Pbt(t) {
  const e = vt(t),
    n = vt(() => RFo(e()));
  return n.toArray = () => {
    const i = n();
    return Array.isArray(i) ? i : i != null ? [i] : [];
  }, n;
}
function Ms1() {
  return K9t || (K9t = L3());
}
function iTd() {
  const t = hm && hm.running;
  if (this.sources && (t ? this.tState : this.state)) if ((t ? this.tState : this.state) === Gse) q9t(this);else {
    const e = Pj;
    Pj = null, _ve(() => l0r(this), !1), Pj = e;
  }
  if (Dx) {
    const e = this.observers ? this.observers.length : 0;
    Dx.sources ? (Dx.sources.push(this), Dx.sourceSlots.push(e)) : (Dx.sources = [this], Dx.sourceSlots = [e]), this.observers ? (this.observers.push(Dx), this.observerSlots.push(Dx.sources.length - 1), yni++, Dx.sources.length > hfn && (hfn = Dx.sources.length), mfn && mfn(this, this.observers.length)) : (this.observers = [Dx], this.observerSlots = [Dx.sources.length - 1], yni++, Dx.sources.length > hfn && (hfn = Dx.sources.length), mfn && mfn(this, this.observers.length));
  }
  return t && hm.sources.has(this) ? this.tValue : this.value;
}
function rTd(t, e, n) {
  let i = hm && hm.running && hm.sources.has(t) ? t.tValue : t.value;
  if (!t.comparator || !t.comparator(i, e)) {
    if (pfn && n && pfn(t, !0, i, e), hm) {
      const r = hm.running;
      (r || !n && hm.sources.has(t)) && (hm.sources.add(t), t.tValue = e), r || (t.value = e);
    } else t.value = e;
    t.observers && t.observers.length && _ve(() => {
      for (let r = 0; r < t.observers.length; r += 1) {
        const s = t.observers[r],
          o = hm && hm.running;
        o && hm.disposed.has(s) || ((o ? !s.tState : !s.state) && (s.pure ? Pj.push(s) : mz.push(s), s.observers && aTd(s)), o ? s.tState = Gse : s.state = Gse);
      }
      if (Pj.length > 1e6) throw Pj = [], new Error();
    }, !1);
  } else pfn && n && pfn(t, !1, i, e);
  return e;
}
function q9t(t) {
  if (!t.fn) return;
  ftt(t);
  const e = kni;
  sTd(t, hm && hm.running && hm.sources.has(t) ? t.tValue : t.value, e), hm && !hm.running && hm.sources.has(t) && queueMicrotask(() => {
    _ve(() => {
      hm && (hm.running = !0), Dx = K0 = t, sTd(t, t.tValue, e), Dx = K0 = null;
    }, !1);
  });
}
function sTd(t, e, n) {
  let i;
  const r = K0,
    s = Dx;
  Dx = K0 = t;
  try {
    i = t.fn(e);
  } catch (o) {
    return t.pure && (hm && hm.running ? (t.tState = Gse, t.tOwned && t.tOwned.forEach(ftt), t.tOwned = void 0) : (t.state = Gse, t.owned && t.owned.forEach(ftt), t.owned = null)), t.updatedAt = n + 1, bni(o);
  } finally {
    Dx = s, K0 = r;
  }
  (!t.updatedAt || t.updatedAt <= n) && (t.updatedAt != null && "observers" in t ? rTd(t, i, !0) : hm && hm.running && t.pure ? (hm.sources.add(t), t.tValue = i) : t.value = i, t.updatedAt = n);
}
function ufn(t, e, n, i = Gse, r) {
  const s = {
    fn: t,
    state: i,
    updatedAt: null,
    owned: null,
    sources: null,
    sourceSlots: null,
    cleanups: null,
    value: e,
    owner: K0,
    context: K0 ? K0.context : null,
    pure: n
  };
  if (hm && hm.running && (s.state = 0, s.tState = i), K0 === null || K0 !== OFo && (hm && hm.running && K0.pure ? K0.tOwned ? K0.tOwned.push(s) : K0.tOwned = [s] : K0.owned ? K0.owned.push(s) : K0.owned = [s]), V9t && s.fn) {
    const [o, a] = Yt(void 0, {
        equals: !1
      }),
      l = V9t.factory(s.fn, a);
    Zn(() => l.dispose());
    const c = () => nTd(a).then(() => u.dispose()),
      u = V9t.factory(s.fn, c);
    s.fn = d => (o(), hm && hm.running ? u.track(d) : l.track(d));
  }
  return s;
}
function _ni(t) {
  const e = hm && hm.running;
  if ((e ? t.tState : t.state) === 0) return;
  if ((e ? t.tState : t.state) === gfn) return l0r(t);
  if (t.suspense && ws(t.suspense.inFallback)) return t.suspense.effects.push(t);
  const n = [t];
  for (; (t = t.owner) && (!t.updatedAt || t.updatedAt < kni);) {
    if (e && hm.disposed.has(t)) return;
    (e ? t.tState : t.state) && n.push(t);
  }
  for (let i = n.length - 1; i >= 0; i--) {
    if (t = n[i], e) {
      let r = t,
        s = n[i + 1];
      for (; (r = r.owner) && r !== s;) if (hm.disposed.has(r)) return;
    }
    if ((e ? t.tState : t.state) === Gse) q9t(t);else if ((e ? t.tState : t.state) === gfn) {
      const r = Pj;
      Pj = null, _ve(() => l0r(t, n[0]), !1), Pj = r;
    }
  }
}
function _ve(t, e) {
  if (Pj) return t();
  let n = !1;
  e || (Pj = []), mz ? n = !0 : mz = [], kni++;
  try {
    const i = t();
    return Ds1(n), i;
  } catch (i) {
    n || (mz = null), Pj = null, bni(i);
  }
}
function Ds1(t) {
  if (Pj && (z9t && hm && hm.running ? Ns1(Pj) : oTd(Pj), Pj = null), t) return;
  let e;
  if (hm) {
    if (!hm.promises.size && !hm.queue.size) {
      const i = hm.sources,
        r = hm.disposed;
      mz.push.apply(mz, hm.effects), e = hm.resolve;
      for (const s of mz) "tState" in s && (s.state = s.tState), delete s.tState;
      hm = null, _ve(() => {
        for (const s of r) ftt(s);
        for (const s of i) {
          if (s.value = s.tValue, s.owned) for (let o = 0, a = s.owned.length; o < a; o++) ftt(s.owned[o]);
          s.tOwned && (s.owned = s.tOwned), delete s.tValue, delete s.tOwned, s.tState = 0;
        }
        FFo(!1);
      }, !1);
    } else if (hm.running) {
      hm.running = !1, hm.effects.push.apply(hm.effects, mz), mz = null, FFo(!0);
      return;
    }
  }
  const n = mz;
  mz = null, n.length && _ve(() => LFo(n), !1), e && e();
}
function oTd(t) {
  for (let e = 0; e < t.length; e++) _ni(t[e]);
}
function Ns1(t) {
  for (let e = 0; e < t.length; e++) {
    const n = t[e],
      i = hm.queue;
    i.has(n) || (i.add(n), z9t(() => {
      i.delete(n), _ve(() => {
        hm.running = !0, _ni(n);
      }, !1), hm && (hm.running = !1);
    }));
  }
}
function Ls1(t) {
  let e,
    n = 0;
  for (e = 0; e < t.length; e++) {
    const i = t[e];
    i.user ? t[n++] = i : _ni(i);
  }
  if (V0.context) {
    if (V0.count) {
      V0.effects || (V0.effects = []), V0.effects.push(...t.slice(0, n));
      return;
    }
    G9t();
  }
  for (V0.effects && (V0.done || !V0.count) && (t = [...V0.effects, ...t], n += V0.effects.length, delete V0.effects), e = 0; e < n; e++) _ni(t[e]);
}
function l0r(t, e) {
  const n = hm && hm.running;
  n ? t.tState = 0 : t.state = 0;
  for (let i = 0; i < t.sources.length; i += 1) {
    const r = t.sources[i];
    if (r.sources) {
      const s = n ? r.tState : r.state;
      s === Gse ? r !== e && (!r.updatedAt || r.updatedAt < kni) && _ni(r) : s === gfn && l0r(r, e);
    }
  }
}
function aTd(t) {
  const e = hm && hm.running;
  for (let n = 0; n < t.observers.length; n += 1) {
    const i = t.observers[n];
    (e ? !i.tState : !i.state) && (e ? i.tState = gfn : i.state = gfn, i.pure ? Pj.push(i) : mz.push(i), i.observers && aTd(i));
  }
}
function ftt(t) {
  let e;
  if (t.sources) for (; t.sources.length;) {
    const n = t.sources.pop(),
      i = t.sourceSlots.pop(),
      r = n.observers;
    if (r && r.length) {
      const s = r.pop(),
        o = n.observerSlots.pop();
      yni--, i < r.length && (s.sourceSlots[o] = i, r[i] = s, n.observerSlots[i] = o);
    }
  }
  if (t.tOwned) {
    for (e = t.tOwned.length - 1; e >= 0; e--) ftt(t.tOwned[e]);
    delete t.tOwned;
  }
  if (hm && hm.running && t.pure) lTd(t, !0);else if (t.owned) {
    for (e = t.owned.length - 1; e >= 0; e--) ftt(t.owned[e]);
    t.owned = null;
  }
  if (t.cleanups) {
    for (e = t.cleanups.length - 1; e >= 0; e--) t.cleanups[e]();
    t.cleanups = null;
  }
  hm && hm.running ? t.tState = 0 : t.state = 0;
}
function lTd(t, e) {
  if (e || (t.tState = 0, hm.disposed.add(t)), t.owned) for (let n = 0; n < t.owned.length; n++) lTd(t.owned[n]);
}
function c0r(t) {
  return t instanceof Error ? t : new Error(typeof t == "string" ? t : "Unknown error", {
    cause: t
  });
}
function cTd(t, e, n) {
  try {
    for (const i of e) i(t);
  } catch (i) {
    bni(i, n && n.owner || null);
  }
}
function bni(t, e = K0) {
  const n = ffn && e && e.context && e.context[ffn],
    i = c0r(t);
  if (!n) throw i;
  mz ? mz.push({
    fn() {
      cTd(i, n, e);
    },
    state: Gse
  }) : cTd(i, n, e);
}
function RFo(t) {
  if (typeof t == "function" && !t.length) return RFo(t());
  if (Array.isArray(t)) {
    const e = [];
    for (let n = 0; n < t.length; n++) {
      const i = RFo(t[n]);
      Array.isArray(i) ? e.push.apply(e, i) : e.push(i);
    }
    return e;
  }
  return t;
}
function Os1(t, e) {
  return function (i) {
    let r;
    return Wn(() => r = ws(() => (K0.context = {
      ...K0.context,
      [t]: i.value
    }, Pbt(() => i.children))), void 0), r;
  };
}
function u0r(t) {
  for (let e = 0; e < t.length; e++) t[e]();
}
function PFo(t, e, n = {}) {
  let i = [],
    r = [],
    s = [],
    o = 0,
    a = e.length > 1 ? [] : null;
  return Zn(() => u0r(s)), () => {
    let l = t() || [],
      c = l.length,
      u,
      d;
    return l[g4], ws(() => {
      let p, f, g, _, b, y, S, k, w;
      if (c === 0) o !== 0 && (u0r(s), s = [], i = [], r = [], o = 0, a && (a = [])), n.fallback && (i = [m0r], r[0] = Mx(T => (s[0] = T, n.fallback())), o = 1);else if (o === 0) {
        for (r = new Array(c), d = 0; d < c; d++) i[d] = l[d], r[d] = Mx(h);
        o = c;
      } else {
        for (g = new Array(c), _ = new Array(c), a && (b = new Array(c)), y = 0, S = Math.min(o, c); y < S && i[y] === l[y]; y++);
        for (S = o - 1, k = c - 1; S >= y && k >= y && i[S] === l[k]; S--, k--) g[k] = r[S], _[k] = s[S], a && (b[k] = a[S]);
        for (p = new Map(), f = new Array(k + 1), d = k; d >= y; d--) w = l[d], u = p.get(w), f[d] = u === void 0 ? -1 : u, p.set(w, d);
        for (u = y; u <= S; u++) w = i[u], d = p.get(w), d !== void 0 && d !== -1 ? (g[d] = r[u], _[d] = s[u], a && (b[d] = a[u]), d = f[d], p.set(w, d)) : s[u]();
        for (d = y; d < c; d++) d in g ? (r[d] = g[d], s[d] = _[d], a && (a[d] = b[d], a[d](d))) : r[d] = Mx(h);
        r = r.slice(0, o = c), i = l.slice(0);
      }
      return r;
    });
    function h(p) {
      if (s[d] = p, a) {
        const [f, g] = Yt(d);
        return a[d] = g, e(l[d], f);
      }
      return e(l[d]);
    }
  };
}
function Fs1(t, e, n = {}) {
  let i = [],
    r = [],
    s = [],
    o = [],
    a = 0,
    l;
  return Zn(() => u0r(s)), () => {
    const c = t() || [],
      u = c.length;
    return c[g4], ws(() => {
      if (u === 0) return a !== 0 && (u0r(s), s = [], i = [], r = [], a = 0, o = []), n.fallback && (i = [m0r], r[0] = Mx(h => (s[0] = h, n.fallback())), a = 1), r;
      for (i[0] === m0r && (s[0](), s = [], i = [], r = [], a = 0), l = 0; l < u; l++) l < i.length && i[l] !== c[l] ? o[l](() => c[l]) : l >= i.length && (r[l] = Mx(d));
      for (; l < i.length; l++) s[l]();
      return a = o.length = s.length = u, i = c.slice(0), r = r.slice(0, a);
    });
    function d(h) {
      s[l] = h;
      const [p, f] = Yt(c[l]);
      return o[l] = f, e(p, l);
    }
  };
}
function Ie(t, e) {
  if (hTd && V0.context) {
    const n = V0.context;
    G9t(As1());
    const i = ws(() => t(e || {}));
    return G9t(n), i;
  }
  return ws(() => t(e || {}));
}
function d0r() {
  return !0;
}
function MFo(t) {
  return (t = typeof t == "function" ? t() : t) ? t : {};
}
function Bs1() {
  for (let t = 0, e = this.length; t < e; ++t) {
    const n = this[t]();
    if (n !== void 0) return n;
  }
}
function p1(...t) {
  let e = !1;
  for (let o = 0; o < t.length; o++) {
    const a = t[o];
    e = e || !!a && IAe in a, t[o] = typeof a == "function" ? (e = !0, vt(a)) : a;
  }
  if (NFo && e) return new Proxy({
    get(o) {
      for (let a = t.length - 1; a >= 0; a--) {
        const l = MFo(t[a])[o];
        if (l !== void 0) return l;
      }
    },
    has(o) {
      for (let a = t.length - 1; a >= 0; a--) if (o in MFo(t[a])) return !0;
      return !1;
    },
    keys() {
      const o = [];
      for (let a = 0; a < t.length; a++) o.push(...Object.keys(MFo(t[a])));
      return [...new Set(o)];
    }
  }, f0r);
  const n = {},
    i = Object.create(null);
  for (let o = t.length - 1; o >= 0; o--) {
    const a = t[o];
    if (!a) continue;
    const l = Object.getOwnPropertyNames(a);
    for (let c = l.length - 1; c >= 0; c--) {
      const u = l[c];
      if (u === "__proto__" || u === "constructor") continue;
      const d = Object.getOwnPropertyDescriptor(a, u);
      if (!i[u]) i[u] = d.get ? {
        enumerable: !0,
        configurable: !0,
        get: Bs1.bind(n[u] = [d.get.bind(a)])
      } : d.value !== void 0 ? d : void 0;else {
        const h = n[u];
        h && (d.get ? h.push(d.get.bind(a)) : d.value !== void 0 && h.push(() => d.value));
      }
    }
  }
  const r = {},
    s = Object.keys(i);
  for (let o = s.length - 1; o >= 0; o--) {
    const a = s[o],
      l = i[a];
    l && l.get ? Object.defineProperty(r, a, l) : r[a] = l ? l.value : void 0;
  }
  return r;
}
function Us1(t, ...e) {
  if (NFo && IAe in t) {
    const r = new Set(e.length > 1 ? e.flat() : e[0]),
      s = e.map(o => new Proxy({
        get(a) {
          return o.includes(a) ? t[a] : void 0;
        },
        has(a) {
          return o.includes(a) && a in t;
        },
        keys() {
          return o.filter(a => a in t);
        }
      }, f0r));
    return s.push(new Proxy({
      get(o) {
        return r.has(o) ? void 0 : t[o];
      },
      has(o) {
        return r.has(o) ? !1 : o in t;
      },
      keys() {
        return Object.keys(t).filter(o => !r.has(o));
      }
    }, f0r)), s;
  }
  const n = {},
    i = e.map(() => ({}));
  for (const r of Object.getOwnPropertyNames(t)) {
    const s = Object.getOwnPropertyDescriptor(t, r),
      o = !s.get && !s.set && s.enumerable && s.writable && s.configurable;
    let a = !1,
      l = 0;
    for (const c of e) c.includes(r) && (a = !0, o ? i[l][r] = s.value : Object.defineProperty(i[l], r, s)), ++l;
    a || (o ? n[r] = s.value : Object.defineProperty(n, r, s));
  }
  return [...i, n];
}
function uTd() {
  return V0.context ? V0.getNextContextId() : `cl-${pTd++}`;
}
function Nu(t) {
  const e = "fallback" in t && {
    fallback: () => t.fallback
  };
  return vt(PFo(() => t.each, t.children, e || void 0));
}
function dfn(t) {
  const e = "fallback" in t && {
    fallback: () => t.fallback
  };
  return vt(Fs1(() => t.each, t.children, e || void 0));
}
function Bt(t) {
  const e = t.keyed,
    n = vt(() => t.when, void 0, void 0),
    i = e ? n : vt(n, void 0, {
      equals: (r, s) => !r == !s
    });
  return vt(() => {
    const r = i();
    if (r) {
      const s = t.children;
      return typeof s == "function" && s.length > 0 ? ws(() => s(e ? r : () => {
        if (!ws(i)) throw BFo("Show");
        return n();
      })) : s;
    }
    return t.fallback;
  }, void 0, void 0);
}
function o2(t) {
  const e = Pbt(() => t.children),
    n = vt(() => {
      const i = e(),
        r = Array.isArray(i) ? i : [i];
      let s = () => {};
      for (let o = 0; o < r.length; o++) {
        const a = o,
          l = r[o],
          c = s,
          u = vt(() => c() ? void 0 : l.when, void 0, void 0),
          d = l.keyed ? u : vt(u, void 0, {
            equals: (h, p) => !h == !p
          });
        s = () => c() || (d() ? [a, u, l] : void 0);
      }
      return s;
    });
  return vt(() => {
    const i = n()();
    if (!i) return t.fallback;
    const [r, s, o] = i,
      a = o.children;
    return typeof a == "function" && a.length > 0 ? ws(() => a(o.keyed ? s() : () => {
      if (ws(n)()?.[0] !== r) throw BFo("Match");
      return s();
    })) : a;
  }, void 0, void 0);
}
function Up(t) {
  return t;
}
function js1(t) {
  let e;
  V0.context && V0.load && (e = V0.load(V0.getContextId()));
  const [n, i] = Yt(e, void 0);
  return g0r || (g0r = new Set()), g0r.add(i), Zn(() => g0r.delete(i)), vt(() => {
    let r;
    if (r = n()) {
      const s = t.fallback;
      return typeof s == "function" && s.length ? ws(() => s(r, () => i())) : s;
    }
    return tTd(() => t.children, i);
  }, void 0, void 0);
}
function $s1(t) {
  let e = 0,
    n,
    i,
    r,
    s,
    o;
  const [a, l] = Yt(!1),
    c = Ms1(),
    u = {
      increment: () => {
        ++e === 1 && l(!0);
      },
      decrement: () => {
        --e === 0 && l(!1);
      },
      inFallback: a,
      effects: [],
      resolved: !1
    },
    d = y$e();
  if (V0.context && V0.load) {
    const f = V0.getContextId();
    let g = V0.load(f);
    if (g && (typeof g != "object" || g.s !== 1 ? r = g : V0.gather(f)), r && r !== "$$f") {
      const [_, b] = Yt(void 0, {
        equals: !1
      });
      s = _, r.then(() => {
        if (V0.done) return b();
        V0.gather(f), G9t(i), b(), G9t();
      }, y => {
        o = y, b();
      });
    }
  }
  const h = DT(mTd);
  h && (n = h.register(u.inFallback));
  let p;
  return Zn(() => p && p()), Ie(c.Provider, {
    value: u,
    get children() {
      return vt(() => {
        if (o) throw o;
        if (i = V0.context, s) return s(), s = void 0;
        i && r === "$$f" && G9t();
        const f = vt(() => t.children);
        return vt(g => {
          const _ = u.inFallback(),
            {
              showContent: b = !0,
              showFallback: y = !0
            } = n ? n() : {};
          if ((!_ || r && r !== "$$f") && b) return u.resolved = !0, p && p(), p = i = r = void 0, Ps1(u.effects), f();
          if (y) return p ? g : Mx(S => (p = S, i && (G9t({
            id: i.id + "F",
            count: 0
          }), i = void 0), t.fallback), d);
        });
      });
    }
  });
}
var yni,
  hfn,
  pfn,
  h0r,
  mfn,
  V0,
  dTd,
  DFo,
  IAe,
  NFo,
  g4,
  Hs1,
  Sni,
  ffn,
  LFo,
  Gse,
  gfn,
  OFo,
  p0r,
  K0,
  hm,
  z9t,
  V9t,
  Dx,
  Pj,
  mz,
  kni,
  Ws1,
  FFo,
  K9t,
  m0r,
  hTd,
  f0r,
  pTd,
  BFo,
  g0r,
  mTd,
  vfn,
  _i = L({
    "solid.js"() {
      E(), yni = 0, hfn = 0, pfn = null, h0r = null, mfn = null, V0 = {
        context: void 0,
        registry: void 0,
        effects: void 0,
        done: !1,
        getContextId() {
          return eTd(this.context.count);
        },
        getNextContextId() {
          return eTd(this.context.count++);
        }
      }, dTd = !1, DFo = (t, e) => t === e, IAe = Symbol("solid-proxy"), NFo = typeof Proxy == "function", g4 = Symbol("solid-track"), Hs1 = Symbol("solid-dev-component"), Sni = {
        equals: DFo
      }, ffn = null, LFo = oTd, Gse = 1, gfn = 2, OFo = {
        owned: null,
        cleanups: null,
        context: null,
        owner: null
      }, p0r = {}, K0 = null, hm = null, z9t = null, V9t = null, Dx = null, Pj = null, mz = null, kni = 0, [Ws1, FFo] = Yt(!1), m0r = Symbol("fallback"), hTd = !1, f0r = {
        get(t, e, n) {
          return e === IAe ? n : t.get(e);
        },
        has(t, e) {
          return e === IAe ? !0 : t.has(e);
        },
        set: d0r,
        deleteProperty: d0r,
        getOwnPropertyDescriptor(t, e) {
          return {
            configurable: !0,
            enumerable: !0,
            get() {
              return t.get(e);
            },
            set: d0r,
            deleteProperty: d0r
          };
        },
        ownKeys(t) {
          return t.keys();
        }
      }, pTd = 0, BFo = t => `Stale read from <${t}>.`, mTd = L3(), vfn = void 0;
    }
  });
function fTd(t) {
  return "value" in t ? t.value : t.nonReactive();
}
function xC(t) {
  if (!y$e()) throw new Error("solidObserver called outside of reactive scope. This will cause memory leaks. Call within a SolidJS component or runWithOwner.");
  const [e, n] = Yt(fTd(t));
  return jn(() => {
    const i = t.event(r => {
      n(() => r);
    });
    Zn(() => i.dispose());
  }), e;
}
function gTd(t, e) {
  if (!y$e()) throw new Error("createDynamicPropAccessor called outside of reactive scope. This will cause memory leaks. Call within a SolidJS component or runWithOwner.");
  const [n, i] = Yt(e);
  return jn(() => {
    const r = t();
    if (!r) {
      i(() => e);
      return;
    }
    i(() => fTd(r));
    const s = r.event(o => {
      i(() => o);
    });
    Zn(() => s.dispose());
  }), n;
}
var Pb,
  Xk = L({
    "solidEventsWrapper.js"() {
      "use strict";

      E(), _i(), qt(), Pb = class {
        constructor(t) {
          this._value = t, this.emitter = new Ze(), this.muteEventsCounter = 0, this.shouldEmit = !1, this.event = this.emitter.event;
        }
        get value() {
          return this._value;
        }
        change(t) {
          this._value = t, this.muteEventsCounter === 0 ? (this.emitter.fire(t), this.shouldEmit = !1) : this.shouldEmit = !0;
        }
        dispose() {
          this.emitter.dispose();
        }
        nonReactive() {
          return this._value;
        }
        muteEvents() {
          ++this.muteEventsCounter;
        }
        unmuteEvents() {
          --this.muteEventsCounter, this.muteEventsCounter === 0 && this.shouldEmit && (this.emitter.fire(this._value), this.shouldEmit = !1);
        }
      };
    }
  }),
  v0r,
  vTd,
  UFo = L({
    "reactiveStorageSinglePassStringifyGate.js"() {
      "use strict";

      E(), Un(), kt(), v0r = gl("reactiveStorageSinglePassStringifyGate"), vTd = class {
        constructor() {
          this.isEnabled = !1;
        }
        set(t) {
          this.isEnabled = t;
        }
      }, Cn(v0r, vTd, 1, 1);
    }
  }),
  jFo,
  SY,
  Wde = L({
    "clientNumericMetricsService.js"() {
      "use strict";

      E(), kt(), jFo = gl("windowClientNumericMetricsService"), SY = Qn("clientNumericMetricsService");
    }
  }),
  _Td,
  bTd,
  Gs1 = L({
    "updateStorageKeys.js"() {
      "use strict";

      E(), _Td = "cursor.update.sendAuthHeaders", bTd = "cursor.update.recoveryWindowsEnabled";
    }
  });
function yTd(t) {
  return wEd.has(t);
}