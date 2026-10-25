1: [function (u, p, m) {
            "use strict";

            Object.defineProperty(m, "__esModule", {
              value: !0
            }), m.default = void 0;
            function b($) {
              "@babel/helpers - typeof";

              return b = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (I) {
                return typeof I;
              } : function (I) {
                return I && typeof Symbol == "function" && I.constructor === Symbol && I !== Symbol.prototype ? "symbol" : typeof I;
              }, b($);
            }
            i(b, "_typeof");
            function g($, I) {
              if (!($ instanceof I)) throw new TypeError("Cannot call a class as a function");
            }
            i(g, "_classCallCheck");
            function _($, I) {
              for (var R = 0; R < I.length; R++) {
                var M = I[R];
                M.enumerable = M.enumerable || !1, M.configurable = !0, "value" in M && (M.writable = !0), Object.defineProperty($, x(M.key), M);
              }
            }
            i(_, "_defineProperties");
            function k($, I, R) {
              return I && _($.prototype, I), R && _($, R), Object.defineProperty($, "prototype", {
                writable: !1
              }), $;
            }
            i(k, "_createClass");
            function x($) {
              var I = C($, "string");
              return b(I) == "symbol" ? I : I + "";
            }
            i(x, "_toPropertyKey");
            function C($, I) {
              if (b($) != "object" || !$) return $;
              var R = $[Symbol.toPrimitive];
              if (R !== void 0) {
                var M = R.call($, I || "default");
                if (b(M) != "object") return M;
                throw new TypeError("@@toPrimitive must return a primitive value.");
              }
              return (I === "string" ? String : Number)($);
            }
            i(C, "_toPrimitive");
            var E = m.default = (function () {
                function $() {
                  var I = this,
                    R = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {},
                    M = R.defaultLayoutOptions,
                    P = M === void 0 ? {} : M,
                    j = R.algorithms,
                    L = j === void 0 ? ["layered", "stress", "mrtree", "radial", "force", "disco", "sporeOverlap", "sporeCompaction", "rectpacking"] : j,
                    z = R.workerFactory,
                    B = R.workerUrl;
                  if (g(this, $), this.defaultLayoutOptions = P, this.initialized = !1, typeof B > "u" && typeof z > "u") throw new Error("Cannot construct an ELK without both 'workerUrl' and 'workerFactory'.");
                  var F = z;
                  typeof B < "u" && typeof z > "u" && (F = i(function (Z) {
                    return new Worker(Z);
                  }, "factory"));
                  var q = F(B);
                  if (typeof q.postMessage != "function") throw new TypeError("Created worker does not provide the required 'postMessage' function.");
                  this.worker = new A(q), this.worker.postMessage({
                    cmd: "register",
                    algorithms: L
                  }).then(function (H) {
                    return I.initialized = !0;
                  }).catch(console.err);
                }
                return i($, "ELK"), k($, [{
                  key: "layout",
                  value: i(function (R) {
                    var M = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
                      P = M.layoutOptions,
                      j = P === void 0 ? this.defaultLayoutOptions : P,
                      L = M.logging,
                      z = L === void 0 ? !1 : L,
                      B = M.measureExecutionTime,
                      F = B === void 0 ? !1 : B;
                    return R ? this.worker.postMessage({
                      cmd: "layout",
                      graph: R,
                      layoutOptions: j,
                      options: {
                        logging: z,
                        measureExecutionTime: F
                      }
                    }) : Promise.reject(new Error("Missing mandatory parameter 'graph'."));
                  }, "layout")
                }, {
                  key: "knownLayoutAlgorithms",
                  value: i(function () {
                    return this.worker.postMessage({
                      cmd: "algorithms"
                    });
                  }, "knownLayoutAlgorithms")
                }, {
                  key: "knownLayoutOptions",
                  value: i(function () {
                    return this.worker.postMessage({
                      cmd: "options"
                    });
                  }, "knownLayoutOptions")
                }, {
                  key: "knownLayoutCategories",
                  value: i(function () {
                    return this.worker.postMessage({
                      cmd: "categories"
                    });
                  }, "knownLayoutCategories")
                }, {
                  key: "terminateWorker",
                  value: i(function () {
                    this.worker && this.worker.terminate();
                  }, "terminateWorker")
                }]);
              })(),
              A = (function () {
                function $(I) {
                  var R = this;
                  if (g(this, $), I === void 0) throw new Error("Missing mandatory parameter 'worker'.");
                  this.resolvers = {}, this.worker = I, this.worker.onmessage = function (M) {
                    setTimeout(function () {
                      R.receive(R, M);
                    }, 0);
                  };
                }
                return i($, "PromisedWorker"), k($, [{
                  key: "postMessage",
                  value: i(function (R) {
                    var M = this.id || 0;
                    this.id = M + 1, R.id = M;
                    var P = this;
                    return new Promise(function (j, L) {
                      P.resolvers[M] = function (z, B) {
                        z ? (P.convertGwtStyleError(z), L(z)) : j(B);
                      }, P.worker.postMessage(R);
                    });
                  }, "postMessage")
                }, {
                  key: "receive",
                  value: i(function (R, M) {
                    var P = M.data,
                      j = R.resolvers[P.id];
                    j && (delete R.resolvers[P.id], P.error ? j(P.error) : j(null, P.data));
                  }, "receive")
                }, {
                  key: "terminate",
                  value: i(function () {
                    this.worker && this.worker.terminate();
                  }, "terminate")
                }, {
                  key: "convertGwtStyleError",
                  value: i(function (R) {
                    if (R) {
                      var M = R.__java$exception;
                      M && (M.cause && M.cause.backingJsObject && (R.cause = M.cause.backingJsObject, this.convertGwtStyleError(R.cause)), delete R.__java$exception);
                    }
                  }, "convertGwtStyleError")
                }]);
              })();
          }, {}]