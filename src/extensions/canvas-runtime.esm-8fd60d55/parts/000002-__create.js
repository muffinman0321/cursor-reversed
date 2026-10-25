__create = Object.create,
  __defProp = Object.defineProperty,
  __getOwnPropDesc = Object.getOwnPropertyDescriptor,
  __getOwnPropNames = Object.getOwnPropertyNames,
  __getProtoOf = Object.getPrototypeOf,
  __hasOwnProp = Object.prototype.hasOwnProperty,
  __commonJS = (e, n) => function () {
    return n || (0, e[__getOwnPropNames(e)[0]])((n = {
      exports: {}
    }).exports, n), n.exports;
  },
  __export = (e, n) => {
    for (var t in n) __defProp(e, t, {
      get: n[t],
      enumerable: !0
    });
  },
  __copyProps = (e, n, t, a) => {
    if (n && "object" == typeof n || "function" == typeof n) for (let r of __getOwnPropNames(n)) __hasOwnProp.call(e, r) || r === t || __defProp(e, r, {
      get: () => n[r],
      enumerable: !(a = __getOwnPropDesc(n, r)) || a.enumerable
    });
    return e;
  },
  __toESM = (e, n, t) => (t = null != e ? __create(__getProtoOf(e)) : {}, __copyProps(!n && e && e.__esModule ? t : __defProp(t, "default", {
    value: e,
    enumerable: !0
  }), e)),
  require_react_production = __commonJS({
    "../../node_modules/.pnpm/react@19.3.0/node_modules/react/cjs/react.production.js"(e) {
      "use strict";

      var n = Symbol.for("react.transitional.element"),
        t = Symbol.for("react.portal"),
        a = Symbol.for("react.fragment"),
        r = Symbol.for("react.strict_mode"),
        s = Symbol.for("react.profiler"),
        i = Symbol.for("react.consumer"),
        o = Symbol.for("react.context"),
        l = Symbol.for("react.forward_ref"),
        c = Symbol.for("react.suspense"),
        u = Symbol.for("react.memo"),
        p = Symbol.for("react.lazy"),
        d = Symbol.for("react.activity"),
        m = Symbol.for("react.view_transition"),
        g = Symbol.iterator;
      var h = {
          isMounted: function () {
            return !1;
          },
          enqueueForceUpdate: function () {},
          enqueueReplaceState: function () {},
          enqueueSetState: function () {}
        },
        b = Object.assign,
        f = {};
      function y(e, n, t) {
        this.props = e, this.context = n, this.refs = f, this.updater = t || h;
      }
      function _() {}
      function x(e, n, t) {
        this.props = e, this.context = n, this.refs = f, this.updater = t || h;
      }
      y.prototype.isReactComponent = {}, y.prototype.setState = function (e, n) {
        if ("object" != typeof e && "function" != typeof e && null != e) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, e, n, "setState");
      }, y.prototype.forceUpdate = function (e) {
        this.updater.enqueueForceUpdate(this, e, "forceUpdate");
      }, _.prototype = y.prototype;
      var k = x.prototype = new _();
      k.constructor = x, b(k, y.prototype), k.isPureReactComponent = !0;
      var w = Array.isArray;
      function $() {}
      var v = {
          H: null,
          A: null,
          T: null,
          S: null
        },
        j = Object.prototype.hasOwnProperty;
      function C(e, t, a) {
        var r = a.ref;
        return {
          $$typeof: n,
          type: e,
          key: t,
          ref: void 0 !== r ? r : null,
          props: a
        };
      }
      function S(e) {
        return "object" == typeof e && null !== e && e.$$typeof === n;
      }
      var E = /\/+/g;
      function A(e, n) {
        return "object" == typeof e && null !== e && null != e.key ? (t = "" + e.key, a = {
          "=": "=0",
          ":": "=2"
        }, "$" + t.replace(/[=:]/g, (function (e) {
          return a[e];
        }))) : n.toString(36);
        var t, a;
      }
      function N(e, a, r, s, i) {
        var o = typeof e;
        "undefined" !== o && "boolean" !== o || (e = null);
        var l,
          c,
          u = !1;
        if (null === e) u = !0;else switch (o) {
          case "bigint":
          case "string":
          case "number":
            u = !0;
            break;
          case "object":
            switch (e.$$typeof) {
              case n:
              case t:
                u = !0;
                break;
              case p:
                return N((u = e._init)(e._payload), a, r, s, i);
            }
        }
        if (u) return i = i(e), u = "" === s ? "." + A(e, 0) : s, w(i) ? (r = "", null != u && (r = u.replace(E, "$&/") + "/"), N(i, a, r, "", (function (e) {
          return e;
        }))) : null != i && (S(i) && (l = i, c = r + (null == i.key || e && e.key === i.key ? "" : ("" + i.key).replace(E, "$&/") + "/") + u, i = C(l.type, c, l.props)), a.push(i)), 1;
        u = 0;
        var d,
          m = "" === s ? "." : s + ":";
        if (w(e)) for (var h = 0; h < e.length; h++) u += N(s = e[h], a, r, o = m + A(s, h), i);else if ("function" == typeof (h = null === (d = e) || "object" != typeof d ? null : "function" == typeof (d = g && d[g] || d["@@iterator"]) ? d : null)) for (e = h.call(e), h = 0; !(s = e.next()).done;) u += N(s = s.value, a, r, o = m + A(s, h++), i);else if ("object" === o) {
          if ("function" == typeof e.then) return N(function (e) {
            switch (e.status) {
              case "fulfilled":
                return e.value;
              case "rejected":
                throw e.reason;
              default:
                switch ("string" == typeof e.status ? e.then($, $) : (e.status = "pending", e.then((function (n) {
                  "pending" === e.status && (e.status = "fulfilled", e.value = n);
                }), (function (n) {
                  "pending" === e.status && (e.status = "rejected", e.reason = n);
                }))), e.status) {
                  case "fulfilled":
                    return e.value;
                  case "rejected":
                    throw e.reason;
                }
            }
            throw e;
          }(e), a, r, s, i);
          throw a = String(e), Error("Objects are not valid as a React child (found: " + ("[object Object]" === a ? "object with keys {" + Object.keys(e).join(", ") + "}" : a) + "). If you meant to render a collection of children, use an array instead.");
        }
        return u;
      }
      function T(e, n, t) {
        if (null == e) return e;
        var a = [],
          r = 0;
        return N(e, a, "", "", (function (e) {
          return n.call(t, e, r++);
        })), a;
      }
      function F(e) {
        if (-1 === e._status) {
          var n = (0, e._result)();
          n.then((function (t) {
            0 !== e._status && -1 !== e._status || (e._status = 1, e._result = t, void 0 === n.status && (n.status = "fulfilled", n.value = t));
          }), (function (t) {
            0 !== e._status && -1 !== e._status || (e._status = 2, e._result = t, void 0 === n.status && (n.status = "rejected", n.reason = t));
          })), -1 === e._status && (e._status = 0, e._result = n);
        }
        if (1 === e._status) return e._result.default;
        throw e._result;
      }
      var R = "function" == typeof reportError ? reportError : function (e) {
        if ("object" == typeof window && "function" == typeof window.ErrorEvent) {
          var n = new window.ErrorEvent("error", {
            bubbles: !0,
            cancelable: !0,
            message: "object" == typeof e && null !== e && "string" == typeof e.message ? String(e.message) : String(e),
            error: e
          });
          if (!window.dispatchEvent(n)) return;
        } else if ("object" == typeof process && "function" == typeof process.emit) return void process.emit("uncaughtException", e);
        console.error(e);
      };
      function P(e) {
        var n = v.T,
          t = {};
        t.types = null !== n ? n.types : null, v.T = t;
        try {
          var a = e(),
            r = v.S;
          null !== r && r(t, a), "object" == typeof a && null !== a && "function" == typeof a.then && a.then($, R);
        } catch (e) {
          R(e);
        } finally {
          null !== n && null !== t.types && (n.types = t.types), v.T = n;
        }
      }
      var L = {
        map: T,
        forEach: function (e, n, t) {
          T(e, (function () {
            n.apply(this, arguments);
          }), t);
        },
        count: function (e) {
          var n = 0;
          return T(e, (function () {
            n++;
          })), n;
        },
        toArray: function (e) {
          return T(e, (function (e) {
            return e;
          })) || [];
        },
        only: function (e) {
          if (!S(e)) throw Error("React.Children.only expected to receive a single React element child.");
          return e;
        }
      };
      e.Activity = d, e.Children = L, e.Component = y, e.Fragment = a, e.Profiler = s, e.PureComponent = x, e.StrictMode = r, e.Suspense = c, e.ViewTransition = m, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = v, e.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function (e) {
          return v.H.useMemoCache(e);
        }
      }, e.addTransitionType = function e(n) {
        var t = v.T;
        if (null !== t) {
          var a = t.types;
          null === a ? t.types = [n] : -1 === a.indexOf(n) && a.push(n);
        } else P(e.bind(null, n));
      }, e.cache = function (e) {
        return function () {
          return e.apply(null, arguments);
        };
      }, e.cacheSignal = function () {
        return null;
      }, e.cloneElement = function (e, n, t) {
        if (null == e) throw Error("The argument must be a React element, but you passed " + e + ".");
        var a = b({}, e.props),
          r = e.key;
        if (null != n) for (s in void 0 !== n.key && (r = "" + n.key), n) !j.call(n, s) || "key" === s || "__self" === s || "__source" === s || "ref" === s && void 0 === n.ref || (a[s] = n[s]);
        var s = arguments.length - 2;
        if (1 === s) a.children = t;else if (1 < s) {
          for (var i = Array(s), o = 0; o < s; o++) i[o] = arguments[o + 2];
          a.children = i;
        }
        return C(e.type, r, a);
      }, e.createContext = function (e) {
        return (e = {
          $$typeof: o,
          _currentValue: e,
          _currentValue2: e,
          _threadCount: 0,
          Provider: null,
          Consumer: null
        }).Provider = e, e.Consumer = {
          $$typeof: i,
          _context: e
        }, e;
      }, e.createElement = function (e, n, t) {
        var a,
          r = {},
          s = null;
        if (null != n) for (a in void 0 !== n.key && (s = "" + n.key), n) j.call(n, a) && "key" !== a && "__self" !== a && "__source" !== a && (r[a] = n[a]);
        var i = arguments.length - 2;
        if (1 === i) r.children = t;else if (1 < i) {
          for (var o = Array(i), l = 0; l < i; l++) o[l] = arguments[l + 2];
          r.children = o;
        }
        if (e && e.defaultProps) for (a in i = e.defaultProps) void 0 === r[a] && (r[a] = i[a]);
        return C(e, s, r);
      }, e.createRef = function () {
        return {
          current: null
        };
      }, e.forwardRef = function (e) {
        return {
          $$typeof: l,
          render: e
        };
      }, e.isValidElement = S, e.lazy = function (e) {
        return {
          $$typeof: p,
          _payload: {
            _status: -1,
            _result: e
          },
          _init: F
        };
      }, e.memo = function (e, n) {
        return {
          $$typeof: u,
          type: e,
          compare: void 0 === n ? null : n
        };
      }, e.startTransition = P, e.unstable_useCacheRefresh = function () {
        return v.H.useCacheRefresh();
      }, e.use = function (e) {
        return v.H.use(e);
      }, e.useActionState = function (e, n, t) {
        return v.H.useActionState(e, n, t);
      }, e.useCallback = function (e, n) {
        return v.H.useCallback(e, n);
      }, e.useContext = function (e) {
        return v.H.useContext(e);
      }, e.useDebugValue = function () {}, e.useDeferredValue = function (e, n) {
        return v.H.useDeferredValue(e, n);
      }, e.useEffect = function (e, n) {
        return v.H.useEffect(e, n);
      }, e.useEffectEvent = function (e) {
        return v.H.useEffectEvent(e);
      }, e.useId = function () {
        return v.H.useId();
      }, e.useImperativeHandle = function (e, n, t) {
        return v.H.useImperativeHandle(e, n, t);
      }, e.useInsertionEffect = function (e, n) {
        return v.H.useInsertionEffect(e, n);
      }, e.useLayoutEffect = function (e, n) {
        return v.H.useLayoutEffect(e, n);
      }, e.useMemo = function (e, n) {
        return v.H.useMemo(e, n);
      }, e.useOptimistic = function (e, n) {
        return v.H.useOptimistic(e, n);
      }, e.useReducer = function (e, n, t) {
        return v.H.useReducer(e, n, t);
      }, e.useRef = function (e) {
        return v.H.useRef(e);
      }, e.useState = function (e) {
        return v.H.useState(e);
      }, e.useSyncExternalStore = function (e, n, t) {
        return v.H.useSyncExternalStore(e, n, t);
      }, e.useTransition = function () {
        return v.H.useTransition();
      }, e.version = "19.3.0";
    }
  }),
  require_react = __commonJS({
    "../../node_modules/.pnpm/react@19.3.0/node_modules/react/index.js"(e, n) {
      "use strict";

      n.exports = require_react_production();
    }
  }),
  require_react_jsx_runtime_production = __commonJS({
    "../../node_modules/.pnpm/react@19.3.0/node_modules/react/cjs/react-jsx-runtime.production.js"(e) {
      "use strict";

      var n = Symbol.for("react.transitional.element"),
        t = Symbol.for("react.fragment");
      function a(e, t, a) {
        var r = null;
        if (void 0 !== a && (r = "" + a), void 0 !== t.key && (r = "" + t.key), "key" in t) for (var s in a = {}, t) "key" !== s && (a[s] = t[s]);else a = t;
        return t = a.ref, {
          $$typeof: n,
          type: e,
          key: r,
          ref: void 0 !== t ? t : null,
          props: a
        };
      }
      e.Fragment = t, e.jsx = a, e.jsxs = a;
    }
  }),
  require_jsx_runtime = __commonJS({
    "../../node_modules/.pnpm/react@19.3.0/node_modules/react/jsx-runtime.js"(e, n) {
      "use strict";

      n.exports = require_react_jsx_runtime_production();
    }
  }),
  require_scheduler_production = __commonJS({
    "../../node_modules/.pnpm/scheduler@0.28.0/node_modules/scheduler/cjs/scheduler.production.js"(e) {
      "use strict";

      function n(e, n) {
        var t = e.length;
        e.push(n);
        e: for (; 0 < t;) {
          var a = t - 1 >>> 1,
            s = e[a];
          if (!(0 < r(s, n))) break e;
          e[a] = n, e[t] = s, t = a;
        }
      }
      function t(e) {
        return 0 === e.length ? null : e[0];
      }
      function a(e) {
        if (0 === e.length) return null;
        var n = e[0],
          t = e.pop();
        if (t !== n) {
          e[0] = t;
          e: for (var a = 0, s = e.length, i = s >>> 1; a < i;) {
            var o = 2 * (a + 1) - 1,
              l = e[o],
              c = o + 1,
              u = e[c];
            if (0 > r(l, t)) c < s && 0 > r(u, l) ? (e[a] = u, e[c] = t, a = c) : (e[a] = l, e[o] = t, a = o);else {
              if (!(c < s && 0 > r(u, t))) break e;
              e[a] = u, e[c] = t, a = c;
            }
          }
        }
        return n;
      }
      function r(e, n) {
        var t = e.sortIndex - n.sortIndex;
        return 0 !== t ? t : e.id - n.id;
      }
      var s, i, o;
      e.unstable_now = void 0, "object" == typeof performance && "function" == typeof performance.now ? (s = performance, e.unstable_now = function () {
        return s.now();
      }) : (i = Date, o = i.now(), e.unstable_now = function () {
        return i.now() - o;
      });
      var l = [],
        c = [],
        u = 1,
        p = null,
        d = 3,
        m = !1,
        g = !1,
        h = !1,
        b = !1,
        f = "function" == typeof setTimeout ? setTimeout : null,
        y = "function" == typeof clearTimeout ? clearTimeout : null,
        _ = "undefined" != typeof setImmediate ? setImmediate : null;
      function x(e) {
        for (var r = t(c); null !== r;) {
          if (null === r.callback) a(c);else {
            if (!(r.startTime <= e)) break;
            a(c), r.sortIndex = r.expirationTime, n(l, r);
          }
          r = t(c);
        }
      }
      function k(e) {
        if (h = !1, x(e), !g) if (null !== t(l)) g = !0, j || (j = !0, w());else {
          var n = t(c);
          null !== n && T(k, n.startTime - e);
        }
      }
      var w,
        $,
        v,
        j = !1,
        C = -1,
        S = 5,
        E = -1;
      function A() {
        return !!b || !(e.unstable_now() - E < S);
      }
      function N() {
        if (b = !1, j) {
          var n = e.unstable_now();
          E = n;
          var r = !0;
          try {
            e: {
              g = !1, h && (h = !1, y(C), C = -1), m = !0;
              var s = d;
              try {
                n: {
                  for (x(n), p = t(l); null !== p && !(p.expirationTime > n && A());) {
                    var i = p.callback;
                    if ("function" == typeof i) {
                      p.callback = null, d = p.priorityLevel;
                      var o = i(p.expirationTime <= n);
                      if (n = e.unstable_now(), "function" == typeof o) {
                        p.callback = o, x(n), r = !0;
                        break n;
                      }
                      p === t(l) && a(l), x(n);
                    } else a(l);
                    p = t(l);
                  }
                  if (null !== p) r = !0;else {
                    var u = t(c);
                    null !== u && T(k, u.startTime - n), r = !1;
                  }
                }
                break e;
              } finally {
                p = null, d = s, m = !1;
              }
              r = void 0;
            }
          } finally {
            r ? w() : j = !1;
          }
        }
      }
      function T(n, t) {
        C = f((function () {
          n(e.unstable_now());
        }), t);
      }
      "function" == typeof _ ? w = function () {
        _(N);
      } : "undefined" != typeof MessageChannel ? ($ = new MessageChannel(), v = $.port2, $.port1.onmessage = N, w = function () {
        v.postMessage(null);
      }) : w = function () {
        f(N, 0);
      }, e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function (e) {
        e.callback = null;
      }, e.unstable_forceFrameRate = function (e) {
        0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : S = 0 < e ? Math.floor(1e3 / e) : 5;
      }, e.unstable_getCurrentPriorityLevel = function () {
        return d;
      }, e.unstable_next = function (e) {
        switch (d) {
          case 1:
          case 2:
          case 3:
            var n = 3;
            break;
          default:
            n = d;
        }
        var t = d;
        d = n;
        try {
          return e();
        } finally {
          d = t;
        }
      }, e.unstable_requestPaint = function () {
        b = !0;
      }, e.unstable_runWithPriority = function (e, n) {
        switch (e) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            e = 3;
        }
        var t = d;
        d = e;
        try {
          return n();
        } finally {
          d = t;
        }
      }, e.unstable_scheduleCallback = function (a, r, s) {
        var i = e.unstable_now();
        switch ("object" == typeof s && null !== s ? s = "number" == typeof (s = s.delay) && 0 < s ? i + s : i : s = i, a) {
          case 1:
            var o = -1;
            break;
          case 2:
            o = 250;
            break;
          case 5:
            o = 1073741823;
            break;
          case 4:
            o = 1e4;
            break;
          default:
            o = 5e3;
        }
        return a = {
          id: u++,
          callback: r,
          priorityLevel: a,
          startTime: s,
          expirationTime: o = s + o,
          sortIndex: -1
        }, s > i ? (a.sortIndex = s, n(c, a), null === t(l) && a === t(c) && (h ? (y(C), C = -1) : h = !0, T(k, s - i))) : (a.sortIndex = o, n(l, a), g || m || (g = !0, j || (j = !0, w()))), a;
      }, e.unstable_shouldYield = A, e.unstable_wrapCallback = function (e) {
        var n = d;
        return function () {
          var t = d;
          d = n;
          try {
            return e.apply(this, arguments);
          } finally {
            d = t;
          }
        };
      };
    }
  }),
  require_scheduler = __commonJS({
    "../../node_modules/.pnpm/scheduler@0.28.0/node_modules/scheduler/index.js"(e, n) {
      "use strict";

      n.exports = require_scheduler_production();
    }
  }),
  require_react_dom_production = __commonJS({
    "../../node_modules/.pnpm/react-dom@19.3.0_react@19.3.0/node_modules/react-dom/cjs/react-dom.production.js"(e) {
      "use strict";

      var n = require_react();
      function t(e) {
        var n = "https://react.dev/errors/" + e;
        if (1 < arguments.length) {
          n += "?args[]=" + encodeURIComponent(arguments[1]);
          for (var t = 2; t < arguments.length; t++) n += "&args[]=" + encodeURIComponent(arguments[t]);
        }
        return "Minified React error #" + e + "; visit " + n + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
      }
      function a() {}
      var r = {
          d: {
            f: a,
            r: function () {
              throw Error(t(522));
            },
            D: a,
            C: a,
            L: a,
            m: a,
            X: a,
            S: a,
            M: a
          },
          p: 0,
          findDOMNode: null
        },
        s = Symbol.for("react.portal"),
        i = Symbol.for("react.recoverable"),
        o = Symbol.for("react.optimistic_key");
      var l = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
      function c(e, n) {
        return "font" === e ? "" : "string" == typeof n ? "use-credentials" === n ? n : "" : void 0;
      }
      e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, e.browser = function (e) {
        return {
          $$typeof: i,
          _reason: e
        };
      }, e.createPortal = function (e, n) {
        var a = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
        if (!n || 1 !== n.nodeType && 9 !== n.nodeType && 11 !== n.nodeType) throw Error(t(299));
        return function (e, n, t) {
          var a = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
          return {
            $$typeof: s,
            key: null == a ? null : a === o ? o : "" + a,
            children: e,
            containerInfo: n,
            implementation: t
          };
        }(e, n, null, a);
      }, e.flushSync = function (e) {
        var n = l.T,
          t = r.p;
        try {
          if (l.T = null, r.p = 2, e) return e();
        } finally {
          l.T = n, r.p = t, r.d.f();
        }
      }, e.preconnect = function (e, n) {
        "string" == typeof e && (n ? n = "string" == typeof (n = n.crossOrigin) ? "use-credentials" === n ? n : "" : void 0 : n = null, r.d.C(e, n));
      }, e.prefetchDNS = function (e) {
        "string" == typeof e && r.d.D(e);
      }, e.preinit = function (e, n) {
        if ("string" == typeof e && n && "string" == typeof n.as) {
          var t = n.as,
            a = c(t, n.crossOrigin),
            s = "string" == typeof n.integrity ? n.integrity : void 0,
            i = "string" == typeof n.fetchPriority ? n.fetchPriority : void 0;
          "style" === t ? r.d.S(e, "string" == typeof n.precedence ? n.precedence : void 0, {
            crossOrigin: a,
            integrity: s,
            fetchPriority: i
          }) : "script" === t && r.d.X(e, {
            crossOrigin: a,
            integrity: s,
            fetchPriority: i,
            nonce: "string" == typeof n.nonce ? n.nonce : void 0
          });
        }
      }, e.preinitModule = function (e, n) {
        if ("string" == typeof e) if ("object" == typeof n && null !== n) {
          if (null == n.as || "script" === n.as) {
            var t = c(n.as, n.crossOrigin);
            r.d.M(e, {
              crossOrigin: t,
              integrity: "string" == typeof n.integrity ? n.integrity : void 0,
              nonce: "string" == typeof n.nonce ? n.nonce : void 0,
              fetchPriority: "string" == typeof n.fetchPriority ? n.fetchPriority : void 0
            });
          }
        } else null == n && r.d.M(e);
      }, e.preload = function (e, n) {
        if ("string" == typeof e && "object" == typeof n && null !== n && "string" == typeof n.as) {
          var t = n.as,
            a = c(t, n.crossOrigin);
          r.d.L(e, t, {
            crossOrigin: a,
            integrity: "string" == typeof n.integrity ? n.integrity : void 0,
            nonce: "string" == typeof n.nonce ? n.nonce : void 0,
            type: "string" == typeof n.type ? n.type : void 0,
            fetchPriority: "string" == typeof n.fetchPriority ? n.fetchPriority : void 0,
            referrerPolicy: "string" == typeof n.referrerPolicy ? n.referrerPolicy : void 0,
            imageSrcSet: "string" == typeof n.imageSrcSet ? n.imageSrcSet : void 0,
            imageSizes: "string" == typeof n.imageSizes ? n.imageSizes : void 0,
            media: "string" == typeof n.media ? n.media : void 0
          });
        }
      }, e.preloadModule = function (e, n) {
        if ("string" == typeof e) if (n) {
          var t = c(n.as, n.crossOrigin);
          r.d.m(e, {
            as: "string" == typeof n.as && "script" !== n.as ? n.as : void 0,
            crossOrigin: t,
            integrity: "string" == typeof n.integrity ? n.integrity : void 0,
            nonce: "string" == typeof n.nonce ? n.nonce : void 0,
            fetchPriority: "string" == typeof n.fetchPriority ? n.fetchPriority : void 0
          });
        } else r.d.m(e);
      }, e.requestFormReset = function (e) {
        r.d.r(e);
      }, e.unstable_batchedUpdates = function (e, n) {
        return e(n);
      }, e.useFormState = function (e, n, t) {
        return l.H.useFormState(e, n, t);
      }, e.useFormStatus = function () {
        return l.H.useHostTransitionStatus();
      }, e.version = "19.3.0";
    }
  }),
  require_react_dom = __commonJS({
    "../../node_modules/.pnpm/react-dom@19.3.0_react@19.3.0/node_modules/react-dom/index.js"(e, n) {
      "use strict";

      !function e() {
        if ("undefined" != typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" == typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE) try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
        } catch (e) {
          console.error(e);
        }
      }(), n.exports = require_react_dom_production();
    }
  })