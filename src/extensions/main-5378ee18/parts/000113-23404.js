23404(e, t) {
      var r, n, o, s, i, a, l, c, u, d, p, h, m, f, g, y, v, w, b, _, S, x, k, T, E, C, I, A, P, M, R, O, D;
      !function () {
        var N = "object" == typeof global ? global : "object" == typeof self ? self : "object" == typeof this ? this : {};
        function F(e, t) {
          return e !== N && ("function" == typeof Object.create ? Object.defineProperty(e, "__esModule", {
            value: !0
          }) : e.__esModule = !0), function (r, n) {
            return e[r] = t ? t(r, n) : n;
          };
        }
        r = function (e) {
          !function (e) {
            var t = Object.setPrototypeOf || {
              __proto__: []
            } instanceof Array && function (e, t) {
              e.__proto__ = t;
            } || function (e, t) {
              for (var r in t) Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r]);
            };
            n = function (e, r) {
              if ("function" != typeof r && null !== r) throw new TypeError("Class extends value " + String(r) + " is not a constructor or null");
              function n() {
                this.constructor = e;
              }
              t(e, r), e.prototype = null === r ? Object.create(r) : (n.prototype = r.prototype, new n());
            }, o = Object.assign || function (e) {
              for (var t, r = 1, n = arguments.length; r < n; r++) for (var o in t = arguments[r]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
              return e;
            }, s = function (e, t) {
              var r = {};
              for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (r[n] = e[n]);
              if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                var o = 0;
                for (n = Object.getOwnPropertySymbols(e); o < n.length; o++) t.indexOf(n[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (r[n[o]] = e[n[o]]);
              }
              return r;
            }, i = function (e, t, r, n) {
              var o,
                s = arguments.length,
                i = s < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, r) : n;
              if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) i = Reflect.decorate(e, t, r, n);else for (var a = e.length - 1; a >= 0; a--) (o = e[a]) && (i = (s < 3 ? o(i) : s > 3 ? o(t, r, i) : o(t, r)) || i);
              return s > 3 && i && Object.defineProperty(t, r, i), i;
            }, a = function (e, t) {
              return function (r, n) {
                t(r, n, e);
              };
            }, l = function (e, t, r, n, o, s) {
              function i(e) {
                if (void 0 !== e && "function" != typeof e) throw new TypeError("Function expected");
                return e;
              }
              for (var a, l = n.kind, c = "getter" === l ? "get" : "setter" === l ? "set" : "value", u = !t && e ? n.static ? e : e.prototype : null, d = t || (u ? Object.getOwnPropertyDescriptor(u, n.name) : {}), p = !1, h = r.length - 1; h >= 0; h--) {
                var m = {};
                for (var f in n) m[f] = "access" === f ? {} : n[f];
                for (var f in n.access) m.access[f] = n.access[f];
                m.addInitializer = function (e) {
                  if (p) throw new TypeError("Cannot add initializers after decoration has completed");
                  s.push(i(e || null));
                };
                var g = (0, r[h])("accessor" === l ? {
                  get: d.get,
                  set: d.set
                } : d[c], m);
                if ("accessor" === l) {
                  if (void 0 === g) continue;
                  if (null === g || "object" != typeof g) throw new TypeError("Object expected");
                  (a = i(g.get)) && (d.get = a), (a = i(g.set)) && (d.set = a), (a = i(g.init)) && o.unshift(a);
                } else (a = i(g)) && ("field" === l ? o.unshift(a) : d[c] = a);
              }
              u && Object.defineProperty(u, n.name, d), p = !0;
            }, c = function (e, t, r) {
              for (var n = arguments.length > 2, o = 0; o < t.length; o++) r = n ? t[o].call(e, r) : t[o].call(e);
              return n ? r : void 0;
            }, u = function (e) {
              return "symbol" == typeof e ? e : "".concat(e);
            }, d = function (e, t, r) {
              return "symbol" == typeof t && (t = t.description ? "[".concat(t.description, "]") : ""), Object.defineProperty(e, "name", {
                configurable: !0,
                value: r ? "".concat(r, " ", t) : t
              });
            }, p = function (e, t) {
              if ("object" == typeof Reflect && "function" == typeof Reflect.metadata) return Reflect.metadata(e, t);
            }, h = function (e, t, r, n) {
              function o(e) {
                return e instanceof r ? e : new r((function (t) {
                  t(e);
                }));
              }
              return new (r || (r = Promise))((function (r, s) {
                function i(e) {
                  try {
                    l(n.next(e));
                  } catch (e) {
                    s(e);
                  }
                }
                function a(e) {
                  try {
                    l(n.throw(e));
                  } catch (e) {
                    s(e);
                  }
                }
                function l(e) {
                  e.done ? r(e.value) : o(e.value).then(i, a);
                }
                l((n = n.apply(e, t || [])).next());
              }));
            }, m = function (e, t) {
              var r,
                n,
                o,
                s = {
                  label: 0,
                  sent: function () {
                    if (1 & o[0]) throw o[1];
                    return o[1];
                  },
                  trys: [],
                  ops: []
                },
                i = Object.create(("function" == typeof Iterator ? Iterator : Object).prototype);
              return i.next = a(0), i.throw = a(1), i.return = a(2), "function" == typeof Symbol && (i[Symbol.iterator] = function () {
                return this;
              }), i;
              function a(e) {
                return function (t) {
                  return l([e, t]);
                };
              }
              function l(a) {
                if (r) throw new TypeError("Generator is already executing.");
                for (; i && (i = 0, a[0] && (s = 0)), s;) try {
                  if (r = 1, n && (o = 2 & a[0] ? n.return : a[0] ? n.throw || ((o = n.return) && o.call(n), 0) : n.next) && !(o = o.call(n, a[1])).done) return o;
                  switch (n = 0, o && (a = [2 & a[0], o.value]), a[0]) {
                    case 0:
                    case 1:
                      o = a;
                      break;
                    case 4:
                      return s.label++, {
                        value: a[1],
                        done: !1
                      };
                    case 5:
                      s.label++, n = a[1], a = [0];
                      continue;
                    case 7:
                      a = s.ops.pop(), s.trys.pop();
                      continue;
                    default:
                      if (!(o = s.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== a[0] && 2 !== a[0])) {
                        s = 0;
                        continue;
                      }
                      if (3 === a[0] && (!o || a[1] > o[0] && a[1] < o[3])) {
                        s.label = a[1];
                        break;
                      }
                      if (6 === a[0] && s.label < o[1]) {
                        s.label = o[1], o = a;
                        break;
                      }
                      if (o && s.label < o[2]) {
                        s.label = o[2], s.ops.push(a);
                        break;
                      }
                      o[2] && s.ops.pop(), s.trys.pop();
                      continue;
                  }
                  a = t.call(e, s);
                } catch (e) {
                  a = [6, e], n = 0;
                } finally {
                  r = o = 0;
                }
                if (5 & a[0]) throw a[1];
                return {
                  value: a[0] ? a[1] : void 0,
                  done: !0
                };
              }
            }, f = function (e, t) {
              for (var r in e) "default" === r || Object.prototype.hasOwnProperty.call(t, r) || M(t, e, r);
            }, M = Object.create ? function (e, t, r, n) {
              void 0 === n && (n = r);
              var o = Object.getOwnPropertyDescriptor(t, r);
              o && !("get" in o ? !t.__esModule : o.writable || o.configurable) || (o = {
                enumerable: !0,
                get: function () {
                  return t[r];
                }
              }), Object.defineProperty(e, n, o);
            } : function (e, t, r, n) {
              void 0 === n && (n = r), e[n] = t[r];
            }, g = function (e) {
              var t = "function" == typeof Symbol && Symbol.iterator,
                r = t && e[t],
                n = 0;
              if (r) return r.call(e);
              if (e && "number" == typeof e.length) return {
                next: function () {
                  return e && n >= e.length && (e = void 0), {
                    value: e && e[n++],
                    done: !e
                  };
                }
              };
              throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.");
            }, y = function (e, t) {
              var r = "function" == typeof Symbol && e[Symbol.iterator];
              if (!r) return e;
              var n,
                o,
                s = r.call(e),
                i = [];
              try {
                for (; (void 0 === t || t-- > 0) && !(n = s.next()).done;) i.push(n.value);
              } catch (e) {
                o = {
                  error: e
                };
              } finally {
                try {
                  n && !n.done && (r = s.return) && r.call(s);
                } finally {
                  if (o) throw o.error;
                }
              }
              return i;
            }, v = function () {
              for (var e = [], t = 0; t < arguments.length; t++) e = e.concat(y(arguments[t]));
              return e;
            }, w = function () {
              for (var e = 0, t = 0, r = arguments.length; t < r; t++) e += arguments[t].length;
              var n = Array(e),
                o = 0;
              for (t = 0; t < r; t++) for (var s = arguments[t], i = 0, a = s.length; i < a; i++, o++) n[o] = s[i];
              return n;
            }, b = function (e, t, r) {
              if (r || 2 === arguments.length) for (var n, o = 0, s = t.length; o < s; o++) !n && o in t || (n || (n = Array.prototype.slice.call(t, 0, o)), n[o] = t[o]);
              return e.concat(n || Array.prototype.slice.call(t));
            }, _ = function (e) {
              return this instanceof _ ? (this.v = e, this) : new _(e);
            }, S = function (e, t, r) {
              if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
              var n,
                o = r.apply(e, t || []),
                s = [];
              return n = Object.create(("function" == typeof AsyncIterator ? AsyncIterator : Object).prototype), a("next"), a("throw"), a("return", i), n[Symbol.asyncIterator] = function () {
                return this;
              }, n;
              function i(e) {
                return function (t) {
                  return Promise.resolve(t).then(e, d);
                };
              }
              function a(e, t) {
                o[e] && (n[e] = function (t) {
                  return new Promise((function (r, n) {
                    s.push([e, t, r, n]) > 1 || l(e, t);
                  }));
                }, t && (n[e] = t(n[e])));
              }
              function l(e, t) {
                try {
                  c(o[e](t));
                } catch (e) {
                  p(s[0][3], e);
                }
              }
              function c(e) {
                e.value instanceof _ ? Promise.resolve(e.value.v).then(u, d) : p(s[0][2], e);
              }
              function u(e) {
                l("next", e);
              }
              function d(e) {
                l("throw", e);
              }
              function p(e, t) {
                e(t), s.shift(), s.length && l(s[0][0], s[0][1]);
              }
            }, x = function (e) {
              var t, r;
              return t = {}, n("next"), n("throw", (function (e) {
                throw e;
              })), n("return"), t[Symbol.iterator] = function () {
                return this;
              }, t;
              function n(n, o) {
                t[n] = e[n] ? function (t) {
                  return (r = !r) ? {
                    value: _(e[n](t)),
                    done: !1
                  } : o ? o(t) : t;
                } : o;
              }
            }, k = function (e) {
              if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
              var t,
                r = e[Symbol.asyncIterator];
              return r ? r.call(e) : (e = g(e), t = {}, n("next"), n("throw"), n("return"), t[Symbol.asyncIterator] = function () {
                return this;
              }, t);
              function n(r) {
                t[r] = e[r] && function (t) {
                  return new Promise((function (n, s) {
                    o(n, s, (t = e[r](t)).done, t.value);
                  }));
                };
              }
              function o(e, t, r, n) {
                Promise.resolve(n).then((function (t) {
                  e({
                    value: t,
                    done: r
                  });
                }), t);
              }
            }, T = function (e, t) {
              return Object.defineProperty ? Object.defineProperty(e, "raw", {
                value: t
              }) : e.raw = t, e;
            };
            var r = Object.create ? function (e, t) {
                Object.defineProperty(e, "default", {
                  enumerable: !0,
                  value: t
                });
              } : function (e, t) {
                e.default = t;
              },
              N = function (e) {
                return N = Object.getOwnPropertyNames || function (e) {
                  var t = [];
                  for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[t.length] = r);
                  return t;
                }, N(e);
              };
            E = function (e) {
              if (e && e.__esModule) return e;
              var t = {};
              if (null != e) for (var n = N(e), o = 0; o < n.length; o++) "default" !== n[o] && M(t, e, n[o]);
              return r(t, e), t;
            }, C = function (e) {
              return e && e.__esModule ? e : {
                default: e
              };
            }, I = function (e, t, r, n) {
              if ("a" === r && !n) throw new TypeError("Private accessor was defined without a getter");
              if ("function" == typeof t ? e !== t || !n : !t.has(e)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
              return "m" === r ? n : "a" === r ? n.call(e) : n ? n.value : t.get(e);
            }, A = function (e, t, r, n, o) {
              if ("m" === n) throw new TypeError("Private method is not writable");
              if ("a" === n && !o) throw new TypeError("Private accessor was defined without a setter");
              if ("function" == typeof t ? e !== t || !o : !t.has(e)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
              return "a" === n ? o.call(e, r) : o ? o.value = r : t.set(e, r), r;
            }, P = function (e, t) {
              if (null === t || "object" != typeof t && "function" != typeof t) throw new TypeError("Cannot use 'in' operator on non-object");
              return "function" == typeof e ? t === e : e.has(t);
            }, R = function (e, t, r) {
              if (null != t) {
                if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
                var n, o;
                if (r) {
                  if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
                  n = t[Symbol.asyncDispose];
                }
                if (void 0 === n) {
                  if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
                  n = t[Symbol.dispose], r && (o = n);
                }
                if ("function" != typeof n) throw new TypeError("Object not disposable.");
                o && (n = function () {
                  try {
                    o.call(this);
                  } catch (e) {
                    return Promise.reject(e);
                  }
                }), e.stack.push({
                  value: t,
                  dispose: n,
                  async: r
                });
              } else r && e.stack.push({
                async: !0
              });
              return t;
            };
            var F = "function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
              var n = new Error(r);
              return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
            };
            O = function (e) {
              function t(t) {
                e.error = e.hasError ? new F(t, e.error, "An error was suppressed during disposal.") : t, e.hasError = !0;
              }
              var r,
                n = 0;
              function o() {
                for (; r = e.stack.pop();) try {
                  if (!r.async && 1 === n) return n = 0, e.stack.push(r), Promise.resolve().then(o);
                  if (r.dispose) {
                    var s = r.dispose.call(r.value);
                    if (r.async) return n |= 2, Promise.resolve(s).then(o, (function (e) {
                      return t(e), o();
                    }));
                  } else n |= 1;
                } catch (e) {
                  t(e);
                }
                if (1 === n) return e.hasError ? Promise.reject(e.error) : Promise.resolve();
                if (e.hasError) throw e.error;
              }
              return o();
            }, D = function (e, t) {
              return "string" == typeof e && /^\.\.?\//.test(e) ? e.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function (e, r, n, o, s) {
                return r ? t ? ".jsx" : ".js" : !n || o && s ? n + o + "." + s.toLowerCase() + "js" : e;
              })) : e;
            }, e("__extends", n), e("__assign", o), e("__rest", s), e("__decorate", i), e("__param", a), e("__esDecorate", l), e("__runInitializers", c), e("__propKey", u), e("__setFunctionName", d), e("__metadata", p), e("__awaiter", h), e("__generator", m), e("__exportStar", f), e("__createBinding", M), e("__values", g), e("__read", y), e("__spread", v), e("__spreadArrays", w), e("__spreadArray", b), e("__await", _), e("__asyncGenerator", S), e("__asyncDelegator", x), e("__asyncValues", k), e("__makeTemplateObject", T), e("__importStar", E), e("__importDefault", C), e("__classPrivateFieldGet", I), e("__classPrivateFieldSet", A), e("__classPrivateFieldIn", P), e("__addDisposableResource", R), e("__disposeResources", O), e("__rewriteRelativeImportExtension", D);
          }(F(N, F(e)));
        }.apply(t, [t]), void 0 === r || (e.exports = r);
      }();
    },
    58796(e, t, r) {
      const n = "win32" === process.platform || "cygwin" === process.env.OSTYPE || "msys" === process.env.OSTYPE,
        o = r(16928),
        s = n ? ";" : ":",
        i = r(6181),
        a = e => Object.assign(new Error(`not found: ${e}`), {
          code: "ENOENT"
        }),
        l = (e, t) => {
          const r = t.colon || s,
            o = e.match(/\//) || n && e.match(/\\/) ? [""] : [...(n ? [process.cwd()] : []), ...(t.path || process.env.PATH || "").split(r)],
            i = n ? t.pathExt || process.env.PATHEXT || ".EXE;.CMD;.BAT;.COM" : "",
            a = n ? i.split(r) : [""];
          return n && -1 !== e.indexOf(".") && "" !== a[0] && a.unshift(""), {
            pathEnv: o,
            pathExt: a,
            pathExtExe: i
          };
        },
        c = (e, t, r) => {
          "function" == typeof t && (r = t, t = {}), t || (t = {});
          const {
              pathEnv: n,
              pathExt: s,
              pathExtExe: c
            } = l(e, t),
            u = [],
            d = r => new Promise((s, i) => {
              if (r === n.length) return t.all && u.length ? s(u) : i(a(e));
              const l = n[r],
                c = /^".*"$/.test(l) ? l.slice(1, -1) : l,
                d = o.join(c, e),
                h = !c && /^\.[\\\/]/.test(e) ? e.slice(0, 2) + d : d;
              s(p(h, r, 0));
            }),
            p = (e, r, n) => new Promise((o, a) => {
              if (n === s.length) return o(d(r + 1));
              const l = s[n];
              i(e + l, {
                pathExt: c
              }, (s, i) => {
                if (!s && i) {
                  if (!t.all) return o(e + l);
                  u.push(e + l);
                }
                return o(p(e, r, n + 1));
              });
            });
          return r ? d(0).then(e => r(null, e), r) : d(0);
        };
      e.exports = c, c.sync = (e, t) => {
        t = t || {};
        const {
            pathEnv: r,
            pathExt: n,
            pathExtExe: s
          } = l(e, t),
          c = [];
        for (let a = 0; a < r.length; a++) {
          const l = r[a],
            u = /^".*"$/.test(l) ? l.slice(1, -1) : l,
            d = o.join(u, e),
            p = !u && /^\.[\\\/]/.test(e) ? e.slice(0, 2) + d : d;
          for (let e = 0; e < n.length; e++) {
            const r = p + n[e];
            try {
              if (i.sync(r, {
                pathExt: s
              })) {
                if (!t.all) return r;
                c.push(r);
              }
            } catch (e) {}
          }
        }
        if (t.all && c.length) return c;
        if (t.nothrow) return null;
        throw a(e);
      };
    },
    42613(e) {
      "use strict";

      e.exports = require("assert");
    },
    20181(e) {
      "use strict";

      e.exports = require("buffer");
    },
    35317(e) {
      "use strict";

      e.exports = require("child_process");
    },
    76982(e) {
      "use strict";

      e.exports = require("crypto");
    },
    79896(e) {
      "use strict";

      e.exports = require("fs");
    },
    91943(e) {
      "use strict";

      e.exports = require("fs/promises");
    },
    58611(e) {
      "use strict";

      e.exports = require("http");
    },
    16698(e) {
      "use strict";

      e.exports = require("node:async_hooks");
    },
    31421(e) {
      "use strict";

      e.exports = require("node:child_process");
    },
    77598(e) {
      "use strict";

      e.exports = require("node:crypto");
    },
    73024(e) {
      "use strict";

      e.exports = require("node:fs");
    },
    51455(e) {
      "use strict";

      e.exports = require("node:fs/promises");
    },
    37067(e) {
      "use strict";

      e.exports = require("node:http");
    },
    44708(e) {
      "use strict";

      e.exports = require("node:https");
    },
    48161(e) {
      "use strict";

      e.exports = require("node:os");
    },
    76760(e) {
      "use strict";

      e.exports = require("node:path");
    },
    643(e) {
      "use strict";

      e.exports = require("node:perf_hooks");
    },
    1708(e) {
      "use strict";

      e.exports = require("node:process");
    },
    57075(e) {
      "use strict";

      e.exports = require("node:stream");
    },
    73136(e) {
      "use strict";

      e.exports = require("node:url");
    },
    57975(e) {
      "use strict";

      e.exports = require("node:util");
    },
    38522(e) {
      "use strict";

      e.exports = require("node:zlib");
    },
    70857(e) {
      "use strict";

      e.exports = require("os");
    },
    16928(e) {
      "use strict";

      e.exports = require("path");
    },
    2203(e) {
      "use strict";

      e.exports = require("stream");
    },
    13193(e) {
      "use strict";

      e.exports = require("string_decoder");
    },
    87016(e) {
      "use strict";

      e.exports = require("url");
    },
    39023(e) {
      "use strict";

      e.exports = require("util");
    },
    43106(e) {
      "use strict";

      e.exports = require("zlib");
    },
    73943(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.BinaryReader = t.BinaryWriter = t.WireType = void 0;
      const n = r(54692),
        o = r(16946),
        s = r(69474);
      var i;
      !function (e) {
        e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32";
      }(i || (t.WireType = i = {}));
      t.BinaryWriter = class {
        constructor(e) {
          this.stack = [], this.textEncoder = null != e ? e : new TextEncoder(), this.chunks = [], this.buf = [];
        }
        finish() {
          this.chunks.push(new Uint8Array(this.buf));
          let e = 0;
          for (let t = 0; t < this.chunks.length; t++) e += this.chunks[t].length;
          let t = new Uint8Array(e),
            r = 0;
          for (let e = 0; e < this.chunks.length; e++) t.set(this.chunks[e], r), r += this.chunks[e].length;
          return this.chunks = [], t;
        }
        fork() {
          return this.stack.push({
            chunks: this.chunks,
            buf: this.buf
          }), this.chunks = [], this.buf = [], this;
        }
        join() {
          let e = this.finish(),
            t = this.stack.pop();
          if (!t) throw new Error("invalid state, fork stack empty");
          return this.chunks = t.chunks, this.buf = t.buf, this.uint32(e.byteLength), this.raw(e);
        }
        tag(e, t) {
          return this.uint32((e << 3 | t) >>> 0);
        }
        raw(e) {
          return this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []), this.chunks.push(e), this;
        }
        uint32(e) {
          for ((0, o.assertUInt32)(e); e > 127;) this.buf.push(127 & e | 128), e >>>= 7;
          return this.buf.push(e), this;
        }
        int32(e) {
          return (0, o.assertInt32)(e), (0, n.varint32write)(e, this.buf), this;
        }
        bool(e) {
          return this.buf.push(e ? 1 : 0), this;
        }
        bytes(e) {
          return this.uint32(e.byteLength), this.raw(e);
        }
        string(e) {
          let t = this.textEncoder.encode(e);
          return this.uint32(t.byteLength), this.raw(t);
        }
        float(e) {
          (0, o.assertFloat32)(e);
          let t = new Uint8Array(4);
          return new DataView(t.buffer).setFloat32(0, e, !0), this.raw(t);
        }
        double(e) {
          let t = new Uint8Array(8);
          return new DataView(t.buffer).setFloat64(0, e, !0), this.raw(t);
        }
        fixed32(e) {
          (0, o.assertUInt32)(e);
          let t = new Uint8Array(4);
          return new DataView(t.buffer).setUint32(0, e, !0), this.raw(t);
        }
        sfixed32(e) {
          (0, o.assertInt32)(e);
          let t = new Uint8Array(4);
          return new DataView(t.buffer).setInt32(0, e, !0), this.raw(t);
        }
        sint32(e) {
          return (0, o.assertInt32)(e), e = (e << 1 ^ e >> 31) >>> 0, (0, n.varint32write)(e, this.buf), this;
        }
        sfixed64(e) {
          let t = new Uint8Array(8),
            r = new DataView(t.buffer),
            n = s.protoInt64.enc(e);
          return r.setInt32(0, n.lo, !0), r.setInt32(4, n.hi, !0), this.raw(t);
        }
        fixed64(e) {
          let t = new Uint8Array(8),
            r = new DataView(t.buffer),
            n = s.protoInt64.uEnc(e);
          return r.setInt32(0, n.lo, !0), r.setInt32(4, n.hi, !0), this.raw(t);
        }
        int64(e) {
          let t = s.protoInt64.enc(e);
          return (0, n.varint64write)(t.lo, t.hi, this.buf), this;
        }
        sint64(e) {
          let t = s.protoInt64.enc(e),
            r = t.hi >> 31,
            o = t.lo << 1 ^ r,
            i = (t.hi << 1 | t.lo >>> 31) ^ r;
          return (0, n.varint64write)(o, i, this.buf), this;
        }
        uint64(e) {
          let t = s.protoInt64.uEnc(e);
          return (0, n.varint64write)(t.lo, t.hi, this.buf), this;
        }
      };
      t.BinaryReader = class {
        constructor(e, t) {
          this.varint64 = n.varint64read, this.uint32 = n.varint32read, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength), this.textDecoder = null != t ? t : new TextDecoder();
        }
        tag() {
          let e = this.uint32(),
            t = e >>> 3,
            r = 7 & e;
          if (t <= 0 || r < 0 || r > 5) throw new Error("illegal tag: field no " + t + " wire type " + r);
          return [t, r];
        }
        skip(e, t) {
          let r = this.pos;
          switch (e) {
            case i.Varint:
              for (; 128 & this.buf[this.pos++];);
              break;
            case i.Bit64:
              this.pos += 4;
            case i.Bit32:
              this.pos += 4;
              break;
            case i.LengthDelimited:
              let r = this.uint32();
              this.pos += r;
              break;
            case i.StartGroup:
              for (;;) {
                const [e, r] = this.tag();
                if (r === i.EndGroup) {
                  if (void 0 !== t && e !== t) throw new Error("invalid end group tag");
                  break;
                }
                this.skip(r, e);
              }
              break;
            default:
              throw new Error("cant skip wire type " + e);
          }
          return this.assertBounds(), this.buf.subarray(r, this.pos);
        }
        assertBounds() {
          if (this.pos > this.len) throw new RangeError("premature EOF");
        }
        int32() {
          return 0 | this.uint32();
        }
        sint32() {
          let e = this.uint32();
          return e >>> 1 ^ -(1 & e);
        }
        int64() {
          return s.protoInt64.dec(...this.varint64());
        }
        uint64() {
          return s.protoInt64.uDec(...this.varint64());
        }
        sint64() {
          let [e, t] = this.varint64(),
            r = -(1 & e);
          return e = (e >>> 1 | (1 & t) << 31) ^ r, t = t >>> 1 ^ r, s.protoInt64.dec(e, t);
        }
        bool() {
          let [e, t] = this.varint64();
          return 0 !== e || 0 !== t;
        }
        fixed32() {
          return this.view.getUint32((this.pos += 4) - 4, !0);
        }
        sfixed32() {
          return this.view.getInt32((this.pos += 4) - 4, !0);
        }
        fixed64() {
          return s.protoInt64.uDec(this.sfixed32(), this.sfixed32());
        }
        sfixed64() {
          return s.protoInt64.dec(this.sfixed32(), this.sfixed32());
        }
        float() {
          return this.view.getFloat32((this.pos += 4) - 4, !0);
        }
        double() {
          return this.view.getFloat64((this.pos += 8) - 8, !0);
        }
        bytes() {
          let e = this.uint32(),
            t = this.pos;
          return this.pos += e, this.assertBounds(), this.buf.subarray(t, t + e);
        }
        string() {
          return this.textDecoder.decode(this.bytes());
        }
      };
    },
    92(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.codegenInfo = void 0;
      const n = r(34358),
        o = r(69148),
        s = r(98583),
        i = r(13308),
        a = "@bufbuild/protobuf";
      t.codegenInfo = {
        packageName: "@bufbuild/protobuf",
        localName: n.localName,
        reifyWkt: i.reifyWkt,
        getUnwrappedFieldType: o.getUnwrappedFieldType,
        scalarDefaultValue: s.scalarZeroValue,
        scalarZeroValue: s.scalarZeroValue,
        safeIdentifier: n.safeIdentifier,
        safeObjectProperty: n.safeObjectProperty,
        symbols: {
          proto2: {
            typeOnly: !1,
            privateImportPath: "./proto2.js",
            publicImportPath: a
          },
          proto3: {
            typeOnly: !1,
            privateImportPath: "./proto3.js",
            publicImportPath: a
          },
          Message: {
            typeOnly: !1,
            privateImportPath: "./message.js",
            publicImportPath: a
          },
          PartialMessage: {
            typeOnly: !0,
            privateImportPath: "./message.js",
            publicImportPath: a
          },
          PlainMessage: {
            typeOnly: !0,
            privateImportPath: "./message.js",
            publicImportPath: a
          },
          FieldList: {
            typeOnly: !0,
            privateImportPath: "./field-list.js",
            publicImportPath: a
          },
          MessageType: {
            typeOnly: !0,
            privateImportPath: "./message-type.js",
            publicImportPath: a
          },
          Extension: {
            typeOnly: !0,
            privateImportPath: "./extension.js",
            publicImportPath: a
          },
          BinaryReadOptions: {
            typeOnly: !0,
            privateImportPath: "./binary-format.js",
            publicImportPath: a
          },
          BinaryWriteOptions: {
            typeOnly: !0,
            privateImportPath: "./binary-format.js",
            publicImportPath: a
          },
          JsonReadOptions: {
            typeOnly: !0,
            privateImportPath: "./json-format.js",
            publicImportPath: a
          },
          JsonWriteOptions: {
            typeOnly: !0,
            privateImportPath: "./json-format.js",
            publicImportPath: a
          },
          JsonValue: {
            typeOnly: !0,
            privateImportPath: "./json-format.js",
            publicImportPath: a
          },
          JsonObject: {
            typeOnly: !0,
            privateImportPath: "./json-format.js",
            publicImportPath: a
          },
          protoDouble: {
            typeOnly: !1,
            privateImportPath: "./proto-double.js",
            publicImportPath: a
          },
          protoInt64: {
            typeOnly: !1,
            privateImportPath: "./proto-int64.js",
            publicImportPath: a
          },
          ScalarType: {
            typeOnly: !1,
            privateImportPath: "./scalar.js",
            publicImportPath: a
          },
          LongType: {
            typeOnly: !1,
            privateImportPath: "./scalar.js",
            publicImportPath: a
          },
          MethodKind: {
            typeOnly: !1,
            privateImportPath: "./service-type.js",
            publicImportPath: a
          },
          MethodIdempotency: {
            typeOnly: !1,
            privateImportPath: "./service-type.js",
            publicImportPath: a
          },
          IMessageTypeRegistry: {
            typeOnly: !0,
            privateImportPath: "./type-registry.js",
            publicImportPath: a
          }
        },
        wktSourceFiles: ["google/protobuf/compiler/plugin.proto", "google/protobuf/any.proto", "google/protobuf/api.proto", "google/protobuf/descriptor.proto", "google/protobuf/duration.proto", "google/protobuf/empty.proto", "google/protobuf/field_mask.proto", "google/protobuf/source_context.proto", "google/protobuf/struct.proto", "google/protobuf/timestamp.proto", "google/protobuf/type.proto", "google/protobuf/wrappers.proto"]
      };
    }