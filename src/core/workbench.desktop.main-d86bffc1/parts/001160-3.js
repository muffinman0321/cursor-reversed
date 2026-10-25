3: [function (s, o, a) {
          "use strict";

          function c(D) {
            "@babel/helpers - typeof";

            return c = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (L) {
              return typeof L;
            } : function (L) {
              return L && typeof Symbol == "function" && L.constructor === Symbol && L !== Symbol.prototype ? "symbol" : typeof L;
            }, c(D);
          }
          function l(D, L) {
            for (var O = 0; O < L.length; O++) {
              var F = L[O];
              F.enumerable = F.enumerable || !1, F.configurable = !0, "value" in F && (F.writable = !0), Object.defineProperty(D, h(F.key), F);
            }
          }
          function u(D, L, O) {
            return L && l(D.prototype, L), O && l(D, O), Object.defineProperty(D, "prototype", {
              writable: !1
            }), D;
          }
          function h(D) {
            var L = p(D, "string");
            return c(L) == "symbol" ? L : L + "";
          }
          function p(D, L) {
            if (c(D) != "object" || !D) return D;
            var O = D[Symbol.toPrimitive];
            if (O !== void 0) {
              var F = O.call(D, L || "default");
              if (c(F) != "object") return F;
              throw new TypeError("@@toPrimitive must return a primitive value.");
            }
            return (L === "string" ? String : Number)(D);
          }
          function g(D, L) {
            if (!(D instanceof L)) throw new TypeError("Cannot call a class as a function");
          }
          function f(D, L, O) {
            return L = w(L), v(D, y() ? Reflect.construct(L, O || [], w(D).constructor) : L.apply(D, O));
          }
          function v(D, L) {
            if (L && (c(L) == "object" || typeof L == "function")) return L;
            if (L !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
            return b(D);
          }
          function b(D) {
            if (D === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return D;
          }
          function y() {
            try {
              var D = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
            } catch {}
            return (y = function () {
              return !!D;
            })();
          }
          function w(D) {
            return w = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (L) {
              return L.__proto__ || Object.getPrototypeOf(L);
            }, w(D);
          }
          function E(D, L) {
            if (typeof L != "function" && L !== null) throw new TypeError("Super expression must either be null or a function");
            D.prototype = Object.create(L && L.prototype, {
              constructor: {
                value: D,
                writable: !0,
                configurable: !0
              }
            }), Object.defineProperty(D, "prototype", {
              writable: !1
            }), L && x(D, L);
          }
          function x(D, L) {
            return x = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (O, F) {
              return O.__proto__ = F, O;
            }, x(D, L);
          }
          var A = s("./elk-api.js").default,
            M = (function (D) {
              function L() {
                var O = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
                g(this, L);
                var F = Object.assign({}, O),
                  H = !1;
                try {
                  s.resolve("web-worker"), H = !0;
                } catch {}
                if (O.workerUrl) if (H) {
                  var B = s("web-worker");
                  F.workerFactory = function (q) {
                    return new B(q);
                  };
                } else console.warn(`Web worker requested but 'web-worker' package not installed. 
Consider installing the package or pass your own 'workerFactory' to ELK's constructor.
... Falling back to non-web worker version.`);
                if (!F.workerFactory) {
                  var G = s("./elk-worker.min.js"),
                    j = G.Worker;
                  F.workerFactory = function (q) {
                    return new j(q);
                  };
                }
                return f(this, L, [F]);
              }
              return E(L, D), u(L);
            })(A);
          Object.defineProperty(o.exports, "__esModule", {
            value: !0
          }), o.exports = M, M.default = M;
        }, {
          "./elk-api.js": 1,
          "./elk-worker.min.js": 2,
          "web-worker": 4
        }],
        4: [function (s, o, a) {
          "use strict";

          var c = typeof Worker < "u" ? Worker : void 0;
          o.exports = c;
        }, {}]