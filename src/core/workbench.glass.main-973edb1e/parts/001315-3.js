3: [function (s, o, a) {
          "use strict";

          function l(I) {
            "@babel/helpers - typeof";

            return l = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (A) {
              return typeof A;
            } : function (A) {
              return A && typeof Symbol == "function" && A.constructor === Symbol && A !== Symbol.prototype ? "symbol" : typeof A;
            }, l(I);
          }
          function c(I, A) {
            for (var P = 0; P < A.length; P++) {
              var M = A[P];
              M.enumerable = M.enumerable || !1, M.configurable = !0, "value" in M && (M.writable = !0), Object.defineProperty(I, d(M.key), M);
            }
          }
          function u(I, A, P) {
            return A && c(I.prototype, A), P && c(I, P), Object.defineProperty(I, "prototype", {
              writable: !1
            }), I;
          }
          function d(I) {
            var A = h(I, "string");
            return l(A) == "symbol" ? A : A + "";
          }
          function h(I, A) {
            if (l(I) != "object" || !I) return I;
            var P = I[Symbol.toPrimitive];
            if (P !== void 0) {
              var M = P.call(I, A || "default");
              if (l(M) != "object") return M;
              throw new TypeError("@@toPrimitive must return a primitive value.");
            }
            return (A === "string" ? String : Number)(I);
          }
          function p(I, A) {
            if (!(I instanceof A)) throw new TypeError("Cannot call a class as a function");
          }
          function f(I, A, P) {
            return A = y(A), g(I, b() ? Reflect.construct(A, P || [], y(I).constructor) : A.apply(I, P));
          }
          function g(I, A) {
            if (A && (l(A) == "object" || typeof A == "function")) return A;
            if (A !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
            return _(I);
          }
          function _(I) {
            if (I === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return I;
          }
          function b() {
            try {
              var I = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
            } catch {}
            return (b = function () {
              return !!I;
            })();
          }
          function y(I) {
            return y = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (A) {
              return A.__proto__ || Object.getPrototypeOf(A);
            }, y(I);
          }
          function S(I, A) {
            if (typeof A != "function" && A !== null) throw new TypeError("Super expression must either be null or a function");
            I.prototype = Object.create(A && A.prototype, {
              constructor: {
                value: I,
                writable: !0,
                configurable: !0
              }
            }), Object.defineProperty(I, "prototype", {
              writable: !1
            }), A && k(I, A);
          }
          function k(I, A) {
            return k = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (P, M) {
              return P.__proto__ = M, P;
            }, k(I, A);
          }
          var w = s("./elk-api.js").default,
            T = (function (I) {
              function A() {
                var P = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
                p(this, A);
                var M = Object.assign({}, P),
                  N = !1;
                try {
                  s.resolve("web-worker"), N = !0;
                } catch {}
                if (P.workerUrl) if (N) {
                  var O = s("web-worker");
                  M.workerFactory = function ($) {
                    return new O($);
                  };
                } else console.warn(`Web worker requested but 'web-worker' package not installed. 
Consider installing the package or pass your own 'workerFactory' to ELK's constructor.
... Falling back to non-web worker version.`);
                if (!M.workerFactory) {
                  var U = s("./elk-worker.min.js"),
                    j = U.Worker;
                  M.workerFactory = function ($) {
                    return new j($);
                  };
                }
                return f(this, A, [M]);
              }
              return S(A, I), u(A);
            })(w);
          Object.defineProperty(o.exports, "__esModule", {
            value: !0
          }), o.exports = T, T.default = T;
        }, {
          "./elk-api.js": 1,
          "./elk-worker.min.js": 2,
          "web-worker": 4
        }],
        4: [function (s, o, a) {
          "use strict";

          var l = typeof Worker < "u" ? Worker : void 0;
          o.exports = l;
        }, {}]