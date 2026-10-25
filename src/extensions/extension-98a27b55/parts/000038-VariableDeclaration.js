var Ho,
      zo = (Ho = "file:///workdir/node_modules/.pnpm/@jsquash+webp@1.5.0/node_modules/@jsquash/webp/codec/enc/webp_enc.js", function (e = {}) {
        var n, t;
        (e = void 0 !== e ? e : {}).ready = new Promise((function (e, a) {
          n = e, t = a;
        }));
        const s = void 0 !== globalThis.ServiceWorkerGlobalScope && "undefined" != typeof self && globalThis.caches && void 0 !== globalThis.caches.default,
          o = "object" == typeof process && process.release && "node" === process.release.name;
        (s || o) && (globalThis.ImageData || (globalThis.ImageData = class {
          constructor(e, n, a) {
            this.data = e, this.width = n, this.height = a;
          }
        }), "undefined" != typeof self && void 0 === self.location && (self.location = {
          href: ""
        }));
        var r,
          i = Object.assign({}, e),
          m = "object" == typeof window,
          l = "function" == typeof importScripts,
          c = ("object" == typeof process && "object" == typeof process.versions && process.versions.node, "");
        (m || l) && (l ? c = self.location.href : "undefined" != typeof document && document.currentScript && (c = document.currentScript.src), Ho && (c = Ho), c = 0 !== c.indexOf("blob:") ? c.substr(0, c.replace(/[?#].*/, "").lastIndexOf("/") + 1) : "", l && (r = e => {
          var n = new XMLHttpRequest();
          return n.open("GET", e, !1), n.responseType = "arraybuffer", n.send(null), new Uint8Array(n.response);
        })), e.print || console.log.bind(console);
        var d,
          u,
          p = e.printErr || console.warn.bind(console);
        Object.assign(e, i), i = null, e.arguments && e.arguments, e.thisProgram && e.thisProgram, e.quit && e.quit, e.wasmBinary && (d = e.wasmBinary), e.noExitRuntime, "object" != typeof WebAssembly && D("no native wasm support detected");
        var T,
          _,
          g,
          k,
          f,
          h,
          v,
          y,
          E,
          S = !1;
        function N(e, n) {
          return e ? function (e, n, a) {
            for (var t = n + a, s = ""; !(n >= t);) {
              var o = e[n++];
              if (!o) return s;
              if (128 & o) {
                var r = 63 & e[n++];
                if (192 != (224 & o)) {
                  var i = 63 & e[n++];
                  if ((o = 224 == (240 & o) ? (15 & o) << 12 | r << 6 | i : (7 & o) << 18 | r << 12 | i << 6 | 63 & e[n++]) < 65536) s += String.fromCharCode(o);else {
                    var m = o - 65536;
                    s += String.fromCharCode(55296 | m >> 10, 56320 | 1023 & m);
                  }
                } else s += String.fromCharCode((31 & o) << 6 | r);
              } else s += String.fromCharCode(o);
            }
            return s;
          }(_, e, n) : "";
        }
        function I() {
          var n = u.buffer;
          e.HEAP8 = T = new Int8Array(n), e.HEAP16 = g = new Int16Array(n), e.HEAP32 = f = new Int32Array(n), e.HEAPU8 = _ = new Uint8Array(n), e.HEAPU16 = k = new Uint16Array(n), e.HEAPU32 = h = new Uint32Array(n), e.HEAPF32 = v = new Float32Array(n), e.HEAPF64 = y = new Float64Array(n);
        }
        var R,
          w,
          b = [],
          C = [],
          O = [],
          M = 0,
          P = null,
          A = null;
        function D(n) {
          e.onAbort && e.onAbort(n), p(n = "Aborted(" + n + ")"), S = !0, n += ". Build with -sASSERTIONS for more info.";
          var a = new WebAssembly.RuntimeError(n);
          throw t(a), a;
        }
        function x(e) {
          return e.startsWith("data:application/octet-stream;base64,");
        }
        function U(e) {
          try {
            if (e == R && d) return new Uint8Array(d);
            if (r) return r(e);
            throw "both async and sync fetching of the wasm failed";
          } catch (e) {
            D(e);
          }
        }
        function F(e, n, a) {
          return function (e) {
            return d || !m && !l || "function" != typeof fetch ? Promise.resolve().then((function () {
              return U(e);
            })) : fetch(e, {
              credentials: "same-origin"
            }).then((function (n) {
              if (!n.ok) throw "failed to load wasm binary file at '" + e + "'";
              return n.arrayBuffer();
            })).catch((function () {
              return U(e);
            }));
          }(e).then((function (e) {
            return WebAssembly.instantiate(e, n);
          })).then((function (e) {
            return e;
          })).then(a, (function (e) {
            p("failed to asynchronously prepare wasm: " + e), D(e);
          }));
        }
        function L(n) {
          for (; n.length > 0;) n.shift()(e);
        }
        function B(e) {
          this.excPtr = e, this.ptr = e - 24, this.set_type = function (e) {
            h[this.ptr + 4 >> 2] = e;
          }, this.get_type = function () {
            return h[this.ptr + 4 >> 2];
          }, this.set_destructor = function (e) {
            h[this.ptr + 8 >> 2] = e;
          }, this.get_destructor = function () {
            return h[this.ptr + 8 >> 2];
          }, this.set_refcount = function (e) {
            f[this.ptr >> 2] = e;
          }, this.set_caught = function (e) {
            e = e ? 1 : 0, T[this.ptr + 12 | 0] = e;
          }, this.get_caught = function () {
            return 0 != T[this.ptr + 12 | 0];
          }, this.set_rethrown = function (e) {
            e = e ? 1 : 0, T[this.ptr + 13 | 0] = e;
          }, this.get_rethrown = function () {
            return 0 != T[this.ptr + 13 | 0];
          }, this.init = function (e, n) {
            this.set_adjusted_ptr(0), this.set_type(e), this.set_destructor(n), this.set_refcount(0), this.set_caught(!1), this.set_rethrown(!1);
          }, this.add_ref = function () {
            var e = f[this.ptr >> 2];
            f[this.ptr >> 2] = e + 1;
          }, this.release_ref = function () {
            var e = f[this.ptr >> 2];
            return f[this.ptr >> 2] = e - 1, 1 === e;
          }, this.set_adjusted_ptr = function (e) {
            h[this.ptr + 16 >> 2] = e;
          }, this.get_adjusted_ptr = function () {
            return h[this.ptr + 16 >> 2];
          }, this.get_exception_ptr = function () {
            if (Ue(this.get_type())) return h[this.excPtr >> 2];
            var e = this.get_adjusted_ptr();
            return 0 !== e ? e : this.excPtr;
          };
        }
        e.locateFile ? x(R = "webp_enc.wasm") || (w = R, R = e.locateFile ? e.locateFile(w, c) : c + w) : R = new URL(a(3334), a.b).href;
        var G = {};
        function q(e) {
          for (; e.length;) {
            var n = e.pop();
            e.pop()(n);
          }
        }
        function j(e) {
          return this.fromWireType(f[e >> 2]);
        }
        var $ = {},
          Y = {},
          V = {};
        function J(e, n) {
          return e = function (e) {
            if (void 0 === e) return "_unknown";
            var n = (e = e.replace(/[^a-zA-Z0-9_]/g, "$")).charCodeAt(0);
            return n >= 48 && n <= 57 ? "_" + e : e;
          }(e), {
            [e]: function () {
              return n.apply(this, arguments);
            }
          }[e];
        }
        function K(e, n) {
          var a = J(n, (function (e) {
            this.name = n, this.message = e;
            var a = new Error(e).stack;
            void 0 !== a && (this.stack = this.toString() + "\n" + a.replace(/^Error(:[^\n]*)?\n/, ""));
          }));
          return a.prototype = Object.create(e.prototype), a.prototype.constructor = a, a.prototype.toString = function () {
            return void 0 === this.message ? this.name : this.name + ": " + this.message;
          }, a;
        }
        var W = void 0;
        function H(e) {
          throw new W(e);
        }
        function z(e, n, a) {
          function t(n) {
            var t = a(n);
            t.length !== e.length && H("Mismatched type converter count");
            for (var s = 0; s < e.length; ++s) ae(e[s], t[s]);
          }
          e.forEach((function (e) {
            V[e] = n;
          }));
          var s = new Array(n.length),
            o = [],
            r = 0;
          n.forEach((e, n) => {
            Y.hasOwnProperty(e) ? s[n] = Y[e] : (o.push(e), $.hasOwnProperty(e) || ($[e] = []), $[e].push(() => {
              s[n] = Y[e], ++r === o.length && t(s);
            }));
          }), 0 === o.length && t(s);
        }
        function Z(e) {
          switch (e) {
            case 1:
              return 0;
            case 2:
              return 1;
            case 4:
              return 2;
            case 8:
              return 3;
            default:
              throw new TypeError("Unknown type size: " + e);
          }
        }
        var X = void 0;
        function Q(e) {
          for (var n = "", a = e; _[a];) n += X[_[a++]];
          return n;
        }
        var ee = void 0;
        function ne(e) {
          throw new ee(e);
        }
        function ae(e, n, a = {}) {
          if (!("argPackAdvance" in n)) throw new TypeError("registerType registeredInstance requires argPackAdvance");
          var t = n.name;
          if (e || ne('type "' + t + '" must have a positive integer typeid pointer'), Y.hasOwnProperty(e)) {
            if (a.ignoreDuplicateRegistrations) return;
            ne("Cannot register type '" + t + "' twice");
          }
          if (Y[e] = n, delete V[e], $.hasOwnProperty(e)) {
            var s = $[e];
            delete $[e], s.forEach(e => e());
          }
        }
        var te = [],
          se = [{}, {
            value: void 0
          }, {
            value: null
          }, {
            value: !0
          }, {
            value: !1
          }];
        function oe(e) {
          e > 4 && 0 == --se[e].refcount && (se[e] = void 0, te.push(e));
        }
        function re() {
          for (var e = 0, n = 5; n < se.length; ++n) void 0 !== se[n] && ++e;
          return e;
        }
        function ie() {
          for (var e = 5; e < se.length; ++e) if (void 0 !== se[e]) return se[e];
          return null;
        }
        var me = e => (e || ne("Cannot use deleted val. handle = " + e), se[e].value),
          le = e => {
            switch (e) {
              case void 0:
                return 1;
              case null:
                return 2;
              case !0:
                return 3;
              case !1:
                return 4;
              default:
                var n = te.length ? te.pop() : se.length;
                return se[n] = {
                  refcount: 1,
                  value: e
                }, n;
            }
          };
        function ce(n, a, t) {
          e.hasOwnProperty(n) ? ((void 0 === t || void 0 !== e[n].overloadTable && void 0 !== e[n].overloadTable[t]) && ne("Cannot register public name '" + n + "' twice"), function (e, n, a) {
            if (void 0 === e[n].overloadTable) {
              var t = e[n];
              e[n] = function () {
                return e[n].overloadTable.hasOwnProperty(arguments.length) || ne("Function '" + a + "' called with an invalid number of arguments (" + arguments.length + ") - expects one of (" + e[n].overloadTable + ")!"), e[n].overloadTable[arguments.length].apply(this, arguments);
              }, e[n].overloadTable = [], e[n].overloadTable[t.argCount] = t;
            }
          }(e, n, n), e.hasOwnProperty(t) && ne("Cannot register multiple overloads of a function with the same number of arguments (" + t + ")!"), e[n].overloadTable[t] = a) : (e[n] = a, void 0 !== t && (e[n].numArguments = t));
        }
        function de(e, n, a) {
          switch (n) {
            case 0:
              return function (e) {
                var n = a ? T : _;
                return this.fromWireType(n[e]);
              };
            case 1:
              return function (e) {
                var n = a ? g : k;
                return this.fromWireType(n[e >> 1]);
              };
            case 2:
              return function (e) {
                var n = a ? f : h;
                return this.fromWireType(n[e >> 2]);
              };
            default:
              throw new TypeError("Unknown integer type: " + e);
          }
        }
        function ue(e) {
          var n = xe(e),
            a = Q(n);
          return De(n), a;
        }
        function pe(e, n) {
          var a = Y[e];
          return void 0 === a && ne(n + " has unknown type " + ue(e)), a;
        }
        function Te(e, n) {
          switch (n) {
            case 2:
              return function (e) {
                return this.fromWireType(v[e >> 2]);
              };
            case 3:
              return function (e) {
                return this.fromWireType(y[e >> 3]);
              };
            default:
              throw new TypeError("Unknown float type: " + e);
          }
        }
        var _e = [];
        function ge(e) {
          var n = _e[e];
          return n || (e >= _e.length && (_e.length = e + 1), _e[e] = n = E.get(e)), n;
        }
        function ke(n, a, t) {
          return n.includes("j") ? function (n, a, t) {
            var s = e["dynCall_" + n];
            return t && t.length ? s.apply(null, [a].concat(t)) : s.call(null, a);
          }(n, a, t) : ge(a).apply(null, t);
        }
        function fe(e, n) {
          var a,
            t,
            s,
            o = (e = Q(e)).includes("j") ? (a = e, t = n, s = [], function () {
              return s.length = 0, Object.assign(s, arguments), ke(a, t, s);
            }) : ge(n);
          return "function" != typeof o && ne("unknown function pointer with signature " + e + ": " + n), o;
        }
        var he = void 0;
        function ve(e, n, a) {
          switch (n) {
            case 0:
              return a ? function (e) {
                return T[e];
              } : function (e) {
                return _[e];
              };
            case 1:
              return a ? function (e) {
                return g[e >> 1];
              } : function (e) {
                return k[e >> 1];
              };
            case 2:
              return a ? function (e) {
                return f[e >> 2];
              } : function (e) {
                return h[e >> 2];
              };
            default:
              throw new TypeError("Unknown integer type: " + e);
          }
        }
        function ye(e, n) {
          for (var a = "", t = 0; !(t >= n / 2); ++t) {
            var s = g[e + 2 * t >> 1];
            if (0 == s) break;
            a += String.fromCharCode(s);
          }
          return a;
        }
        function Ee(e, n, a) {
          if (void 0 === a && (a = 2147483647), a < 2) return 0;
          for (var t = n, s = (a -= 2) < 2 * e.length ? a / 2 : e.length, o = 0; o < s; ++o) {
            var r = e.charCodeAt(o);
            g[n >> 1] = r, n += 2;
          }
          return g[n >> 1] = 0, n - t;
        }
        function Se(e) {
          return 2 * e.length;
        }
        function Ne(e, n) {
          for (var a = 0, t = ""; !(a >= n / 4);) {
            var s = f[e + 4 * a >> 2];
            if (0 == s) break;
            if (++a, s >= 65536) {
              var o = s - 65536;
              t += String.fromCharCode(55296 | o >> 10, 56320 | 1023 & o);
            } else t += String.fromCharCode(s);
          }
          return t;
        }
        function Ie(e, n, a) {
          if (void 0 === a && (a = 2147483647), a < 4) return 0;
          for (var t = n, s = t + a - 4, o = 0; o < e.length; ++o) {
            var r = e.charCodeAt(o);
            if (r >= 55296 && r <= 57343 && (r = 65536 + ((1023 & r) << 10) | 1023 & e.charCodeAt(++o)), f[n >> 2] = r, (n += 4) + 4 > s) break;
          }
          return f[n >> 2] = 0, n - t;
        }
        function Re(e) {
          for (var n = 0, a = 0; a < e.length; ++a) {
            var t = e.charCodeAt(a);
            t >= 55296 && t <= 57343 && ++a, n += 4;
          }
          return n;
        }
        var we = {};
        function be() {
          if ("object" == typeof globalThis) return globalThis;
          function e(e) {
            e.$$$embind_global$$$ = e;
            var n = "object" == typeof $$$embind_global$$$ && e.$$$embind_global$$$ == e;
            return n || delete e.$$$embind_global$$$, n;
          }
          if ("object" == typeof $$$embind_global$$$) return $$$embind_global$$$;
          if ("object" == typeof global && e(global) ? $$$embind_global$$$ = global : "object" == typeof self && e(self) && ($$$embind_global$$$ = self), "object" == typeof $$$embind_global$$$) return $$$embind_global$$$;
          throw Error("unable to get global object.");
        }
        var Ce = {};
        function Oe(e) {
          var n = u.buffer;
          try {
            return u.grow(e - n.byteLength + 65535 >>> 16), I(), 1;
          } catch (e) {}
        }
        W = e.InternalError = K(Error, "InternalError"), function () {
          for (var e = new Array(256), n = 0; n < 256; ++n) e[n] = String.fromCharCode(n);
          X = e;
        }(), ee = e.BindingError = K(Error, "BindingError"), e.count_emval_handles = re, e.get_first_emval = ie, he = e.UnboundTypeError = K(Error, "UnboundTypeError");
        var Me,
          Pe = {
            k: function (e, n, a) {
              throw new B(e).init(n, a), e;
            },
            m: function (e) {
              var n = G[e];
              delete G[e];
              var a = n.rawConstructor,
                t = n.rawDestructor,
                s = n.fields;
              z([e], s.map(e => e.getterReturnType).concat(s.map(e => e.setterArgumentType)), e => {
                var o = {};
                return s.forEach((n, a) => {
                  var t = n.fieldName,
                    r = e[a],
                    i = n.getter,
                    m = n.getterContext,
                    l = e[a + s.length],
                    c = n.setter,
                    d = n.setterContext;
                  o[t] = {
                    read: e => r.fromWireType(i(m, e)),
                    write: (e, n) => {
                      var a = [];
                      c(d, e, l.toWireType(a, n)), q(a);
                    }
                  };
                }), [{
                  name: n.name,
                  fromWireType: function (e) {
                    var n = {};
                    for (var a in o) n[a] = o[a].read(e);
                    return t(e), n;
                  },
                  toWireType: function (e, n) {
                    for (var s in o) if (!(s in n)) throw new TypeError('Missing field:  "' + s + '"');
                    var r = a();
                    for (s in o) o[s].write(r, n[s]);
                    return null !== e && e.push(t, r), r;
                  },
                  argPackAdvance: 8,
                  readValueFromPointer: j,
                  destructorFunction: t
                }];
              });
            },
            o: function (e, n, a, t, s) {},
            t: function (e, n, a, t, s) {
              var o = Z(a);
              ae(e, {
                name: n = Q(n),
                fromWireType: function (e) {
                  return !!e;
                },
                toWireType: function (e, n) {
                  return n ? t : s;
                },
                argPackAdvance: 8,
                readValueFromPointer: function (e) {
                  var t;
                  if (1 === a) t = T;else if (2 === a) t = g;else {
                    if (4 !== a) throw new TypeError("Unknown boolean type size: " + n);
                    t = f;
                  }
                  return this.fromWireType(t[e >> o]);
                },
                destructorFunction: null
              });
            },
            s: function (e, n) {
              ae(e, {
                name: n = Q(n),
                fromWireType: function (e) {
                  var n = me(e);
                  return oe(e), n;
                },
                toWireType: function (e, n) {
                  return le(n);
                },
                argPackAdvance: 8,
                readValueFromPointer: j,
                destructorFunction: null
              });
            },
            q: function (e, n, a, t) {
              var s = Z(a);
              function o() {}
              n = Q(n), o.values = {}, ae(e, {
                name: n,
                constructor: o,
                fromWireType: function (e) {
                  return this.constructor.values[e];
                },
                toWireType: function (e, n) {
                  return n.value;
                },
                argPackAdvance: 8,
                readValueFromPointer: de(n, s, t),
                destructorFunction: null
              }), ce(n, o);
            },
            d: function (e, n, a) {
              var t = pe(e, "enum");
              n = Q(n);
              var s = t.constructor,
                o = Object.create(t.constructor.prototype, {
                  value: {
                    value: a
                  },
                  constructor: {
                    value: J(t.name + "_" + n, (function () {}))
                  }
                });
              s.values[a] = o, s[n] = o;
            },
            h: function (e, n, a) {
              var t = Z(a);
              ae(e, {
                name: n = Q(n),
                fromWireType: function (e) {
                  return e;
                },
                toWireType: function (e, n) {
                  return n;
                },
                argPackAdvance: 8,
                readValueFromPointer: Te(n, t),
                destructorFunction: null
              });
            },
            f: function (n, a, t, s, o, r, i) {
              var m = function (e, n) {
                for (var a = [], t = 0; t < e; t++) a.push(h[n + 4 * t >> 2]);
                return a;
              }(a, t);
              n = Q(n), o = fe(s, o), ce(n, (function () {
                !function (e, n) {
                  var a = [],
                    t = {};
                  throw n.forEach((function e(n) {
                    t[n] || Y[n] || (V[n] ? V[n].forEach(e) : (a.push(n), t[n] = !0));
                  })), new he(e + ": " + a.map(ue).join([", "]));
                }("Cannot call " + n + " due to unbound types", m);
              }), a - 1), z([], m, (function (t) {
                var s = [t[0], null].concat(t.slice(1));
                return function (n, a, t) {
                  e.hasOwnProperty(n) || H("Replacing nonexistant public symbol"), void 0 !== e[n].overloadTable && void 0 !== t ? e[n].overloadTable[t] = a : (e[n] = a, e[n].argCount = t);
                }(n, function (e, n, a, t, s) {
                  var o = n.length;
                  o < 2 && ne("argTypes array size mismatch! Must at least get return value and 'this' types!");
                  for (var r = null !== n[1] && null !== a, i = !1, m = 1; m < n.length; ++m) if (null !== n[m] && void 0 === n[m].destructorFunction) {
                    i = !0;
                    break;
                  }
                  var l = "void" !== n[0].name,
                    c = o - 2,
                    d = new Array(c),
                    u = [],
                    p = [];
                  return function () {
                    var a;
                    arguments.length !== c && ne("function " + e + " called with " + arguments.length + " arguments, expected " + c + " args!"), p.length = 0, u.length = r ? 2 : 1, u[0] = s, r && (a = n[1].toWireType(p, this), u[1] = a);
                    for (var o = 0; o < c; ++o) d[o] = n[o + 2].toWireType(p, arguments[o]), u.push(d[o]);
                    return function (e) {
                      if (i) q(p);else for (var t = r ? 1 : 2; t < n.length; t++) {
                        var s = 1 === t ? a : d[t - 2];
                        null !== n[t].destructorFunction && n[t].destructorFunction(s);
                      }
                      if (l) return n[0].fromWireType(e);
                    }(t.apply(null, u));
                  };
                }(n, s, null, o, r), a - 1), [];
              }));
            },
            c: function (e, n, a, t, s) {
              n = Q(n), -1 === s && (s = 4294967295);
              var o = Z(a),
                r = e => e;
              if (0 === t) {
                var i = 32 - 8 * a;
                r = e => e << i >>> i;
              }
              var m = n.includes("unsigned");
              ae(e, {
                name: n,
                fromWireType: r,
                toWireType: m ? function (e, n) {
                  return this.name, n >>> 0;
                } : function (e, n) {
                  return this.name, n;
                },
                argPackAdvance: 8,
                readValueFromPointer: ve(n, o, 0 !== t),
                destructorFunction: null
              });
            },
            b: function (e, n, a) {
              var t = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array][n];
              function s(e) {
                var n = h,
                  a = n[e >>= 2],
                  s = n[e + 1];
                return new t(n.buffer, s, a);
              }
              ae(e, {
                name: a = Q(a),
                fromWireType: s,
                argPackAdvance: 8,
                readValueFromPointer: s
              }, {
                ignoreDuplicateRegistrations: !0
              });
            },
            i: function (e, n) {
              var a = "std::string" === (n = Q(n));
              ae(e, {
                name: n,
                fromWireType: function (e) {
                  var n,
                    t = h[e >> 2],
                    s = e + 4;
                  if (a) for (var o = s, r = 0; r <= t; ++r) {
                    var i = s + r;
                    if (r == t || 0 == _[i]) {
                      var m = N(o, i - o);
                      void 0 === n ? n = m : (n += String.fromCharCode(0), n += m), o = i + 1;
                    }
                  } else {
                    var l = new Array(t);
                    for (r = 0; r < t; ++r) l[r] = String.fromCharCode(_[s + r]);
                    n = l.join("");
                  }
                  return De(e), n;
                },
                toWireType: function (e, n) {
                  var t;
                  n instanceof ArrayBuffer && (n = new Uint8Array(n));
                  var s = "string" == typeof n;
                  s || n instanceof Uint8Array || n instanceof Uint8ClampedArray || n instanceof Int8Array || ne("Cannot pass non-string to std::string"), t = a && s ? function (e) {
                    for (var n = 0, a = 0; a < e.length; ++a) {
                      var t = e.charCodeAt(a);
                      t <= 127 ? n++ : t <= 2047 ? n += 2 : t >= 55296 && t <= 57343 ? (n += 4, ++a) : n += 3;
                    }
                    return n;
                  }(n) : n.length;
                  var o = Ae(4 + t + 1),
                    r = o + 4;
                  if (h[o >> 2] = t, a && s) !function (e, n, a, t) {
                    if (!(t > 0)) return 0;
                    for (var s = a + t - 1, o = 0; o < e.length; ++o) {
                      var r = e.charCodeAt(o);
                      if (r >= 55296 && r <= 57343 && (r = 65536 + ((1023 & r) << 10) | 1023 & e.charCodeAt(++o)), r <= 127) {
                        if (a >= s) break;
                        n[a++] = r;
                      } else if (r <= 2047) {
                        if (a + 1 >= s) break;
                        n[a++] = 192 | r >> 6, n[a++] = 128 | 63 & r;
                      } else if (r <= 65535) {
                        if (a + 2 >= s) break;
                        n[a++] = 224 | r >> 12, n[a++] = 128 | r >> 6 & 63, n[a++] = 128 | 63 & r;
                      } else {
                        if (a + 3 >= s) break;
                        n[a++] = 240 | r >> 18, n[a++] = 128 | r >> 12 & 63, n[a++] = 128 | r >> 6 & 63, n[a++] = 128 | 63 & r;
                      }
                    }
                    n[a] = 0;
                  }(n, _, r, t + 1);else if (s) for (var i = 0; i < t; ++i) {
                    var m = n.charCodeAt(i);
                    m > 255 && (De(r), ne("String has UTF-16 code units that do not fit in 8 bits")), _[r + i] = m;
                  } else for (i = 0; i < t; ++i) _[r + i] = n[i];
                  return null !== e && e.push(De, o), o;
                },
                argPackAdvance: 8,
                readValueFromPointer: j,
                destructorFunction: function (e) {
                  De(e);
                }
              });
            },
            e: function (e, n, a) {
              var t, s, o, r, i;
              a = Q(a), 2 === n ? (t = ye, s = Ee, r = Se, o = () => k, i = 1) : 4 === n && (t = Ne, s = Ie, r = Re, o = () => h, i = 2), ae(e, {
                name: a,
                fromWireType: function (e) {
                  for (var a, s = h[e >> 2], r = o(), m = e + 4, l = 0; l <= s; ++l) {
                    var c = e + 4 + l * n;
                    if (l == s || 0 == r[c >> i]) {
                      var d = t(m, c - m);
                      void 0 === a ? a = d : (a += String.fromCharCode(0), a += d), m = c + n;
                    }
                  }
                  return De(e), a;
                },
                toWireType: function (e, t) {
                  "string" != typeof t && ne("Cannot pass non-string to C++ string type " + a);
                  var o = r(t),
                    m = Ae(4 + o + n);
                  return h[m >> 2] = o >> i, s(t, m + 4, o + n), null !== e && e.push(De, m), m;
                },
                argPackAdvance: 8,
                readValueFromPointer: j,
                destructorFunction: function (e) {
                  De(e);
                }
              });
            },
            n: function (e, n, a, t, s, o) {
              G[e] = {
                name: Q(n),
                rawConstructor: fe(a, t),
                rawDestructor: fe(s, o),
                fields: []
              };
            },
            a: function (e, n, a, t, s, o, r, i, m, l) {
              G[e].fields.push({
                fieldName: Q(n),
                getterReturnType: a,
                getter: fe(t, s),
                getterContext: o,
                setterArgumentType: r,
                setter: fe(i, m),
                setterContext: l
              });
            },
            u: function (e, n) {
              ae(e, {
                isVoid: !0,
                name: n = Q(n),
                argPackAdvance: 0,
                fromWireType: function () {},
                toWireType: function (e, n) {}
              });
            },
            j: oe,
            w: function (e) {
              return 0 === e ? le(be()) : (e = void 0 === (a = we[n = e]) ? Q(n) : a, le(be()[e]));
              var n, a;
            },
            l: function (e) {
              e > 4 && (se[e].refcount += 1);
            },
            v: function (e, n, a, t) {
              e = me(e);
              var s = Ce[n];
              return s || (s = function (e) {
                var n = new Array(e + 1);
                return function (a, t, s) {
                  n[0] = a;
                  for (var o = 0; o < e; ++o) {
                    var r = pe(h[t + 4 * o >> 2], "parameter " + o);
                    n[o + 1] = r.readValueFromPointer(s), s += r.argPackAdvance;
                  }
                  var i = new (a.bind.apply(a, n))();
                  return le(i);
                };
              }(n), Ce[n] = s), s(e, a, t);
            },
            g: function () {
              D("");
            },
            r: function (e, n, a) {
              _.copyWithin(e, n, n + a);
            },
            p: function (e) {
              var n,
                a,
                t = _.length,
                s = 2147483648;
              if ((e >>>= 0) > s) return !1;
              for (var o = 1; o <= 4; o *= 2) {
                var r = t * (1 + .2 / o);
                if (r = Math.min(r, e + 100663296), Oe(Math.min(s, (n = Math.max(e, r)) + ((a = 65536) - n % a) % a))) return !0;
              }
              return !1;
            }
          },
          Ae = (function () {
            var n,
              a,
              s,
              o,
              r = {
                a: Pe
              };
            function i(n, a) {
              var t,
                s = n.exports;
              return e.asm = s, u = e.asm.x, I(), E = e.asm.D, t = e.asm.y, C.unshift(t), function () {
                if (M--, e.monitorRunDependencies && e.monitorRunDependencies(M), 0 == M && (null !== P && (clearInterval(P), P = null), A)) {
                  var n = A;
                  A = null, n();
                }
              }(), s;
            }
            if (M++, e.monitorRunDependencies && e.monitorRunDependencies(M), e.instantiateWasm) try {
              return e.instantiateWasm(r, i);
            } catch (e) {
              p("Module.instantiateWasm callback failed with error: " + e), t(e);
            }
            (n = d, a = R, s = r, o = function (e) {
              i(e.instance);
            }, n || "function" != typeof WebAssembly.instantiateStreaming || x(a) || "function" != typeof fetch ? F(a, s, o) : fetch(a, {
              credentials: "same-origin"
            }).then((function (e) {
              return WebAssembly.instantiateStreaming(e, s).then(o, (function (e) {
                return p("wasm streaming compile failed: " + e), p("falling back to ArrayBuffer instantiation"), F(a, s, o);
              }));
            }))).catch(t);
          }(), function () {
            return (Ae = e.asm.z).apply(null, arguments);
          }),
          De = function () {
            return (De = e.asm.A).apply(null, arguments);
          },
          xe = e.___getTypeName = function () {
            return (xe = e.___getTypeName = e.asm.B).apply(null, arguments);
          },
          Ue = (e.__embind_initialize_bindings = function () {
            return (e.__embind_initialize_bindings = e.asm.C).apply(null, arguments);
          }, function () {
            return (Ue = e.asm.E).apply(null, arguments);
          });
        function Fe() {
          function a() {
            Me || (Me = !0, e.calledRun = !0, S || (L(C), n(e), e.onRuntimeInitialized && e.onRuntimeInitialized(), function () {
              if (e.postRun) for ("function" == typeof e.postRun && (e.postRun = [e.postRun]); e.postRun.length;) n = e.postRun.shift(), O.unshift(n);
              var n;
              L(O);
            }()));
          }
          M > 0 || (function () {
            if (e.preRun) for ("function" == typeof e.preRun && (e.preRun = [e.preRun]); e.preRun.length;) n = e.preRun.shift(), b.unshift(n);
            var n;
            L(b);
          }(), M > 0 || (e.setStatus ? (e.setStatus("Running..."), setTimeout((function () {
            setTimeout((function () {
              e.setStatus("");
            }), 1), a();
          }), 1)) : a()));
        }
        if (A = function e() {
          Me || Fe(), Me || (A = e);
        }, e.preInit) for ("function" == typeof e.preInit && (e.preInit = [e.preInit]); e.preInit.length > 0;) e.preInit.pop()();
        return Fe(), e.ready;
      });
    const Zo = zo;