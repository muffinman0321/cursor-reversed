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
        i = Symbol.for("react.profiler"),
        s = Symbol.for("react.consumer"),
        o = Symbol.for("react.context"),
        l = Symbol.for("react.forward_ref"),
        c = Symbol.for("react.suspense"),
        u = Symbol.for("react.memo"),
        m = Symbol.for("react.lazy"),
        d = Symbol.for("react.activity"),
        p = Symbol.for("react.view_transition"),
        b = Symbol.iterator;
      var g = {
          isMounted: function () {
            return !1;
          },
          enqueueForceUpdate: function () {},
          enqueueReplaceState: function () {},
          enqueueSetState: function () {}
        },
        h = Object.assign,
        f = {};
      function _(e, n, t) {
        this.props = e, this.context = n, this.refs = f, this.updater = t || g;
      }
      function y() {}
      function x(e, n, t) {
        this.props = e, this.context = n, this.refs = f, this.updater = t || g;
      }
      _.prototype.isReactComponent = {}, _.prototype.setState = function (e, n) {
        if ("object" != typeof e && "function" != typeof e && null != e) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, e, n, "setState");
      }, _.prototype.forceUpdate = function (e) {
        this.updater.enqueueForceUpdate(this, e, "forceUpdate");
      }, y.prototype = _.prototype;
      var k = x.prototype = new y();
      k.constructor = x, h(k, _.prototype), k.isPureReactComponent = !0;
      var $ = Array.isArray;
      function w() {}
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
      function E(e) {
        return "object" == typeof e && null !== e && e.$$typeof === n;
      }
      var S = /\/+/g;
      function A(e, n) {
        return "object" == typeof e && null !== e && null != e.key ? (t = "" + e.key, a = {
          "=": "=0",
          ":": "=2"
        }, "$" + t.replace(/[=:]/g, (function (e) {
          return a[e];
        }))) : n.toString(36);
        var t, a;
      }
      function N(e, a, r, i, s) {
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
              case m:
                return N((u = e._init)(e._payload), a, r, i, s);
            }
        }
        if (u) return s = s(e), u = "" === i ? "." + A(e, 0) : i, $(s) ? (r = "", null != u && (r = u.replace(S, "$&/") + "/"), N(s, a, r, "", (function (e) {
          return e;
        }))) : null != s && (E(s) && (l = s, c = r + (null == s.key || e && e.key === s.key ? "" : ("" + s.key).replace(S, "$&/") + "/") + u, s = C(l.type, c, l.props)), a.push(s)), 1;
        u = 0;
        var d,
          p = "" === i ? "." : i + ":";
        if ($(e)) for (var g = 0; g < e.length; g++) u += N(i = e[g], a, r, o = p + A(i, g), s);else if ("function" == typeof (g = null === (d = e) || "object" != typeof d ? null : "function" == typeof (d = b && d[b] || d["@@iterator"]) ? d : null)) for (e = g.call(e), g = 0; !(i = e.next()).done;) u += N(i = i.value, a, r, o = p + A(i, g++), s);else if ("object" === o) {
          if ("function" == typeof e.then) return N(function (e) {
            switch (e.status) {
              case "fulfilled":
                return e.value;
              case "rejected":
                throw e.reason;
              default:
                switch ("string" == typeof e.status ? e.then(w, w) : (e.status = "pending", e.then((function (n) {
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
          }(e), a, r, i, s);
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
      function P(e) {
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
      var L = "function" == typeof reportError ? reportError : function (e) {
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
      function I(e) {
        var n = v.T,
          t = {};
        t.types = null !== n ? n.types : null, v.T = t;
        try {
          var a = e(),
            r = v.S;
          null !== r && r(t, a), "object" == typeof a && null !== a && "function" == typeof a.then && a.then(w, L);
        } catch (e) {
          L(e);
        } finally {
          null !== n && null !== t.types && (n.types = t.types), v.T = n;
        }
      }
      var R = {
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
          if (!E(e)) throw Error("React.Children.only expected to receive a single React element child.");
          return e;
        }
      };
      e.Activity = d, e.Children = R, e.Component = _, e.Fragment = a, e.Profiler = i, e.PureComponent = x, e.StrictMode = r, e.Suspense = c, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = v, e.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function (e) {
          return v.H.useMemoCache(e);
        }
      }, e.addTransitionType = function e(n) {
        var t = v.T;
        if (null !== t) {
          var a = t.types;
          null === a ? t.types = [n] : -1 === a.indexOf(n) && a.push(n);
        } else I(e.bind(null, n));
      }, e.cache = function (e) {
        return function () {
          return e.apply(null, arguments);
        };
      }, e.cacheSignal = function () {
        return null;
      }, e.cloneElement = function (e, n, t) {
        if (null == e) throw Error("The argument must be a React element, but you passed " + e + ".");
        var a = h({}, e.props),
          r = e.key;
        if (null != n) for (i in void 0 !== n.key && (r = "" + n.key), n) !j.call(n, i) || "key" === i || "__self" === i || "__source" === i || "ref" === i && void 0 === n.ref || (a[i] = n[i]);
        var i = arguments.length - 2;
        if (1 === i) a.children = t;else if (1 < i) {
          for (var s = Array(i), o = 0; o < i; o++) s[o] = arguments[o + 2];
          a.children = s;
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
          $$typeof: s,
          _context: e
        }, e;
      }, e.createElement = function (e, n, t) {
        var a,
          r = {},
          i = null;
        if (null != n) for (a in void 0 !== n.key && (i = "" + n.key), n) j.call(n, a) && "key" !== a && "__self" !== a && "__source" !== a && (r[a] = n[a]);
        var s = arguments.length - 2;
        if (1 === s) r.children = t;else if (1 < s) {
          for (var o = Array(s), l = 0; l < s; l++) o[l] = arguments[l + 2];
          r.children = o;
        }
        if (e && e.defaultProps) for (a in s = e.defaultProps) void 0 === r[a] && (r[a] = s[a]);
        return C(e, i, r);
      }, e.createRef = function () {
        return {
          current: null
        };
      }, e.forwardRef = function (e) {
        return {
          $$typeof: l,
          render: e
        };
      }, e.isValidElement = E, e.lazy = function (e) {
        return {
          $$typeof: m,
          _payload: {
            _status: -1,
            _result: e
          },
          _init: P
        };
      }, e.memo = function (e, n) {
        return {
          $$typeof: u,
          type: e,
          compare: void 0 === n ? null : n
        };
      }, e.startTransition = I, e.unstable_useCacheRefresh = function () {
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
        if (void 0 !== a && (r = "" + a), void 0 !== t.key && (r = "" + t.key), "key" in t) for (var i in a = {}, t) "key" !== i && (a[i] = t[i]);else a = t;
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
            i = e[a];
          if (!(0 < r(i, n))) break e;
          e[a] = n, e[t] = i, t = a;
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
          e: for (var a = 0, i = e.length, s = i >>> 1; a < s;) {
            var o = 2 * (a + 1) - 1,
              l = e[o],
              c = o + 1,
              u = e[c];
            if (0 > r(l, t)) c < i && 0 > r(u, l) ? (e[a] = u, e[c] = t, a = c) : (e[a] = l, e[o] = t, a = o);else {
              if (!(c < i && 0 > r(u, t))) break e;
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
      var i, s, o;
      e.unstable_now = void 0, "object" == typeof performance && "function" == typeof performance.now ? (i = performance, e.unstable_now = function () {
        return i.now();
      }) : (s = Date, o = s.now(), e.unstable_now = function () {
        return s.now() - o;
      });
      var l = [],
        c = [],
        u = 1,
        m = null,
        d = 3,
        p = !1,
        b = !1,
        g = !1,
        h = !1,
        f = "function" == typeof setTimeout ? setTimeout : null,
        _ = "function" == typeof clearTimeout ? clearTimeout : null,
        y = "undefined" != typeof setImmediate ? setImmediate : null;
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
        if (g = !1, x(e), !b) if (null !== t(l)) b = !0, j || (j = !0, $());else {
          var n = t(c);
          null !== n && T(k, n.startTime - e);
        }
      }
      var $,
        w,
        v,
        j = !1,
        C = -1,
        E = 5,
        S = -1;
      function A() {
        return !!h || !(e.unstable_now() - S < E);
      }
      function N() {
        if (h = !1, j) {
          var n = e.unstable_now();
          S = n;
          var r = !0;
          try {
            e: {
              b = !1, g && (g = !1, _(C), C = -1), p = !0;
              var i = d;
              try {
                n: {
                  for (x(n), m = t(l); null !== m && !(m.expirationTime > n && A());) {
                    var s = m.callback;
                    if ("function" == typeof s) {
                      m.callback = null, d = m.priorityLevel;
                      var o = s(m.expirationTime <= n);
                      if (n = e.unstable_now(), "function" == typeof o) {
                        m.callback = o, x(n), r = !0;
                        break n;
                      }
                      m === t(l) && a(l), x(n);
                    } else a(l);
                    m = t(l);
                  }
                  if (null !== m) r = !0;else {
                    var u = t(c);
                    null !== u && T(k, u.startTime - n), r = !1;
                  }
                }
                break e;
              } finally {
                m = null, d = i, p = !1;
              }
              r = void 0;
            }
          } finally {
            r ? $() : j = !1;
          }
        }
      }
      function T(n, t) {
        C = f((function () {
          n(e.unstable_now());
        }), t);
      }
      "function" == typeof y ? $ = function () {
        y(N);
      } : "undefined" != typeof MessageChannel ? (w = new MessageChannel(), v = w.port2, w.port1.onmessage = N, $ = function () {
        v.postMessage(null);
      }) : $ = function () {
        f(N, 0);
      }, e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function (e) {
        e.callback = null;
      }, e.unstable_forceFrameRate = function (e) {
        0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : E = 0 < e ? Math.floor(1e3 / e) : 5;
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
        h = !0;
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
      }, e.unstable_scheduleCallback = function (a, r, i) {
        var s = e.unstable_now();
        switch ("object" == typeof i && null !== i ? i = "number" == typeof (i = i.delay) && 0 < i ? s + i : s : i = s, a) {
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
          startTime: i,
          expirationTime: o = i + o,
          sortIndex: -1
        }, i > s ? (a.sortIndex = i, n(c, a), null === t(l) && a === t(c) && (g ? (_(C), C = -1) : g = !0, T(k, i - s))) : (a.sortIndex = o, n(l, a), b || p || (b = !0, j || (j = !0, $()))), a;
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
        i = Symbol.for("react.portal"),
        s = Symbol.for("react.recoverable"),
        o = Symbol.for("react.optimistic_key");
      var l = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
      function c(e, n) {
        return "font" === e ? "" : "string" == typeof n ? "use-credentials" === n ? n : "" : void 0;
      }
      e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, e.browser = function (e) {
        return {
          $$typeof: s,
          _reason: e
        };
      }, e.createPortal = function (e, n) {
        var a = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
        if (!n || 1 !== n.nodeType && 9 !== n.nodeType && 11 !== n.nodeType) throw Error(t(299));
        return function (e, n, t) {
          var a = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
          return {
            $$typeof: i,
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
            i = "string" == typeof n.integrity ? n.integrity : void 0,
            s = "string" == typeof n.fetchPriority ? n.fetchPriority : void 0;
          "style" === t ? r.d.S(e, "string" == typeof n.precedence ? n.precedence : void 0, {
            crossOrigin: a,
            integrity: i,
            fetchPriority: s
          }) : "script" === t && r.d.X(e, {
            crossOrigin: a,
            integrity: i,
            fetchPriority: s,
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