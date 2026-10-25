var Xo = (() => {
      var e = "file:///workdir/node_modules/.pnpm/@jsquash+webp@1.5.0/node_modules/@jsquash/webp/codec/enc/webp_enc_simd.js";
      return function (n = {}) {
        var t, s;
        (n = void 0 !== n ? n : {}).ready = new Promise((function (e, n) {
          t = e, s = n;
        }));
        void 0 !== globalThis.ServiceWorkerGlobalScope && "undefined" != typeof self && void 0 !== caches.default && (globalThis.ImageData || (globalThis.ImageData = class {
          constructor(e, n, a) {
            this.data = e, this.width = n, this.height = a;
          }
        }), void 0 === self.location && (self.location = {
          href: ""
        }));
        var o,
          r = Object.assign({}, n),
          i = "object" == typeof window,
          m = "function" == typeof importScripts,
          l = ("object" == typeof process && "object" == typeof process.versions && process.versions.node, "");
        (i || m) && (m ? l = self.location.href : "undefined" != typeof document && document.currentScript && (l = document.currentScript.src), e && (l = e), l = 0 !== l.indexOf("blob:") ? l.substr(0, l.replace(/[?#].*/, "").lastIndexOf("/") + 1) : "", m && (o = e => {
          var n = new XMLHttpRequest();
          return n.open("GET", e, !1), n.responseType = "arraybuffer", n.send(null), new Uint8Array(n.response);
        }));
        n.print || console.log.bind(console);
        var c,
          d = n.printErr || console.warn.bind(console);
        Object.assign(n, r), r = null, n.arguments && n.arguments, n.thisProgram && n.thisProgram, n.quit && n.quit, n.wasmBinary && (c = n.wasmBinary);
        var u;
        n.noExitRuntime;
        "object" != typeof WebAssembly && M("no native wasm support detected");
        var p,
          T,
          _,
          g,
          k,
          f,
          h,
          v,
          y,
          E = !1;
        function S(e, n) {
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
          }(T, e, n) : "";
        }
        function N() {
          var e = u.buffer;
          n.HEAP8 = p = new Int8Array(e), n.HEAP16 = _ = new Int16Array(e), n.HEAP32 = k = new Int32Array(e), n.HEAPU8 = T = new Uint8Array(e), n.HEAPU16 = g = new Uint16Array(e), n.HEAPU32 = f = new Uint32Array(e), n.HEAPF32 = h = new Float32Array(e), n.HEAPF64 = v = new Float64Array(e);
        }
        var I = [],
          R = [],
          w = [];
        var b = 0,
          C = null,
          O = null;
        function M(e) {
          n.onAbort && n.onAbort(e), d(e = "Aborted(" + e + ")"), E = !0, e += ". Build with -sASSERTIONS for more info.";
          var a = new WebAssembly.RuntimeError(e);
          throw s(a), a;
        }
        var P, A;
        function D(e) {
          return e.startsWith("data:application/octet-stream;base64,");
        }
        function x(e) {
          try {
            if (e == P && c) return new Uint8Array(c);
            if (o) return o(e);
            throw "both async and sync fetching of the wasm failed";
          } catch (e) {
            M(e);
          }
        }
        function U(e, n, a) {
          return function (e) {
            return c || !i && !m || "function" != typeof fetch ? Promise.resolve().then((function () {
              return x(e);
            })) : fetch(e, {
              credentials: "same-origin"
            }).then((function (n) {
              if (!n.ok) throw "failed to load wasm binary file at '" + e + "'";
              return n.arrayBuffer();
            })).catch((function () {
              return x(e);
            }));
          }(e).then((function (e) {
            return WebAssembly.instantiate(e, n);
          })).then((function (e) {
            return e;
          })).then(a, (function (e) {
            d("failed to asynchronously prepare wasm: " + e), M(e);
          }));
        }
        function F(e) {
          for (; e.length > 0;) e.shift()(n);
        }
        function L(e) {
          this.excPtr = e, this.ptr = e - 24, this.set_type = function (e) {
            f[this.ptr + 4 >> 2] = e;
          }, this.get_type = function () {
            return f[this.ptr + 4 >> 2];
          }, this.set_destructor = function (e) {
            f[this.ptr + 8 >> 2] = e;
          }, this.get_destructor = function () {
            return f[this.ptr + 8 >> 2];
          }, this.set_refcount = function (e) {
            k[this.ptr >> 2] = e;
          }, this.set_caught = function (e) {
            e = e ? 1 : 0, p[this.ptr + 12 | 0] = e;
          }, this.get_caught = function () {
            return 0 != p[this.ptr + 12 | 0];
          }, this.set_rethrown = function (e) {
            e = e ? 1 : 0, p[this.ptr + 13 | 0] = e;
          }, this.get_rethrown = function () {
            return 0 != p[this.ptr + 13 | 0];
          }, this.init = function (e, n) {
            this.set_adjusted_ptr(0), this.set_type(e), this.set_destructor(n), this.set_refcount(0), this.set_caught(!1), this.set_rethrown(!1);
          }, this.add_ref = function () {
            var e = k[this.ptr >> 2];
            k[this.ptr >> 2] = e + 1;
          }, this.release_ref = function () {
            var e = k[this.ptr >> 2];
            return k[this.ptr >> 2] = e - 1, 1 === e;
          }, this.set_adjusted_ptr = function (e) {
            f[this.ptr + 16 >> 2] = e;
          }, this.get_adjusted_ptr = function () {
            return f[this.ptr + 16 >> 2];
          }, this.get_exception_ptr = function () {
            if (xe(this.get_type())) return f[this.excPtr >> 2];
            var e = this.get_adjusted_ptr();
            return 0 !== e ? e : this.excPtr;
          };
        }
        n.locateFile ? D(P = "webp_enc_simd.wasm") || (A = P, P = n.locateFile ? n.locateFile(A, l) : l + A) : P = new URL(a(7486), a.b).href;
        var B = {};
        function G(e) {
          for (; e.length;) {
            var n = e.pop();
            e.pop()(n);
          }
        }
        function q(e) {
          return this.fromWireType(k[e >> 2]);
        }
        var j = {},
          $ = {},
          Y = {};
        function V(e, n) {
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
        function J(e, n) {
          var a = V(n, (function (e) {
            this.name = n, this.message = e;
            var a = new Error(e).stack;
            void 0 !== a && (this.stack = this.toString() + "\n" + a.replace(/^Error(:[^\n]*)?\n/, ""));
          }));
          return a.prototype = Object.create(e.prototype), a.prototype.constructor = a, a.prototype.toString = function () {
            return void 0 === this.message ? this.name : this.name + ": " + this.message;
          }, a;
        }
        var K = void 0;
        function W(e) {
          throw new K(e);
        }
        function H(e, n, a) {
          function t(n) {
            var t = a(n);
            t.length !== e.length && W("Mismatched type converter count");
            for (var s = 0; s < e.length; ++s) ne(e[s], t[s]);
          }
          e.forEach((function (e) {
            Y[e] = n;
          }));
          var s = new Array(n.length),
            o = [],
            r = 0;
          n.forEach((e, n) => {
            $.hasOwnProperty(e) ? s[n] = $[e] : (o.push(e), j.hasOwnProperty(e) || (j[e] = []), j[e].push(() => {
              s[n] = $[e], ++r === o.length && t(s);
            }));
          }), 0 === o.length && t(s);
        }
        function z(e) {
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
        var Z = void 0;
        function X(e) {
          for (var n = "", a = e; T[a];) n += Z[T[a++]];
          return n;
        }
        var Q = void 0;
        function ee(e) {
          throw new Q(e);
        }
        function ne(e, n, a = {}) {
          if (!("argPackAdvance" in n)) throw new TypeError("registerType registeredInstance requires argPackAdvance");
          var t = n.name;
          if (e || ee('type "' + t + '" must have a positive integer typeid pointer'), $.hasOwnProperty(e)) {
            if (a.ignoreDuplicateRegistrations) return;
            ee("Cannot register type '" + t + "' twice");
          }
          if ($[e] = n, delete Y[e], j.hasOwnProperty(e)) {
            var s = j[e];
            delete j[e], s.forEach(e => e());
          }
        }
        var ae = [],
          te = [{}, {
            value: void 0
          }, {
            value: null
          }, {
            value: !0
          }, {
            value: !1
          }];
        function se(e) {
          e > 4 && 0 == --te[e].refcount && (te[e] = void 0, ae.push(e));
        }
        function oe() {
          for (var e = 0, n = 5; n < te.length; ++n) void 0 !== te[n] && ++e;
          return e;
        }
        function re() {
          for (var e = 5; e < te.length; ++e) if (void 0 !== te[e]) return te[e];
          return null;
        }
        var ie = e => (e || ee("Cannot use deleted val. handle = " + e), te[e].value),
          me = e => {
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
                var n = ae.length ? ae.pop() : te.length;
                return te[n] = {
                  refcount: 1,
                  value: e
                }, n;
            }
          };
        function le(e, a, t) {
          n.hasOwnProperty(e) ? ((void 0 === t || void 0 !== n[e].overloadTable && void 0 !== n[e].overloadTable[t]) && ee("Cannot register public name '" + e + "' twice"), function (e, n, a) {
            if (void 0 === e[n].overloadTable) {
              var t = e[n];
              e[n] = function () {
                return e[n].overloadTable.hasOwnProperty(arguments.length) || ee("Function '" + a + "' called with an invalid number of arguments (" + arguments.length + ") - expects one of (" + e[n].overloadTable + ")!"), e[n].overloadTable[arguments.length].apply(this, arguments);
              }, e[n].overloadTable = [], e[n].overloadTable[t.argCount] = t;
            }
          }(n, e, e), n.hasOwnProperty(t) && ee("Cannot register multiple overloads of a function with the same number of arguments (" + t + ")!"), n[e].overloadTable[t] = a) : (n[e] = a, void 0 !== t && (n[e].numArguments = t));
        }
        function ce(e, n, a) {
          switch (n) {
            case 0:
              return function (e) {
                var n = a ? p : T;
                return this.fromWireType(n[e]);
              };
            case 1:
              return function (e) {
                var n = a ? _ : g;
                return this.fromWireType(n[e >> 1]);
              };
            case 2:
              return function (e) {
                var n = a ? k : f;
                return this.fromWireType(n[e >> 2]);
              };
            default:
              throw new TypeError("Unknown integer type: " + e);
          }
        }
        function de(e) {
          var n = De(e),
            a = X(n);
          return Ae(n), a;
        }
        function ue(e, n) {
          var a = $[e];
          return void 0 === a && ee(n + " has unknown type " + de(e)), a;
        }
        function pe(e, n) {
          switch (n) {
            case 2:
              return function (e) {
                return this.fromWireType(h[e >> 2]);
              };
            case 3:
              return function (e) {
                return this.fromWireType(v[e >> 3]);
              };
            default:
              throw new TypeError("Unknown float type: " + e);
          }
        }
        var Te = [];
        function _e(e) {
          var n = Te[e];
          return n || (e >= Te.length && (Te.length = e + 1), Te[e] = n = y.get(e)), n;
        }
        function ge(e, a, t) {
          return e.includes("j") ? function (e, a, t) {
            var s = n["dynCall_" + e];
            return t && t.length ? s.apply(null, [a].concat(t)) : s.call(null, a);
          }(e, a, t) : _e(a).apply(null, t);
        }
        function ke(e, n) {
          var a,
            t,
            s,
            o = (e = X(e)).includes("j") ? (a = e, t = n, s = [], function () {
              return s.length = 0, Object.assign(s, arguments), ge(a, t, s);
            }) : _e(n);
          return "function" != typeof o && ee("unknown function pointer with signature " + e + ": " + n), o;
        }
        var fe = void 0;
        function he(e, n, a) {
          switch (n) {
            case 0:
              return a ? function (e) {
                return p[e];
              } : function (e) {
                return T[e];
              };
            case 1:
              return a ? function (e) {
                return _[e >> 1];
              } : function (e) {
                return g[e >> 1];
              };
            case 2:
              return a ? function (e) {
                return k[e >> 2];
              } : function (e) {
                return f[e >> 2];
              };
            default:
              throw new TypeError("Unknown integer type: " + e);
          }
        }
        function ve(e, n) {
          for (var a = "", t = 0; !(t >= n / 2); ++t) {
            var s = _[e + 2 * t >> 1];
            if (0 == s) break;
            a += String.fromCharCode(s);
          }
          return a;
        }
        function ye(e, n, a) {
          if (void 0 === a && (a = 2147483647), a < 2) return 0;
          for (var t = n, s = (a -= 2) < 2 * e.length ? a / 2 : e.length, o = 0; o < s; ++o) {
            var r = e.charCodeAt(o);
            _[n >> 1] = r, n += 2;
          }
          return _[n >> 1] = 0, n - t;
        }
        function Ee(e) {
          return 2 * e.length;
        }
        function Se(e, n) {
          for (var a = 0, t = ""; !(a >= n / 4);) {
            var s = k[e + 4 * a >> 2];
            if (0 == s) break;
            if (++a, s >= 65536) {
              var o = s - 65536;
              t += String.fromCharCode(55296 | o >> 10, 56320 | 1023 & o);
            } else t += String.fromCharCode(s);
          }
          return t;
        }
        function Ne(e, n, a) {
          if (void 0 === a && (a = 2147483647), a < 4) return 0;
          for (var t = n, s = t + a - 4, o = 0; o < e.length; ++o) {
            var r = e.charCodeAt(o);
            if (r >= 55296 && r <= 57343) r = 65536 + ((1023 & r) << 10) | 1023 & e.charCodeAt(++o);
            if (k[n >> 2] = r, (n += 4) + 4 > s) break;
          }
          return k[n >> 2] = 0, n - t;
        }
        function Ie(e) {
          for (var n = 0, a = 0; a < e.length; ++a) {
            var t = e.charCodeAt(a);
            t >= 55296 && t <= 57343 && ++a, n += 4;
          }
          return n;
        }
        var Re = {};
        function we() {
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
        var be = {};
        function Ce(e) {
          var n = u.buffer;
          try {
            return u.grow(e - n.byteLength + 65535 >>> 16), N(), 1;
          } catch (e) {}
        }
        K = n.InternalError = J(Error, "InternalError"), function () {
          for (var e = new Array(256), n = 0; n < 256; ++n) e[n] = String.fromCharCode(n);
          Z = e;
        }(), Q = n.BindingError = J(Error, "BindingError"), n.count_emval_handles = oe, n.get_first_emval = re, fe = n.UnboundTypeError = J(Error, "UnboundTypeError");
        var Oe,
          Me = {
            k: function (e, n, a) {
              throw new L(e).init(n, a), e;
            },
            m: function (e) {
              var n = B[e];
              delete B[e];
              var a = n.rawConstructor,
                t = n.rawDestructor,
                s = n.fields;
              H([e], s.map(e => e.getterReturnType).concat(s.map(e => e.setterArgumentType)), e => {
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
                      c(d, e, l.toWireType(a, n)), G(a);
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
                  readValueFromPointer: q,
                  destructorFunction: t
                }];
              });
            },
            o: function (e, n, a, t, s) {},
            t: function (e, n, a, t, s) {
              var o = z(a);
              ne(e, {
                name: n = X(n),
                fromWireType: function (e) {
                  return !!e;
                },
                toWireType: function (e, n) {
                  return n ? t : s;
                },
                argPackAdvance: 8,
                readValueFromPointer: function (e) {
                  var t;
                  if (1 === a) t = p;else if (2 === a) t = _;else {
                    if (4 !== a) throw new TypeError("Unknown boolean type size: " + n);
                    t = k;
                  }
                  return this.fromWireType(t[e >> o]);
                },
                destructorFunction: null
              });
            },
            s: function (e, n) {
              ne(e, {
                name: n = X(n),
                fromWireType: function (e) {
                  var n = ie(e);
                  return se(e), n;
                },
                toWireType: function (e, n) {
                  return me(n);
                },
                argPackAdvance: 8,
                readValueFromPointer: q,
                destructorFunction: null
              });
            },
            q: function (e, n, a, t) {
              var s = z(a);
              function o() {}
              n = X(n), o.values = {}, ne(e, {
                name: n,
                constructor: o,
                fromWireType: function (e) {
                  return this.constructor.values[e];
                },
                toWireType: function (e, n) {
                  return n.value;
                },
                argPackAdvance: 8,
                readValueFromPointer: ce(n, s, t),
                destructorFunction: null
              }), le(n, o);
            },
            d: function (e, n, a) {
              var t = ue(e, "enum");
              n = X(n);
              var s = t.constructor,
                o = Object.create(t.constructor.prototype, {
                  value: {
                    value: a
                  },
                  constructor: {
                    value: V(t.name + "_" + n, (function () {}))
                  }
                });
              s.values[a] = o, s[n] = o;
            },
            h: function (e, n, a) {
              var t = z(a);
              ne(e, {
                name: n = X(n),
                fromWireType: function (e) {
                  return e;
                },
                toWireType: function (e, n) {
                  return n;
                },
                argPackAdvance: 8,
                readValueFromPointer: pe(n, t),
                destructorFunction: null
              });
            },
            f: function (e, a, t, s, o, r, i) {
              var m = function (e, n) {
                for (var a = [], t = 0; t < e; t++) a.push(f[n + 4 * t >> 2]);
                return a;
              }(a, t);
              e = X(e), o = ke(s, o), le(e, (function () {
                !function (e, n) {
                  var a = [],
                    t = {};
                  throw n.forEach((function e(n) {
                    t[n] || $[n] || (Y[n] ? Y[n].forEach(e) : (a.push(n), t[n] = !0));
                  })), new fe(e + ": " + a.map(de).join([", "]));
                }("Cannot call " + e + " due to unbound types", m);
              }), a - 1), H([], m, (function (t) {
                var s = [t[0], null].concat(t.slice(1));
                return function (e, a, t) {
                  n.hasOwnProperty(e) || W("Replacing nonexistant public symbol"), void 0 !== n[e].overloadTable && void 0 !== t ? n[e].overloadTable[t] = a : (n[e] = a, n[e].argCount = t);
                }(e, function (e, n, a, t, s) {
                  var o = n.length;
                  o < 2 && ee("argTypes array size mismatch! Must at least get return value and 'this' types!");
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
                    arguments.length !== c && ee("function " + e + " called with " + arguments.length + " arguments, expected " + c + " args!"), p.length = 0, u.length = r ? 2 : 1, u[0] = s, r && (a = n[1].toWireType(p, this), u[1] = a);
                    for (var o = 0; o < c; ++o) d[o] = n[o + 2].toWireType(p, arguments[o]), u.push(d[o]);
                    return function (e) {
                      if (i) G(p);else for (var t = r ? 1 : 2; t < n.length; t++) {
                        var s = 1 === t ? a : d[t - 2];
                        null !== n[t].destructorFunction && n[t].destructorFunction(s);
                      }
                      if (l) return n[0].fromWireType(e);
                    }(t.apply(null, u));
                  };
                }(e, s, null, o, r), a - 1), [];
              }));
            },
            c: function (e, n, a, t, s) {
              n = X(n), -1 === s && (s = 4294967295);
              var o = z(a),
                r = e => e;
              if (0 === t) {
                var i = 32 - 8 * a;
                r = e => e << i >>> i;
              }
              var m = n.includes("unsigned");
              ne(e, {
                name: n,
                fromWireType: r,
                toWireType: m ? function (e, n) {
                  return this.name, n >>> 0;
                } : function (e, n) {
                  return this.name, n;
                },
                argPackAdvance: 8,
                readValueFromPointer: he(n, o, 0 !== t),
                destructorFunction: null
              });
            },
            b: function (e, n, a) {
              var t = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array][n];
              function s(e) {
                var n = f,
                  a = n[e >>= 2],
                  s = n[e + 1];
                return new t(n.buffer, s, a);
              }
              ne(e, {
                name: a = X(a),
                fromWireType: s,
                argPackAdvance: 8,
                readValueFromPointer: s
              }, {
                ignoreDuplicateRegistrations: !0
              });
            },
            i: function (e, n) {
              var a = "std::string" === (n = X(n));
              ne(e, {
                name: n,
                fromWireType: function (e) {
                  var n,
                    t = f[e >> 2],
                    s = e + 4;
                  if (a) for (var o = s, r = 0; r <= t; ++r) {
                    var i = s + r;
                    if (r == t || 0 == T[i]) {
                      var m = S(o, i - o);
                      void 0 === n ? n = m : (n += String.fromCharCode(0), n += m), o = i + 1;
                    }
                  } else {
                    var l = new Array(t);
                    for (r = 0; r < t; ++r) l[r] = String.fromCharCode(T[s + r]);
                    n = l.join("");
                  }
                  return Ae(e), n;
                },
                toWireType: function (e, n) {
                  var t;
                  n instanceof ArrayBuffer && (n = new Uint8Array(n));
                  var s = "string" == typeof n;
                  s || n instanceof Uint8Array || n instanceof Uint8ClampedArray || n instanceof Int8Array || ee("Cannot pass non-string to std::string"), t = a && s ? function (e) {
                    for (var n = 0, a = 0; a < e.length; ++a) {
                      var t = e.charCodeAt(a);
                      t <= 127 ? n++ : t <= 2047 ? n += 2 : t >= 55296 && t <= 57343 ? (n += 4, ++a) : n += 3;
                    }
                    return n;
                  }(n) : n.length;
                  var o = Pe(4 + t + 1),
                    r = o + 4;
                  if (f[o >> 2] = t, a && s) (function (e, n, a, t) {
                    if (!(t > 0)) return 0;
                    for (var s = a, o = a + t - 1, r = 0; r < e.length; ++r) {
                      var i = e.charCodeAt(r);
                      if (i >= 55296 && i <= 57343 && (i = 65536 + ((1023 & i) << 10) | 1023 & e.charCodeAt(++r)), i <= 127) {
                        if (a >= o) break;
                        n[a++] = i;
                      } else if (i <= 2047) {
                        if (a + 1 >= o) break;
                        n[a++] = 192 | i >> 6, n[a++] = 128 | 63 & i;
                      } else if (i <= 65535) {
                        if (a + 2 >= o) break;
                        n[a++] = 224 | i >> 12, n[a++] = 128 | i >> 6 & 63, n[a++] = 128 | 63 & i;
                      } else {
                        if (a + 3 >= o) break;
                        n[a++] = 240 | i >> 18, n[a++] = 128 | i >> 12 & 63, n[a++] = 128 | i >> 6 & 63, n[a++] = 128 | 63 & i;
                      }
                    }
                    n[a] = 0;
                  })(n, T, r, t + 1);else if (s) for (var i = 0; i < t; ++i) {
                    var m = n.charCodeAt(i);
                    m > 255 && (Ae(r), ee("String has UTF-16 code units that do not fit in 8 bits")), T[r + i] = m;
                  } else for (i = 0; i < t; ++i) T[r + i] = n[i];
                  return null !== e && e.push(Ae, o), o;
                },
                argPackAdvance: 8,
                readValueFromPointer: q,
                destructorFunction: function (e) {
                  Ae(e);
                }
              });
            },
            e: function (e, n, a) {
              var t, s, o, r, i;
              a = X(a), 2 === n ? (t = ve, s = ye, r = Ee, o = () => g, i = 1) : 4 === n && (t = Se, s = Ne, r = Ie, o = () => f, i = 2), ne(e, {
                name: a,
                fromWireType: function (e) {
                  for (var a, s = f[e >> 2], r = o(), m = e + 4, l = 0; l <= s; ++l) {
                    var c = e + 4 + l * n;
                    if (l == s || 0 == r[c >> i]) {
                      var d = t(m, c - m);
                      void 0 === a ? a = d : (a += String.fromCharCode(0), a += d), m = c + n;
                    }
                  }
                  return Ae(e), a;
                },
                toWireType: function (e, t) {
                  "string" != typeof t && ee("Cannot pass non-string to C++ string type " + a);
                  var o = r(t),
                    m = Pe(4 + o + n);
                  return f[m >> 2] = o >> i, s(t, m + 4, o + n), null !== e && e.push(Ae, m), m;
                },
                argPackAdvance: 8,
                readValueFromPointer: q,
                destructorFunction: function (e) {
                  Ae(e);
                }
              });
            },
            n: function (e, n, a, t, s, o) {
              B[e] = {
                name: X(n),
                rawConstructor: ke(a, t),
                rawDestructor: ke(s, o),
                fields: []
              };
            },
            a: function (e, n, a, t, s, o, r, i, m, l) {
              B[e].fields.push({
                fieldName: X(n),
                getterReturnType: a,
                getter: ke(t, s),
                getterContext: o,
                setterArgumentType: r,
                setter: ke(i, m),
                setterContext: l
              });
            },
            u: function (e, n) {
              ne(e, {
                isVoid: !0,
                name: n = X(n),
                argPackAdvance: 0,
                fromWireType: function () {},
                toWireType: function (e, n) {}
              });
            },
            j: se,
            w: function (e) {
              return 0 === e ? me(we()) : (e = void 0 === (a = Re[n = e]) ? X(n) : a, me(we()[e]));
              var n, a;
            },
            l: function (e) {
              e > 4 && (te[e].refcount += 1);
            },
            v: function (e, n, a, t) {
              e = ie(e);
              var s = be[n];
              return s || (s = function (e) {
                var n = new Array(e + 1);
                return function (a, t, s) {
                  n[0] = a;
                  for (var o = 0; o < e; ++o) {
                    var r = ue(f[t + 4 * o >> 2], "parameter " + o);
                    n[o + 1] = r.readValueFromPointer(s), s += r.argPackAdvance;
                  }
                  var i = new (a.bind.apply(a, n))();
                  return me(i);
                };
              }(n), be[n] = s), s(e, a, t);
            },
            g: function () {
              M("");
            },
            r: function (e, n, a) {
              T.copyWithin(e, n, n + a);
            },
            p: function (e) {
              var n,
                a,
                t = T.length,
                s = 2147483648;
              if ((e >>>= 0) > s) return !1;
              for (var o = 1; o <= 4; o *= 2) {
                var r = t * (1 + .2 / o);
                if (r = Math.min(r, e + 100663296), Ce(Math.min(s, (n = Math.max(e, r)) + ((a = 65536) - n % a) % a))) return !0;
              }
              return !1;
            }
          },
          Pe = (function () {
            var e,
              a,
              t,
              o,
              r = {
                a: Me
              };
            function i(e, a) {
              var t,
                s = e.exports;
              return n.asm = s, u = n.asm.x, N(), y = n.asm.D, t = n.asm.y, R.unshift(t), function () {
                if (b--, n.monitorRunDependencies && n.monitorRunDependencies(b), 0 == b && (null !== C && (clearInterval(C), C = null), O)) {
                  var e = O;
                  O = null, e();
                }
              }(), s;
            }
            if (b++, n.monitorRunDependencies && n.monitorRunDependencies(b), n.instantiateWasm) try {
              return n.instantiateWasm(r, i);
            } catch (e) {
              d("Module.instantiateWasm callback failed with error: " + e), s(e);
            }
            (e = c, a = P, t = r, o = function (e) {
              i(e.instance);
            }, e || "function" != typeof WebAssembly.instantiateStreaming || D(a) || "function" != typeof fetch ? U(a, t, o) : fetch(a, {
              credentials: "same-origin"
            }).then((function (e) {
              return WebAssembly.instantiateStreaming(e, t).then(o, (function (e) {
                return d("wasm streaming compile failed: " + e), d("falling back to ArrayBuffer instantiation"), U(a, t, o);
              }));
            }))).catch(s);
          }(), function () {
            return (Pe = n.asm.z).apply(null, arguments);
          }),
          Ae = function () {
            return (Ae = n.asm.A).apply(null, arguments);
          },
          De = n.___getTypeName = function () {
            return (De = n.___getTypeName = n.asm.B).apply(null, arguments);
          },
          xe = (n.__embind_initialize_bindings = function () {
            return (n.__embind_initialize_bindings = n.asm.C).apply(null, arguments);
          }, function () {
            return (xe = n.asm.E).apply(null, arguments);
          });
        n.dynCall_jiiii = function () {
          return (n.dynCall_jiiii = n.asm.F).apply(null, arguments);
        };
        function Ue() {
          function e() {
            Oe || (Oe = !0, n.calledRun = !0, E || (F(R), t(n), n.onRuntimeInitialized && n.onRuntimeInitialized(), function () {
              if (n.postRun) for ("function" == typeof n.postRun && (n.postRun = [n.postRun]); n.postRun.length;) e = n.postRun.shift(), w.unshift(e);
              var e;
              F(w);
            }()));
          }
          b > 0 || (!function () {
            if (n.preRun) for ("function" == typeof n.preRun && (n.preRun = [n.preRun]); n.preRun.length;) e = n.preRun.shift(), I.unshift(e);
            var e;
            F(I);
          }(), b > 0 || (n.setStatus ? (n.setStatus("Running..."), setTimeout((function () {
            setTimeout((function () {
              n.setStatus("");
            }), 1), e();
          }), 1)) : e()));
        }
        if (O = function e() {
          Oe || Ue(), Oe || (O = e);
        }, n.preInit) for ("function" == typeof n.preInit && (n.preInit = [n.preInit]); n.preInit.length > 0;) n.preInit.pop()();
        return Ue(), n.ready;
      };
    })();
    const Qo = Xo,
      er = {
        quality: 75,
        target_size: 0,
        target_PSNR: 0,
        method: 4,
        sns_strength: 50,
        filter_strength: 60,
        filter_sharpness: 0,
        filter_type: 1,
        partitions: 0,
        segments: 4,
        pass: 1,
        show_compressed: 0,
        preprocessing: 0,
        autofilter: 0,
        partition_limit: 0,
        alpha_compression: 1,
        alpha_filtering: 1,
        alpha_quality: 100,
        lossless: 0,
        exact: 0,
        image_hint: 0,
        emulate_jpeg_size: 0,
        thread_level: 0,
        low_memory: 0,
        near_lossless: 100,
        use_delta_palette: 0,
        use_sharp_yuv: 0
      };
    function nr(e, n, a = {}) {
      let t;
      return n && (t = (e, a) => {
        const t = new WebAssembly.Instance(n, e);
        return a(t), t.exports;
      }), e({
        noInitialRun: !0,
        instantiateWasm: t,
        ...a
      });
    }