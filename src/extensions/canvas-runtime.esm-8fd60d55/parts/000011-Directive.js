"use strict";

      var n = require_scheduler(),
        t = require_react(),
        a = require_react_dom();
      function r(e) {
        var n = "https://react.dev/errors/" + e;
        if (1 < arguments.length) {
          n += "?args[]=" + encodeURIComponent(arguments[1]);
          for (var t = 2; t < arguments.length; t++) n += "&args[]=" + encodeURIComponent(arguments[t]);
        }
        return "Minified React error #" + e + "; visit " + n + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
      }
      function s(e) {
        return !(!e || 1 !== e.nodeType && 9 !== e.nodeType && 11 !== e.nodeType);
      }
      function i(e) {
        for (var n = e, t = n; t && !t.alternate;) !!(4098 & (n = t).flags) && (e = n.return), t = n.return;
        for (; n.return;) n = n.return;
        return 3 === n.tag ? e : null;
      }
      function o(e) {
        if (13 === e.tag) {
          var n = e.memoizedState;
          if (null === n && null !== (e = e.alternate) && (n = e.memoizedState), null !== n) return n.dehydrated;
        }
        return null;
      }
      function l(e) {
        if (31 === e.tag) {
          var n = e.memoizedState;
          if (null === n && null !== (e = e.alternate) && (n = e.memoizedState), null !== n) return n.dehydrated;
        }
        return null;
      }
      function c(e) {
        if (i(e) !== e) throw Error(r(188));
      }
      function u(e) {
        var n = e.tag;
        if (5 === n || 26 === n || 27 === n || 6 === n) return e;
        for (e = e.child; null !== e;) {
          if (null !== (n = u(e))) return n;
          e = e.sibling;
        }
        return null;
      }
      function p(e, n, t, a, r, s) {
        for (; null !== e;) {
          if ((5 === e.tag || 27 === e.tag || 6 === e.tag) && t(e, a, r, s) || (22 !== e.tag || null === e.memoizedState) && (n || 5 !== e.tag && 27 !== e.tag) && p(e.child, n, t, a, r, s)) return !0;
          e = e.sibling;
        }
        return !1;
      }
      function d(e) {
        for (e = e.return; null !== e;) {
          if (3 === e.tag || 5 === e.tag || 27 === e.tag) return e;
          e = e.return;
        }
        return null;
      }
      function m(e) {
        var n = !1;
        for (e = e.return; null !== e && (4 === e.tag && (n = !0), 3 !== e.tag && 5 !== e.tag && 27 !== e.tag);) e = e.return;
        return n;
      }
      function g(e) {
        var n = [null, null],
          t = d(e);
        return null === t || h(n, e, t.child, {
          foundSelf: !1
        }), n;
      }
      function h(e, n, t, a) {
        for (; null !== t;) {
          if (t === n) a.foundSelf = !0;else if (5 === t.tag || 27 === t.tag || 6 === t.tag) {
            if (a.foundSelf) return e[1] = t, !0;
            e[0] = t;
          } else if ((22 !== t.tag || null === t.memoizedState) && h(e, n, t.child, a)) return !0;
          t = t.sibling;
        }
        return !1;
      }
      function b(e) {
        switch (e.tag) {
          case 5:
          case 27:
          case 6:
            return e.stateNode;
          case 3:
            return e.stateNode.containerInfo;
          default:
            throw Error(r(559));
        }
      }
      var f = null,
        y = null;
      function _(e, n, t) {
        return e === t || e === n && (f = e, !0);
      }
      function x(e, n, t) {
        return e === t ? (y = e, !1) : e === n && (null !== y && (f = e), !0);
      }
      function k(e) {
        if (null === e) return null;
        do {
          e = null === e ? null : e.return;
        } while (e && 5 !== e.tag && 27 !== e.tag && 3 !== e.tag);
        return e || null;
      }
      function w(e, n, t) {
        for (var a = 0, r = e; r; r = t(r)) a++;
        r = 0;
        for (var s = n; s; s = t(s)) r++;
        for (; 0 < a - r;) e = t(e), a--;
        for (; 0 < r - a;) n = t(n), r--;
        for (; a--;) {
          if (e === n || null !== n && e === n.alternate) return e;
          e = t(e), n = t(n);
        }
        return null;
      }
      var $ = Object.assign,
        v = Symbol.for("react.element"),
        j = Symbol.for("react.transitional.element"),
        C = Symbol.for("react.portal"),
        S = Symbol.for("react.fragment"),
        E = Symbol.for("react.strict_mode"),
        A = Symbol.for("react.profiler"),
        N = Symbol.for("react.consumer"),
        T = Symbol.for("react.context"),
        F = Symbol.for("react.forward_ref"),
        R = Symbol.for("react.suspense"),
        P = Symbol.for("react.suspense_list"),
        L = Symbol.for("react.memo"),
        I = Symbol.for("react.lazy");
      Symbol.for("react.scope");
      var O = Symbol.for("react.activity"),
        z = Symbol.for("react.legacy_hidden");
      Symbol.for("react.tracing_marker");
      var q = Symbol.for("react.memo_cache_sentinel"),
        M = Symbol.for("react.view_transition"),
        G = Symbol.for("react.recoverable"),
        D = Symbol.iterator;
      function B(e) {
        return null === e || "object" != typeof e ? null : "function" == typeof (e = D && e[D] || e["@@iterator"]) ? e : null;
      }
      var H = Symbol.for("react.client.reference");
      function U(e) {
        if (null == e) return null;
        if ("function" == typeof e) return e.$$typeof === H ? null : e.displayName || e.name || null;
        if ("string" == typeof e) return e;
        switch (e) {
          case S:
            return "Fragment";
          case A:
            return "Profiler";
          case E:
            return "StrictMode";
          case R:
            return "Suspense";
          case P:
            return "SuspenseList";
          case O:
            return "Activity";
          case M:
            return "ViewTransition";
        }
        if ("object" == typeof e) switch (e.$$typeof) {
          case C:
            return "Portal";
          case T:
            return e.displayName || "Context";
          case N:
            return (e._context.displayName || "Context") + ".Consumer";
          case F:
            var n = e.render;
            return (e = e.displayName) || (e = "" !== (e = n.displayName || n.name || "") ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
          case L:
            return null !== (n = e.displayName || null) ? n : U(e.type) || "Memo";
          case I:
            n = e._payload, e = e._init;
            try {
              return U(e(n));
            } catch (e) {}
        }
        return null;
      }
      var V = Array.isArray,
        W = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
        Q = a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
        Z = {
          pending: !1,
          data: null,
          method: null,
          action: null
        },
        X = [],
        K = -1;
      function Y(e) {
        return {
          current: e
        };
      }
      function J(e) {
        0 > K || (e.current = X[K], X[K] = null, K--);
      }
      function ee(e, n) {
        K++, X[K] = e.current, e.current = n;
      }
      var ne,
        te,
        ae = Y(null),
        re = Y(null),
        se = Y(null),
        ie = Y(null);
      function oe(e, n) {
        switch (ee(se, n), ee(re, e), ee(ae, null), n.nodeType) {
          case 9:
          case 11:
            e = (e = n.documentElement) && (e = e.namespaceURI) ? Pd(e) : 0;
            break;
          default:
            if (e = n.tagName, n = n.namespaceURI) e = Ld(n = Pd(n), e);else switch (e) {
              case "svg":
                e = 1;
                break;
              case "math":
                e = 2;
                break;
              default:
                e = 0;
            }
        }
        J(ae), ee(ae, e);
      }
      function le() {
        J(ae), J(re), J(se);
      }
      function ce(e) {
        var n = e.memoizedState;
        null !== n && (cg._currentValue = n.memoizedState, ee(ie, e));
        var t = Ld(n = ae.current, e.type);
        n !== t && (ee(re, e), ee(ae, t));
      }
      function ue(e) {
        re.current === e && (J(ae), J(re)), ie.current === e && (J(ie), cg._currentValue = Z);
      }
      function pe(e) {
        if (void 0 === ne) try {
          throw Error();
        } catch (e) {
          var n = e.stack.trim().match(/\n( *(at )?)/);
          ne = n && n[1] || "", te = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
        }
        return "\n" + ne + e + te;
      }
      var de = !1;
      function me(e, n) {
        if (!e || de) return "";
        de = !0;
        var t = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
          var a = {
            DetermineComponentFrameRoot: function () {
              try {
                if (n) {
                  var t = function () {
                    throw Error();
                  };
                  if (Object.defineProperty(t.prototype, "props", {
                    set: function () {
                      throw Error();
                    }
                  }), "object" == typeof Reflect && Reflect.construct) {
                    try {
                      Reflect.construct(t, []);
                    } catch (e) {
                      var a = e;
                    }
                    Reflect.construct(e, [], t);
                  } else {
                    try {
                      t.call();
                    } catch (e) {
                      a = e;
                    }
                    t = !1;
                    try {
                      var r = Object.getOwnPropertyDescriptor(e.prototype, "props");
                      Object.defineProperty(e.prototype, "props", {
                        configurable: !0,
                        set: function () {
                          throw Error();
                        }
                      }), t = !0, new e();
                    } finally {
                      t && (void 0 !== r ? Object.defineProperty(e.prototype, "props", r) : delete e.prototype.props);
                    }
                  }
                } else {
                  try {
                    throw Error();
                  } catch (e) {
                    a = e;
                  }
                  (t = e()) && "function" == typeof t.catch && t.catch((function () {}));
                }
              } catch (e) {
                if (e && a && "string" == typeof e.stack) return [e.stack, a.stack];
              }
              return [null, null];
            }
          };
          a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
          var r = Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot, "name");
          r && r.configurable && Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
            value: "DetermineComponentFrameRoot"
          });
          var s = a.DetermineComponentFrameRoot(),
            i = s[0],
            o = s[1];
          if (i && o) {
            var l = i.split("\n"),
              c = o.split("\n");
            for (r = a = 0; a < l.length && !l[a].includes("DetermineComponentFrameRoot");) a++;
            for (; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
            if (a === l.length || r === c.length) for (a = l.length - 1, r = c.length - 1; 1 <= a && 0 <= r && l[a] !== c[r];) r--;
            for (; 1 <= a && 0 <= r; a--, r--) if (l[a] !== c[r]) {
              if (1 !== a || 1 !== r) do {
                if (a--, 0 > --r || l[a] !== c[r]) {
                  var u = "\n" + l[a].replace(" at new ", " at ");
                  return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
                }
              } while (1 <= a && 0 <= r);
              break;
            }
          }
        } finally {
          de = !1, Error.prepareStackTrace = t;
        }
        return (t = e ? e.displayName || e.name : "") ? pe(t) : "";
      }
      function ge(e, n) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            return pe(e.type);
          case 16:
            return pe("Lazy");
          case 13:
            return e.child !== n && null !== n ? pe("Suspense Fallback") : pe("Suspense");
          case 19:
            return pe("SuspenseList");
          case 0:
          case 15:
            return me(e.type, !1);
          case 11:
            return me(e.type.render, !1);
          case 1:
            return me(e.type, !0);
          case 31:
            return pe("Activity");
          case 30:
            return pe("ViewTransition");
          default:
            return "";
        }
      }
      function he(e) {
        try {
          var n = "",
            t = null;
          do {
            n += ge(e, t), t = e, e = e.return;
          } while (e);
          return n;
        } catch (e) {
          return "\nError generating stack: " + e.message + "\n" + e.stack;
        }
      }
      var be = Object.prototype.hasOwnProperty,
        fe = n.unstable_scheduleCallback,
        ye = n.unstable_cancelCallback,
        _e = n.unstable_shouldYield,
        xe = n.unstable_requestPaint,
        ke = n.unstable_now,
        we = n.unstable_getCurrentPriorityLevel,
        $e = n.unstable_ImmediatePriority,
        ve = n.unstable_UserBlockingPriority,
        je = n.unstable_NormalPriority,
        Ce = n.unstable_LowPriority,
        Se = n.unstable_IdlePriority,
        Ee = n.log,
        Ae = n.unstable_setDisableYieldValue,
        Ne = null,
        Te = null;
      function Fe(e) {
        if ("function" == typeof Ee && Ae(e), Te && "function" == typeof Te.setStrictMode) try {
          Te.setStrictMode(Ne, e);
        } catch (e) {}
      }
      var Re = Math.clz32 ? Math.clz32 : function (e) {
          return 0 === (e >>>= 0) ? 32 : 31 - (Pe(e) / Le | 0) | 0;
        },
        Pe = Math.log,
        Le = Math.LN2;
      var Ie = 256,
        Oe = 262144,
        ze = 4194304;
      function qe(e) {
        var n = 42 & e;
        if (0 !== n) return n;
        switch (e & -e) {
          case 1:
            return 1;
          case 2:
            return 2;
          case 4:
            return 4;
          case 8:
            return 8;
          case 16:
            return 16;
          case 32:
            return 32;
          case 64:
            return 64;
          case 128:
            return 128;
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
            return e & -e;
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return 3932160 & e;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
            return 62914560 & e;
          case 67108864:
            return 67108864;
          case 134217728:
            return 134217728;
          case 268435456:
            return 268435456;
          case 536870912:
            return 536870912;
          case 1073741824:
            return 0;
          default:
            return e;
        }
      }
      function Me(e, n, t) {
        var a = e.pendingLanes;
        if (0 === a) return 0;
        var r = 0,
          s = e.suspendedLanes,
          i = e.pingedLanes;
        e = e.warmLanes;
        var o = 134217727 & a;
        return 0 !== o ? 0 !== (a = o & ~s) ? r = qe(a) : 0 !== (i &= o) ? r = qe(i) : t || 0 !== (t = o & ~e) && (r = qe(t)) : 0 !== (o = a & ~s) ? r = qe(o) : 0 !== i ? r = qe(i) : t || 0 !== (t = a & ~e) && (r = qe(t)), 0 === r ? 0 : 0 !== n && n !== r && !(n & s) && ((s = r & -r) >= (t = n & -n) || 32 === s && 4194048 & t) ? n : r;
      }
      function Ge(e, n) {
        return !(e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & n);
      }
      function De(e, n) {
        8 & n && (n |= 32 & n);
        var t = e.entangledLanes;
        if (0 !== t) for (e = e.entanglements, t &= n; 0 < t;) {
          var a = 31 - Re(t),
            r = 1 << a;
          n |= e[a], t &= ~r;
        }
        return n;
      }
      function Be(e, n) {
        switch (e) {
          case 1:
          case 2:
          case 4:
          case 8:
          case 64:
            return n + 250;
          case 16:
          case 32:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return n + 5e3;
          default:
            return -1;
        }
      }
      function He() {
        var e = ze;
        return !(62914560 & (ze <<= 1)) && (ze = 4194304), e;
      }
      function Ue(e) {
        for (var n = [], t = 0; 31 > t; t++) n.push(e);
        return n;
      }
      function Ve(e, n) {
        e.pendingLanes |= n, 268435456 !== n && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
      }
      function We(e, n, t) {
        e.pendingLanes |= n, e.suspendedLanes &= ~n;
        var a = 31 - Re(n);
        e.entangledLanes |= n, e.entanglements[a] = 1073741824 | e.entanglements[a] | 261930 & t;
      }
      function Qe(e, n) {
        var t = e.entangledLanes |= n;
        for (e = e.entanglements; t;) {
          var a = 31 - Re(t),
            r = 1 << a;
          r & n | e[a] & n && (e[a] |= n), t &= ~r;
        }
      }
      function Ze(e, n) {
        var t = n & -n;
        return (t = 42 & t ? 1 : Xe(t)) & (e.suspendedLanes | n) ? 0 : t;
      }
      function Xe(e) {
        switch (e) {
          case 2:
            e = 1;
            break;
          case 8:
            e = 4;
            break;
          case 32:
            e = 16;
            break;
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
            e = 128;
            break;
          case 268435456:
            e = 134217728;
            break;
          default:
            e = 0;
        }
        return e;
      }
      function Ke(e) {
        return 2 < (e &= -e) ? 8 < e ? 134217727 & e ? 32 : 268435456 : 8 : 2;
      }
      function Ye() {
        var e = Q.p;
        return 0 !== e ? e : void 0 === (e = window.event) ? 32 : jg(e.type);
      }
      function Je(e, n) {
        var t = Q.p;
        try {
          return Q.p = e, n();
        } finally {
          Q.p = t;
        }
      }
      var en = Math.random().toString(36).slice(2),
        nn = "__reactFiber$" + en,
        tn = "__reactProps$" + en,
        an = "__reactContainer$" + en,
        rn = "__reactEvents$" + en,
        sn = "__reactListeners$" + en,
        on = "__reactHandles$" + en,
        ln = "__reactResources$" + en,
        cn = "__reactMarker$" + en,
        un = "__reactLoad$" + en;
      function pn(e) {
        delete e[nn], delete e[tn], delete e[sn], delete e[on];
      }
      function dn(e) {
        var n;
        if (n = e[nn]) return n;
        for (var t = e.parentNode; t;) {
          if (n = t[an] || t[nn]) {
            if (t = n.alternate, null !== n.child || null !== t && null !== t.child) for (e = Am(e); null !== e;) {
              if (t = e[nn]) return t;
              e = Am(e);
            }
            return n;
          }
          t = (e = t).parentNode;
        }
        return null;
      }
      function mn(e) {
        if (e = e[nn] || e[an]) {
          var n = e.tag;
          if (5 === n || 6 === n || 13 === n || 31 === n || 26 === n || 27 === n || 3 === n) return e;
        }
        return null;
      }
      function gn(e) {
        var n = e.tag;
        if (5 === n || 26 === n || 27 === n || 6 === n) return e.stateNode;
        throw Error(r(33));
      }
      function hn(e) {
        var n = e[ln];
        return n || (n = e[ln] = {
          hoistableStyles: new Map(),
          hoistableScripts: new Map()
        }), n;
      }
      function bn(e) {
        e[cn] = !0;
      }
      function fn(e) {
        e[un] = void 0;
      }
      var yn = new Set(),
        _n = {};
      function xn(e, n) {
        kn(e, n), kn(e + "Capture", n);
      }
      function kn(e, n) {
        for (_n[e] = n, e = 0; e < n.length; e++) yn.add(n[e]);
      }
      var wn = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),
        $n = {},
        vn = {};
      var jn = !1;
      function Cn() {
        var e = jn;
        return jn = !1, e;
      }
      function Sn(e, n, t) {
        if (r = n, be.call(vn, r) || !be.call($n, r) && (wn.test(r) ? vn[r] = !0 : ($n[r] = !0, 0))) if (null === t) e.removeAttribute(n);else {
          switch (typeof t) {
            case "undefined":
            case "function":
            case "symbol":
              return void e.removeAttribute(n);
            case "boolean":
              var a = n.toLowerCase().slice(0, 5);
              if ("data-" !== a && "aria-" !== a) return void e.removeAttribute(n);
          }
          e.setAttribute(n, t);
        }
        var r;
      }
      function En(e, n, t) {
        if (null === t) e.removeAttribute(n);else {
          switch (typeof t) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
              return void e.removeAttribute(n);
          }
          e.setAttribute(n, t);
        }
      }
      function An(e, n, t, a) {
        if (null === a) e.removeAttribute(t);else {
          switch (typeof a) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
              return void e.removeAttribute(t);
          }
          e.setAttributeNS(n, t, a);
        }
      }
      function Nn(e) {
        switch (typeof e) {
          case "bigint":
          case "boolean":
          case "number":
          case "string":
          case "undefined":
          case "object":
            return e;
          default:
            return "";
        }
      }
      function Tn(e) {
        var n = e.type;
        return (e = e.nodeName) && "input" === e.toLowerCase() && ("checkbox" === n || "radio" === n);
      }
      function Fn(e) {
        if (!e._valueTracker) {
          var n = Tn(e) ? "checked" : "value";
          e._valueTracker = function (e, n, t) {
            var a = Object.getOwnPropertyDescriptor(e.constructor.prototype, n);
            if (!e.hasOwnProperty(n) && void 0 !== a && "function" == typeof a.get && "function" == typeof a.set) {
              var r = a.get,
                s = a.set;
              return Object.defineProperty(e, n, {
                configurable: !0,
                get: function () {
                  return r.call(this);
                },
                set: function (e) {
                  t = "" + e, s.call(this, e);
                }
              }), Object.defineProperty(e, n, {
                enumerable: a.enumerable
              }), {
                getValue: function () {
                  return t;
                },
                setValue: function (e) {
                  t = "" + e;
                },
                stopTracking: function () {
                  e._valueTracker = null, delete e[n];
                }
              };
            }
          }(e, n, "" + e[n]);
        }
      }
      function Rn(e) {
        if (!e) return !1;
        var n = e._valueTracker;
        if (!n) return !0;
        var t = n.getValue(),
          a = "";
        return e && (a = Tn(e) ? e.checked ? "true" : "false" : e.value), (e = a) !== t && (n.setValue(e), !0);
      }
      var Pn = /[\n"\\]/g;
      function Ln(e) {
        return e.replace(Pn, (function (e) {
          return "\\" + e.charCodeAt(0).toString(16) + " ";
        }));
      }
      function In(e, n, t, a, r, s, i, o) {
        e.name = "", null != i && "function" != typeof i && "symbol" != typeof i && "boolean" != typeof i ? e.type = i : e.removeAttribute("type"), null != n ? "number" === i ? (0 === n && "" === e.value || e.value != n) && (e.value = "" + Nn(n)) : e.value !== "" + Nn(n) && (e.value = "" + Nn(n)) : "submit" !== i && "reset" !== i || e.removeAttribute("value"), null != n ? "number" === i && e.value == n ? zn(e, Nn(e.value)) : zn(e, Nn(n)) : null != t ? zn(e, Nn(t)) : null != a && e.removeAttribute("value"), null == r && null != s && (e.defaultChecked = !!s), null != r && (e.checked = r && "function" != typeof r && "symbol" != typeof r), null != o && "function" != typeof o && "symbol" != typeof o && "boolean" != typeof o ? e.name = "" + Nn(o) : e.removeAttribute("name");
      }
      function On(e, n, t, a, r, s, i, o) {
        if (null != s && "function" != typeof s && "symbol" != typeof s && "boolean" != typeof s && (e.type = s), null != n || null != t) {
          if (("submit" === s || "reset" === s) && null == n) return void Fn(e);
          t = null != t ? "" + Nn(t) : "", n = null != n ? "" + Nn(n) : t, o || n === e.value || (e.value = n), e.defaultValue = n;
        }
        a = "function" != typeof (a = null != a ? a : r) && "symbol" != typeof a && !!a, e.checked = o ? e.checked : !!a, e.defaultChecked = !!a, null != i && "function" != typeof i && "symbol" != typeof i && "boolean" != typeof i && (e.name = i), Fn(e);
      }
      function zn(e, n) {
        e.defaultValue !== "" + n && (e.defaultValue = "" + n);
      }
      function qn(e, n, t, a) {
        if (e = e.options, n) {
          n = {};
          for (var r = 0; r < t.length; r++) n["$" + t[r]] = !0;
          for (t = 0; t < e.length; t++) r = n.hasOwnProperty("$" + e[t].value), e[t].selected !== r && (e[t].selected = r), r && a && (e[t].defaultSelected = !0);
        } else {
          for (t = "" + Nn(t), n = null, r = 0; r < e.length; r++) {
            if (e[r].value === t) return e[r].selected = !0, void (a && (e[r].defaultSelected = !0));
            null !== n || e[r].disabled || (n = e[r]);
          }
          null !== n && (n.selected = !0);
        }
      }
      function Mn(e, n, t) {
        null == n || ((n = "" + Nn(n)) !== e.value && (e.value = n), null != t) ? e.defaultValue = null != t ? "" + Nn(t) : "" : e.defaultValue !== n && (e.defaultValue = n);
      }
      function Gn(e, n, t, a) {
        if (null == n) {
          if (null != a) {
            if (null != t) throw Error(r(92));
            if (V(a)) {
              if (1 < a.length) throw Error(r(93));
              a = a[0];
            }
            t = a;
          }
          null == t && (t = ""), n = t;
        }
        t = Nn(n), e.defaultValue = t, (a = e.textContent) === t && "" !== a && null !== a && (e.value = a), Fn(e);
      }
      function Dn(e, n) {
        if (n) {
          var t = e.firstChild;
          if (t && t === e.lastChild && 3 === t.nodeType) return void (t.nodeValue = n);
        }
        e.textContent = n;
      }
      var Bn = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
      function Hn(e, n, t) {
        var a = 0 === n.indexOf("--");
        null == t || "boolean" == typeof t || "" === t ? a ? e.setProperty(n, "") : "float" === n ? e.cssFloat = "" : e[n] = "" : a ? e.setProperty(n, t) : "number" != typeof t || 0 === t || Bn.has(n) ? "float" === n ? e.cssFloat = t : e[n] = ("" + t).trim() : e[n] = t + "px";
      }
      function Un(e, n, t) {
        if (null != n && "object" != typeof n) throw Error(r(62));
        if (e = e.style, null != t) {
          for (var a in t) !t.hasOwnProperty(a) || null != n && n.hasOwnProperty(a) || (0 === a.indexOf("--") ? e.setProperty(a, "") : "float" === a ? e.cssFloat = "" : e[a] = "", jn = !0);
          for (var s in n) a = n[s], n.hasOwnProperty(s) && t[s] !== a && (Hn(e, s, a), jn = !0);
        } else for (var i in n) n.hasOwnProperty(i) && Hn(e, i, n[i]);
      }
      function Vn(e) {
        if (-1 === e.indexOf("-")) return !1;
        switch (e) {
          case "annotation-xml":
          case "color-profile":
          case "font-face":
          case "font-face-src":
          case "font-face-uri":
          case "font-face-format":
          case "font-face-name":
          case "missing-glyph":
            return !1;
          default:
            return !0;
        }
      }
      var Wn = new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["maskType", "mask-type"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]]),
        Qn = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
      function Zn(e) {
        return Qn.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
      }
      function Xn() {}
      var Kn = null;
      function Yn(e) {
        return (e = e.target || e.srcElement || window).correspondingUseElement && (e = e.correspondingUseElement), 3 === e.nodeType ? e.parentNode : e;
      }
      var Jn = null,
        et = null;
      function nt(e) {
        var n = mn(e);
        if (n && (e = n.stateNode)) {
          var t = e[tn] || null;
          e: switch (e = n.stateNode, n.type) {
            case "input":
              if (In(e, t.value, t.defaultValue, t.defaultValue, t.checked, t.defaultChecked, t.type, t.name), n = t.name, "radio" === t.type && null != n) {
                for (t = e; t.parentNode;) t = t.parentNode;
                for (t = t.querySelectorAll('input[name="' + Ln("" + n) + '"][type="radio"]'), n = 0; n < t.length; n++) {
                  var a = t[n];
                  if (a !== e && a.form === e.form) {
                    var s = a[tn] || null;
                    if (!s) throw Error(r(90));
                    In(a, s.value, s.defaultValue, s.defaultValue, s.checked, s.defaultChecked, s.type, s.name);
                  }
                }
                for (n = 0; n < t.length; n++) (a = t[n]).form === e.form && Rn(a);
              }
              break e;
            case "textarea":
              Mn(e, t.value, t.defaultValue);
              break e;
            case "select":
              null != (n = t.value) && qn(e, !!t.multiple, n, !1);
          }
        }
      }
      var tt = !1;
      function at(e, n, t) {
        if (tt) return e(n, t);
        tt = !0;
        try {
          return e(n);
        } finally {
          if (tt = !1, (null !== Jn || null !== et) && (gp(), Jn && (n = Jn, e = et, et = Jn = null, nt(n), e))) for (n = 0; n < e.length; n++) nt(e[n]);
        }
      }
      function rt(e, n) {
        var t = e.stateNode;
        if (null === t) return null;
        var a = t[tn] || null;
        if (null === a) return null;
        t = a[n];
        e: switch (n) {
          case "onClick":
          case "onClickCapture":
          case "onDoubleClick":
          case "onDoubleClickCapture":
          case "onMouseDown":
          case "onMouseDownCapture":
          case "onMouseMove":
          case "onMouseMoveCapture":
          case "onMouseUp":
          case "onMouseUpCapture":
          case "onMouseEnter":
            (a = !a.disabled) || (a = !("button" === (e = e.type) || "input" === e || "select" === e || "textarea" === e)), e = !a;
            break e;
          default:
            e = !1;
        }
        if (e) return null;
        if (t && "function" != typeof t) throw Error(r(231, n, typeof t));
        return t;
      }
      var st,
        it = !("undefined" == typeof window || void 0 === window.document || void 0 === window.document.createElement),
        ot = !1;
      if (it) try {
        st = {}, Object.defineProperty(st, "passive", {
          get: function () {
            ot = !0;
          }
        }), window.addEventListener("test", st, st), window.removeEventListener("test", st, st);
      } catch (e) {
        ot = !1;
      }
      var lt = null,
        ct = null,
        ut = null;