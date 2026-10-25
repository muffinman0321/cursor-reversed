function Yxi(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function dsf(e) {
  if (Object.prototype.hasOwnProperty.call(e, "__esModule")) return e;
  var t = e.default;
  if (typeof t == "function") {
    var n = function i() {
      var r = !1;
      try {
        r = this instanceof i;
      } catch {}
      return r ? Reflect.construct(t, arguments, this.constructor) : t.apply(this, arguments);
    };
    n.prototype = t.prototype;
  } else n = {};
  return Object.defineProperty(n, "__esModule", {
    value: !0
  }), Object.keys(e).forEach(function (i) {
    var r = Object.getOwnPropertyDescriptor(e, i);
    Object.defineProperty(n, i, r.get ? r : {
      enumerable: !0,
      get: function () {
        return e[i];
      }
    });
  }), n;
}
var Nbs,
  N$ = W({
    "_commonjsHelpers.js"() {
      "use strict";

      I(), Nbs = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
    }
  }),
  z6t,
  hsf = W({
    "index2.js"() {
      "use strict";

      I(), z6t = {
        exports: {}
      };
    }
  }),
  Xxi,
  psf = W({
    "use-sync-external-store-shim.production.js"() {
      "use strict";

      I(), Xxi = {};
    }
  });
import "./react-runtime/react/esm-index-production.js";
var Zxi = W({
  "_react.js"() {
    "use strict";

    I();
  }
});
import msf from "./react-runtime/react/esm-index-production.js";
function gsf() {
  if (V_l) return Xxi;
  V_l = 1;
  var e = msf;
  function t(h, p) {
    return h === p && (h !== 0 || 1 / h === 1 / p) || h !== h && p !== p;
  }
  var n = typeof Object.is == "function" ? Object.is : t,
    i = e.useState,
    r = e.useEffect,
    s = e.useLayoutEffect,
    o = e.useDebugValue;
  function a(h, p) {
    var g = p(),
      f = i({
        inst: {
          value: g,
          getSnapshot: p
        }
      }),
      v = f[0].inst,
      b = f[1];
    return s(function () {
      v.value = g, v.getSnapshot = p, c(v) && b({
        inst: v
      });
    }, [h, g, p]), r(function () {
      return c(v) && b({
        inst: v
      }), h(function () {
        c(v) && b({
          inst: v
        });
      });
    }, [h]), o(g), g;
  }
  function c(h) {
    var p = h.getSnapshot;
    h = h.value;
    try {
      var g = p();
      return !n(h, g);
    } catch {
      return !0;
    }
  }
  function l(h, p) {
    return p();
  }
  var u = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? l : a;
  return Xxi.useSyncExternalStore = e.useSyncExternalStore !== void 0 ? e.useSyncExternalStore : u, Xxi;
}
var V_l,
  fsf = W({
    "use-sync-external-store-shim.production.js"() {
      I(), N$(), psf(), Zxi();
    }
  }),
  Qxi,
  vsf = W({
    "use-sync-external-store-shim.development.js"() {
      "use strict";

      I(), Qxi = {};
    }
  });
import _sf from "./react-runtime/react/esm-index-production.js";
function bsf() {
  return q_l || (q_l = 1, process.env.NODE_ENV !== "production" && (function () {
    function e(g, f) {
      return g === f && (g !== 0 || 1 / g === 1 / f) || g !== g && f !== f;
    }
    function t(g, f) {
      u || r.startTransition === void 0 || (u = !0, console.error("You are using an outdated, pre-release alpha of React 18 that does not support useSyncExternalStore. The use-sync-external-store shim will not work correctly. Upgrade to a newer pre-release."));
      var v = f();
      if (!h) {
        var b = f();
        s(v, b) || (console.error("The result of getSnapshot should be cached to avoid an infinite loop"), h = !0);
      }
      b = o({
        inst: {
          value: v,
          getSnapshot: f
        }
      });
      var y = b[0].inst,
        w = b[1];
      return c(function () {
        y.value = v, y.getSnapshot = f, n(y) && w({
          inst: y
        });
      }, [g, v, f]), a(function () {
        return n(y) && w({
          inst: y
        }), g(function () {
          n(y) && w({
            inst: y
          });
        });
      }, [g]), l(v), v;
    }
    function n(g) {
      var f = g.getSnapshot;
      g = g.value;
      try {
        var v = f();
        return !s(g, v);
      } catch {
        return !0;
      }
    }
    function i(g, f) {
      return f();
    }
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
    var r = _sf,
      s = typeof Object.is == "function" ? Object.is : e,
      o = r.useState,
      a = r.useEffect,
      c = r.useLayoutEffect,
      l = r.useDebugValue,
      u = !1,
      h = !1,
      p = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? i : t;
    Qxi.useSyncExternalStore = r.useSyncExternalStore !== void 0 ? r.useSyncExternalStore : p, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
  })()), Qxi;
}
var q_l,
  ysf = W({
    "use-sync-external-store-shim.development.js"() {
      I(), N$(), vsf(), Zxi();
    }
  });
function Obs() {
  return z_l || (z_l = 1, process.env.NODE_ENV === "production" ? z6t.exports = gsf() : z6t.exports = bsf()), z6t.exports;
}
var Ssf,
  z_l,
  Fbs = W({
    "index.js"() {
      I(), N$(), hsf(), fsf(), ysf(), Ssf = z6t.exports;
    }
  }),
  h_t,
  Jxi = W({
    "index.js"() {
      "use strict";

      I(), N$(), Fbs(), h_t = Obs();
    }
  });
function K_l(e, t) {
  return function (i, r, s) {
    return e(i, r, s) && t(i, r, s);
  };
}
function eAi(e) {
  return function (n, i, r) {
    if (!n || !i || typeof n != "object" || typeof i != "object") return e(n, i, r);
    var s = r.cache,
      o = s.get(n),
      a = s.get(i);
    if (o && a) return o === i && a === n;
    s.set(n, i), s.set(i, n);
    var c = e(n, i, r);
    return s.delete(n), s.delete(i), c;
  };
}
function ksf(e) {
  return e?.[Symbol.toStringTag];
}
function Y_l(e) {
  return J_l(e).concat(ebl(e));
}
function p_t(e, t) {
  return e === t || !e && !t && e !== e && t !== t;
}
function wsf(e, t, n) {
  var i = e.length;
  if (t.length !== i) return !1;
  for (; i-- > 0;) if (!n.equals(e[i], t[i], i, i, e, t, n)) return !1;
  return !0;
}
function Csf(e, t) {
  return p_t(e.getTime(), t.getTime());
}
function Tsf(e, t) {
  return e.name === t.name && e.message === t.message && e.cause === t.cause && e.stack === t.stack;
}
function Esf(e, t) {
  return e === t;
}
function X_l(e, t, n) {
  var i = e.size;
  if (i !== t.size) return !1;
  if (!i) return !0;
  for (var r = new Array(i), s = e.entries(), o, a, c = 0; (o = s.next()) && !o.done;) {
    for (var l = t.entries(), u = !1, h = 0; (a = l.next()) && !a.done;) {
      if (r[h]) {
        h++;
        continue;
      }
      var p = o.value,
        g = a.value;
      if (n.equals(p[0], g[0], c, h, e, t, n) && n.equals(p[1], g[1], p[0], g[0], e, t, n)) {
        u = r[h] = !0;
        break;
      }
      h++;
    }
    if (!u) return !1;
    c++;
  }
  return !0;
}
function Isf(e, t, n) {
  var i = Ubs(e),
    r = i.length;
  if (Ubs(t).length !== r) return !1;
  for (; r-- > 0;) if (!Q_l(e, t, n, i[r])) return !1;
  return !0;
}
function p0n(e, t, n) {
  var i = Y_l(e),
    r = i.length;
  if (Y_l(t).length !== r) return !1;
  for (var s, o, a; r-- > 0;) if (s = i[r], !Q_l(e, t, n, s) || (o = Bbs(e, s), a = Bbs(t, s), (o || a) && (!o || !a || o.configurable !== a.configurable || o.enumerable !== a.enumerable || o.writable !== a.writable))) return !1;
  return !0;
}
function xsf(e, t) {
  return p_t(e.valueOf(), t.valueOf());
}
function Asf(e, t) {
  return e.source === t.source && e.flags === t.flags;
}
function Z_l(e, t, n) {
  var i = e.size;
  if (i !== t.size) return !1;
  if (!i) return !0;
  for (var r = new Array(i), s = e.values(), o, a; (o = s.next()) && !o.done;) {
    for (var c = t.values(), l = !1, u = 0; (a = c.next()) && !a.done;) {
      if (!r[u] && n.equals(o.value, a.value, o.value, a.value, e, t, n)) {
        l = r[u] = !0;
        break;
      }
      u++;
    }
    if (!l) return !1;
  }
  return !0;
}
function Rsf(e, t) {
  var n = e.length;
  if (t.length !== n) return !1;
  for (; n-- > 0;) if (e[n] !== t[n]) return !1;
  return !0;
}
function Msf(e, t) {
  return e.hostname === t.hostname && e.pathname === t.pathname && e.protocol === t.protocol && e.port === t.port && e.hash === t.hash && e.username === t.username && e.password === t.password;
}
function Q_l(e, t, n, i) {
  return (i === sbl || i === rbl || i === ibl) && (e.$$typeof || t.$$typeof) ? !0 : nbl(t, i) && n.equals(e[i], t[i], i, i, e, t, n);
}
function Dsf(e) {
  var t = e.areArraysEqual,
    n = e.areDatesEqual,
    i = e.areErrorsEqual,
    r = e.areFunctionsEqual,
    s = e.areMapsEqual,
    o = e.areNumbersEqual,
    a = e.areObjectsEqual,
    c = e.arePrimitiveWrappersEqual,
    l = e.areRegExpsEqual,
    u = e.areSetsEqual,
    h = e.areTypedArraysEqual,
    p = e.areUrlsEqual,
    g = e.unknownTagComparators;
  return function (v, b, y) {
    if (v === b) return !0;
    if (v == null || b == null) return !1;
    var w = typeof v;
    if (w !== typeof b) return !1;
    if (w !== "object") return w === "number" ? o(v, b, y) : w === "function" ? r(v, b, y) : !1;
    var E = v.constructor;
    if (E !== b.constructor) return !1;
    if (E === Object) return a(v, b, y);
    if (_bl(v)) return t(v, b, y);
    if ($bs != null && $bs(v)) return h(v, b, y);
    if (E === Date) return n(v, b, y);
    if (E === RegExp) return l(v, b, y);
    if (E === Map) return s(v, b, y);
    if (E === Set) return u(v, b, y);
    var x = bbl(v);
    if (x === lbl) return n(v, b, y);
    if (x === mbl) return l(v, b, y);
    if (x === dbl) return s(v, b, y);
    if (x === gbl) return u(v, b, y);
    if (x === pbl) return typeof v.then != "function" && typeof b.then != "function" && a(v, b, y);
    if (x === vbl) return p(v, b, y);
    if (x === ubl) return i(v, b, y);
    if (x === abl) return a(v, b, y);
    if (x === cbl || x === hbl || x === fbl) return c(v, b, y);
    if (g) {
      var A = g[x];
      if (!A) {
        var M = ksf(v);
        M && (A = g[M]);
      }
      if (A) return A(v, b, y);
    }
    return !1;
  };
}
function Psf(e) {
  var t = e.circular,
    n = e.createCustomConfig,
    i = e.strict,
    r = {
      areArraysEqual: i ? p0n : wsf,
      areDatesEqual: Csf,
      areErrorsEqual: Tsf,
      areFunctionsEqual: Esf,
      areMapsEqual: i ? K_l(X_l, p0n) : X_l,
      areNumbersEqual: obl,
      areObjectsEqual: i ? p0n : Isf,
      arePrimitiveWrappersEqual: xsf,
      areRegExpsEqual: Asf,
      areSetsEqual: i ? K_l(Z_l, p0n) : Z_l,
      areTypedArraysEqual: i ? p0n : Rsf,
      areUrlsEqual: Msf,
      unknownTagComparators: void 0
    };
  if (n && (r = Hbs({}, r, n(r))), t) {
    var s = eAi(r.areArraysEqual),
      o = eAi(r.areMapsEqual),
      a = eAi(r.areObjectsEqual),
      c = eAi(r.areSetsEqual);
    r = Hbs({}, r, {
      areArraysEqual: s,
      areMapsEqual: o,
      areObjectsEqual: a,
      areSetsEqual: c
    });
  }
  return r;
}
function Lsf(e) {
  return function (t, n, i, r, s, o, a) {
    return e(t, n, a);
  };
}
function Nsf(e) {
  var t = e.circular,
    n = e.comparator,
    i = e.createState,
    r = e.equals,
    s = e.strict;
  if (i) return function (c, l) {
    var u = i(),
      h = u.cache,
      p = h === void 0 ? t ? new WeakMap() : void 0 : h,
      g = u.meta;
    return n(c, l, {
      cache: p,
      equals: r,
      meta: g,
      strict: s
    });
  };
  if (t) return function (c, l) {
    return n(c, l, {
      cache: new WeakMap(),
      equals: r,
      meta: void 0,
      strict: s
    });
  };
  var o = {
    cache: void 0,
    equals: r,
    meta: void 0,
    strict: s
  };
  return function (c, l) {
    return n(c, l, o);
  };
}
function fZe(e) {
  e === void 0 && (e = {});
  var t = e.circular,
    n = t === void 0 ? !1 : t,
    i = e.createInternalComparator,
    r = e.createState,
    s = e.strict,
    o = s === void 0 ? !1 : s,
    a = Psf(e),
    c = Dsf(a),
    l = i ? i(c) : Lsf(c);
  return Nsf({
    circular: n,
    comparator: c,
    createState: r,
    equals: l,
    strict: o
  });
}
var J_l,
  ebl,
  tbl,
  nbl,
  ibl,
  rbl,
  sbl,
  Bbs,
  Ubs,
  obl,
  abl,
  cbl,
  lbl,
  ubl,
  dbl,
  hbl,
  pbl,
  mbl,
  gbl,
  fbl,
  vbl,
  _bl,
  $bs,
  Hbs,
  bbl,
  ybl,
  Osf,
  Fsf,
  Bsf,
  Usf,
  $sf,
  Hsf,
  Wsf,
  Gsf = W({
    "index.js"() {
      I(), J_l = Object.getOwnPropertyNames, ebl = Object.getOwnPropertySymbols, tbl = Object.prototype.hasOwnProperty, nbl = Object.hasOwn || (function (e, t) {
        return tbl.call(e, t);
      }), ibl = "__v", rbl = "__o", sbl = "_owner", Bbs = Object.getOwnPropertyDescriptor, Ubs = Object.keys, obl = p_t, abl = "[object Arguments]", cbl = "[object Boolean]", lbl = "[object Date]", ubl = "[object Error]", dbl = "[object Map]", hbl = "[object Number]", pbl = "[object Object]", mbl = "[object RegExp]", gbl = "[object Set]", fbl = "[object String]", vbl = "[object URL]", _bl = Array.isArray, $bs = typeof ArrayBuffer < "u" && typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView : null, Hbs = Object.assign, bbl = Object.prototype.toString.call.bind(Object.prototype.toString), ybl = fZe(), Osf = fZe({
        strict: !0
      }), Fsf = fZe({
        circular: !0
      }), Bsf = fZe({
        circular: !0,
        strict: !0
      }), Usf = fZe({
        createInternalComparator: function () {
          return p_t;
        }
      }), $sf = fZe({
        strict: !0,
        createInternalComparator: function () {
          return p_t;
        }
      }), Hsf = fZe({
        circular: !0,
        createInternalComparator: function () {
          return p_t;
        }
      }), Wsf = fZe({
        circular: !0,
        createInternalComparator: function () {
          return p_t;
        },
        strict: !0
      });
    }
  }),
  K6t,
  jsf = W({
    "with-selector2.js"() {
      "use strict";

      I(), K6t = {
        exports: {}
      };
    }
  }),
  tAi,
  Vsf = W({
    "with-selector.production.js"() {
      "use strict";

      I(), tAi = {};
    }
  });
import qsf from "./react-runtime/react/esm-index-production.js";
function zsf() {
  if (Sbl) return tAi;
  Sbl = 1;
  var e = qsf,
    t = Obs();
  function n(l, u) {
    return l === u && (l !== 0 || 1 / l === 1 / u) || l !== l && u !== u;
  }
  var i = typeof Object.is == "function" ? Object.is : n,
    r = t.useSyncExternalStore,
    s = e.useRef,
    o = e.useEffect,
    a = e.useMemo,
    c = e.useDebugValue;
  return tAi.useSyncExternalStoreWithSelector = function (l, u, h, p, g) {
    var f = s(null);
    if (f.current === null) {
      var v = {
        hasValue: !1,
        value: null
      };
      f.current = v;
    } else v = f.current;
    f = a(function () {
      function y(M) {
        if (!w) {
          if (w = !0, E = M, M = p(M), g !== void 0 && v.hasValue) {
            var D = v.value;
            if (g(D, M)) return x = D;
          }
          return x = M;
        }
        if (D = x, i(E, M)) return D;
        var L = p(M);
        return g !== void 0 && g(D, L) ? (E = M, D) : (E = M, x = L);
      }
      var w = !1,
        E,
        x,
        A = h === void 0 ? null : h;
      return [function () {
        return y(u());
      }, A === null ? void 0 : function () {
        return y(A());
      }];
    }, [u, h, p, g]);
    var b = r(l, f[0], f[1]);
    return o(function () {
      v.hasValue = !0, v.value = b;
    }, [b]), c(b), b;
  }, tAi;
}
var Sbl,
  Ksf = W({
    "with-selector.production.js"() {
      I(), N$(), Vsf(), Zxi(), Fbs();
    }
  }),
  nAi,
  Ysf = W({
    "with-selector.development.js"() {
      "use strict";

      I(), nAi = {};
    }
  });
import Xsf from "./react-runtime/react/esm-index-production.js";
function Zsf() {
  return kbl || (kbl = 1, process.env.NODE_ENV !== "production" && (function () {
    function e(l, u) {
      return l === u && (l !== 0 || 1 / l === 1 / u) || l !== l && u !== u;
    }
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
    var t = Xsf,
      n = Obs(),
      i = typeof Object.is == "function" ? Object.is : e,
      r = n.useSyncExternalStore,
      s = t.useRef,
      o = t.useEffect,
      a = t.useMemo,
      c = t.useDebugValue;
    nAi.useSyncExternalStoreWithSelector = function (l, u, h, p, g) {
      var f = s(null);
      if (f.current === null) {
        var v = {
          hasValue: !1,
          value: null
        };
        f.current = v;
      } else v = f.current;
      f = a(function () {
        function y(M) {
          if (!w) {
            if (w = !0, E = M, M = p(M), g !== void 0 && v.hasValue) {
              var D = v.value;
              if (g(D, M)) return x = D;
            }
            return x = M;
          }
          if (D = x, i(E, M)) return D;
          var L = p(M);
          return g !== void 0 && g(D, L) ? (E = M, D) : (E = M, x = L);
        }
        var w = !1,
          E,
          x,
          A = h === void 0 ? null : h;
        return [function () {
          return y(u());
        }, A === null ? void 0 : function () {
          return y(A());
        }];
      }, [u, h, p, g]);
      var b = r(l, f[0], f[1]);
      return o(function () {
        v.hasValue = !0, v.value = b;
      }, [b]), c(b), b;
    }, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
  })()), nAi;
}
var kbl,
  Qsf = W({
    "with-selector.development.js"() {
      I(), N$(), Ysf(), Zxi(), Fbs();
    }
  });
function Jsf() {
  return wbl || (wbl = 1, process.env.NODE_ENV === "production" ? K6t.exports = zsf() : K6t.exports = Zsf()), K6t.exports;
}
var eof,
  wbl,
  tof = W({
    "with-selector.js"() {
      I(), N$(), jsf(), Ksf(), Qsf(), eof = K6t.exports;
    }
  }),
  Wbs,
  Cbl = W({
    "with-selector.js"() {
      "use strict";

      I(), N$(), tof(), Wbs = Jsf();
    }
  });
import m_t, { forwardRef as nof, useLayoutEffect as iof, useEffect as Tbl, useState as Ebl, useDebugValue as Ibl, useRef as rof, createContext as xbl, useContext as Abl, createElement as sof, version as Rbl, createRef as oof, memo as aof } from "./react-runtime/react/esm-index-production.js";
import cof, { flushSync as lof } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as g_t, Fragment as Mbl, jsxs as uof } from "./react-runtime/react/esm-jsx-runtime-production.js";
function dof() {
  const e = new Set();
  let t = {};
  return {
    subscribe(n) {
      return e.add(n), () => {
        e.delete(n);
      };
    },
    getSnapshot() {
      return t;
    },
    getServerSnapshot() {
      return t;
    },
    setRenderer(n, i) {
      t = {
        ...t,
        [n]: cof.createPortal(i.reactElement, i.element, n)
      }, e.forEach(r => r());
    },
    removeRenderer(n) {
      const i = {
        ...t
      };
      delete i[n], t = i, e.forEach(r => r());
    }
  };
}
function iAi(e) {
  var t;
  const [n] = Ebl(() => new $bl(e.editor)),
    i = Wbs.useSyncExternalStoreWithSelector(n.subscribe, n.getSnapshot, n.getServerSnapshot, e.selector, (t = e.equalityFn) != null ? t : ybl);
  return Ubl(() => n.watch(e.editor), [e.editor, n]), Ibl(i), i;
}
function Dbl(e = {}, t = []) {
  const n = rof(e);
  n.current = e;
  const [i] = Ebl(() => new Wbl(n)),
    r = h_t.useSyncExternalStore(i.subscribe, i.getEditor, i.getServerSnapshot);
  return Ibl(r), Tbl(i.onRender(t)), iAi({
    editor: r,
    selector: ({
      transactionNumber: s
    }) => e.shouldRerenderOnTransaction === !1 || e.shouldRerenderOnTransaction === void 0 ? null : e.immediatelyRender && s === 0 ? 0 : s + 1
  }), r;
}
function Gbs({
  as: e = "div",
  ...t
}) {
  const {
    nodeViewContentRef: n,
    nodeViewContentChildren: i
  } = Ybs();
  return g_t(e, {
    ...t,
    ref: n,
    "data-node-view-content": "",
    style: {
      whiteSpace: "pre-wrap",
      ...t.style
    },
    children: i
  });
}
function Pbl(e) {
  return !!(typeof e == "function" && e.prototype && e.prototype.isReactComponent);
}
function Lbl(e) {
  return !!(typeof e == "object" && e.$$typeof && (e.$$typeof.toString() === "Symbol(react.forward_ref)" || e.$$typeof.description === "react.forward_ref"));
}
function hof(e) {
  return !!(typeof e == "object" && e.$$typeof && (e.$$typeof.toString() === "Symbol(react.memo)" || e.$$typeof.description === "react.memo"));
}
function pof(e) {
  if (Pbl(e) || Lbl(e)) return !0;
  if (hof(e)) {
    const t = e.type;
    if (t) return Pbl(t) || Lbl(t);
  }
  return !1;
}
function mof() {
  try {
    if (Rbl) return parseInt(Rbl.split(".")[0], 10) >= 19;
  } catch {}
  return !1;
}
function Y6t(e, t) {
  return n => n.editor.contentComponent ? new jbl(e, n, t) : {};
}