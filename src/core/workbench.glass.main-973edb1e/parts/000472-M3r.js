function M3r(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
function Q01(t) {
  if (Object.prototype.hasOwnProperty.call(t, "__esModule")) return t;
  var e = t.default;
  if (typeof e == "function") {
    var n = function i() {
      var r = !1;
      try {
        r = this instanceof i;
      } catch {}
      return r ? Reflect.construct(e, arguments, this.constructor) : e.apply(this, arguments);
    };
    n.prototype = e.prototype;
  } else n = {};
  return Object.defineProperty(n, "__esModule", {
    value: !0
  }), Object.keys(t).forEach(function (i) {
    var r = Object.getOwnPropertyDescriptor(t, i);
    Object.defineProperty(n, i, r.get ? r : {
      enumerable: !0,
      get: function () {
        return t[i];
      }
    });
  }), n;
}
var qoa,
  GY = L({
    "_commonjsHelpers.js"() {
      "use strict";

      E(), qoa = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
    }
  }),
  i1n,
  Z01 = L({
    "index2.js"() {
      "use strict";

      E(), i1n = {
        exports: {}
      };
    }
  }),
  D3r,
  J01 = L({
    "use-sync-external-store-shim.production.js"() {
      "use strict";

      E(), D3r = {};
    }
  });
import "./react-runtime/react/esm-index-production.js";
var N3r = L({
  "_react.js"() {
    "use strict";

    E();
  }
});
import ew1 from "./react-runtime/react/esm-index-production.js";
function tw1() {
  if (wkh) return D3r;
  wkh = 1;
  var t = ew1;
  function e(d, h) {
    return d === h && (d !== 0 || 1 / d === 1 / h) || d !== d && h !== h;
  }
  var n = typeof Object.is == "function" ? Object.is : e,
    i = t.useState,
    r = t.useEffect,
    s = t.useLayoutEffect,
    o = t.useDebugValue;
  function a(d, h) {
    var p = h(),
      f = i({
        inst: {
          value: p,
          getSnapshot: h
        }
      }),
      g = f[0].inst,
      _ = f[1];
    return s(function () {
      g.value = p, g.getSnapshot = h, l(g) && _({
        inst: g
      });
    }, [d, p, h]), r(function () {
      return l(g) && _({
        inst: g
      }), d(function () {
        l(g) && _({
          inst: g
        });
      });
    }, [d]), o(p), p;
  }
  function l(d) {
    var h = d.getSnapshot;
    d = d.value;
    try {
      var p = h();
      return !n(d, p);
    } catch {
      return !0;
    }
  }
  function c(d, h) {
    return h();
  }
  var u = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? c : a;
  return D3r.useSyncExternalStore = t.useSyncExternalStore !== void 0 ? t.useSyncExternalStore : u, D3r;
}
var wkh,
  nw1 = L({
    "use-sync-external-store-shim.production.js"() {
      E(), GY(), J01(), N3r();
    }
  }),
  L3r,
  iw1 = L({
    "use-sync-external-store-shim.development.js"() {
      "use strict";

      E(), L3r = {};
    }
  });
import rw1 from "./react-runtime/react/esm-index-production.js";
function sw1() {
  return Ckh || (Ckh = 1, process.env.NODE_ENV !== "production" && (function () {
    function t(p, f) {
      return p === f && (p !== 0 || 1 / p === 1 / f) || p !== p && f !== f;
    }
    function e(p, f) {
      u || r.startTransition === void 0 || (u = !0, console.error("You are using an outdated, pre-release alpha of React 18 that does not support useSyncExternalStore. The use-sync-external-store shim will not work correctly. Upgrade to a newer pre-release."));
      var g = f();
      if (!d) {
        var _ = f();
        s(g, _) || (console.error("The result of getSnapshot should be cached to avoid an infinite loop"), d = !0);
      }
      _ = o({
        inst: {
          value: g,
          getSnapshot: f
        }
      });
      var b = _[0].inst,
        y = _[1];
      return l(function () {
        b.value = g, b.getSnapshot = f, n(b) && y({
          inst: b
        });
      }, [p, g, f]), a(function () {
        return n(b) && y({
          inst: b
        }), p(function () {
          n(b) && y({
            inst: b
          });
        });
      }, [p]), c(g), g;
    }
    function n(p) {
      var f = p.getSnapshot;
      p = p.value;
      try {
        var g = f();
        return !s(p, g);
      } catch {
        return !0;
      }
    }
    function i(p, f) {
      return f();
    }
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
    var r = rw1,
      s = typeof Object.is == "function" ? Object.is : t,
      o = r.useState,
      a = r.useEffect,
      l = r.useLayoutEffect,
      c = r.useDebugValue,
      u = !1,
      d = !1,
      h = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? i : e;
    L3r.useSyncExternalStore = r.useSyncExternalStore !== void 0 ? r.useSyncExternalStore : h, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
  })()), L3r;
}
var Ckh,
  ow1 = L({
    "use-sync-external-store-shim.development.js"() {
      E(), GY(), iw1(), N3r();
    }
  });
function zoa() {
  return Tkh || (Tkh = 1, process.env.NODE_ENV === "production" ? i1n.exports = tw1() : i1n.exports = sw1()), i1n.exports;
}
var aw1,
  Tkh,
  Voa = L({
    "index.js"() {
      E(), GY(), Z01(), nw1(), ow1(), aw1 = i1n.exports;
    }
  }),
  RUt,
  O3r = L({
    "index.js"() {
      "use strict";

      E(), GY(), Voa(), RUt = zoa();
    }
  });
function Ekh(t, e) {
  return function (i, r, s) {
    return t(i, r, s) && e(i, r, s);
  };
}
function F3r(t) {
  return function (n, i, r) {
    if (!n || !i || typeof n != "object" || typeof i != "object") return t(n, i, r);
    var s = r.cache,
      o = s.get(n),
      a = s.get(i);
    if (o && a) return o === i && a === n;
    s.set(n, i), s.set(i, n);
    var l = t(n, i, r);
    return s.delete(n), s.delete(i), l;
  };
}
function lw1(t) {
  return t?.[Symbol.toStringTag];
}
function Ikh(t) {
  return Pkh(t).concat(Mkh(t));
}
function PUt(t, e) {
  return t === e || !t && !e && t !== t && e !== e;
}
function cw1(t, e, n) {
  var i = t.length;
  if (e.length !== i) return !1;
  for (; i-- > 0;) if (!n.equals(t[i], e[i], i, i, t, e, n)) return !1;
  return !0;
}
function uw1(t, e) {
  return PUt(t.getTime(), e.getTime());
}
function dw1(t, e) {
  return t.name === e.name && t.message === e.message && t.cause === e.cause && t.stack === e.stack;
}
function hw1(t, e) {
  return t === e;
}
function xkh(t, e, n) {
  var i = t.size;
  if (i !== e.size) return !1;
  if (!i) return !0;
  for (var r = new Array(i), s = t.entries(), o, a, l = 0; (o = s.next()) && !o.done;) {
    for (var c = e.entries(), u = !1, d = 0; (a = c.next()) && !a.done;) {
      if (r[d]) {
        d++;
        continue;
      }
      var h = o.value,
        p = a.value;
      if (n.equals(h[0], p[0], l, d, t, e, n) && n.equals(h[1], p[1], h[0], p[0], t, e, n)) {
        u = r[d] = !0;
        break;
      }
      d++;
    }
    if (!u) return !1;
    l++;
  }
  return !0;
}
function pw1(t, e, n) {
  var i = Yoa(t),
    r = i.length;
  if (Yoa(e).length !== r) return !1;
  for (; r-- > 0;) if (!Rkh(t, e, n, i[r])) return !1;
  return !0;
}
function $di(t, e, n) {
  var i = Ikh(t),
    r = i.length;
  if (Ikh(e).length !== r) return !1;
  for (var s, o, a; r-- > 0;) if (s = i[r], !Rkh(t, e, n, s) || (o = Koa(t, s), a = Koa(e, s), (o || a) && (!o || !a || o.configurable !== a.configurable || o.enumerable !== a.enumerable || o.writable !== a.writable))) return !1;
  return !0;
}
function mw1(t, e) {
  return PUt(t.valueOf(), e.valueOf());
}
function fw1(t, e) {
  return t.source === e.source && t.flags === e.flags;
}
function Akh(t, e, n) {
  var i = t.size;
  if (i !== e.size) return !1;
  if (!i) return !0;
  for (var r = new Array(i), s = t.values(), o, a; (o = s.next()) && !o.done;) {
    for (var l = e.values(), c = !1, u = 0; (a = l.next()) && !a.done;) {
      if (!r[u] && n.equals(o.value, a.value, o.value, a.value, t, e, n)) {
        c = r[u] = !0;
        break;
      }
      u++;
    }
    if (!c) return !1;
  }
  return !0;
}
function gw1(t, e) {
  var n = t.length;
  if (e.length !== n) return !1;
  for (; n-- > 0;) if (t[n] !== e[n]) return !1;
  return !0;
}
function vw1(t, e) {
  return t.hostname === e.hostname && t.pathname === e.pathname && t.protocol === e.protocol && t.port === e.port && t.hash === e.hash && t.username === e.username && t.password === e.password;
}
function Rkh(t, e, n, i) {
  return (i === Fkh || i === Okh || i === Lkh) && (t.$$typeof || e.$$typeof) ? !0 : Nkh(e, i) && n.equals(t[i], e[i], i, i, t, e, n);
}
function _w1(t) {
  var e = t.areArraysEqual,
    n = t.areDatesEqual,
    i = t.areErrorsEqual,
    r = t.areFunctionsEqual,
    s = t.areMapsEqual,
    o = t.areNumbersEqual,
    a = t.areObjectsEqual,
    l = t.arePrimitiveWrappersEqual,
    c = t.areRegExpsEqual,
    u = t.areSetsEqual,
    d = t.areTypedArraysEqual,
    h = t.areUrlsEqual,
    p = t.unknownTagComparators;
  return function (g, _, b) {
    if (g === _) return !0;
    if (g == null || _ == null) return !1;
    var y = typeof g;
    if (y !== typeof _) return !1;
    if (y !== "object") return y === "number" ? o(g, _, b) : y === "function" ? r(g, _, b) : !1;
    var S = g.constructor;
    if (S !== _.constructor) return !1;
    if (S === Object) return a(g, _, b);
    if (Xkh(g)) return e(g, _, b);
    if (Xoa != null && Xoa(g)) return d(g, _, b);
    if (S === Date) return n(g, _, b);
    if (S === RegExp) return c(g, _, b);
    if (S === Map) return s(g, _, b);
    if (S === Set) return u(g, _, b);
    var k = Qkh(g);
    if (k === $kh) return n(g, _, b);
    if (k === zkh) return c(g, _, b);
    if (k === Wkh) return s(g, _, b);
    if (k === Vkh) return u(g, _, b);
    if (k === qkh) return typeof g.then != "function" && typeof _.then != "function" && a(g, _, b);
    if (k === Ykh) return h(g, _, b);
    if (k === Hkh) return i(g, _, b);
    if (k === Ukh) return a(g, _, b);
    if (k === jkh || k === Gkh || k === Kkh) return l(g, _, b);
    if (p) {
      var w = p[k];
      if (!w) {
        var T = lw1(g);
        T && (w = p[T]);
      }
      if (w) return w(g, _, b);
    }
    return !1;
  };
}
function bw1(t) {
  var e = t.circular,
    n = t.createCustomConfig,
    i = t.strict,
    r = {
      areArraysEqual: i ? $di : cw1,
      areDatesEqual: uw1,
      areErrorsEqual: dw1,
      areFunctionsEqual: hw1,
      areMapsEqual: i ? Ekh(xkh, $di) : xkh,
      areNumbersEqual: Bkh,
      areObjectsEqual: i ? $di : pw1,
      arePrimitiveWrappersEqual: mw1,
      areRegExpsEqual: fw1,
      areSetsEqual: i ? Ekh(Akh, $di) : Akh,
      areTypedArraysEqual: i ? $di : gw1,
      areUrlsEqual: vw1,
      unknownTagComparators: void 0
    };
  if (n && (r = Qoa({}, r, n(r))), e) {
    var s = F3r(r.areArraysEqual),
      o = F3r(r.areMapsEqual),
      a = F3r(r.areObjectsEqual),
      l = F3r(r.areSetsEqual);
    r = Qoa({}, r, {
      areArraysEqual: s,
      areMapsEqual: o,
      areObjectsEqual: a,
      areSetsEqual: l
    });
  }
  return r;
}
function yw1(t) {
  return function (e, n, i, r, s, o, a) {
    return t(e, n, a);
  };
}
function Sw1(t) {
  var e = t.circular,
    n = t.comparator,
    i = t.createState,
    r = t.equals,
    s = t.strict;
  if (i) return function (l, c) {
    var u = i(),
      d = u.cache,
      h = d === void 0 ? e ? new WeakMap() : void 0 : d,
      p = u.meta;
    return n(l, c, {
      cache: h,
      equals: r,
      meta: p,
      strict: s
    });
  };
  if (e) return function (l, c) {
    return n(l, c, {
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
  return function (l, c) {
    return n(l, c, o);
  };
}
function NSt(t) {
  t === void 0 && (t = {});
  var e = t.circular,
    n = e === void 0 ? !1 : e,
    i = t.createInternalComparator,
    r = t.createState,
    s = t.strict,
    o = s === void 0 ? !1 : s,
    a = bw1(t),
    l = _w1(a),
    c = i ? i(l) : yw1(l);
  return Sw1({
    circular: n,
    comparator: l,
    createState: r,
    equals: c,
    strict: o
  });
}
var Pkh,
  Mkh,
  Dkh,
  Nkh,
  Lkh,
  Okh,
  Fkh,
  Koa,
  Yoa,
  Bkh,
  Ukh,
  jkh,
  $kh,
  Hkh,
  Wkh,
  Gkh,
  qkh,
  zkh,
  Vkh,
  Kkh,
  Ykh,
  Xkh,
  Xoa,
  Qoa,
  Qkh,
  Zkh,
  kw1,
  ww1,
  Cw1,
  Tw1,
  Ew1,
  Iw1,
  xw1,
  Aw1 = L({
    "index.js"() {
      E(), Pkh = Object.getOwnPropertyNames, Mkh = Object.getOwnPropertySymbols, Dkh = Object.prototype.hasOwnProperty, Nkh = Object.hasOwn || (function (t, e) {
        return Dkh.call(t, e);
      }), Lkh = "__v", Okh = "__o", Fkh = "_owner", Koa = Object.getOwnPropertyDescriptor, Yoa = Object.keys, Bkh = PUt, Ukh = "[object Arguments]", jkh = "[object Boolean]", $kh = "[object Date]", Hkh = "[object Error]", Wkh = "[object Map]", Gkh = "[object Number]", qkh = "[object Object]", zkh = "[object RegExp]", Vkh = "[object Set]", Kkh = "[object String]", Ykh = "[object URL]", Xkh = Array.isArray, Xoa = typeof ArrayBuffer < "u" && typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView : null, Qoa = Object.assign, Qkh = Object.prototype.toString.call.bind(Object.prototype.toString), Zkh = NSt(), kw1 = NSt({
        strict: !0
      }), ww1 = NSt({
        circular: !0
      }), Cw1 = NSt({
        circular: !0,
        strict: !0
      }), Tw1 = NSt({
        createInternalComparator: function () {
          return PUt;
        }
      }), Ew1 = NSt({
        strict: !0,
        createInternalComparator: function () {
          return PUt;
        }
      }), Iw1 = NSt({
        circular: !0,
        createInternalComparator: function () {
          return PUt;
        }
      }), xw1 = NSt({
        circular: !0,
        createInternalComparator: function () {
          return PUt;
        },
        strict: !0
      });
    }
  }),
  r1n,
  Rw1 = L({
    "with-selector2.js"() {
      "use strict";

      E(), r1n = {
        exports: {}
      };
    }
  }),
  B3r,
  Pw1 = L({
    "with-selector.production.js"() {
      "use strict";

      E(), B3r = {};
    }
  });
import Mw1 from "./react-runtime/react/esm-index-production.js";
function Dw1() {
  if (Jkh) return B3r;
  Jkh = 1;
  var t = Mw1,
    e = zoa();
  function n(c, u) {
    return c === u && (c !== 0 || 1 / c === 1 / u) || c !== c && u !== u;
  }
  var i = typeof Object.is == "function" ? Object.is : n,
    r = e.useSyncExternalStore,
    s = t.useRef,
    o = t.useEffect,
    a = t.useMemo,
    l = t.useDebugValue;
  return B3r.useSyncExternalStoreWithSelector = function (c, u, d, h, p) {
    var f = s(null);
    if (f.current === null) {
      var g = {
        hasValue: !1,
        value: null
      };
      f.current = g;
    } else g = f.current;
    f = a(function () {
      function b(T) {
        if (!y) {
          if (y = !0, S = T, T = h(T), p !== void 0 && g.hasValue) {
            var I = g.value;
            if (p(I, T)) return k = I;
          }
          return k = T;
        }
        if (I = k, i(S, T)) return I;
        var A = h(T);
        return p !== void 0 && p(I, A) ? (S = T, I) : (S = T, k = A);
      }
      var y = !1,
        S,
        k,
        w = d === void 0 ? null : d;
      return [function () {
        return b(u());
      }, w === null ? void 0 : function () {
        return b(w());
      }];
    }, [u, d, h, p]);
    var _ = r(c, f[0], f[1]);
    return o(function () {
      g.hasValue = !0, g.value = _;
    }, [_]), l(_), _;
  }, B3r;
}
var Jkh,
  Nw1 = L({
    "with-selector.production.js"() {
      E(), GY(), Pw1(), N3r(), Voa();
    }
  }),
  U3r,
  Lw1 = L({
    "with-selector.development.js"() {
      "use strict";

      E(), U3r = {};
    }
  });
import Ow1 from "./react-runtime/react/esm-index-production.js";
function Fw1() {
  return e0h || (e0h = 1, process.env.NODE_ENV !== "production" && (function () {
    function t(c, u) {
      return c === u && (c !== 0 || 1 / c === 1 / u) || c !== c && u !== u;
    }
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
    var e = Ow1,
      n = zoa(),
      i = typeof Object.is == "function" ? Object.is : t,
      r = n.useSyncExternalStore,
      s = e.useRef,
      o = e.useEffect,
      a = e.useMemo,
      l = e.useDebugValue;
    U3r.useSyncExternalStoreWithSelector = function (c, u, d, h, p) {
      var f = s(null);
      if (f.current === null) {
        var g = {
          hasValue: !1,
          value: null
        };
        f.current = g;
      } else g = f.current;
      f = a(function () {
        function b(T) {
          if (!y) {
            if (y = !0, S = T, T = h(T), p !== void 0 && g.hasValue) {
              var I = g.value;
              if (p(I, T)) return k = I;
            }
            return k = T;
          }
          if (I = k, i(S, T)) return I;
          var A = h(T);
          return p !== void 0 && p(I, A) ? (S = T, I) : (S = T, k = A);
        }
        var y = !1,
          S,
          k,
          w = d === void 0 ? null : d;
        return [function () {
          return b(u());
        }, w === null ? void 0 : function () {
          return b(w());
        }];
      }, [u, d, h, p]);
      var _ = r(c, f[0], f[1]);
      return o(function () {
        g.hasValue = !0, g.value = _;
      }, [_]), l(_), _;
    }, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
  })()), U3r;
}
var e0h,
  Bw1 = L({
    "with-selector.development.js"() {
      E(), GY(), Lw1(), N3r(), Voa();
    }
  });
function Uw1() {
  return t0h || (t0h = 1, process.env.NODE_ENV === "production" ? r1n.exports = Dw1() : r1n.exports = Fw1()), r1n.exports;
}
var jw1,
  t0h,
  $w1 = L({
    "with-selector.js"() {
      E(), GY(), Rw1(), Nw1(), Bw1(), jw1 = r1n.exports;
    }
  }),
  Zoa,
  n0h = L({
    "with-selector.js"() {
      "use strict";

      E(), GY(), $w1(), Zoa = Uw1();
    }
  });
import MUt, { forwardRef as Hw1, useLayoutEffect as Ww1, useEffect as i0h, useState as r0h, useDebugValue as s0h, useRef as Gw1, createContext as o0h, useContext as a0h, createElement as qw1, version as l0h, createRef as zw1, memo as Vw1 } from "./react-runtime/react/esm-index-production.js";
import Kw1, { flushSync as Yw1 } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as DUt, Fragment as c0h, jsxs as Xw1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Qw1() {
  const t = new Set();
  let e = {};
  return {
    subscribe(n) {
      return t.add(n), () => {
        t.delete(n);
      };
    },
    getSnapshot() {
      return e;
    },
    getServerSnapshot() {
      return e;
    },
    setRenderer(n, i) {
      e = {
        ...e,
        [n]: Kw1.createPortal(i.reactElement, i.element, n)
      }, t.forEach(r => r());
    },
    removeRenderer(n) {
      const i = {
        ...e
      };
      delete i[n], e = i, t.forEach(r => r());
    }
  };
}
function j3r(t) {
  var e;
  const [n] = r0h(() => new _0h(t.editor)),
    i = Zoa.useSyncExternalStoreWithSelector(n.subscribe, n.getSnapshot, n.getServerSnapshot, t.selector, (e = t.equalityFn) != null ? e : Zkh);
  return v0h(() => n.watch(t.editor), [t.editor, n]), s0h(i), i;
}
function u0h(t = {}, e = []) {
  const n = Gw1(t);
  n.current = t;
  const [i] = r0h(() => new y0h(n)),
    r = RUt.useSyncExternalStore(i.subscribe, i.getEditor, i.getServerSnapshot);
  return s0h(r), i0h(i.onRender(e)), j3r({
    editor: r,
    selector: ({
      transactionNumber: s
    }) => t.shouldRerenderOnTransaction === !1 || t.shouldRerenderOnTransaction === void 0 ? null : t.immediatelyRender && s === 0 ? 0 : s + 1
  }), r;
}
function Hdi({
  as: t = "div",
  ...e
}) {
  const {
    nodeViewContentRef: n,
    nodeViewContentChildren: i
  } = raa();
  return DUt(t, {
    ...e,
    ref: n,
    "data-node-view-content": "",
    style: {
      whiteSpace: "pre-wrap",
      ...e.style
    },
    children: i
  });
}
function d0h(t) {
  return !!(typeof t == "function" && t.prototype && t.prototype.isReactComponent);
}
function h0h(t) {
  return !!(typeof t == "object" && t.$$typeof && (t.$$typeof.toString() === "Symbol(react.forward_ref)" || t.$$typeof.description === "react.forward_ref"));
}
function Zw1(t) {
  return !!(typeof t == "object" && t.$$typeof && (t.$$typeof.toString() === "Symbol(react.memo)" || t.$$typeof.description === "react.memo"));
}
function Jw1(t) {
  if (d0h(t) || h0h(t)) return !0;
  if (Zw1(t)) {
    const e = t.type;
    if (e) return d0h(e) || h0h(e);
  }
  return !1;
}
function eC1() {
  try {
    if (l0h) return parseInt(l0h.split(".")[0], 10) >= 19;
  } catch {}
  return !1;
}
function LSt(t, e) {
  return n => n.editor.contentComponent ? new k0h(t, n, e) : {};
}