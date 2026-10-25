1: [function (s, o, a) {
          "use strict";

          Object.defineProperty(a, "__esModule", {
            value: !0
          }), a.default = void 0;
          function l(_) {
            "@babel/helpers - typeof";

            return l = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (b) {
              return typeof b;
            } : function (b) {
              return b && typeof Symbol == "function" && b.constructor === Symbol && b !== Symbol.prototype ? "symbol" : typeof b;
            }, l(_);
          }
          function c(_, b) {
            if (!(_ instanceof b)) throw new TypeError("Cannot call a class as a function");
          }
          function u(_, b) {
            for (var y = 0; y < b.length; y++) {
              var S = b[y];
              S.enumerable = S.enumerable || !1, S.configurable = !0, "value" in S && (S.writable = !0), Object.defineProperty(_, h(S.key), S);
            }
          }
          function d(_, b, y) {
            return b && u(_.prototype, b), y && u(_, y), Object.defineProperty(_, "prototype", {
              writable: !1
            }), _;
          }
          function h(_) {
            var b = p(_, "string");
            return l(b) == "symbol" ? b : b + "";
          }
          function p(_, b) {
            if (l(_) != "object" || !_) return _;
            var y = _[Symbol.toPrimitive];
            if (y !== void 0) {
              var S = y.call(_, b || "default");
              if (l(S) != "object") return S;
              throw new TypeError("@@toPrimitive must return a primitive value.");
            }
            return (b === "string" ? String : Number)(_);
          }
          var f = a.default = (function () {
              function _() {
                var b = this,
                  y = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {},
                  S = y.defaultLayoutOptions,
                  k = S === void 0 ? {} : S,
                  w = y.algorithms,
                  T = w === void 0 ? ["layered", "stress", "mrtree", "radial", "force", "disco", "sporeOverlap", "sporeCompaction", "rectpacking"] : w,
                  I = y.workerFactory,
                  A = y.workerUrl;
                if (c(this, _), this.defaultLayoutOptions = k, this.initialized = !1, typeof A > "u" && typeof I > "u") throw new Error("Cannot construct an ELK without both 'workerUrl' and 'workerFactory'.");
                var P = I;
                typeof A < "u" && typeof I > "u" && (P = function (O) {
                  return new Worker(O);
                });
                var M = P(A);
                if (typeof M.postMessage != "function") throw new TypeError("Created worker does not provide the required 'postMessage' function.");
                this.worker = new g(M), this.worker.postMessage({
                  cmd: "register",
                  algorithms: T
                }).then(function (N) {
                  return b.initialized = !0;
                }).catch(console.err);
              }
              return d(_, [{
                key: "layout",
                value: function (y) {
                  var S = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
                    k = S.layoutOptions,
                    w = k === void 0 ? this.defaultLayoutOptions : k,
                    T = S.logging,
                    I = T === void 0 ? !1 : T,
                    A = S.measureExecutionTime,
                    P = A === void 0 ? !1 : A;
                  return y ? this.worker.postMessage({
                    cmd: "layout",
                    graph: y,
                    layoutOptions: w,
                    options: {
                      logging: I,
                      measureExecutionTime: P
                    }
                  }) : Promise.reject(new Error("Missing mandatory parameter 'graph'."));
                }
              }, {
                key: "knownLayoutAlgorithms",
                value: function () {
                  return this.worker.postMessage({
                    cmd: "algorithms"
                  });
                }
              }, {
                key: "knownLayoutOptions",
                value: function () {
                  return this.worker.postMessage({
                    cmd: "options"
                  });
                }
              }, {
                key: "knownLayoutCategories",
                value: function () {
                  return this.worker.postMessage({
                    cmd: "categories"
                  });
                }
              }, {
                key: "terminateWorker",
                value: function () {
                  this.worker && this.worker.terminate();
                }
              }]);
            })(),
            g = (function () {
              function _(b) {
                var y = this;
                if (c(this, _), b === void 0) throw new Error("Missing mandatory parameter 'worker'.");
                this.resolvers = {}, this.worker = b, this.worker.onmessage = function (S) {
                  setTimeout(function () {
                    y.receive(y, S);
                  }, 0);
                };
              }
              return d(_, [{
                key: "postMessage",
                value: function (y) {
                  var S = this.id || 0;
                  this.id = S + 1, y.id = S;
                  var k = this;
                  return new Promise(function (w, T) {
                    k.resolvers[S] = function (I, A) {
                      I ? (k.convertGwtStyleError(I), T(I)) : w(A);
                    }, k.worker.postMessage(y);
                  });
                }
              }, {
                key: "receive",
                value: function (y, S) {
                  var k = S.data,
                    w = y.resolvers[k.id];
                  w && (delete y.resolvers[k.id], k.error ? w(k.error) : w(null, k.data));
                }
              }, {
                key: "terminate",
                value: function () {
                  this.worker && this.worker.terminate();
                }
              }, {
                key: "convertGwtStyleError",
                value: function (y) {
                  if (y) {
                    var S = y.__java$exception;
                    S && (S.cause && S.cause.backingJsObject && (y.cause = S.cause.backingJsObject, this.convertGwtStyleError(y.cause)), delete y.__java$exception);
                  }
                }
              }]);
            })();
        }, {}]