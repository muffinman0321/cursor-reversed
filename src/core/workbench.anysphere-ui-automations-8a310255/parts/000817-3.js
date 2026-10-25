3: [function (u, p, m) {
            "use strict";

            function b(z) {
              "@babel/helpers - typeof";

              return b = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (B) {
                return typeof B;
              } : function (B) {
                return B && typeof Symbol == "function" && B.constructor === Symbol && B !== Symbol.prototype ? "symbol" : typeof B;
              }, b(z);
            }
            i(b, "_typeof");
            function g(z, B) {
              for (var F = 0; F < B.length; F++) {
                var q = B[F];
                q.enumerable = q.enumerable || !1, q.configurable = !0, "value" in q && (q.writable = !0), Object.defineProperty(z, k(q.key), q);
              }
            }
            i(g, "_defineProperties");
            function _(z, B, F) {
              return B && g(z.prototype, B), F && g(z, F), Object.defineProperty(z, "prototype", {
                writable: !1
              }), z;
            }
            i(_, "_createClass");
            function k(z) {
              var B = x(z, "string");
              return b(B) == "symbol" ? B : B + "";
            }
            i(k, "_toPropertyKey");
            function x(z, B) {
              if (b(z) != "object" || !z) return z;
              var F = z[Symbol.toPrimitive];
              if (F !== void 0) {
                var q = F.call(z, B || "default");
                if (b(q) != "object") return q;
                throw new TypeError("@@toPrimitive must return a primitive value.");
              }
              return (B === "string" ? String : Number)(z);
            }
            i(x, "_toPrimitive");
            function C(z, B) {
              if (!(z instanceof B)) throw new TypeError("Cannot call a class as a function");
            }
            i(C, "_classCallCheck");
            function E(z, B, F) {
              return B = R(B), A(z, I() ? Reflect.construct(B, F || [], R(z).constructor) : B.apply(z, F));
            }
            i(E, "_callSuper");
            function A(z, B) {
              if (B && (b(B) == "object" || typeof B == "function")) return B;
              if (B !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
              return $(z);
            }
            i(A, "_possibleConstructorReturn");
            function $(z) {
              if (z === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return z;
            }
            i($, "_assertThisInitialized");
            function I() {
              try {
                var z = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
              } catch {}
              return (I = i(function () {
                return !!z;
              }, "_isNativeReflectConstruct"))();
            }
            i(I, "_isNativeReflectConstruct");
            function R(z) {
              return R = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (B) {
                return B.__proto__ || Object.getPrototypeOf(B);
              }, R(z);
            }
            i(R, "_getPrototypeOf");
            function M(z, B) {
              if (typeof B != "function" && B !== null) throw new TypeError("Super expression must either be null or a function");
              z.prototype = Object.create(B && B.prototype, {
                constructor: {
                  value: z,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(z, "prototype", {
                writable: !1
              }), B && P(z, B);
            }
            i(M, "_inherits");
            function P(z, B) {
              return P = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (F, q) {
                return F.__proto__ = q, F;
              }, P(z, B);
            }
            i(P, "_setPrototypeOf");
            var j = u("./elk-api.js").default,
              L = (function (z) {
                function B() {
                  var F = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
                  C(this, B);
                  var q = Object.assign({}, F),
                    H = !1;
                  try {
                    u.resolve("web-worker"), H = !0;
                  } catch {}
                  if (F.workerUrl) if (H) {
                    var Z = u("web-worker");
                    q.workerFactory = function (X) {
                      return new Z(X);
                    };
                  } else console.warn(`Web worker requested but 'web-worker' package not installed. 
Consider installing the package or pass your own 'workerFactory' to ELK's constructor.
... Falling back to non-web worker version.`);
                  if (!q.workerFactory) {
                    var V = u("./elk-worker.min.js"),
                      K = V.Worker;
                    q.workerFactory = function (X) {
                      return new K(X);
                    };
                  }
                  return E(this, B, [q]);
                }
                return i(B, "ELKNode"), M(B, z), _(B);
              })(j);
            Object.defineProperty(p.exports, "__esModule", {
              value: !0
            }), p.exports = L, L.default = L;
          }, {
            "./elk-api.js": 1,
            "./elk-worker.min.js": 2,
            "web-worker": 4
          }],
          4: [function (u, p, m) {
            "use strict";

            var b = typeof Worker < "u" ? Worker : void 0;
            p.exports = b;
          }, {}]